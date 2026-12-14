"""
Location notes: leave a short note at a place, and find the notes that
people you follow left near where you are standing.

Privacy rules
-------------
What is stored:
- notes: author, text, place_name, the note's location (GeoJSON), its
  neighborhood {name, code}, the optional restaurant_id, created_at and
  expires_at. A note left at a restaurant takes the restaurant's
  location, never the author's; otherwise the author chose the point.
- note_finds: reader, note_id and found_at, so a reader's finds can be
  counted (badges). A find has no location and no copy of the note.
- rate_limits: one counter per user per minute and per day, keyed
  "user:bucket:window". No location.

What is never stored: the coordinates sent to POST /notes/nearby. They
are used for one query and dropped. They travel in the JSON body, not
the query string, so web-server access logs (which record URLs) never
see them; this module logs nothing, and error messages never echo them.

Retention:
- notes expire 90 days after they are written (TTL index on
  expires_at), or when their author deletes them (a hard delete).
- finds stay after their note expires or is deleted: they say only that
  someone found something, and badges earned from them stay put.
- rate-limit counters expire when their window ends.

Why the limits:
- nearby lookups are limited to 10 a minute and 100 a day per user, and
  refused lookups count too. Without limits, someone could walk a grid
  of coordinates and triangulate exactly where a friend's notes are.
- results show only notes by people you follow (never your own), within
  150 m, at most 5, and the distance is rounded up to 50, 100 or 150 m,
  so a single answer reveals little more than "close by".
- GET /users/<name>/notes/count is visible only to that user and to
  their followers; anyone else gets the same 404 as for an unknown user.
"""
from datetime import datetime, timedelta, timezone
from http import HTTPStatus
from math import ceil

from bson import ObjectId
from bson.errors import InvalidId
from flask import g, request
from flask_restx import Namespace, Resource, fields

import data.db_connect as dbc
from places.load import geo_point
from security.auth import USERNAME, USERS
from security.jwt_auth import login_required
from server.docs import AUTH_UNAVAILABLE, UNAUTHORIZED
from server.follows import (
    FOLLOWEE, FOLLOWER, FOLLOWS_COLLECT, USER_NOT_FOUND, following_usernames)
from server.neighborhoods import (
    LAT_LON_BODY_NUMERIC_ERROR, find_neighborhood, lat_lon_error)
from server.restaurants import NOT_FOUND as RESTAURANT_NOT_FOUND
from server.restaurants import RESTAURANTS_COLLECT
from server.states import haversine_km

ns = Namespace('notes', path='/')

MESSAGE = 'Message'
NOTES_EP = '/notes'
NOTE_EP = '/notes/<string:note_id>'
NEARBY_EP = '/notes/nearby'
COUNT_EP = '/users/<string:username>/notes/count'

NOTES_COLLECT = 'notes'
FINDS_COLLECT = 'note_finds'
RATE_COLLECT = 'rate_limits'

# Field names PR 6 (badges) reads; keep them exactly.
AUTHOR = 'author'
CREATED_AT = 'created_at'
EXPIRES_AT = 'expires_at'
READER = 'reader'
NOTE_ID = 'note_id'
FOUND_AT = 'found_at'

MAX_TEXT = 280
MAX_PLACE_NAME = 80
NOTE_LIFETIME = timedelta(days=90)
RADIUS_M = 150
MAX_RESULTS = 5
DISTANCE_STEP_M = 50
MINUTE_LIMIT = 10
DAY_LIMIT = 100

JSON_REQUIRED = 'JSON object required'
TEXT_ERROR = f'text must be 1 to {MAX_TEXT} characters'
WHERE_ERROR = ('Give restaurant_id, or lat, lon and place_name, '
               'but not both')
RESTAURANT_ID_ERROR = 'restaurant_id must be text'
PLACE_NAME_ERROR = f'place_name must be 1 to {MAX_PLACE_NAME} characters'
NO_LOCATION = 'That restaurant has no location'
NOTE_NOT_FOUND = 'Note not found'
RATE_LIMITED = 'Too many nearby lookups; try again later'

NOTE_BODY = ns.model('NoteBody', {
    'text': fields.String(required=True,
                          description=f'1 to {MAX_TEXT} characters'),
    'restaurant_id': fields.String(
        description='A restaurant in your list; the note goes at its '
                    'location. Give this, or lat, lon and place_name'),
    'lat': fields.Float(description='Latitude of the note'),
    'lon': fields.Float(description='Longitude of the note'),
    'place_name': fields.String(
        description=f'1 to {MAX_PLACE_NAME} characters, with lat and lon'),
})

NEARBY_BODY = ns.model('NearbyBody', {
    'lat': fields.Float(required=True, description='Where you are; never '
                        'stored or logged'),
    'lon': fields.Float(required=True, description='Where you are; never '
                        'stored or logged'),
})


def _now():
    return datetime.now(timezone.utc)


def _iso(when):
    """ISO text for a datetime; Mongo hands them back naive, in UTC."""
    return when.replace(tzinfo=timezone.utc).isoformat()


def parse_coords(data):
    """
    Validate {lat, lon} in a JSON body. Returns ((lat, lon), None) or
    (None, error_message); messages never contain the values.
    """
    if not isinstance(data, dict):
        return None, JSON_REQUIRED
    lat, lon = data.get('lat'), data.get('lon')
    if any(isinstance(v, bool) or not isinstance(v, (int, float))
           for v in (lat, lon)):
        return None, LAT_LON_BODY_NUMERIC_ERROR
    error = lat_lon_error(lat, lon)
    if error:
        return None, error
    return (lat, lon), None


def parse_note_body(data):
    """
    Validate a new note's body. Returns (fields, None), where fields has
    text and either restaurant_id or lat, lon and place_name; or
    (None, error_message).
    """
    if not isinstance(data, dict):
        return None, JSON_REQUIRED
    text = data.get('text')
    if not isinstance(text, str) or not 1 <= len(text.strip()) <= MAX_TEXT:
        return None, TEXT_ERROR
    text = text.strip()
    at_restaurant = data.get('restaurant_id') is not None
    at_point = any(data.get(key) is not None
                   for key in ('lat', 'lon', 'place_name'))
    if at_restaurant == at_point:
        return None, WHERE_ERROR
    if at_restaurant:
        if not isinstance(data['restaurant_id'], str):
            return None, RESTAURANT_ID_ERROR
        return {'text': text, 'restaurant_id': data['restaurant_id']}, None
    coords, error = parse_coords(data)
    if error:
        return None, error
    place_name = data.get('place_name')
    if not isinstance(place_name, str):
        return None, PLACE_NAME_ERROR
    place_name = ' '.join(place_name.split())
    if not 1 <= len(place_name) <= MAX_PLACE_NAME:
        return None, PLACE_NAME_ERROR
    lat, lon = coords
    return {'text': text, 'lat': lat, 'lon': lon,
            'place_name': place_name}, None


def short_neighborhood(neighborhood):
    """{name, code} of a neighborhood doc, or None."""
    if not neighborhood:
        return None
    return {'name': neighborhood.get('name'),
            'code': neighborhood.get('code')}


def new_note(author, text, place_name, location, neighborhood, now,
             restaurant_id=None):
    """The document for a new note, expiring NOTE_LIFETIME after now."""
    return {
        AUTHOR: author,
        'text': text,
        'restaurant_id': restaurant_id,
        'place_name': place_name,
        'location': location,
        'neighborhood': neighborhood,
        CREATED_AT: now,
        EXPIRES_AT: now + NOTE_LIFETIME,
    }


def own_view(note):
    """A note as its author sees it after writing it."""
    return {
        'id': str(note['_id']),
        'text': note['text'],
        'restaurant_id': note['restaurant_id'],
        'place_name': note['place_name'],
        'neighborhood': note['neighborhood'],
        CREATED_AT: _iso(note[CREATED_AT]),
        EXPIRES_AT: _iso(note[EXPIRES_AT]),
    }


def distance_bucket(meters):
    """meters rounded up to the next DISTANCE_STEP_M, at most RADIUS_M."""
    steps = max(1, ceil(meters / DISTANCE_STEP_M))
    return min(steps * DISTANCE_STEP_M, RADIUS_M)


def found_view(note, distance_m):
    """A note as a reader finds it: no coordinates, a coarse distance."""
    return {
        'id': note['_id'],
        AUTHOR: note[AUTHOR],
        'text': note['text'],
        'place_name': note['place_name'],
        'neighborhood': note.get('neighborhood'),
        'distance_m': distance_m,
        CREATED_AT: _iso(note[CREATED_AT]),
    }


def nearest_notes(notes, lat, lon, me, limit=MAX_RESULTS,
                  radius_m=RADIUS_M):
    """
    The nearest notes to lat, lon within radius_m, nearest first, at
    most limit, leaving out my own, each as found_view.
    """
    found = []
    for note in notes:
        if note[AUTHOR] == me:
            continue
        note_lon, note_lat = note['location']['coordinates']
        meters = haversine_km(lat, lon, note_lat, note_lon) * 1000
        if meters <= radius_m:
            found.append((meters, note['_id'], note))
    found.sort(key=lambda item: item[:2])
    return [found_view(note, distance_bucket(meters))
            for meters, _, note in found[:limit]]


def rate_windows(user, now):
    """
    [(key, limit, window_end)] for user's minute and day counters at now.
    """
    minute = now.replace(second=0, microsecond=0)
    day = minute.replace(hour=0, minute=0)
    return [
        (f'{user}:min:{minute:%Y%m%d%H%M}', MINUTE_LIMIT,
         minute + timedelta(minutes=1)),
        (f'{user}:day:{day:%Y%m%d}', DAY_LIMIT, day + timedelta(days=1)),
    ]


def retry_after(counted, now):
    """
    Seconds until every exceeded window has ended, from [(count, limit,
    window_end)]; None when no limit is exceeded.
    """
    waits = [max(1, ceil((end - now).total_seconds()))
             for count, limit, end in counted if count > limit]
    return max(waits) if waits else None


def spend_lookup(user, now):
    """
    Count one nearby lookup against both of user's windows, refused or
    not, and return retry_after for the new counts.
    """
    counted = []
    for key, limit, end in rate_windows(user, now):
        dbc.update_raw(RATE_COLLECT, {'_id': key},
                       {'$inc': {'count': 1},
                        '$setOnInsert': {EXPIRES_AT: end}},
                       upsert=True)
        doc = dbc.read_one(RATE_COLLECT, {'_id': key})
        counted.append((doc['count'] if doc else 1, limit, end))
    return retry_after(counted, now)


def _object_id(text):
    try:
        return ObjectId(text)
    except (InvalidId, TypeError):
        return None


def _own_restaurant(restaurant_id, me):
    obj_id = _object_id(restaurant_id)
    if obj_id is None:
        return None
    return dbc.read_one(RESTAURANTS_COLLECT, {'_id': obj_id, 'user': me})


def _can_see_count(viewer, target):
    """True if viewer is target, or follows target, an existing user."""
    if viewer == target:
        return True
    follows = dbc.read_one(
        FOLLOWS_COLLECT, {FOLLOWER: viewer, FOLLOWEE: target})
    return (follows is not None
            and dbc.read_one(USERS, {USERNAME: target}) is not None)


@ns.route(NOTES_EP)
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class Notes(Resource):
    method_decorators = [login_required]

    @ns.expect(NOTE_BODY)
    @ns.response(201, 'Saved, as {note: {id, text, restaurant_id, '
                 'place_name, neighborhood, created_at, expires_at}}')
    @ns.response(400, 'The body is not a valid note, or the restaurant '
                 'has no location')
    @ns.response(404, RESTAURANT_NOT_FOUND)
    def post(self):
        """
        Leave a note (1-280 characters) at a restaurant in your list, or
        at lat, lon with a place_name. It expires after 90 days.
        """
        me = g.current_user
        body, error = parse_note_body(request.get_json(silent=True))
        if error:
            return {MESSAGE: error}, HTTPStatus.BAD_REQUEST
        now = _now()
        if 'restaurant_id' in body:
            restaurant = _own_restaurant(body['restaurant_id'], me)
            if restaurant is None:
                return {MESSAGE: RESTAURANT_NOT_FOUND}, HTTPStatus.NOT_FOUND
            if not restaurant.get('location'):
                return {MESSAGE: NO_LOCATION}, HTTPStatus.BAD_REQUEST
            note = new_note(
                me, body['text'], restaurant['name'],
                restaurant['location'],
                short_neighborhood(restaurant.get('neighborhood')), now,
                restaurant_id=body['restaurant_id'])
        else:
            lat, lon = body['lat'], body['lon']
            note = new_note(
                me, body['text'], body['place_name'], geo_point(lat, lon),
                short_neighborhood(find_neighborhood(lat, lon)), now)
        note['_id'] = dbc.create(NOTES_COLLECT, note).inserted_id
        return {'note': own_view(note)}, HTTPStatus.CREATED


@ns.route(NOTE_EP)
@ns.param('note_id', 'The note id')
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class Note(Resource):
    method_decorators = [login_required]

    @ns.response(200, 'Deleted')
    @ns.response(404, f'{NOTE_NOT_FOUND}, or it is not yours')
    def delete(self, note_id):
        """
        Delete one of your notes for good. Finds of it stay, since they
        hold no location.
        """
        obj_id = _object_id(note_id)
        if obj_id is None or not dbc.delete(
                NOTES_COLLECT, {'_id': obj_id, AUTHOR: g.current_user}):
            return {MESSAGE: NOTE_NOT_FOUND}, HTTPStatus.NOT_FOUND
        return {MESSAGE: 'Note deleted'}


@ns.route(NEARBY_EP)
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class NearbyNotes(Resource):
    method_decorators = [login_required]

    @ns.expect(NEARBY_BODY)
    @ns.response(200, 'Up to 5 notes by people you follow within 150 m, '
                 'nearest first, as {notes: [{id, author, text, '
                 'place_name, neighborhood, distance_m, created_at}]}; '
                 'distance_m is rounded up to 50, 100 or 150')
    @ns.response(400, 'lat and lon are missing, not numbers or out of range')
    @ns.response(429, f'More than {MINUTE_LIMIT} lookups this minute or '
                 f'{DAY_LIMIT} today; refused lookups count too. The '
                 'Retry-After header and retry_after give the seconds to '
                 'wait')
    def post(self):
        """
        Find notes left near you by people you follow, and record each
        as found. Your coordinates go in the body, so they never reach
        access logs, and they are never stored.
        """
        me = g.current_user
        now = _now()
        wait = spend_lookup(me, now)
        if wait:
            return ({MESSAGE: RATE_LIMITED, 'retry_after': wait},
                    HTTPStatus.TOO_MANY_REQUESTS, {'Retry-After': str(wait)})
        coords, error = parse_coords(request.get_json(silent=True))
        if error:
            return {MESSAGE: error}, HTTPStatus.BAD_REQUEST
        followees = [name for name in following_usernames(me) if name != me]
        if not followees:
            return {'notes': []}
        lat, lon = coords
        candidates = dbc.read(NOTES_COLLECT, no_id=False, filt={
            AUTHOR: {'$in': followees},
            EXPIRES_AT: {'$gt': now},
            'location': {'$nearSphere': {
                '$geometry': geo_point(lat, lon),
                '$maxDistance': RADIUS_M}},
        })
        found = nearest_notes(candidates, lat, lon, me)
        for note in found:
            # Upsert keeps the first found_at when a note is found again.
            dbc.update_raw(FINDS_COLLECT, {READER: me, NOTE_ID: note['id']},
                           {'$setOnInsert': {FOUND_AT: now}}, upsert=True)
        return {'notes': found}


@ns.route(COUNT_EP)
@ns.param('username', 'Whose notes to count')
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class NoteCount(Resource):
    method_decorators = [login_required]

    @ns.response(200, 'Live notes the user has left, as {username, notes}')
    @ns.response(404, f'{USER_NOT_FOUND}, or you neither are nor follow '
                 'them')
    def get(self, username):
        """
        Count a user's live (unexpired) notes. Only that user and their
        followers can see it; for anyone else it is 404.
        """
        if not _can_see_count(g.current_user, username):
            return {MESSAGE: USER_NOT_FOUND}, HTTPStatus.NOT_FOUND
        live = dbc.read(NOTES_COLLECT, filt={
            AUTHOR: username, EXPIRES_AT: {'$gt': _now()}},
            projection={'_id': 1})
        return {'username': username, 'notes': len(live)}
