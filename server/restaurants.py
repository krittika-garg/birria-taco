"""
The logged-in user's personal restaurant list.

An entry may link to a venue in the shared catalog (server.venues) by
venue_id. Saving with a venue_id copies the venue's name, location,
neighborhood and cuisine; an update without one unlinks the entry.
"""
from http import HTTPStatus
from math import isfinite

from bson import ObjectId
from bson.errors import InvalidId
from flask import g, request
from flask_restx import Namespace, Resource, fields

import data.db_connect as dbc
from security.jwt_auth import login_required
from server.docs import AUTH_UNAVAILABLE, UNAUTHORIZED
from places.load import geo_point
from places.load_venues import VENUES_COLLECT
from server.neighborhoods import (
    LAT_LON_BODY_NUMERIC_ERROR, find_neighborhood, lat_lon_error,
    parse_lat_lon)
from server.states import haversine_km

ns = Namespace('restaurants', path='/')

MESSAGE = 'Message'
RESTAURANTS_EP = '/restaurants'
RESTAURANT_EP = '/restaurants/<string:resid>'
RESTAURANTS_NEARBY_EP = '/restaurants/nearby'
RESTAURANTS_COLLECT = 'restaurants'
STATUSES = ('visited', 'want_to_try')
STATUS_ERROR = 'status must be visited or want_to_try'

EARTH_RADIUS_KM = 6371
DEFAULT_RADIUS_KM = 2
MAX_RADIUS_KM = 50
RADIUS_ERROR = f'radius_km must be greater than 0 and at most {MAX_RADIUS_KM}'
RADIUS_PARAM = (f'Search radius in km, greater than 0 and at most '
                f'{MAX_RADIUS_KM} (default {DEFAULT_RADIUS_KM})')
NOT_FOUND = 'Restaurant not found in your list'
VENUE_ID_ERROR = 'venue_id must be the id of a venue'
# A venue is in NYC, so a linked entry's city defaults to this.
VENUE_CITY = 'New York'

# Documents the request body in Swagger; _parse_restaurant validates.
RESTAURANT_BODY = ns.model('RestaurantBody', {
    'name': fields.String(required=True, description='Nonblank name'),
    'city': fields.String(required=True, description='Nonblank city'),
    'cuisine': fields.String(description='Optional, default empty'),
    'notes': fields.String(description='Optional, default empty'),
    'status': fields.String(enum=list(STATUSES), default='visited'),
    'rating': fields.Float(
        min=0, max=10,
        description='0 to 10, or null; want_to_try entries have none'),
    'lat': fields.Float(description='Latitude; give lat and lon together'),
    'lon': fields.Float(description='Longitude; give lat and lon together'),
    'venue_id': fields.String(
        description='Optional id from GET /venues. Links the entry and '
                    'copies the venue\'s name, location, neighborhood and '
                    'cuisine (name may then be left out; city defaults '
                    f'to {VENUE_CITY}). On update, leaving it out unlinks '
                    'the entry.'),
})


def _parse_restaurant(data):
    """
    Validate and normalize restaurant fields from a JSON body.
    Returns (fields_dict, None) on success, or (None, error_message)
    on failure.
    """
    if not isinstance(data, dict):
        return None, 'JSON object required'
    restaurant = {}
    for field in ('name', 'city', 'cuisine', 'notes'):
        value = data.get(field, '')
        if not isinstance(value, str):
            return None, f'{field} must be text'
        value = value.strip()
        if field in ('name', 'city') and not value:
            return None, f'{field} required'
        restaurant[field] = value
    status = data.get('status', 'visited')
    if status not in STATUSES:
        return None, STATUS_ERROR
    restaurant['status'] = status
    rating = data.get('rating')
    if rating is not None and (
            isinstance(rating, bool) or not isinstance(rating, (int, float))
            or not 0 <= rating <= 10):
        return None, 'rating must be a number from 0 to 10'
    if status == 'want_to_try' and rating is not None:
        return None, 'want_to_try restaurants cannot have a rating'
    restaurant['rating'] = rating

    lat, lon = data.get('lat'), data.get('lon')
    if (lat is None) != (lon is None):
        return None, 'lat and lon must be given together'
    if lat is not None:
        if any(isinstance(v, bool) or not isinstance(v, (int, float))
               for v in (lat, lon)):
            return None, LAT_LON_BODY_NUMERIC_ERROR
        error = lat_lon_error(lat, lon)
        if error:
            return None, error
        restaurant['location'] = geo_point(lat, lon)
    return restaurant, None


def _tag_neighborhood(restaurant):
    """
    Set restaurant['neighborhood'] to the name, borough and code of the
    neighborhood containing its location, or None.
    """
    found = None
    if restaurant.get('location'):
        lon, lat = restaurant['location']['coordinates']
        found = find_neighborhood(lat, lon)
    restaurant['neighborhood'] = None if found is None else {
        key: found.get(key) for key in ('name', 'borough', 'code')}


def _venue_for(data):
    """
    Return (venue, None) for the body's venue_id, (None, None) when it
    has none, or (None, VENUE_ID_ERROR).
    """
    venue_id = data.get('venue_id') if isinstance(data, dict) else None
    if venue_id is None:
        return None, None
    if not isinstance(venue_id, str) or not venue_id.strip():
        return None, VENUE_ID_ERROR
    venue = dbc.read_one(VENUES_COLLECT, {'_id': venue_id.strip()})
    if venue is None:
        return None, VENUE_ID_ERROR
    return venue, None


def _restaurant_from_body(data):
    """
    Parse a POST or PUT body. With a venue_id, the venue's name wins
    and city defaults to VENUE_CITY. Returns (restaurant, venue or None,
    None), or (None, None, error_message).
    """
    venue, error = _venue_for(data)
    if error:
        return None, None, error
    if venue is not None:
        data = {'city': VENUE_CITY, **data, 'name': venue['name']}
    restaurant, error = _parse_restaurant(data)
    if error:
        return None, None, error
    return restaurant, venue, None


def _place(restaurant, venue):
    """
    Copy venue's location, neighborhood and cuisine (if it has one) onto
    restaurant and link it; without a venue, tag the neighborhood of the
    restaurant's own location.
    """
    if venue is None:
        _tag_neighborhood(restaurant)
        return
    restaurant['venue_id'] = venue['_id']
    restaurant['location'] = venue['location']
    restaurant['neighborhood'] = venue['neighborhood']
    if venue.get('cuisine'):
        restaurant['cuisine'] = venue['cuisine']


def _borough_of(restaurant):
    """Return the borough a restaurant was tagged with, or ''."""
    neighborhood = restaurant.get('neighborhood') or {}
    return neighborhood.get('borough') or ''


@ns.route(RESTAURANTS_EP)
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class Restaurants(Resource):
    method_decorators = [login_required]

    @ns.doc(params={
        'q': 'Case-insensitive text contained in the restaurant name',
        'cuisine': 'Case-insensitive exact cuisine',
        'borough': 'Case-insensitive exact borough',
        'min_rating': 'Minimum rating, from 0 to 10 (inclusive)',
        'status': 'visited or want_to_try; omitted returns both',
    })
    @ns.response(200, 'Your restaurants, best rated first, as '
                 '{restaurants: [...]}')
    @ns.response(400, 'status or min_rating is invalid')
    def get(self):
        """Return the logged-in user's saved restaurants."""
        query = request.args.get('q', '').strip().casefold()
        cuisine = request.args.get('cuisine', '').strip().casefold()
        borough = request.args.get('borough', '').strip().casefold()
        status = request.args.get('status')
        if status is not None and status not in STATUSES:
            return {MESSAGE: STATUS_ERROR}, HTTPStatus.BAD_REQUEST
        min_rating = None
        if 'min_rating' in request.args:
            error = {MESSAGE: 'min_rating must be a number from 0 to 10'}
            try:
                min_rating = float(request.args['min_rating'])
            except ValueError:
                return error, HTTPStatus.BAD_REQUEST
            if not isfinite(min_rating) or not 0 <= min_rating <= 10:
                return error, HTTPStatus.BAD_REQUEST
        username = g.current_user
        restaurants = dbc.read(
            RESTAURANTS_COLLECT, no_id=False, filt={'user': username})
        for restaurant in restaurants:
            restaurant.setdefault('status', 'visited')
        restaurants = [r for r in restaurants
                       if query in r.get('name', '').casefold()
                       and (status is None or r['status'] == status)
                       and (not cuisine or
                            cuisine == r.get('cuisine', '').casefold())
                       and (not borough or
                            borough == _borough_of(r).casefold())
                       and (min_rating is None or
                            (r.get('rating') is not None and
                             r['rating'] >= min_rating))]
        # Best-rated first; unrated entries last.
        restaurants.sort(key=lambda r: (r.get('rating') is None,
                                        -(r.get('rating') or 0)))
        return {'restaurants': restaurants}

    @ns.expect(RESTAURANT_BODY)
    @ns.response(201, 'Saved, as {restaurant: {...}}')
    @ns.response(400, 'The body is not a valid restaurant')
    def post(self):
        """
        Save a restaurant to the logged-in user's personal list. With a
        venue_id, its name, location, neighborhood and cuisine come from
        that venue in the shared catalog.
        """
        username = g.current_user
        restaurant, venue, error = _restaurant_from_body(
            request.get_json(silent=True))
        if error:
            return {MESSAGE: error}, HTTPStatus.BAD_REQUEST

        restaurant['user'] = username
        _place(restaurant, venue)
        result = dbc.create(RESTAURANTS_COLLECT, restaurant)
        restaurant['_id'] = str(result.inserted_id)
        return {'restaurant': restaurant}, HTTPStatus.CREATED


def _parse_radius_km():
    """
    Read the optional radius_km query parameter.
    Returns (radius_km, None) on success, or (None, error_message)
    on failure.
    """
    try:
        radius_km = float(request.args.get('radius_km', DEFAULT_RADIUS_KM))
    except (TypeError, ValueError):
        return None, RADIUS_ERROR
    if not isfinite(radius_km) or not 0 < radius_km <= MAX_RADIUS_KM:
        return None, RADIUS_ERROR
    return radius_km, None


@ns.route(RESTAURANTS_NEARBY_EP)
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class RestaurantsNearby(Resource):
    method_decorators = [login_required]

    @ns.param('lat', 'Latitude in decimal degrees, from -90 to 90',
              type='number', required=True)
    @ns.param('lon', 'Longitude in decimal degrees, from -180 to 180',
              type='number', required=True)
    @ns.param('radius_km', RADIUS_PARAM, type='number')
    @ns.response(200, 'Your restaurants in range, closest first, each '
                 'with distance_km, as {restaurants: [...]}')
    @ns.response(400, 'lat, lon or radius_km is missing or invalid')
    def get(self):
        """
        Return the logged-in user's saved restaurants within radius_km
        (default 2) of lat, lon, closest first.
        """
        coords, error = parse_lat_lon()
        if error:
            return {MESSAGE: error}, HTTPStatus.BAD_REQUEST
        radius_km, error = _parse_radius_km()
        if error:
            return {MESSAGE: error}, HTTPStatus.BAD_REQUEST
        lat, lon = coords

        restaurants = dbc.read(RESTAURANTS_COLLECT, no_id=False, filt={
            'user': g.current_user,
            'location': {'$geoWithin': {'$centerSphere': [
                [lon, lat], radius_km / EARTH_RADIUS_KM]}},
        })
        for restaurant in restaurants:
            res_lon, res_lat = restaurant['location']['coordinates']
            restaurant.setdefault('status', 'visited')
            restaurant['distance_km'] = round(
                haversine_km(lat, lon, res_lat, res_lon), 2)
        restaurants.sort(key=lambda r: r['distance_km'])
        return {'restaurants': restaurants}


@ns.route(RESTAURANT_EP)
@ns.param('resid', 'The restaurant id')
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class Restaurant(Resource):
    method_decorators = [login_required]

    @ns.response(200, 'The restaurant, as {restaurant: {...}}')
    @ns.response(404, NOT_FOUND)
    def get(self, resid):
        """Return one of the logged-in user's restaurants."""
        username = g.current_user
        try:
            obj_id = ObjectId(resid)
        except (InvalidId, TypeError):
            return {MESSAGE: 'Restaurant not found'}, HTTPStatus.NOT_FOUND

        restaurant = dbc.read_one(
            RESTAURANTS_COLLECT, {'_id': obj_id, 'user': username})
        if restaurant is None:
            return {MESSAGE: 'Restaurant not found'}, HTTPStatus.NOT_FOUND
        restaurant.setdefault('status', 'visited')
        return {'restaurant': restaurant}

    @ns.expect(RESTAURANT_BODY)
    @ns.response(200, 'Updated, as {restaurant: {...}}')
    @ns.response(400, 'The body is not a valid restaurant')
    @ns.response(404, NOT_FOUND)
    def put(self, resid):
        """
        Update one of the logged-in user's restaurants. A venue_id links
        it to that venue as on create; leaving venue_id out unlinks it.
        """
        username = g.current_user
        try:
            obj_id = ObjectId(resid)
        except (InvalidId, TypeError):
            return {MESSAGE: 'Restaurant not found'}, HTTPStatus.NOT_FOUND

        restaurant, venue, error = _restaurant_from_body(
            request.get_json(silent=True))
        if error:
            return {MESSAGE: error}, HTTPStatus.BAD_REQUEST

        # $set only touches given fields; clear any old location and
        # venue link.
        restaurant.setdefault('location', None)
        restaurant['venue_id'] = None
        _place(restaurant, venue)
        result = dbc.update(
            RESTAURANTS_COLLECT, {'_id': obj_id, 'user': username},
            restaurant)
        if result.matched_count == 0:
            return {MESSAGE: 'Restaurant not found'}, HTTPStatus.NOT_FOUND

        restaurant['_id'] = resid
        restaurant['user'] = username
        return {'restaurant': restaurant}

    @ns.response(200, 'Deleted; also removed from your ranking')
    @ns.response(404, NOT_FOUND)
    def delete(self, resid):
        """Delete one of the logged-in user's restaurants."""
        username = g.current_user
        try:
            obj_id = ObjectId(resid)
        except (InvalidId, TypeError):
            return {MESSAGE: 'Restaurant not found'}, HTTPStatus.NOT_FOUND

        deleted = dbc.delete(
            RESTAURANTS_COLLECT, {'_id': obj_id, 'user': username})
        if not deleted:
            return {MESSAGE: 'Restaurant not found'}, HTTPStatus.NOT_FOUND
        # Imported here, not at the top: server.rankings imports this
        # module at load time, so a top-level import would be circular.
        from server.rankings import forget_restaurant

        forget_restaurant(username, str(obj_id))
        return {MESSAGE: 'deleted'}
