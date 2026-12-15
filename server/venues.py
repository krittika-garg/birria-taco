"""
The shared restaurant catalog: NYC restaurants from the health
department's inspection results, loaded by places/load_venues.py.

Search it to find the restaurant you mean, then save it with
POST /restaurants {"venue_id": ...}, which copies the venue's name,
location, neighborhood and cuisine onto your entry.

Entries are matched across users by name and neighborhood
(server.meetup._place_key). A linked entry carries the venue's own name
and neighborhood, so it matches an unlinked entry with the same name in
the same neighborhood, and both count as one place in suggestions,
votes and leaderboards. Known limitation: by the same rule, two venues
with the same name in one neighborhood (two branches of a chain) also
count as one place there.
"""
import re
from http import HTTPStatus

from flask import request
from flask_restx import Namespace, Resource

import data.db_connect as dbc
from data import menus
from places.load import geo_point
from places.load_venues import VENUES_COLLECT, name_key
from security.jwt_auth import login_required
from server import caches
from server.docs import AUTH_UNAVAILABLE, UNAUTHORIZED
from server.neighborhoods import (
    LAT_PARAM, LIMIT_ERROR, LIMIT_PARAM, LON_PARAM, parse_lat_lon,
    parse_limit)
from server.states import haversine_km

ns = Namespace('venues', path='/')

MESSAGE = 'Message'
VENUES_EP = '/venues'
VENUE_EP = '/venues/<string:venue_id>'

VENUE_NOT_FOUND = 'Venue not found'
SEARCH_REQUIRED = 'Give q, lat and lon, or neighborhood'
LAT_LON_TOGETHER = 'lat and lon must be given together'


def find_venue(venue_id):
    """
    The venue with this id, from the RAM cache when it's fresh, or None.
    """
    return caches.cached(
        caches.venues, f'venue:{venue_id}',
        lambda: dbc.read_one(VENUES_COLLECT, {dbc.MONGO_ID: venue_id}),
        caches.VENUE_TTL)


def search_filter(query, point=None, code=None):
    """
    The venues filter for a name prefix (matched like name_key, so case
    and spacing don't matter), optionally nearest point (lat, lon)
    first, optionally in neighborhood code.
    """
    filt = {}
    prefix = name_key(query or '')
    if prefix:
        filt['name_key'] = {'$regex': '^' + re.escape(prefix)}
    if code:
        filt['neighborhood.code'] = code
    if point:
        lat, lon = point
        filt['location'] = {'$near': {'$geometry': geo_point(lat, lon)}}
    return filt


def add_distances(venues, point):
    """Set each venue's distance_km from point (lat, lon), to 0.01 km."""
    lat, lon = point
    for venue in venues:
        v_lon, v_lat = venue['location']['coordinates']
        venue['distance_km'] = round(haversine_km(lat, lon, v_lat, v_lon), 2)
    return venues


def by_name(venues):
    """Venues sorted by name_key, then name."""
    return sorted(venues, key=lambda v: (v['name_key'], v['name']))


def _parse_point():
    """
    Read the optional lat and lon. Returns ((lat, lon), None), (None,
    None) when neither is given, or (None, error).
    """
    if 'lat' not in request.args and 'lon' not in request.args:
        return None, None
    if 'lat' not in request.args or 'lon' not in request.args:
        return None, LAT_LON_TOGETHER
    return parse_lat_lon()


@ns.route(VENUES_EP)
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class Venues(Resource):
    method_decorators = [login_required]

    @ns.param('q', 'Name prefix, ignoring case and extra spaces',
              type='string')
    @ns.param('lat', LAT_PARAM + '; with lon, nearest first',
              type='number')
    @ns.param('lon', LON_PARAM + '; with lat, nearest first',
              type='number')
    @ns.param('neighborhood', 'Only this neighborhood code, e.g. MN0502',
              type='string')
    @ns.param('limit', LIMIT_PARAM, type='integer')
    @ns.response(200, 'Matching venues as {venues: [...]}: nearest first '
                 'with distance_km when lat and lon are given, else by '
                 'name')
    @ns.response(400, f'{SEARCH_REQUIRED}; or lat/lon is invalid or only '
                 f'one is given; or {LIMIT_ERROR}')
    def get(self):
        """
        Search the restaurant catalog by name prefix, near a point or in
        a neighborhood (at least one of them).
        """
        query = request.args.get('q', '')
        code = request.args.get('neighborhood', '').strip().upper()
        point, error = _parse_point()
        if error:
            return {MESSAGE: error}, HTTPStatus.BAD_REQUEST
        limit, error = parse_limit()
        if error:
            return {MESSAGE: error}, HTTPStatus.BAD_REQUEST
        if not (name_key(query) or point or code):
            return {MESSAGE: SEARCH_REQUIRED}, HTTPStatus.BAD_REQUEST

        filt = search_filter(query, point, code)
        if point:
            # $near already returns nearest first.
            venues = dbc.read(VENUES_COLLECT, no_id=False, filt=filt,
                              limit=limit)
            return {'venues': add_distances(venues, point)}
        venues = dbc.read(VENUES_COLLECT, no_id=False, filt=filt)
        return {'venues': by_name(venues)[:limit]}


@ns.route(VENUE_EP)
@ns.param('venue_id', 'The venue id, e.g. dohmh-40356018')
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class Venue(Resource):
    method_decorators = [login_required]

    @ns.response(200, 'The venue, as {venue: {...}}',
                 headers=caches.X_CACHE_DOC)
    @ns.response(404, VENUE_NOT_FOUND)
    def get(self, venue_id):
        """Return one venue from the restaurant catalog."""
        venue = find_venue(venue_id)
        if venue is None:
            return {MESSAGE: VENUE_NOT_FOUND}, HTTPStatus.NOT_FOUND
        return {'venue': venue}


@ns.route(VENUE_EP + '/menu')
@ns.param('venue_id', 'The catalog venue id')
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class Menu(Resource):
    method_decorators = [login_required]

    @ns.response(200, 'The latest menu sample or null if unavailable. '
                 'Includes source_url, checked_on (YYYY-MM-DD), and items '
                 'with section, name and optional USD price_cents. X-Cache '
                 'covers only the venue lookup; the menu is always read '
                 'from MongoDB.', headers=caches.X_CACHE_DOC)
    @ns.response(404, VENUE_NOT_FOUND)
    def get(self, venue_id):
        """Look up a menu for one location, independent of private saves."""
        if find_venue(venue_id) is None:
            return {MESSAGE: VENUE_NOT_FOUND}, HTTPStatus.NOT_FOUND
        return {'menu': dbc.read_one(
            menus.COLLECTION, {dbc.MONGO_ID: venue_id})}
