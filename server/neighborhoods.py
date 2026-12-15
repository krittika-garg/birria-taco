"""
Neighborhood lookup and leaderboards, plus the lat/lon helpers other
features share.

Leaderboards rank by Bradley-Terry strength from everyone's "which was
better?" comparisons (method=bt, the default), or by a Bayesian average
of manual ratings (method=avg).
"""
from collections import Counter
from http import HTTPStatus
from math import isfinite
from time import monotonic

from bson import ObjectId
from bson.errors import InvalidId
from flask import request
from flask_restx import Namespace, Resource

import data.db_connect as dbc
from places.load import NEIGHBORHOOD, PLACES_COLLECT, geo_point
from server import bradley_terry as bt
from server import caches

ns = Namespace('neighborhoods', path='/')

MESSAGE = 'Message'
NEIGHBORHOODS_EP = '/neighborhoods'
NEIGHBORHOOD_AT_EP = '/neighborhoods/at'
LEADERBOARD_EP = '/neighborhoods/<string:code>/leaderboard'

NEIGHBORHOOD_NOT_FOUND = 'Neighborhood not found'

# Bayesian prior weight: each restaurant's score starts as if it had this
# many ratings at the neighborhood mean, so one rating can't top the board.
LEADERBOARD_PRIOR = 3
DEFAULT_LEADERBOARD_LIMIT = 10
MAX_LEADERBOARD_LIMIT = 50
LIMIT_ERROR = f'limit must be an integer from 1 to {MAX_LEADERBOARD_LIMIT}'

BT, AVG = 'bt', 'avg'
METHODS = (BT, AVG)
DEFAULT_METHOD = BT
METHOD_ERROR = 'method must be bt or avg'
COMPARISONS_COLLECT = 'comparisons'
# A place needs this many real comparisons to appear on a bt board.
MIN_COMPARISONS = 3
# The bt fit covers all of NYC (so the comparison graph stays connected)
# and is reused while no comparison is added, for up to this long.
BT_CACHE_SECONDS = 600
_bt_cache = {}

BOROUGHS = ('Bronx', 'Brooklyn', 'Manhattan', 'Queens', 'Staten Island')
BOROUGH_ERROR = 'borough must be one of: ' + ', '.join(BOROUGHS)

LAT_LON_NUMERIC_ERROR = 'Provide numeric lat and lon query parameters'
LAT_LON_BODY_NUMERIC_ERROR = 'lat and lon must be numbers'
LAT_LON_RANGE_ERROR = ('lat must be between -90 and 90; '
                       'lon must be between -180 and 180')


def lat_lon_error(lat, lon):
    """
    Return LAT_LON_RANGE_ERROR if lat or lon is non-finite or out of
    range, else None.
    """
    # Range first: isfinite() overflows on huge ints from a JSON body.
    if (
        not -90 <= lat <= 90
        or not -180 <= lon <= 180
        or not isfinite(lat)
        or not isfinite(lon)
    ):
        return LAT_LON_RANGE_ERROR
    return None


def parse_lat_lon():
    """
    Read lat and lon from the query string.
    Returns ((lat, lon), None) on success, or (None, error_message)
    on failure.
    """
    try:
        lat = float(request.args.get('lat', ''))
        lon = float(request.args.get('lon', ''))
    except (TypeError, ValueError):
        return None, LAT_LON_NUMERIC_ERROR

    error = lat_lon_error(lat, lon)
    if error:
        return None, error
    return (lat, lon), None


def parse_borough(text):
    """
    Return the canonical borough name for text, ignoring case and extra
    whitespace, or None if it isn't a borough.
    """
    wanted = ' '.join(text.split()).casefold()
    for borough in BOROUGHS:
        if borough.casefold() == wanted:
            return borough
    return None


def all_neighborhoods():
    """
    Every neighborhood without its boundary, sorted by name, from the
    RAM cache when it's fresh.
    """
    def load():
        return sorted(
            dbc.read(PLACES_COLLECT, filt={'type': NEIGHBORHOOD},
                     projection={'boundary': 0}),
            key=lambda hood: hood['name'])

    return caches.cached(caches.reference, 'neighborhoods', load,
                         caches.REFERENCE_TTL)


def find_neighborhood(lat, lon):
    """
    Return the neighborhood whose boundary contains lat, lon, without
    _id and boundary, or None if no neighborhood contains it.
    """
    neighborhood = dbc.read_one(PLACES_COLLECT, {
        'type': NEIGHBORHOOD,
        'boundary': {'$geoIntersects': {'$geometry': geo_point(lat, lon)}},
    })
    if neighborhood is None:
        return None
    neighborhood.pop('_id', None)
    neighborhood.pop('boundary', None)
    return neighborhood


def collapse_whitespace(text):
    """Strip text and collapse each run of whitespace to one space."""
    return ' '.join(text.split())


def name_order(name):
    """
    Sort key for names: case-insensitive first; among names that differ
    only in case, lowercase letters win ('Taqueria' before 'TAQUERIA').
    """
    return name.lower(), name.swapcase()


def leaderboard(entries, prior=LEADERBOARD_PRIOR):
    """
    Rank restaurants from a list of {'name', 'rating'} entries.

    Entries are grouped by name, ignoring case and whitespace. Each group
    gets a Bayesian average,
        score = (prior * m + sum_of_ratings) / (prior + count),
    where m is the mean of all ratings in entries. Each group is shown
    under its most common spelling, ties broken by name_order.

    Returns a list of {'name', 'score', 'average', 'ratings'} (ratings is
    the count), with score and average rounded to 2 decimals, sorted by
    score desc, then ratings desc, then name_order.
    """
    if not entries:
        return []
    groups = {}
    for entry in entries:
        spelling = collapse_whitespace(entry['name'])
        groups.setdefault(spelling.lower(), []).append(
            (spelling, entry['rating']))
    mean = sum(entry['rating'] for entry in entries) / len(entries)

    board = []
    for group in groups.values():
        name = _spelling(Counter(spelling for spelling, _ in group))
        total = sum(rating for _, rating in group)
        count = len(group)
        board.append({
            'name': name,
            'score': round((prior * mean + total) / (prior + count), 2),
            'average': round(total / count, 2),
            'ratings': count,
        })
    board.sort(key=lambda r: (-r['score'], -r['ratings'],
                              *name_order(r['name'])))
    return board


def _spelling(spellings):
    """The most common spelling in a Counter, ties broken by name_order."""
    return min(spellings, key=lambda s: (-spellings[s], *name_order(s)))


def _object_ids(ids):
    """ObjectIds for the valid ids among ids."""
    found = []
    for resid in ids:
        try:
            found.append(ObjectId(resid))
        except (InvalidId, TypeError):
            pass
    return found


def _fit_all():
    """
    Fit Bradley-Terry over every comparison in NYC. Returns {'strength':
    {key: p}, 'counts': {key: real comparisons}, 'names': {key: Counter
    of spellings}}, reusing the last fit while it is fresh and no
    comparison was added since.
    """
    # Imported here: server.meetup and server.restaurants import this
    # module at load time, so top-level imports would be circular.
    from server.meetup import _place_key
    from server.restaurants import RESTAURANTS_COLLECT

    comparisons = dbc.read(COMPARISONS_COLLECT, projection={
        'winner_id': 1, 'loser_id': 1, 'tie': 1, 'created_at': 1})
    signature = (len(comparisons),
                 max((c['created_at'] for c in comparisons), default=None))
    if (_bt_cache.get('signature') == signature
            and monotonic() - _bt_cache['at'] < BT_CACHE_SECONDS):
        return _bt_cache['fit']

    ids = {c[side] for c in comparisons
           for side in ('winner_id', 'loser_id')}
    restaurants = dbc.read(
        RESTAURANTS_COLLECT, no_id=False,
        filt={'_id': {'$in': _object_ids(ids)}},
        projection={'name': 1, 'neighborhood': 1}) if ids else []
    key_of, names = {}, {}
    for restaurant in restaurants:
        key = _place_key(restaurant)
        key_of[restaurant['_id']] = key
        names.setdefault(key, Counter())[
            collapse_whitespace(restaurant['name'])] += 1
    pairs, counts = bt.place_pairs(comparisons, key_of)
    fitted = {'strength': bt.fit(pairs), 'counts': counts, 'names': names}
    _bt_cache.update(signature=signature, at=monotonic(), fit=fitted)
    return fitted


def bt_leaderboard(code):
    """
    Rank the places in neighborhood code with at least MIN_COMPARISONS
    comparisons by Bradley-Terry score. Returns a list of {'name',
    'score', 'comparisons'}, sorted by score desc, then comparisons
    desc, then name_order.
    """
    fitted = _fit_all()
    board = [
        {'name': _spelling(fitted['names'][key]),
         'score': bt.score(fitted['strength'][key]),
         'comparisons': count}
        for key, count in fitted['counts'].items()
        if key[1] == code and count >= MIN_COMPARISONS]
    board.sort(key=lambda r: (-r['score'], -r['comparisons'],
                              *name_order(r['name'])))
    return board


def parse_method():
    """
    Return (method, None), or (None, METHOD_ERROR). method is None when
    the query string doesn't name one.
    """
    method = request.args.get('method')
    if method is not None and method not in METHODS:
        return None, METHOD_ERROR
    return method, None


def parse_limit():
    """
    Read limit from the query string, defaulting to
    DEFAULT_LEADERBOARD_LIMIT.
    Returns (limit, None) on success, or (None, LIMIT_ERROR) on failure.
    """
    raw = request.args.get('limit')
    if raw is None:
        return DEFAULT_LEADERBOARD_LIMIT, None
    try:
        limit = int(raw)
    except ValueError:
        return None, LIMIT_ERROR
    if not 1 <= limit <= MAX_LEADERBOARD_LIMIT:
        return None, LIMIT_ERROR
    return limit, None


LAT_PARAM = 'Latitude in decimal degrees, from -90 to 90'
LON_PARAM = 'Longitude in decimal degrees, from -180 to 180'
LIMIT_PARAM = (f'How many results, from 1 to {MAX_LEADERBOARD_LIMIT} '
               f'(default {DEFAULT_LEADERBOARD_LIMIT})')


@ns.route(NEIGHBORHOODS_EP)
class Neighborhoods(Resource):
    @ns.param('borough', 'Only this borough, ignoring case: '
              + ', '.join(BOROUGHS), type='string')
    @ns.response(200, 'Neighborhoods without boundaries, as '
                 '{neighborhoods: [...]}', headers=caches.X_CACHE_DOC)
    @ns.response(400, BOROUGH_ERROR)
    def get(self):
        """
        List NYC neighborhoods sorted by name, optionally in one borough.
        """
        borough = None
        if 'borough' in request.args:
            borough = parse_borough(request.args['borough'])
            if borough is None:
                return {MESSAGE: BOROUGH_ERROR}, HTTPStatus.BAD_REQUEST
        neighborhoods = all_neighborhoods()
        if borough is not None:
            neighborhoods = [hood for hood in neighborhoods
                             if hood.get('borough') == borough]
        return {'neighborhoods': neighborhoods}


@ns.route(NEIGHBORHOOD_AT_EP)
class NeighborhoodAt(Resource):
    @ns.param('lat', LAT_PARAM, type='number', required=True)
    @ns.param('lon', LON_PARAM, type='number', required=True)
    @ns.response(200, 'The neighborhood, as {neighborhood: {...}}')
    @ns.response(400, 'lat or lon is missing, not a number or out of range')
    @ns.response(404, 'No neighborhood found at that location')
    def get(self):
        """
        Return the neighborhood whose boundary contains lat, lon.
        """
        coords, error = parse_lat_lon()
        if error:
            return {MESSAGE: error}, HTTPStatus.BAD_REQUEST
        neighborhood = find_neighborhood(*coords)
        if neighborhood is None:
            return {
                MESSAGE: 'No neighborhood found at that location'
            }, HTTPStatus.NOT_FOUND
        return {'neighborhood': neighborhood}


@ns.route(LEADERBOARD_EP)
class NeighborhoodLeaderboard(Resource):
    @ns.param('code', 'Neighborhood code, e.g. MN17 (any case)')
    @ns.param('limit', LIMIT_PARAM, type='integer')
    @ns.param('method', 'bt: Bradley-Terry over everyone\'s comparisons; '
              'avg: Bayesian average of ratings. Without it, bt, falling '
              'back to avg when no place has 3 comparisons yet',
              type='string', enum=list(METHODS))
    @ns.response(200, 'The neighborhood and its ranked restaurants, as '
                 '{neighborhood: {...}, method, restaurants: [...]}; method '
                 'says which board this is. With bt each is {name, score, '
                 'comparisons}; with avg, {name, score, average, ratings}')
    @ns.response(400, f'{LIMIT_ERROR}; or {METHOD_ERROR}')
    @ns.response(404, NEIGHBORHOOD_NOT_FOUND)
    def get(self, code):
        """
        Return the best restaurants in one neighborhood, combining every
        user. method=bt scores each place 0-10 as its chance of beating
        an average place, fit from everyone's "which was better?"
        answers; places need 3 comparisons to appear. method=avg uses a
        Bayesian average of ratings. With no method, bt unless its board
        would be empty, then avg; the response's method says which.
        Optional limit (1-50, default 10).
        """
        # Imported here, not at the top: server.restaurants imports this
        # module at load time, so a top-level import would be circular.
        from server.restaurants import RESTAURANTS_COLLECT

        limit, error = parse_limit()
        if error:
            return {MESSAGE: error}, HTTPStatus.BAD_REQUEST
        method, error = parse_method()
        if error:
            return {MESSAGE: error}, HTTPStatus.BAD_REQUEST
        code = code.upper()
        neighborhood = dbc.read_one(
            PLACES_COLLECT, {'type': NEIGHBORHOOD, 'code': code})
        if neighborhood is None:
            return {MESSAGE: NEIGHBORHOOD_NOT_FOUND}, HTTPStatus.NOT_FOUND
        use_bt = (method or DEFAULT_METHOD) == BT
        board = bt_leaderboard(code) if use_bt else []
        # An empty bt board nobody asked for by name falls back to avg.
        if use_bt and (board or method == BT):
            method = BT
        else:
            method = AVG
            board = leaderboard(dbc.read(
                RESTAURANTS_COLLECT,
                filt={'neighborhood.code': code, 'rating': {'$ne': None}},
                projection={'name': 1, 'rating': 1}))
        return {
            'neighborhood': {
                'name': neighborhood['name'],
                'borough': neighborhood['borough'],
                'code': neighborhood['code'],
            },
            'method': method,
            'restaurants': board[:limit],
        }
