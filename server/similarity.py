"""
Taste similarity between two users, and predicted scores for places you
haven't been to yet.

Similarity, from -1 (opposite tastes) to 1 (identical):

- When two people have ranked at least MIN_OVERLAP of the same places,
  it is Kendall's tau-b over their scores for those places, shrunk by
  n / (n + OVERLAP_SHRINK) so three shared places can't claim a perfect
  match.
- Otherwise it falls back to the correlation of their taste-profile
  cuisine scores, halved because cuisines say less than places do.
- With neither, it is 0.

A predicted score is your own mean plus the similarity-weighted average
of how far each similar person's score for the place sits above or below
their own mean. People who rate everything high (or low) don't skew it.
Without enough similar people who have been, it falls back to your
cuisine score from your taste profile.

Places are matched across users by name and neighborhood
(server.meetup._place_key) until there is a shared restaurant catalog.
"""
from http import HTTPStatus
from math import sqrt

from bson import ObjectId
from bson.errors import InvalidId
from flask import g, request
from flask_restx import Namespace, Resource

import data.db_connect as dbc
from security.auth import USERNAME, USERS
from security.jwt_auth import login_required
from server.cuisines import normalize_cuisine
from server.docs import AUTH_UNAVAILABLE, UNAUTHORIZED
from server.follows import FOLLOWEE, FOLLOWER, FOLLOWS_COLLECT, \
    following_usernames
from server.meetup import _place_key
from server.rankings import _load_ranking, personal_scores
from server.restaurants import RESTAURANTS_COLLECT
from server.taste import NEUTRAL, TASTE_COLLECT, build_profile

ns = Namespace('similarity', path='/')

MESSAGE = 'Message'
SIMILARITY_EP = '/users/<string:username>/similarity'
PREDICTED_SCORE_EP = '/predicted-score'

MIN_OVERLAP = 3          # shared places before tau is trusted
OVERLAP_SHRINK = 5       # tau * n / (n + OVERLAP_SHRINK)
MIN_SHARED_CUISINES = 3  # shared cuisines before the fallback is trusted
CUISINE_WEIGHT = 0.5     # cuisine similarity counts half
MAX_NEIGHBORS = 10       # most similar people a prediction uses
MIN_NEIGHBORS = 2        # fewer, and the prediction falls back
MIN_WEIGHT = 0.5         # total similarity needed, likewise
MAX_CANDIDATES = 50      # people considered for one prediction
MIN_SCORE, MAX_SCORE = 0.0, 10.0

USER_NOT_FOUND = 'User not found'
NOT_FOLLOWING = 'Only for people you follow'
SELF_ERROR = 'Compare yourself with someone else'
RESTAURANT_ID_REQUIRED = 'restaurant_id required'
RESTAURANT_NOT_FOUND = ('Restaurant not found in your list or the lists '
                        'of people you follow')


def kendall_tau_b(xs, ys):
    """
    Kendall's tau-b of two equal-length score lists: (concordant -
    discordant) pairs, corrected for ties. Returns None when it is
    undefined: fewer than two items, or one list all tied.
    """
    concordant = discordant = ties_x = ties_y = 0
    n = len(xs)
    for i in range(n):
        for j in range(i + 1, n):
            dx, dy = xs[i] - xs[j], ys[i] - ys[j]
            if dx == 0 and dy == 0:
                ties_x += 1
                ties_y += 1
            elif dx == 0:
                ties_x += 1
            elif dy == 0:
                ties_y += 1
            elif (dx > 0) == (dy > 0):
                concordant += 1
            else:
                discordant += 1
    pairs = n * (n - 1) // 2
    denominator = sqrt((pairs - ties_x) * (pairs - ties_y))
    if denominator == 0:
        return None
    return (concordant - discordant) / denominator


def pearson(xs, ys):
    """Pearson correlation, or None when either list doesn't vary."""
    n = len(xs)
    if n < 2:
        return None
    mean_x, mean_y = sum(xs) / n, sum(ys) / n
    dxs = [x - mean_x for x in xs]
    dys = [y - mean_y for y in ys]
    spread = sqrt(sum(d * d for d in dxs) * sum(d * d for d in dys))
    if spread == 0:
        return None
    return sum(dx * dy for dx, dy in zip(dxs, dys)) / spread


def similarity(a, b):
    """
    Compare two users' taste data, as built by taste_data. Returns
    {score, method: tau|cuisine|none, overlap, shared_cuisines}.
    """
    shared = sorted(set(a['places']) & set(b['places']),
                    key=lambda key: (key[0], key[1] or ''))
    cuisines = sorted(set(a['cuisines']) & set(b['cuisines']))
    result = {'score': 0.0, 'method': 'none', 'overlap': len(shared),
              'shared_cuisines': len(cuisines)}
    if len(shared) >= MIN_OVERLAP:
        tau = kendall_tau_b([a['places'][k] for k in shared],
                            [b['places'][k] for k in shared])
        if tau is not None:
            n = len(shared)
            result.update(score=round(tau * n / (n + OVERLAP_SHRINK), 3),
                          method='tau')
            return result
    if len(cuisines) >= MIN_SHARED_CUISINES:
        corr = pearson([a['cuisines'][c] for c in cuisines],
                       [b['cuisines'][c] for c in cuisines])
        if corr is not None:
            result.update(score=round(corr * CUISINE_WEIGHT, 3),
                          method='cuisine')
    return result


def _clamp(score):
    return min(MAX_SCORE, max(MIN_SCORE, score))


def predict(target, candidates, place, cuisine):
    """
    Predict target's score for place (a place key) of cuisine (canonical
    or None). candidates is [(username, taste data)] of people whose
    opinions count. Returns {score, method: neighbors|cuisine|none,
    neighbors: [{user, similarity, their_score}]}.
    """
    neighbors = []
    for username, data in candidates:
        if place not in data['places'] or data['mean'] is None:
            continue
        sim = similarity(target, data)['score']
        if sim > 0:
            neighbors.append((sim, username, data))
    neighbors.sort(key=lambda n: (-n[0], n[1]))
    neighbors = neighbors[:MAX_NEIGHBORS]
    explained = [{'user': username, 'similarity': sim,
                  'their_score': data['places'][place]}
                 for sim, username, data in neighbors]

    weight = sum(sim for sim, _, _ in neighbors)
    if len(neighbors) >= MIN_NEIGHBORS and weight >= MIN_WEIGHT:
        base = target['mean']
        if base is None:
            base = target['cuisines'].get(cuisine, NEUTRAL)
        lift = sum(sim * (data['places'][place] - data['mean'])
                   for sim, _, data in neighbors) / weight
        return {'score': round(_clamp(base + lift), 1),
                'method': 'neighbors', 'neighbors': explained}
    if cuisine in target['cuisines']:
        return {'score': target['cuisines'][cuisine], 'method': 'cuisine',
                'neighbors': explained}
    return {'score': None, 'method': 'none', 'neighbors': explained}


def build_taste_data(ordered, restaurants, doc):
    """
    Combine a ranked list, the user's restaurant docs (with string _id)
    and their taste_profiles doc into {places: {place key: score},
    cuisines: {cuisine: score}, mean, restrictions: {diet, allergies}}.
    A place saved twice keeps its better score.
    """
    scores = personal_scores(ordered)
    places = {}
    for restaurant in restaurants:
        score = scores.get(restaurant['_id'])
        if score is not None:
            key = _place_key(restaurant)
            places[key] = max(score, places.get(key, score))
    cuisine_of = {r['_id']: normalize_cuisine(r.get('cuisine'))
                  for r in restaurants}
    profile = build_profile(doc, ordered, cuisine_of)
    return {
        'places': places,
        'cuisines': {p['cuisine']: p['score'] for p in profile['cuisines']},
        'mean': (sum(scores.values()) / len(scores)) if scores else None,
        'restrictions': profile['restrictions'],
    }


def taste_data(username):
    """Load and build username's taste data."""
    ordered, _ = _load_ranking(username)
    restaurants = dbc.read(
        RESTAURANTS_COLLECT, no_id=False, filt={'user': username},
        projection={'name': 1, 'neighborhood': 1, 'cuisine': 1})
    doc = dbc.read_one(TASTE_COLLECT, {'_id': username})
    return build_taste_data(ordered, restaurants, doc)


def _follows(me, other):
    """True if me follows other. Being followed by other doesn't count."""
    return dbc.read_one(
        FOLLOWS_COLLECT, {FOLLOWER: me, FOLLOWEE: other}) is not None


def _visible_restaurant(resid, me):
    """
    Return the restaurant resid if it is in my list or the list of
    someone I follow, else None.
    """
    try:
        obj_id = ObjectId(resid)
    except (InvalidId, TypeError):
        return None
    restaurant = dbc.read_one(RESTAURANTS_COLLECT, {'_id': obj_id})
    if restaurant is None:
        return None
    owner = restaurant.get('user')
    if owner != me and not _follows(me, owner):
        return None
    return restaurant


@ns.route(SIMILARITY_EP)
@ns.param('username', 'The user to compare yourself with')
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class Similarity(Resource):
    method_decorators = [login_required]

    @ns.response(200, 'As {user, similarity: {score, method, overlap, '
                 'shared_cuisines}}')
    @ns.response(400, SELF_ERROR)
    @ns.response(403, NOT_FOLLOWING)
    @ns.response(404, USER_NOT_FOUND)
    def get(self, username):
        """
        How similar your taste is to another user's, from -1 to 1: by
        the places you have both ranked, or by your cuisine scores when
        you share too few. Only for people you follow: someone following
        you doesn't let you compare with them.
        """
        me = g.current_user
        if username == me:
            return {MESSAGE: SELF_ERROR}, HTTPStatus.BAD_REQUEST
        if dbc.read_one(USERS, {USERNAME: username}) is None:
            return {MESSAGE: USER_NOT_FOUND}, HTTPStatus.NOT_FOUND
        if not _follows(me, username):
            return {MESSAGE: NOT_FOLLOWING}, HTTPStatus.FORBIDDEN
        return {'user': username,
                'similarity': similarity(taste_data(me),
                                         taste_data(username))}


@ns.route(PREDICTED_SCORE_EP)
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class PredictedScore(Resource):
    method_decorators = [login_required]

    @ns.param('restaurant_id', 'A restaurant in your list or the list of '
              'someone you follow', required=True)
    @ns.response(200, 'As {restaurant_id, name, prediction: {score, '
                 'method, neighbors: [{user, similarity, their_score}]}}')
    @ns.response(400, RESTAURANT_ID_REQUIRED)
    @ns.response(404, RESTAURANT_NOT_FOUND)
    def get(self):
        """
        Predict your 0-10 score for a place, from the people you follow
        whose taste is most like yours, with which of them drove it. If
        you have ranked the place already, returns your own score
        (method ranked). Falls back to your cuisine score (method
        cuisine), or null (method none).
        """
        resid = request.args.get('restaurant_id', '').strip()
        if not resid:
            return {MESSAGE: RESTAURANT_ID_REQUIRED}, HTTPStatus.BAD_REQUEST
        me = g.current_user
        restaurant = _visible_restaurant(resid, me)
        if restaurant is None:
            return {MESSAGE: RESTAURANT_NOT_FOUND}, HTTPStatus.NOT_FOUND

        place = _place_key(restaurant)
        mine = taste_data(me)
        if place in mine['places']:
            prediction = {'score': mine['places'][place],
                          'method': 'ranked', 'neighbors': []}
        else:
            candidates = [(user, taste_data(user)) for user in
                          following_usernames(me)[:MAX_CANDIDATES]]
            prediction = predict(mine, candidates, place,
                                 normalize_cuisine(restaurant.get('cuisine')))
        return {'restaurant_id': resid, 'name': restaurant['name'],
                'prediction': prediction}
