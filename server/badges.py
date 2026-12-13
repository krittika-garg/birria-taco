"""
Badges: GET /users/<name>/badges lists every badge, earned or not, with
progress. Computed on read from the user's ranking, restaurants, meals,
notes, note finds and follows; the rules live in server.badge_rules.

The first time a badge is seen earned it is written to user_badges
({user, badge_id, earned_at}), so its earned_at stays stable and it stays
earned even if progress later drops. That is the collection's only use.
A read by a follower can write those rows; the write is idempotent.

Note dropper counts the notes you left that are still live (notes
expire after 90 days, or when deleted); StreetPass 10 counts your note
finds, which stay. A stored badge stays earned either way.

Taste twin compares you with at most TWIN_MAX_FOLLOWEES of the people
you follow, the most recently followed first, and is skipped once
stored. Its earned_at is when it is first seen earned, not an event.
"""
from datetime import datetime, timezone
from http import HTTPStatus

from flask import g
from flask_restx import Namespace, Resource
import pymongo.errors as pme

import data.db_connect as dbc
from security.auth import USERNAME, USERS
from security.jwt_auth import login_required
from server.badge_rules import (TASTE_TWIN, evaluate, merge,
                                recent_followees)
from server.docs import AUTH_UNAVAILABLE, UNAUTHORIZED
from server.follows import CREATED_AT, FOLLOWEE, FOLLOWER, FOLLOWS_COLLECT
from server.notes import AUTHOR, FINDS_COLLECT, FOUND_AT, NOTES_COLLECT, READER
from server.notes import CREATED_AT as NOTE_CREATED_AT
from server.rankings import _load_ranking
from server.restaurants import RESTAURANTS_COLLECT
from server.similarity import _follows, similarity, taste_data
from server.votes import MEALS_COLLECT

ns = Namespace('badges', path='/')

MESSAGE = 'Message'
BADGES_EP = '/users/<string:username>/badges'
USER_BADGES_COLLECT = 'user_badges'
TWIN_MAX_FOLLOWEES = 20
# The same message as a missing user, so it doesn't reveal who exists.
USER_NOT_FOUND = 'User not found'


def _now():
    return datetime.now(timezone.utc)


def _times(collection, filt, field):
    """The field's datetimes from matching docs; none if no collection."""
    docs = dbc.read(collection, filt=filt, projection={field: 1})
    return [doc[field] for doc in docs if doc.get(field)]


def _twin_scores(username):
    """Similarity with the most recently followed people."""
    follows = dbc.read(FOLLOWS_COLLECT, filt={FOLLOWER: username},
                       projection={FOLLOWEE: 1, CREATED_AT: 1})
    followees = recent_followees(follows, TWIN_MAX_FOLLOWEES)
    if not followees:
        return []
    mine = taste_data(username)
    return [similarity(mine, taste_data(other))['score']
            for other in followees]


def _store(username, new_rows):
    """Record newly earned badges; a concurrent first write wins."""
    for badge_id, earned_at in new_rows:
        try:
            dbc.update_raw(
                USER_BADGES_COLLECT,
                {'user': username, 'badge_id': badge_id},
                {'$setOnInsert': {'earned_at': earned_at}}, upsert=True)
        except pme.DuplicateKeyError:
            pass


def user_badges(username):
    """Every badge for username, storing newly earned ones."""
    stored = {doc['badge_id']: doc['earned_at'] for doc in dbc.read(
        USER_BADGES_COLLECT, filt={'user': username},
        projection={'badge_id': 1, 'earned_at': 1})}
    ordered, _ = _load_ranking(username)
    data = {
        'ordered': ordered,
        'restaurants': dbc.read(
            RESTAURANTS_COLLECT, no_id=False, filt={'user': username},
            projection={'cuisine': 1, 'neighborhood': 1}),
        'meal_times': _times(MEALS_COLLECT, {'members': username},
                             'decided_at'),
        'note_times': _times(NOTES_COLLECT, {AUTHOR: username},
                             NOTE_CREATED_AT),
        'find_times': _times(FINDS_COLLECT, {READER: username}, FOUND_AT),
        'twin_scores': (None if TASTE_TWIN in stored
                        else _twin_scores(username)),
    }
    badges, new_rows = merge(evaluate(data, _now()), stored)
    _store(username, new_rows)
    return badges


@ns.route(BADGES_EP)
@ns.param('username', 'Yourself, or someone you follow')
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class Badges(Resource):
    method_decorators = [login_required]

    @ns.response(200, 'As {user, badges: [{id, label, earned, progress, '
                 'target, earned_at}]}, every badge in a fixed order; '
                 'earned_at is a New York date (YYYY-MM-DD) or null')
    @ns.response(404, USER_NOT_FOUND + " (also for anyone you don't "
                 'follow)')
    def get(self, username):
        """
        Every badge, earned or not, with progress toward its target.
        For yourself or someone you follow; someone following you
        doesn't let you see theirs. A badge once earned stays earned.
        """
        me = g.current_user
        if username != me and (
                dbc.read_one(USERS, {USERNAME: username}) is None
                or not _follows(me, username)):
            return {MESSAGE: USER_NOT_FOUND}, HTTPStatus.NOT_FOUND
        return {'user': username, 'badges': user_badges(username)}
