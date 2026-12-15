"""
Group voting: each member backs one restaurant that someone in the group
has saved, or one venue from the shared catalog, and everyone sees the
tally. Votes live on the group doc, so they go away with the group when
its 2 hours are up.

Votes are tallied by place (server.meetup._place_key), not by saved
entry: when two members saved the same restaurant, perhaps one linked to
the venues catalog and one not, votes for either entry count for one
option, shown as one representative entry (see representative). A vote
for a venue that a member has saved, or saves later, counts for their
entry too. The rest are tallied apart, in catalog_tally: every row of
tally keeps a restaurant_id, as older clients expect.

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
from server.venues import VENUE_NOT_FOUND, VENUES_COLLECT

ns = Namespace('votes', path='/')

MESSAGE = 'Message'
VOTE_EP = '/groups/<string:group_id>/vote'
VOTES_EP = '/groups/<string:group_id>/votes'
DECIDE_EP = '/groups/<string:group_id>/decide'
MEALS_COLLECT = 'meals'

RESTAURANT_ID_REQUIRED = 'restaurant_id required'
VENUE_ID_REQUIRED = 'venue_id required'
ONE_CHOICE = 'Give exactly one of restaurant_id or venue_id'
RESTAURANT_NOT_IN_GROUP = 'No one in this group has saved that restaurant'
NOT_HOST = 'Only the host can decide'
ALREADY_DECIDED = 'This group has already decided'
NO_VOTES = 'No votes yet; pass restaurant_id to decide'
TIED = 'The vote is tied; pass restaurant_id to decide'
CATALOG_LEADS = ('A place nobody in this group has saved is leading; pass '
                 'its venue_id to decide')

# Documents the request bodies in Swagger; the handlers validate.
VOTE_BODY = ns.model('VoteBody', {
    'restaurant_id': fields.String(
        description='A restaurant saved by a group member'),
    'venue_id': fields.String(
        description='Or a venue from the catalog. Give exactly one'),
})
DECIDE_BODY = ns.model('DecideBody', {
    'restaurant_id': fields.String(
        description='A restaurant saved by a group member. Omit both to '
        'take the restaurant with the most votes'),
    'venue_id': fields.String(
        description='Or a venue from the catalog, not both'),
})
MEAL_DOC = ('{meal_id, restaurant_id, venue_id, name, cuisine, members, '
            'decided_by, decided_at} (restaurant_id is null for a venue '
            'nobody saved)')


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


def _parse_choice(data):
    """
    Read restaurant_id or venue_id from a JSON body, null meaning
    absent. Returns (restaurant_id, venue_id, None), at most one of them
    set, or (None, None, error_message).
    """
    if not isinstance(data, dict):
        return None, None, None
    resid, venue_id = data.get('restaurant_id'), data.get('venue_id')
    if resid is not None and venue_id is not None:
        return None, None, ONE_CHOICE
    if resid is not None and (not isinstance(resid, str) or not resid):
        return None, None, RESTAURANT_ID_REQUIRED
    if venue_id is not None and (not isinstance(venue_id, str)
                                 or not venue_id):
        return None, None, VENUE_ID_REQUIRED
    return resid, venue_id, None


def _find_choice(group, resid, venue_id):
    """
    Look up what _parse_choice read. Returns (restaurant, None, None) for
    a member's entry, which a venue someone saved resolves to, (None,
    venue, None) for a venue nobody saved, or (None, None, message).
    """
    if resid is not None:
        restaurant = _group_restaurant(group, resid)
        return restaurant, None, (None if restaurant
                                  else RESTAURANT_NOT_IN_GROUP)
    venue = dbc.read_one(VENUES_COLLECT, {dbc.MONGO_ID: venue_id})
    if not venue:
        return None, None, VENUE_NOT_FOUND
    places = by_place(member_restaurants(group))
    key = saved_key(venue, places)
    if key is None:
        return None, venue, None
    return representative(places[key], group['host']), None, None


def _meal_json(meal):
    return {
        'meal_id': str(meal['_id']),
        'restaurant_id': meal['restaurant_id'],
        # Meals from before catalog votes have none.
        'venue_id': meal.get('venue_id'),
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


def saved_key(venue, places):
    """
    The key in by_place's places of the place that is venue, or None: an
    entry linked to it, else one with its name and neighborhood.
    """
    linked = (key for key, entries in places.items()
              if any(r.get('venue_id') == venue['_id'] for r in entries))
    key = _place_key(venue)
    return next(linked, key if key in places else None)


def place_tally(votes, restaurants, host, venues=()):
    """
    Tally {user: restaurant_id or venue_id} by place. restaurants are the
    current members' saved entries (string _id) and venues the catalog
    venues voted for; votes for anything else are dropped. Returns
    [{restaurant, venue, votes, voted}]: one per place with votes, its
    vote count and the ids voted for, most votes first, then by name.
    restaurant is the place's representative entry and venue None, or the
    other way around for a place nobody saved.
    """
    places = by_place(restaurants)
    place_of = {r['_id']: key
                for key, entries in places.items() for r in entries}
    catalog = {}
    # By id, so branches that count as one place always show the same one.
    for venue in sorted(venues, key=lambda v: v['_id']):
        key = saved_key(venue, places)
        if key is None:
            key = _place_key(venue)
            catalog.setdefault(key, venue)
        place_of[venue['_id']] = key
    voted = {}
    for choice in votes.values():
        if choice in place_of:
            voted.setdefault(place_of[choice], []).append(choice)
    options = [{'restaurant': (representative(places[key], host)
                               if key in places else None),
                'venue': catalog.get(key),
                'votes': len(ids), 'voted': set(ids)}
               for key, ids in voted.items()]
    options.sort(key=lambda o: (-o['votes'],
                                (o['restaurant'] or o['venue'])['name']))
    return options


def vote_winner(options):
    """
    Return (representative restaurant, None) for the clear leader of
    place_tally's options, or (None, NO_VOTES / TIED / CATALOG_LEADS)
    when there is none, or when nobody saved it. Older clients can't show
    a place nobody saved, so it is only decided on when asked for by id.
    """
    if not options:
        return None, NO_VOTES
    if len(options) > 1 and options[1]['votes'] == options[0]['votes']:
        return None, TIED
    if not options[0]['restaurant']:
        return None, CATALOG_LEADS
    return options[0]['restaurant'], None


def new_meal(group, restaurant, host, now, venue=None):
    """
    Build the meals document for group deciding on restaurant, or on a
    catalog venue nobody saved when restaurant is None.
    """
    place = restaurant or venue
    name, code = _place_key(place)
    # Mongo keeps milliseconds; trim now so the decide response matches
    # what later reads return.
    now = now.replace(microsecond=now.microsecond // 1000 * 1000)
    return {
        'group_id': group['_id'],
        'members': list(group['members']),
        'restaurant_id': str(restaurant['_id']) if restaurant else None,
        'venue_id': (restaurant.get('venue_id') if restaurant
                     else venue['_id']),
        'name': place['name'],
        'place_key': {'name': name, 'code': code},
        'cuisine': normalize_cuisine(place.get('cuisine')),
        'decided_by': host,
        'decided_at': now,
    }


def _current_votes(group):
    """
    Return ({user: restaurant_id or venue_id}, {the venue_ids}) for
    members who voted. People who left don't count, and the last entry
    per user wins, in case two PUTs interleaved.
    """
    members = set(group['members'])
    latest = {v['user']: v for v in group.get('votes', [])
              if v.get('user') in members}
    venue_ids = {v['venue_id'] for v in latest.values() if v.get('venue_id')}
    return {user: v.get('venue_id') or v['restaurant_id']
            for user, v in latest.items()}, venue_ids


def group_tally(group, restaurants):
    """
    (votes, place_tally options) for group's current members, whose saved
    entries are restaurants.
    """
    votes, venue_ids = _current_votes(group)
    venues = dbc.read(VENUES_COLLECT, no_id=False, filt={
        dbc.MONGO_ID: {'$in': sorted(venue_ids)}}) if venue_ids else []
    return votes, place_tally(votes, restaurants, group['host'], venues)


@ns.route(VOTE_EP)
@ns.param('group_id', 'The group id')
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class GroupVote(Resource):
    method_decorators = [login_required]

    @ns.expect(VOTE_BODY)
    @ns.response(200, 'Vote recorded, as {vote: {restaurant_id, venue_id}}, '
                 'one of them null')
    @ns.response(400, f'{ONE_CHOICE}, as nonempty text')
    @ns.response(404, f'{NOT_MEMBER}; or {RESTAURANT_NOT_IN_GROUP.lower()}; '
                 f'or {VENUE_NOT_FOUND.lower()}')
    @ns.response(409, ALREADY_DECIDED)
    def put(self, group_id):
        """
        Vote for a restaurant saved by any group member, with
        {"restaurant_id": "..."}, or for a venue in the shared catalog,
        with {"venue_id": "..."}. Replaces your earlier vote of either
        kind. A vote for a venue a member saved counts for their entry
        and comes back as its restaurant_id. Closed once the host has
        decided.
        """
        group = _member_group(group_id)
        if not group:
            return {MESSAGE: GROUP_NOT_FOUND}, HTTPStatus.NOT_FOUND
        resid, venue_id, error = _parse_choice(request.get_json(silent=True))
        if not error and resid is None and venue_id is None:
            error = ONE_CHOICE
        if error:
            return {MESSAGE: error}, HTTPStatus.BAD_REQUEST
        restaurant, venue, error = _find_choice(group, resid, venue_id)
        if error:
            return {MESSAGE: error}, HTTPStatus.NOT_FOUND
        if decision(group['_id']):
            return {MESSAGE: ALREADY_DECIDED}, HTTPStatus.CONFLICT

        me = g.current_user
        # The null restaurant_id on a venue vote is deliberate: code from
        # before catalog votes reads that key, and drops a null.
        choice = ({'restaurant_id': restaurant['_id']} if restaurant else
                  {'restaurant_id': None, 'venue_id': venue['_id']})
        # Same pattern as meetup locations: Mongo can't $pull and $push
        # one field in a single update.
        filt = {'_id': ObjectId(group['_id'])}
        dbc.update_raw(GROUPS_COLLECT, filt,
                       {'$pull': {'votes': {'user': me}}})
        dbc.update_raw(GROUPS_COLLECT, filt, {'$push': {'votes': {
            'user': me, **choice}}})
        return {'vote': {'venue_id': None, **choice}}


@ns.route(VOTES_EP)
@ns.param('group_id', 'The group id')
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class GroupVotes(Resource):
    method_decorators = [login_required]

    @ns.response(200, 'The tally, as {tally: [{restaurant_id, venue_id, '
                 'name, votes}], catalog_tally: [{venue_id, name, votes}], '
                 'my_vote, my_vote_venue_id, voted, members, decision}; '
                 'decision is null or ' + MEAL_DOC)
    @ns.response(404, NOT_MEMBER)
    def get(self, group_id):
        """
        Return the tally by place, most votes first, with your own vote
        and the host's decision once there is one. Votes for entries of
        the same restaurant count as one option, shown as one
        representative restaurant_id; my_vote is that id for your vote.
        Votes for restaurants deleted since, or saved only by people who
        left, are dropped. Votes for catalog venues no member saved are
        in catalog_tally; my_vote_venue_id is the venue_id there when
        yours is one of them. Who voted for what stays private.
        """
        group = _member_group(group_id)
        if not group:
            return {MESSAGE: GROUP_NOT_FOUND}, HTTPStatus.NOT_FOUND
        votes, options = group_tally(group, member_restaurants(group))
        saved = [o for o in options if o['restaurant']]
        catalog = [o for o in options if o['venue']]
        mine = votes.get(g.current_user)
        return {
            'tally': [{'restaurant_id': o['restaurant']['_id'],
                       'venue_id': o['restaurant'].get('venue_id'),
                       'name': o['restaurant']['name'],
                       'votes': o['votes']} for o in saved],
            'catalog_tally': [{'venue_id': o['venue']['_id'],
                               'name': o['venue']['name'],
                               'votes': o['votes']} for o in catalog],
            'my_vote': next((o['restaurant']['_id'] for o in saved
                             if mine in o['voted']), None),
            'my_vote_venue_id': next((o['venue']['_id'] for o in catalog
                                      if mine in o['voted']), None),
            'voted': sum(o['votes'] for o in options),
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
    @ns.response(400, 'restaurant_id or venue_id is not text, or both are '
                 'given')
    @ns.response(403, NOT_HOST)
    @ns.response(404, f'{NOT_MEMBER}; or {RESTAURANT_NOT_IN_GROUP.lower()}; '
                 f'or {VENUE_NOT_FOUND.lower()}')
    @ns.response(409, f'{ALREADY_DECIDED}; or neither id is given and there '
                 'are no votes, a tie, or a leader nobody saved')
    def post(self, group_id):
        """
        Host only: settle where the group is eating and keep it as a
        meal. Body {"restaurant_id": "..."} or {"venue_id": "..."} picks
        the place; an empty body takes the place with the most votes
        (votes for entries of the same restaurant count together) and
        keeps its representative entry. An empty body never takes a
        leader that no member saved: pass its venue_id. Each group
        decides once, and voting closes.
        """
        group = _member_group(group_id)
        if not group:
            return {MESSAGE: GROUP_NOT_FOUND}, HTTPStatus.NOT_FOUND
        me = g.current_user
        if group['host'] != me:
            return {MESSAGE: NOT_HOST}, HTTPStatus.FORBIDDEN
        resid, venue_id, error = _parse_choice(request.get_json(silent=True))
        if error:
            return {MESSAGE: error}, HTTPStatus.BAD_REQUEST
        if resid is None and venue_id is None:
            venue = None
            restaurant, error = vote_winner(
                group_tally(group, member_restaurants(group))[1])
            if error:
                return {MESSAGE: error}, HTTPStatus.CONFLICT
        else:
            restaurant, venue, error = _find_choice(group, resid, venue_id)
            if error:
                return {MESSAGE: error}, HTTPStatus.NOT_FOUND

        meal = new_meal(group, restaurant, me, _now(), venue)
        try:
            # The unique index on group_id stops a second decision, even
            # one racing this one.
            result = dbc.create(MEALS_COLLECT, meal)
        except pme.DuplicateKeyError:
            return {MESSAGE: ALREADY_DECIDED}, HTTPStatus.CONFLICT
        meal['_id'] = result.inserted_id
        return {'meal': _meal_json(meal)}, HTTPStatus.CREATED
