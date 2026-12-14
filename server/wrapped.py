"""
Palate Wrapped: one user's year in food, read-only and only for
yourself. Nothing is stored; every field is derived on read from your
restaurants, your ranking and the meals you were part of.

A place belongs to the year it was ranked (ranked_at), or, if it was
never ranked, the year it was saved (its ObjectId's timestamp). Years
run in New York time (America/New_York), so a place ranked at 11pm on
Dec 31 in New York counts toward that year, not the next.
"""
from collections import Counter
from datetime import datetime, timezone
from http import HTTPStatus
from zoneinfo import ZoneInfo

from bson import ObjectId
from flask import g, request
from flask_restx import Namespace, Resource

import data.db_connect as dbc
from security.jwt_auth import login_required
from server.cuisines import normalize_cuisine
from server.docs import AUTH_UNAVAILABLE, UNAUTHORIZED
from server.rankings import _load_ranking, personal_scores
from server.restaurants import RESTAURANTS_COLLECT
from server.votes import MEALS_COLLECT

ns = Namespace('wrapped', path='/')

MESSAGE = 'Message'
WRAPPED_EP = '/users/<string:username>/wrapped'
# The same message as a missing user, so it doesn't reveal who exists.
USER_NOT_FOUND = 'User not found'
FIRST_YEAR = 2000
YEAR_ERROR = f'year must be an integer from {FIRST_YEAR} to this year'
# Years start and end at midnight here, not in UTC.
YEAR_TZ = ZoneInfo('America/New_York')


def _utc(when):
    """Mongo hands datetimes back without a timezone; they are UTC."""
    return when if when.tzinfo else when.replace(tzinfo=timezone.utc)


def place_year(restaurant, ranked_at):
    """
    The New York year a place counts toward: when ranked, else when
    saved.
    """
    if ranked_at is not None:
        return _utc(ranked_at).astimezone(YEAR_TZ).year
    saved = ObjectId(restaurant['_id']).generation_time
    return saved.astimezone(YEAR_TZ).year


def _most_common(counts):
    """(item, count) with the highest count, ties alphabetical; or
    (None, 0) when counts is empty."""
    if not counts:
        return None, 0
    item = min(counts, key=lambda k: (-counts[k], k.casefold(), k))
    return item, counts[item]


def build_wrapped(year, me, restaurants, ordered, meals):
    """
    Derive Wrapped for me in year from all of my restaurants (each with
    _id as a string), my ranked list ordered and the meals I was part of
    that year. Every field is null or 0 for an empty year.
    """
    ranked_at = {e['restaurant_id']: e.get('ranked_at') for e in ordered}
    mine = [r for r in restaurants
            if place_year(r, ranked_at.get(r['_id'])) == year]

    cuisine, cuisine_count = _most_common(Counter(filter(None, (
        normalize_cuisine(r.get('cuisine')) for r in mine))))
    turf, _ = _most_common(Counter(filter(None, (
        (r.get('neighborhood') or {}).get('name') for r in mine))))

    scores = personal_scores(ordered)
    ranked = sorted((r for r in mine if r['_id'] in scores),
                    key=lambda r: (-scores[r['_id']], r['name']))
    number_1 = ranked[0]['name'] if ranked else None
    beat = sum(scores[r['_id']] < scores[ranked[0]['_id']]
               for r in ranked[1:])

    eaten_with, _ = _most_common(Counter(
        member for meal in meals for member in set(meal['members'])
        if member != me))

    return {
        'year': year,
        'places': len(mine),
        'top_cuisine': cuisine,
        'top_cuisine_count': cuisine_count,
        'number_1': number_1,
        'beat': beat,
        'home_turf': turf,
        'eaten_with': eaten_with,
    }


def _this_year():
    return datetime.now(YEAR_TZ).year


def parse_year():
    """Return (year, None), or (None, YEAR_ERROR). Defaults to this year."""
    raw = request.args.get('year')
    if raw is None:
        return _this_year(), None
    try:
        year = int(raw)
    except ValueError:
        return None, YEAR_ERROR
    if not FIRST_YEAR <= year <= _this_year():
        return None, YEAR_ERROR
    return year, None


@ns.route(WRAPPED_EP)
@ns.param('username', 'Your own username')
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class Wrapped(Resource):
    method_decorators = [login_required]

    @ns.param('year', f'The year, from {FIRST_YEAR} to this year '
              '(default this year), in New York time', type='integer')
    @ns.response(200, 'Your year, as {year, places, top_cuisine, '
                 'top_cuisine_count, number_1, beat, home_turf, '
                 'eaten_with}; nulls and zeros for a year with nothing')
    @ns.response(400, YEAR_ERROR)
    @ns.response(404, USER_NOT_FOUND + ' (also for anyone but you)')
    def get(self, username):
        """
        Your Palate Wrapped for one year: how many places you added, your
        top cuisine and how many of them it was, your best-scored place
        and how many of that year's ranked places it beat, the
        neighborhood with the most of your places, and who you ate with
        most often. Only for yourself.
        """
        me = g.current_user
        if username != me:
            return {MESSAGE: USER_NOT_FOUND}, HTTPStatus.NOT_FOUND
        year, error = parse_year()
        if error:
            return {MESSAGE: error}, HTTPStatus.BAD_REQUEST
        restaurants = dbc.read(
            RESTAURANTS_COLLECT, no_id=False, filt={'user': me},
            projection={'name': 1, 'cuisine': 1, 'neighborhood': 1})
        ordered, _ = _load_ranking(me)
        start = datetime(year, 1, 1, tzinfo=YEAR_TZ)
        end = datetime(year + 1, 1, 1, tzinfo=YEAR_TZ)
        meals = dbc.read(MEALS_COLLECT, filt={
            'members': me, 'decided_at': {'$gte': start, '$lt': end}},
            projection={'members': 1})
        return build_wrapped(year, me, restaurants, ordered, meals)
