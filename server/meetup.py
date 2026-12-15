"""
Group meetups: members share where they are, and the group gets a fair
meeting point that keeps the longest trip as short as possible.

On top of that, the group gets a cuisine pick (server.group_pick) and
suggestions near the midpoint ranked by a group score: how much every
member would like each place, using their rankings, their own ratings,
or a prediction from the other members' tastes where they haven't been.
"""
from datetime import timedelta
from http import HTTPStatus
from itertools import combinations
from math import cos, radians

from bson import ObjectId
from bson.errors import InvalidId
from flask import g, request
from flask_restx import Namespace, Resource, fields

import data.db_connect as dbc
from places.load import geo_point
from places.load_venues import VENUES_COLLECT
from security.jwt_auth import login_required
from server.docs import AUTH_UNAVAILABLE, UNAUTHORIZED
from server.cuisines import normalize_cuisine
from server.groups import GROUP_NOT_FOUND, GROUPS_COLLECT, _live, _now
from server.neighborhoods import (
    LAT_LON_BODY_NUMERIC_ERROR, LIMIT_PARAM, collapse_whitespace,
    find_neighborhood, lat_lon_error, name_order, parse_limit,
)
from server.restaurants import (
    EARTH_RADIUS_KM, RADIUS_PARAM, RESTAURANTS_COLLECT, _parse_radius_km,
)
from server.states import haversine_km

ns = Namespace('meetup', path='/')

MESSAGE = 'Message'
LOCATION_EP = '/groups/<string:group_id>/location'
MIDPOINT_EP = '/groups/<string:group_id>/midpoint'
SUGGESTIONS_EP = '/groups/<string:group_id>/suggestions'
PICK_EP = '/groups/<string:group_id>/pick'

# A rough door-to-door city speed (walking plus transit), for trip times.
TRIP_KMH = 15
CATALOG_LIMIT = 3
# Candidates read to fill CATALOG_LIMIT: spare ones, because branches with
# one name in one neighborhood count as one place.
CATALOG_READ = 50
PICK_DOC = ('{cuisine, why, score, midpoint}, midpoint being the name of '
            'the neighborhood at the fair midpoint, or null')

NO_LOCATIONS = 'No member has shared a location yet'
NOT_MEMBER = GROUP_NOT_FOUND + ', or you are not a member'

# Documents the request body in Swagger; _parse_location validates.
LOCATION_BODY = ns.model('LocationBody', {
    'lat': fields.Float(required=True, min=-90, max=90),
    'lon': fields.Float(required=True, min=-180, max=180),
})

KM_PER_DEG_LAT = 110.574
KM_PER_DEG_LON_AT_EQUATOR = 111.320
FIT_TOLERANCE_KM = 1e-9


def _circle_from_diameter(a, b):
    """Return (center, radius) of the circle with segment ab as diameter."""
    center = ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
    return center, _dist(center, a)


def _circumcircle(a, b, c):
    """Return (center, radius) through a, b, c, or None if collinear."""
    ax, ay = a
    bx, by = b
    cx, cy = c
    d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
    if d == 0:
        return None
    a2, b2, c2 = ax * ax + ay * ay, bx * bx + by * by, cx * cx + cy * cy
    center = ((a2 * (by - cy) + b2 * (cy - ay) + c2 * (ay - by)) / d,
              (a2 * (cx - bx) + b2 * (ax - cx) + c2 * (bx - ax)) / d)
    return center, _dist(center, a)


def _dist(p, q):
    return ((p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2) ** 0.5


def fair_midpoint(points):
    """
    Return the (lat, lon) that minimizes the longest distance from any of
    points, a non-empty list of (lat, lon): the center of their smallest
    enclosing circle.

    Why not the plain average? The average minimizes the *sum of squared*
    distances, so it gets pulled toward wherever most people are. With
    three friends downtown and one across town, the average lands near
    downtown and the lone friend has by far the longest trip. The center
    of the smallest enclosing circle depends only on the people farthest
    out, so nobody travels more than they must: here it sits halfway
    between the lone friend and the farthest downtown friend.

    Points are projected onto a flat km plane centered on their mean,
    which is accurate at city scale (it ignores the antimeridian). The
    circle is found exactly by brute force: the smallest circle through
    some pair (as a diameter) or triple of points that contains them all.
    That is O(n^4), fine for a group of friends.
    """
    unique = list(dict.fromkeys((float(lat), float(lon))
                                for lat, lon in points))
    if len(unique) == 1:
        return unique[0]

    mean_lat = sum(lat for lat, _ in unique) / len(unique)
    mean_lon = sum(lon for _, lon in unique) / len(unique)
    km_per_deg_lon = KM_PER_DEG_LON_AT_EQUATOR * cos(radians(mean_lat))
    # Centering on the mean keeps coordinates small, so rounding stays
    # far below FIT_TOLERANCE_KM.
    plane = [((lon - mean_lon) * km_per_deg_lon,
              (lat - mean_lat) * KM_PER_DEG_LAT) for lat, lon in unique]

    candidates = [_circle_from_diameter(a, b)
                  for a, b in combinations(plane, 2)]
    candidates += filter(None, (_circumcircle(a, b, c)
                                for a, b, c in combinations(plane, 3)))
    best = None
    for center, radius in candidates:
        if best is not None and radius >= best[1]:
            continue
        if all(_dist(center, p) <= radius + FIT_TOLERANCE_KM
               for p in plane):
            best = (center, radius)

    (x, y), _ = best
    return mean_lat + y / KM_PER_DEG_LAT, mean_lon + x / km_per_deg_lon


def _member_group(group_id):
    """
    Return the live group group_id if the caller is a member, else None.
    Bad ids, non-members and expired groups all look the same.
    """
    try:
        obj_id = ObjectId(group_id)
    except (InvalidId, TypeError):
        return None
    group = dbc.read_one(
        GROUPS_COLLECT, {'_id': obj_id, 'members': g.current_user})
    return group and _live(group)


def member_points(group):
    """
    Return {user: (lat, lon)}: the latest shared location of each current
    member of group. People who left the group are ignored.
    """
    members = set(group['members'])
    # Keyed by user, last entry wins, in case two PUTs interleaved.
    by_user = {}
    for entry in group.get('locations', []):
        if entry.get('user') in members:
            lon, lat = entry['location']['coordinates']
            by_user[entry['user']] = (lat, lon)
    return by_user


def _parse_location(data):
    """
    Validate {lat, lon} from a JSON body.
    Returns ((lat, lon), None) on success, or (None, error_message).
    """
    if not isinstance(data, dict):
        return None, 'JSON object required'
    lat, lon = data.get('lat'), data.get('lon')
    if any(isinstance(v, bool) or not isinstance(v, (int, float))
           for v in (lat, lon)):
        return None, LAT_LON_BODY_NUMERIC_ERROR
    error = lat_lon_error(lat, lon)
    if error:
        return None, error
    return (lat, lon), None


@ns.route(LOCATION_EP)
@ns.param('group_id', 'The group id')
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class GroupLocation(Resource):
    method_decorators = [login_required]

    @ns.expect(LOCATION_BODY)
    @ns.response(200, 'Saved, as {location: {lat, lon}}')
    @ns.response(400, 'lat and lon are missing, not numbers or out of range')
    @ns.response(404, NOT_MEMBER)
    def put(self, group_id):
        """Share (or replace) your location with a group you are in."""
        group = _member_group(group_id)
        if not group:
            return {MESSAGE: GROUP_NOT_FOUND}, HTTPStatus.NOT_FOUND
        coords, error = _parse_location(request.get_json(silent=True))
        if error:
            return {MESSAGE: error}, HTTPStatus.BAD_REQUEST
        lat, lon = coords

        me = g.current_user
        # Mongo can't $pull and $push one field in a single update.
        filt = {'_id': ObjectId(group['_id'])}
        dbc.update_raw(GROUPS_COLLECT, filt,
                       {'$pull': {'locations': {'user': me}}})
        dbc.update_raw(GROUPS_COLLECT, filt, {'$push': {'locations': {
            'user': me, 'location': geo_point(lat, lon)}}})
        return {'location': {'lat': lat, 'lon': lon}}


@ns.route(MIDPOINT_EP)
@ns.param('group_id', 'The group id')
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class GroupMidpoint(Resource):
    method_decorators = [login_required]

    @ns.response(200, 'The midpoint, as {midpoint: {lat, lon}, located, '
                 'members, max_km}')
    @ns.response(404, f'{NOT_MEMBER}; or {NO_LOCATIONS.lower()}')
    def get(self, group_id):
        """
        Return the fair meeting point for members who shared a location:
        the spot that minimizes the longest distance anyone travels.
        """
        group = _member_group(group_id)
        if not group:
            return {MESSAGE: GROUP_NOT_FOUND}, HTTPStatus.NOT_FOUND
        by_user = member_points(group)
        if not by_user:
            return {MESSAGE: NO_LOCATIONS}, HTTPStatus.NOT_FOUND

        lat, lon = fair_midpoint(list(by_user.values()))
        lat, lon = round(lat, 6), round(lon, 6)
        max_km = max(haversine_km(lat, lon, p_lat, p_lon)
                     for p_lat, p_lon in by_user.values())
        return {
            'midpoint': {'lat': lat, 'lon': lon},
            'located': len(by_user),
            'members': len(group['members']),
            'max_km': round(max_km, 2),
        }


def _place_key(restaurant):
    """Identify a place: its name (ignoring case and spacing) + area."""
    neighborhood = restaurant.get('neighborhood') or {}
    return (collapse_whitespace(restaurant['name']).casefold(),
            neighborhood.get('code'))


def load_members(usernames):
    """Return {user: taste data} for each of usernames."""
    # Imported here, not at the top: server.similarity imports this
    # module at load time, so a top-level import would be circular.
    from server.similarity import taste_data

    return {user: taste_data(user) for user in usernames}


def recent_meals(usernames, now):
    """Meals any of usernames had in the last group_pick.RECENT_DAYS."""
    # Imported here: server.votes imports this module at load time.
    from server.group_pick import RECENT_DAYS
    from server.votes import MEALS_COLLECT

    return dbc.read(MEALS_COLLECT, filt={
        'members': {'$in': list(usernames)},
        'decided_at': {'$gte': now - timedelta(days=RECENT_DAYS)},
    }, projection={'group_id': 1, 'members': 1, 'cuisine': 1,
                   'decided_at': 1})


def midpoint_name(lat, lon):
    """The name of the neighborhood at lat, lon, or None."""
    found = find_neighborhood(lat, lon)
    return found and found.get('name')


def group_context(group, points):
    """
    Return (pick, members): the group's cuisine pick, with the name of
    the neighborhood at its fair midpoint when anyone is located, and
    every member's taste data.
    """
    from server.group_pick import group_pick, recent_days

    members = load_members(group['members'])
    now = _now()
    recent = recent_days(recent_meals(group['members'], now),
                         group['members'], now, group['_id'])
    pick = group_pick(members, recent)
    if pick is not None:
        midpoint = None
        if points:
            midpoint = midpoint_name(*fair_midpoint(list(points.values())))
        pick = {**pick, 'midpoint': midpoint}
    return pick, members


def _trip(points, lat, lon):
    """{avg_km, est_trip_min} from everyone in points to lat, lon."""
    avg_km = sum(haversine_km(p_lat, p_lon, lat, lon)
                 for p_lat, p_lon in points.values()) / len(points)
    return {'avg_km': round(avg_km, 2),
            'est_trip_min': round(avg_km / TRIP_KMH * 60)}


def _suggestion(entries, shown, lat, lon, points, members, pick_cuisine):
    """
    Combine every member's entry for one place into one suggestion, or
    None when a member's allergy rules out its cuisine. shown is the
    entry whose restaurant_id the suggestion carries: the same one the
    vote tally shows for the place (server.votes.representative).
    """
    from server.group_pick import place_score

    cuisine = next(filter(None, (normalize_cuisine(e.get('cuisine'))
                                 for e in entries)), None)
    own = {}
    for e in entries:
        if e.get('rating') is not None:
            own[e['user']] = max(e['rating'], own.get(e['user'], 0))
    scored = place_score(members, _place_key(entries[0]), cuisine, own,
                         pick_cuisine)
    if scored is None:
        return None
    group_score, estimated = scored

    ratings = [e['rating'] for e in entries if e.get('rating') is not None]
    rating = round(sum(ratings) / len(ratings), 2) if ratings else None
    distances = [
        haversine_km(lat, lon, *reversed(e['location']['coordinates']))
        for e in entries]
    # Trips are measured to the best-rated entry nearby (any entry when
    # none is rated).
    best = max(entries, key=lambda e: -1 if e.get('rating') is None
               else e['rating'])
    place_lon, place_lat = best['location']['coordinates']
    return {
        'restaurant_id': str(shown['_id']),
        'name': min((collapse_whitespace(e['name']) for e in entries),
                    key=name_order),
        'cuisine': cuisine,
        'group_score': round(group_score, 1),
        'estimated': estimated,
        'rating': rating,
        'saved_by': len({e['user'] for e in entries}),
        'distance_km': round(min(distances), 2),
        **_trip(points, place_lat, place_lon),
    }


def _suggestion_order(suggestion):
    return (-suggestion['group_score'], -suggestion['saved_by'],
            suggestion['distance_km'], name_order(suggestion['name']))


def catalog_suggestions(group, cuisine, lat, lon, radius_km, points, saved):
    """
    Up to CATALOG_LIMIT catalog venues of cuisine within radius_km of
    lat, lon, nearest first, leaving out every place in saved (all the
    members' entries). Of several branches that count as one place, shows
    the one in the vote tally, else the nearest.
    """
    # Imported here: server.votes imports this module at load time.
    from server.votes import group_tally

    filt = {
        'cuisine': cuisine,
        'location': {'$near': {'$geometry': geo_point(lat, lon),
                               '$maxDistance': radius_km * 1000}},
    }
    if saved:
        filt['_id'] = {'$nin': sorted({r['venue_id'] for r in saved
                                       if r.get('venue_id')})}
        # name_key is the name part of _place_key.
        filt['$nor'] = [{'name_key': name, 'neighborhood.code': code}
                        for name, code in {_place_key(r) for r in saved}]
    found = {}
    for venue in dbc.read(VENUES_COLLECT, no_id=False, filt=filt,
                          limit=CATALOG_READ):
        found.setdefault(_place_key(venue), []).append(venue)
    voted = {o['venue']['_id'] for o in group_tally(group, saved)[1]
             if o['venue']}
    suggestions = []
    for branches in list(found.values())[:CATALOG_LIMIT]:
        venue = next((v for v in branches if v['_id'] in voted), branches[0])
        v_lon, v_lat = venue['location']['coordinates']
        suggestions.append({
            'venue_id': venue['_id'],
            'source': 'catalog',
            'name': venue['name'],
            'cuisine': venue['cuisine'],
            'address': venue.get('address'),
            'distance_km': round(haversine_km(lat, lon, v_lat, v_lon), 2),
            **_trip(points, v_lat, v_lon),
        })
    return suggestions


@ns.route(PICK_EP)
@ns.param('group_id', 'The group id')
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class GroupPick(Resource):
    method_decorators = [login_required]

    @ns.response(200, 'As {pick}: null when nobody has cuisine opinions, '
                 'else ' + PICK_DOC)
    @ns.response(404, NOT_MEMBER)
    def get(self, group_id):
        """
        The cuisine the group should go for, with a one-line why: the
        best fit for everyone's tastes, never one a member is allergic
        to, steering away from members' diets and from what the group
        ate in the last two weeks. Works before anyone shares a location.
        """
        group = _member_group(group_id)
        if not group:
            return {MESSAGE: GROUP_NOT_FOUND}, HTTPStatus.NOT_FOUND
        pick, _ = group_context(group, member_points(group))
        return {'pick': pick}


@ns.route(SUGGESTIONS_EP)
@ns.param('group_id', 'The group id')
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class GroupSuggestions(Resource):
    method_decorators = [login_required]

    @ns.param('radius_km', RADIUS_PARAM, type='number')
    @ns.param('limit', LIMIT_PARAM, type='integer')
    @ns.response(200, 'Suggestions, as {midpoint: {lat, lon}, radius_km, '
                 'pick, suggestions: [{restaurant_id, name, cuisine, '
                 'group_score, estimated, rating, saved_by, distance_km, '
                 'avg_km, est_trip_min}], catalog_suggestions: [{venue_id, '
                 'source, name, cuisine, address, distance_km, avg_km, '
                 'est_trip_min}]}; source is "catalog"; pick is null or '
                 + PICK_DOC)
    @ns.response(400, 'radius_km or limit is invalid')
    @ns.response(404, f'{NOT_MEMBER}; or {NO_LOCATIONS.lower()}')
    def get(self, group_id):
        """
        Suggest restaurants members saved near the group's fair midpoint, one
        per place, highest group score first. Each carries the same
        restaurant_id as the place's row in the vote tally. The score is 0.7 x
        the members' average plus 0.3 x the least happy member, each member
        scored by their ranking or rating, or predicted from the others' tastes
        (estimated counts those). Places in the picked cuisine get a small
        bonus; members' diets a heavy penalty; places a member is allergic to
        are left out. Optional radius_km (default 2) and limit (1-50, default
        10). When none of the suggestions is in the picked cuisine,
        catalog_suggestions has up to 3 places that are, from the shared
        catalog and saved by no member, nearest to the midpoint first;
        otherwise it is empty.
        """
        group = _member_group(group_id)
        if not group:
            return {MESSAGE: GROUP_NOT_FOUND}, HTTPStatus.NOT_FOUND
        points = member_points(group)
        if not points:
            return {MESSAGE: NO_LOCATIONS}, HTTPStatus.NOT_FOUND
        radius_km, error = _parse_radius_km()
        if error:
            return {MESSAGE: error}, HTTPStatus.BAD_REQUEST
        limit, error = parse_limit()
        if error:
            return {MESSAGE: error}, HTTPStatus.BAD_REQUEST

        lat, lon = fair_midpoint(list(points.values()))
        restaurants = dbc.read(RESTAURANTS_COLLECT, no_id=False, filt={
            'user': {'$in': group['members']},
            'location': {'$geoWithin': {'$centerSphere': [
                [lon, lat], radius_km / EARTH_RADIUS_KM]}},
        })
        places = {}
        for restaurant in restaurants:
            places.setdefault(_place_key(restaurant), []).append(restaurant)
        pick, members = group_context(group, points)
        pick_cuisine = pick and pick['cuisine']
        # Imported here: server.votes imports this module at load time.
        from server.votes import (member_restaurants,
                                  place_representatives, representative)
        # Over all the members' entries, as the tally does, so an entry
        # of the same place outside the radius still counts.
        saved = member_restaurants(group)
        shown = place_representatives(saved, group['host'])
        suggestions = sorted(
            filter(None, (_suggestion(
                entries,
                # Saved between the two reads: pick among these.
                shown.get(key) or representative(entries, group['host']),
                lat, lon, points, members, pick_cuisine)
                for key, entries in places.items())),
            key=_suggestion_order)[:limit]
        catalog = []
        # Judged on what is returned: a match past the limit isn't shown.
        if pick_cuisine and not any(s['cuisine'] == pick_cuisine
                                    for s in suggestions):
            catalog = catalog_suggestions(group, pick_cuisine, lat, lon,
                                          radius_km, points, saved)
        return {
            'midpoint': {'lat': round(lat, 6), 'lon': round(lon, 6)},
            'radius_km': radius_km,
            'pick': pick,
            'suggestions': suggestions,
            'catalog_suggestions': catalog,
        }
