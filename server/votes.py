"""
Group voting: each member backs one restaurant that someone in the group
has saved, and everyone sees the tally. Votes live on the group doc, so
they go away with the group when its 2 hours are up.

Votes are tallied by place (server.meetup._place_key), not by saved
entry: when two members saved the same restaurant, perhaps one linked to
the venues catalog and one not, votes for either entry count for one
option, shown as one representative entry (see representative).

When the host decides, the outcome is kept as a meal: one permanent
document in the meals collection per decided group, recording who was
there, where they went and its cuisine. Meals outlive the group, so the
group pick can avoid cuisines a group ate recently and a year in review
can say who you ate with most. A meal stores no locations or votes.
Once a group has decided, its votes are closed.
"""
from datetime import timezone
from http import HTTPStatus

import pymongo.errors as pme
from bson import ObjectId
from bson.errors import InvalidId
from flask import g, request
from flask_restx import Namespace, Resource, fields

import data.db_connect as dbc
from security.jwt_auth import login_required
from server.cuisines import normalize_cuisine
from server.docs import AUTH_UNAVAILABLE, UNAUTHORIZED
from server.groups import GROUP_NOT_FOUND, GROUPS_COLLECT, _now
from server.meetup import NOT_MEMBER, _member_group, _place_key
from server.restaurants import RESTAURANTS_COLLECT

ns = Namespace('votes', path='/')

MESSAGE = 'Message'
VOTE_EP = '/groups/<string:group_id>/vote'
VOTES_EP = '/groups/<string:group_id>/votes'
DECIDE_EP = '/groups/<string:group_id>/decide'
MEALS_COLLECT = 'meals'

RESTAURANT_ID_REQUIRED = 'restaurant_id required'
RESTAURANT_NOT_IN_GROUP = 'No one in this group has saved that restaurant'
NOT_HOST = 'Only the host can decide'
ALREADY_DECIDED = 'This group has already decided'
NO_VOTES = 'No votes yet; pass restaurant_id to decide'
TIED = 'The vote is tied; pass restaurant_id to decide'

# Documents the request bodies in Swagger; the handlers validate.
VOTE_BODY = ns.model('VoteBody', {
    'restaurant_id': fields.String(
        required=True, description='A restaurant saved by a group member'),
})
DECIDE_BODY = ns.model('DecideBody', {
    'restaurant_id': fields.String(
        description='A restaurant saved by a group member. Omit it to '
        'take the restaurant with the most votes'),
})
MEAL_DOC = ('{meal_id, restaurant_id, name, cuisine, members, decided_by, '
            'decided_at}')


def _object_id(value):
    try:
        return ObjectId(value)
    except (InvalidId, TypeError):
        return None


def _group_restaurant(group, resid):
    """
    Return the restaurant resid if a current member saved it, else None.
    """
    obj_id = _object_id(resid)
    if not obj_id:
        return None
    return dbc.read_one(RESTAURANTS_COLLECT, {
        '_id': obj_id, 'user': {'$in': group['members']}})


def _meal_json(meal):
    return {
        'meal_id': str(meal['_id']),
        'restaurant_id': meal['restaurant_id'],
        'name': meal['name'],
        'cuisine': meal['cuisine'],
        'members': meal['members'],
        'decided_by': meal['decided_by'],
        # Mongo hands datetimes back without a timezone; they are UTC.
        'decided_at': meal['decided_at'].replace(
            tzinfo=timezone.utc).isoformat(),
    }


def decision(group_id):
    """Return the meal group_id decided on, as JSON, or None."""
    meal = dbc.read_one(MEALS_COLLECT, {'group_id': group_id})
    return meal and _meal_json(meal)


def representative(entries, host):
    """
    The one entry that stands for a place: a venue-linked entry first,
    then the host's own, then the earliest saved.
    """
    return min(entries, key=lambda r: (r.get('venue_id') is None,
                                       r.get('user') != host,
                                       ObjectId(r['_id'])))


def by_place(restaurants):
    """{place key: [entries]}: restaurants grouped by _place_key."""
    places = {}
    for restaurant in restaurants:
        places.setdefault(_place_key(restaurant), []).append(restaurant)
    return places


def place_representatives(restaurants, host):
    """
    {place key: representative entry} over restaurants: the entry the
    tally shows for each place. Group suggestions use it too, so a
    suggestion and its tally row carry the same restaurant_id.
    """
    return {key: representative(entries, host)
            for key, entries in by_place(restaurants).items()}


def member_restaurants(group):
    """Every entry saved by group's current members (string _id)."""
    return dbc.read(RESTAURANTS_COLLECT, no_id=False, filt={
        'user': {'$in': list(group['members'])}})


def place_tally(votes, restaurants, host):
    """
    Tally {user: restaurant_id} by place. restaurants are the current
    members' saved entries (string _id); votes for anything else are
    dropped. Returns [{restaurant, votes, voted}]: one per place with
    votes, its representative entry, its vote count and the ids voted
    for, most votes first, then by name.
    """
    places = by_place(restaurants)
    place_of = {r['_id']: key
                for key, entries in places.items() for r in entries}
    voted = {}
    for resid in votes.values():
        if resid in place_of:
            voted.setdefault(place_of[resid], []).append(resid)
    options = [{'restaurant': representative(places[key], host),
                'votes': len(ids), 'voted': set(ids)}
               for key, ids in voted.items()]
    options.sort(key=lambda o: (-o['votes'], o['restaurant']['name']))
    return options


def vote_winner(options):
    """
    Return (representative restaurant, None) for the clear leader of
    place_tally's options, or (None, NO_VOTES / TIED) when there is none.
    """
    if not options:
        return None, NO_VOTES
    if len(options) > 1 and options[1]['votes'] == options[0]['votes']:
        return None, TIED
    return options[0]['restaurant'], None


def new_meal(group, restaurant, host, now):
    """Build the meals document for group deciding on restaurant."""
    name, code = _place_key(restaurant)
    # Mongo keeps milliseconds; trim now so the decide response matches
    # what later reads return.
    now = now.replace(microsecond=now.microsecond // 1000 * 1000)
    return {
        'group_id': group['_id'],
        'members': list(group['members']),
        'restaurant_id': str(restaurant['_id']),
        'name': restaurant['name'],
        'place_key': {'name': name, 'code': code},
        'cuisine': normalize_cuisine(restaurant.get('cuisine')),
        'decided_by': host,
        'decided_at': now,
    }


def _current_votes(group):
    """
    Return {user: restaurant_id} for members who voted. People who left
    don't count, and the last entry per user wins, in case two PUTs
    interleaved.
    """
    members = set(group['members'])
    return {v['user']: v['restaurant_id'] for v in group.get('votes', [])
            if v.get('user') in members}


def _tally(group):
    """(votes, place_tally options) for group's current members."""
    votes = _current_votes(group)
    return votes, place_tally(votes, member_restaurants(group),
                              group['host'])


@ns.route(VOTE_EP)
@ns.param('group_id', 'The group id')
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class GroupVote(Resource):
    method_decorators = [login_required]

    @ns.expect(VOTE_BODY)
    @ns.response(200, 'Vote recorded, as {vote: {restaurant_id}}')
    @ns.response(400, RESTAURANT_ID_REQUIRED)
    @ns.response(404, f'{NOT_MEMBER}; or {RESTAURANT_NOT_IN_GROUP.lower()}')
    @ns.response(409, ALREADY_DECIDED)
    def put(self, group_id):
        """
        Vote for a restaurant saved by any group member, replacing your
        earlier vote. Body: {"restaurant_id": "..."}. Closed once the
        host has decided.
        """
        group = _member_group(group_id)
        if not group:
            return {MESSAGE: GROUP_NOT_FOUND}, HTTPStatus.NOT_FOUND
        data = request.get_json(silent=True)
        resid = data.get('restaurant_id') if isinstance(data, dict) else None
        if not isinstance(resid, str) or not resid:
            return {MESSAGE: RESTAURANT_ID_REQUIRED}, HTTPStatus.BAD_REQUEST
        if not _group_restaurant(group, resid):
            return {MESSAGE: RESTAURANT_NOT_IN_GROUP}, HTTPStatus.NOT_FOUND
        if decision(group['_id']):
            return {MESSAGE: ALREADY_DECIDED}, HTTPStatus.CONFLICT

        me = g.current_user
        # Same pattern as meetup locations: Mongo can't $pull and $push
        # one field in a single update.
        filt = {'_id': ObjectId(group['_id'])}
        dbc.update_raw(GROUPS_COLLECT, filt,
                       {'$pull': {'votes': {'user': me}}})
        dbc.update_raw(GROUPS_COLLECT, filt, {'$push': {'votes': {
            'user': me, 'restaurant_id': resid}}})
        return {'vote': {'restaurant_id': resid}}


@ns.route(VOTES_EP)
@ns.param('group_id', 'The group id')
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class GroupVotes(Resource):
    method_decorators = [login_required]

    @ns.response(200, 'The tally, as {tally: [...], my_vote, voted, '
                 'members, decision}; decision is null or ' + MEAL_DOC)
    @ns.response(404, NOT_MEMBER)
    def get(self, group_id):
        """
        Return the tally by place, most votes first, with your own vote
        and the host's decision once there is one. Votes for entries of
        the same restaurant count as one option, shown as one
        representative restaurant_id; my_vote is that id for your vote.
        Votes for restaurants deleted since, or saved only by people who
        left, are dropped. Who voted for what stays private.
        """
        group = _member_group(group_id)
        if not group:
            return {MESSAGE: GROUP_NOT_FOUND}, HTTPStatus.NOT_FOUND
        votes, options = _tally(group)
        tally = [{'restaurant_id': o['restaurant']['_id'],
                  'name': o['restaurant']['name'], 'votes': o['votes']}
                 for o in options]
        mine = votes.get(g.current_user)
        my_vote = next((o['restaurant']['_id'] for o in options
                        if mine in o['voted']), None)
        return {
            'tally': tally,
            'my_vote': my_vote,
            'voted': sum(t['votes'] for t in tally),
            'members': len(group['members']),
            'decision': decision(group['_id']),
        }


@ns.route(DECIDE_EP)
@ns.param('group_id', 'The group id')
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class GroupDecide(Resource):
    method_decorators = [login_required]

    @ns.expect(DECIDE_BODY)
    @ns.response(201, 'Decided, as {meal: ' + MEAL_DOC + '}')
    @ns.response(400, 'restaurant_id is not text')
    @ns.response(403, NOT_HOST)
    @ns.response(404, f'{NOT_MEMBER}; or {RESTAURANT_NOT_IN_GROUP.lower()}')
    @ns.response(409, f'{ALREADY_DECIDED}; or there are no votes or a tie '
                 'and no restaurant_id')
    def post(self, group_id):
        """
        Host only: settle where the group is eating and keep it as a
        meal. Body {"restaurant_id": "..."} picks the place; an empty
        body takes the place with the most votes (votes for entries of
        the same restaurant count together) and keeps its representative
        entry. Each group decides once, and voting closes.
        """
        group = _member_group(group_id)
        if not group:
            return {MESSAGE: GROUP_NOT_FOUND}, HTTPStatus.NOT_FOUND
        me = g.current_user
        if group['host'] != me:
            return {MESSAGE: NOT_HOST}, HTTPStatus.FORBIDDEN
        data = request.get_json(silent=True)
        resid = data.get('restaurant_id') if isinstance(data, dict) else None
        if resid is None:
            restaurant, error = vote_winner(_tally(group)[1])
            if error:
                return {MESSAGE: error}, HTTPStatus.CONFLICT
        elif not isinstance(resid, str) or not resid:
            return {MESSAGE: RESTAURANT_ID_REQUIRED}, HTTPStatus.BAD_REQUEST
        else:
            restaurant = _group_restaurant(group, resid)
            if not restaurant:
                return {MESSAGE: RESTAURANT_NOT_IN_GROUP}, \
                    HTTPStatus.NOT_FOUND

        meal = new_meal(group, restaurant, me, _now())
        try:
            # The unique index on group_id stops a second decision, even
            # one racing this one.
            result = dbc.create(MEALS_COLLECT, meal)
        except pme.DuplicateKeyError:
            return {MESSAGE: ALREADY_DECIDED}, HTTPStatus.CONFLICT
        meal['_id'] = result.inserted_id
        return {'meal': _meal_json(meal)}, HTTPStatus.CREATED
