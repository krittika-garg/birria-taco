"""
State lookups: all states, one by abbreviation, and the nearest to a point.
"""
from http import HTTPStatus
from math import atan2, cos, radians, sin, sqrt

from flask_restx import Namespace, Resource

import data.db_connect as dbc
from server import caches
from server.neighborhoods import LAT_PARAM, LON_PARAM, parse_lat_lon

ns = Namespace('states', path='/')

MESSAGE = 'Message'
STATES_EP = '/states'
STATES_RESP = 'states'
STATES_COLLECT = 'states'


def all_states():
    """Every state, without _id, from the RAM cache when it's fresh."""
    return caches.cached(
        caches.reference, 'states',
        lambda: dbc.read(STATES_COLLECT), caches.REFERENCE_TTL)


def haversine_km(lat1, lon1, lat2, lon2):
    """Calculate distance between two coordinates in kilometers."""
    lat1, lon1, lat2, lon2 = map(
        radians, (lat1, lon1, lat2, lon2)
    )
    delta_lat = lat2 - lat1
    delta_lon = lon2 - lon1

    a = (
        sin(delta_lat / 2) ** 2
        + cos(lat1) * cos(lat2) * sin(delta_lon / 2) ** 2
    )
    a = max(0.0, min(1.0, a))
    return 6371.0 * 2 * atan2(sqrt(a), sqrt(1 - a))


@ns.route(STATES_EP)
class States(Resource):
    @ns.response(200, 'Every state, as {states: [...]}',
                 headers=caches.X_CACHE_DOC)
    def get(self):
        """
        Return all states loaded by states/load.py.
        """
        return {STATES_RESP: all_states()}


@ns.route('/states/<string:abbrev>')
class State(Resource):
    @ns.param('abbrev', 'Two-letter state abbreviation, any case, e.g. ny')
    @ns.response(200, 'The state, as {state: {...}}',
                 headers=caches.X_CACHE_DOC)
    @ns.response(404, 'State not found')
    def get(self, abbrev):
        """Return one state by its abbreviation."""
        wanted = abbrev.upper()
        state = next((state for state in all_states()
                      if state.get('Abbrev') == wanted), None)
        if state is None:
            return {MESSAGE: 'State not found'}, HTTPStatus.NOT_FOUND
        return {'state': state}


@ns.route('/states/nearest')
class NearestState(Resource):
    @ns.param('lat', LAT_PARAM, type='number', required=True)
    @ns.param('lon', LON_PARAM, type='number', required=True)
    @ns.response(200, 'The nearest state, as {state: {...}, distance_km}',
                 headers=caches.X_CACHE_DOC)
    @ns.response(400, 'lat or lon is missing, not a number or out of range')
    @ns.response(404, 'No state coordinates available')
    def get(self):
        """
        Return the nearest stored state coordinate
        to the supplied current location.
        """
        coords, error = parse_lat_lon()
        if error:
            return {MESSAGE: error}, HTTPStatus.BAD_REQUEST
        lat, lon = coords

        states = all_states()

        if not states:
            return {
                MESSAGE: 'No state coordinates available'
            }, HTTPStatus.NOT_FOUND

        nearest = min(
            states,
            key=lambda state: haversine_km(
                lat, lon, state['Latitude'], state['Longitude']
            ),
        )
        distance = haversine_km(
            lat, lon, nearest['Latitude'], nearest['Longitude']
        )

        return {
            'state': nearest,
            'distance_km': round(distance, 2),
        }
