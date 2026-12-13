"""
Ranking a place: a binary search over the user's list, driven by
"which was better?" answers, then one insert at the position found.

Each user's ranking is one ordered list in `rankings`, best first,
grouped by bucket (liked, then fine, then disliked).
"""
from datetime import datetime, timedelta, timezone
from http import HTTPStatus

from bson import ObjectId
from bson.errors import InvalidId
from flask import g, request
from flask_restx import Namespace, Resource, fields
import pymongo.errors as pme

import data.db_connect as dbc
from security.jwt_auth import login_required
from server.docs import AUTH_UNAVAILABLE, UNAUTHORIZED
from server.restaurants import RESTAURANTS_COLLECT

ns = Namespace('rankings', path='/')

MESSAGE = 'Message'
RANKINGS_EP = '/rankings'
RANK_SESSIONS_EP = '/rank-sessions'
RANK_ANSWER_EP = '/rank-sessions/<string:session_id>/answer'
RANKINGS_COLLECT = 'rankings'
RANK_SESSIONS_COLLECT = 'rank_sessions'
COMPARISONS_COLLECT = 'comparisons'

BUCKETS = ('liked', 'fine', 'disliked')  # best first
# Score range (low, high) each bucket's places spread across.
BANDS = {'liked': (6.7, 10.0), 'fine': (3.4, 6.6), 'disliked': (0.0, 3.3)}
BETTER, WORSE, SAME = 'better', 'worse', 'same'
ANSWERS = (BETTER, WORSE, SAME)
SESSION_MINUTES = 15

SESSION_NOT_FOUND = 'Ranking session not found or expired'
LIST_CHANGED = 'Your list changed while ranking; start again'

# These only document the request bodies in Swagger; the handlers validate.
RANK_SESSION_BODY = ns.model('RankSessionBody', {
    'restaurant_id': fields.String(
        required=True, description='One of your saved restaurants'),
    'bucket': fields.String(required=True, enum=list(BUCKETS)),
})
RANK_ANSWER_BODY = ns.model('RankAnswerBody', {
    'answer': fields.String(
        required=True, enum=list(ANSWERS),
        description='The new place compared with the one shown'),
})
STEP = ('Either {done: false, session_id, compare: {...}}, the next place '
        'to compare with, or {done: true, position}')


def bucket_bounds(ordered, bucket):
    """
    Return (lo, hi), the slice of ordered that holds bucket. Buckets are
    contiguous and best first, so lo counts entries in better buckets.
    """
    rank = BUCKETS.index(bucket)
    lo = sum(BUCKETS.index(entry['bucket']) < rank for entry in ordered)
    hi = lo + sum(entry['bucket'] == bucket for entry in ordered)
    return lo, hi


def personal_scores(ordered):
    """
    Map each restaurant_id in ordered to a 0-10 score. A bucket's n
    places split its band into n equal slots, best first, and each
    place scores the middle of its slot. Derived on read, never stored,
    so scores always match the current list.
    """
    scores = {}
    for bucket, (low, high) in BANDS.items():
        ids = [entry['restaurant_id'] for entry in ordered
               if entry['bucket'] == bucket]
        for i, resid in enumerate(ids):
            scores[resid] = round(high - (high - low) * (i + 0.5) / len(ids),
                                  1)
    return scores


def narrow(lo, hi, answer):
    """
    The new place can go anywhere in positions lo..hi; it was just
    compared with the place at mid. Return the narrowed (lo, hi).
    """
    mid = (lo + hi) // 2
    if answer == BETTER:
        return lo, mid
    if answer == WORSE:
        return mid + 1, hi
    return mid, mid  # too close to call: insert right above it


def _now():
    return datetime.now(timezone.utc)


def _load_ranking(username):
    """Return (ordered, version); a user with no list is at version 0."""
    ranking = dbc.read_one(RANKINGS_COLLECT, {'_id': username})
    return (ranking['ordered'], ranking['version']) if ranking else ([], 0)


def _comparison(session_id, ordered, lo, hi):
    """Return the response asking the user to compare with mid."""
    resid = ordered[(lo + hi) // 2]['restaurant_id']
    return {
        'done': False,
        'session_id': session_id,
        'compare': dbc.read_one(RESTAURANTS_COLLECT, {'_id': ObjectId(resid)}),
    }


def _save(username, resid, bucket, position, pairs, version):
    """
    Insert the place into the user's list at position and record every
    answered pair as a comparison. The write only matches while the list
    is still at version, so a save from another tab can't shift position
    under us. Returns None if the list changed.
    """
    now = _now()
    entry = {'restaurant_id': resid, 'bucket': bucket, 'ranked_at': now}
    try:
        # If the list exists at another version, the upsert tries to
        # insert a second doc with the same _id and Mongo refuses.
        dbc.update_raw(
            RANKINGS_COLLECT, {'_id': username, 'version': version},
            {'$push': {'ordered': {'$each': [entry], '$position': position}},
             '$inc': {'version': 1}},
            upsert=True)
    except pme.DuplicateKeyError:
        return None
    # A pair is [winner, loser, tie]; sessions opened before ties were
    # recorded hold [winner, loser].
    for winner, loser, *tie in pairs:
        dbc.create(COMPARISONS_COLLECT, {
            'user': username, 'winner_id': winner, 'loser_id': loser,
            'tie': bool(tie and tie[0]), 'created_at': now})
    return {'done': True, 'position': position}


def forget_restaurant(username, resid):
    """
    Take a deleted restaurant out of username's ranked list. The version
    bump also cancels any open ranking session, since its positions point
    into the old list (and it may be ranking the deleted place itself).
    """
    dbc.update_raw(
        RANKINGS_COLLECT, {'_id': username},
        {'$pull': {'ordered': {'restaurant_id': resid}},
         '$inc': {'version': 1}})


@ns.route(RANKINGS_EP)
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class Rankings(Resource):
    method_decorators = [login_required]

    @ns.response(200, 'Your ranked list, as {rankings: [...]}')
    def get(self):
        """
        Return your ranked list, best first, each place with its bucket
        and its 0-10 personal score.
        """
        ordered, _ = _load_ranking(g.current_user)
        scores = personal_scores(ordered)
        return {'rankings': [
            {**entry,
             # Mongo hands datetimes back without a timezone; they are UTC.
             'ranked_at': entry['ranked_at'].replace(
                 tzinfo=timezone.utc).isoformat(),
             'score': scores[entry['restaurant_id']]}
            for entry in ordered]}


@ns.route(RANK_SESSIONS_EP)
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class RankSessions(Resource):
    method_decorators = [login_required]

    @ns.expect(RANK_SESSION_BODY)
    @ns.response(201, 'Session started. ' + STEP)
    @ns.response(400, 'bucket must be liked, fine or disliked')
    @ns.response(404, 'Restaurant not found in your list')
    @ns.response(409, 'Restaurant already ranked; or ' + LIST_CHANGED.lower())
    def post(self):
        """
        Start ranking one of your restaurants from JSON
        {restaurant_id, bucket}. Returns the first place to compare
        with, or the final position if the bucket is empty.
        """
        username = g.current_user
        data = request.get_json(silent=True)
        if not isinstance(data, dict) or data.get('bucket') not in BUCKETS:
            return {MESSAGE: 'bucket must be liked, fine or disliked'}, \
                HTTPStatus.BAD_REQUEST
        bucket = data['bucket']
        try:
            resid = str(ObjectId(data.get('restaurant_id')))
        except (InvalidId, TypeError):
            return {MESSAGE: 'Restaurant not found'}, HTTPStatus.NOT_FOUND

        restaurant = dbc.read_one(
            RESTAURANTS_COLLECT, {'_id': ObjectId(resid), 'user': username})
        if restaurant is None:
            return {MESSAGE: 'Restaurant not found'}, HTTPStatus.NOT_FOUND
        ordered, version = _load_ranking(username)
        if any(entry['restaurant_id'] == resid for entry in ordered):
            return {MESSAGE: 'Restaurant already ranked'}, \
                HTTPStatus.CONFLICT

        lo, hi = bucket_bounds(ordered, bucket)
        if lo == hi:
            saved = _save(username, resid, bucket, lo, [], version)
            if saved is None:
                return {MESSAGE: LIST_CHANGED}, HTTPStatus.CONFLICT
            return saved, HTTPStatus.CREATED

        result = dbc.create(RANK_SESSIONS_COLLECT, {
            'user': username, 'restaurant_id': resid, 'bucket': bucket,
            'lo': lo, 'hi': hi, 'pairs': [], 'version': version,
            'expires_at': _now() + timedelta(minutes=SESSION_MINUTES)})
        session_id = str(result.inserted_id)
        return _comparison(session_id, ordered, lo, hi), HTTPStatus.CREATED


@ns.route(RANK_ANSWER_EP)
@ns.param('session_id', 'The session_id from POST /rank-sessions')
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class RankAnswer(Resource):
    method_decorators = [login_required]

    @ns.expect(RANK_ANSWER_BODY)
    @ns.response(200, STEP)
    @ns.response(400, 'answer must be better, worse or same')
    @ns.response(404, SESSION_NOT_FOUND)
    @ns.response(409, LIST_CHANGED)
    def post(self, session_id):
        """
        Answer the current comparison with JSON {answer}: better, worse
        or same, for the new place against the one shown. Returns the
        next place to compare with, or the final position.
        """
        username = g.current_user
        data = request.get_json(silent=True)
        if not isinstance(data, dict) or data.get('answer') not in ANSWERS:
            return {MESSAGE: 'answer must be better, worse or same'}, \
                HTTPStatus.BAD_REQUEST
        answer = data['answer']
        try:
            obj_id = ObjectId(session_id)
        except (InvalidId, TypeError):
            return {MESSAGE: SESSION_NOT_FOUND}, HTTPStatus.NOT_FOUND

        session = dbc.read_one(
            RANK_SESSIONS_COLLECT, {'_id': obj_id, 'user': username})
        # Mongo hands datetimes back without a timezone; they are UTC.
        if session is None or session['expires_at'].replace(
                tzinfo=timezone.utc) < _now():
            return {MESSAGE: SESSION_NOT_FOUND}, HTTPStatus.NOT_FOUND

        ordered, version = _load_ranking(username)
        if version != session['version']:
            # lo, hi and mid point into the list as it was at the start.
            dbc.delete(RANK_SESSIONS_COLLECT, {'_id': obj_id})
            return {MESSAGE: LIST_CHANGED}, HTTPStatus.CONFLICT
        lo, hi, pairs = session['lo'], session['hi'], session['pairs']
        resid = session['restaurant_id']
        compared = ordered[(lo + hi) // 2]['restaurant_id']
        if answer == BETTER:
            pairs.append([resid, compared, False])
        elif answer == WORSE:
            pairs.append([compared, resid, False])
        else:  # same: a tie, so which id comes first doesn't matter
            pairs.append([resid, compared, True])

        lo, hi = narrow(lo, hi, answer)
        if lo == hi:
            dbc.delete(RANK_SESSIONS_COLLECT, {'_id': obj_id})
            saved = _save(username, resid, session['bucket'], lo, pairs,
                          version)
            if saved is None:
                return {MESSAGE: LIST_CHANGED}, HTTPStatus.CONFLICT
            return saved
        dbc.update(RANK_SESSIONS_COLLECT, {'_id': obj_id},
                   {'lo': lo, 'hi': hi, 'pairs': pairs})
        return _comparison(session_id, ordered, lo, hi)
