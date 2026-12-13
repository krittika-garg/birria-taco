"""
Taste profiles: which cuisines someone likes, and what they can't eat.

A profile's cuisine scores (0-10, the same scale as personal scores)
come from three places, strongest first:

1. Explicit overrides ("I love Thai"), which always win.
2. Rankings: the mean personal score of the places ranked in each
   cuisine, pulled toward the user's overall mean so one place can't
   define a cuisine.
3. The onboarding taste quiz, for people with few or no rankings.

Where rankings and the quiz both cover a cuisine they are blended, and
rankings count for more the more places someone has ranked. Like
personal scores, the blended vector is derived on read and never
stored, so it always matches the current list.

Diets and allergies are stored as given; the group pick decides what
they rule out.
"""
import json
import os
from datetime import datetime, timezone
from http import HTTPStatus

from flask import g, request
from flask_restx import Namespace, Resource, fields

import data.db_connect as dbc
from security.jwt_auth import login_required
from server.cuisines import CUISINES, normalize_cuisine
from server.docs import AUTH_UNAVAILABLE, UNAUTHORIZED
from server.rankings import _load_ranking, personal_scores
from server.restaurants import RESTAURANTS_COLLECT

ns = Namespace('taste', path='/')

MESSAGE = 'Message'
TASTE_QUIZ_EP = '/taste-quiz'
TASTE_PROFILE_EP = '/taste-profile'
TASTE_OVERRIDES_EP = '/taste-profile/overrides'
TASTE_RESTRICTIONS_EP = '/taste-profile/restrictions'
TASTE_COLLECT = 'taste_profiles'

DIETS = ('gluten_free', 'halal', 'kosher', 'vegan', 'vegetarian')
ALLERGIES = ('dairy', 'egg', 'fish', 'gluten', 'peanut', 'sesame',
             'shellfish', 'soy', 'tree_nut')
# What each explicit override means on the 0-10 scale.
LEVELS = {'love': 9.0, 'like': 7.0, 'meh': 4.0, 'avoid': 1.5}
NEUTRAL = 5.0
MIN_SCORE, MAX_SCORE = 0.0, 10.0
# Each cuisine's ranked mean starts as if it had this many places at the
# user's overall mean.
RANKING_PRIOR = 2
# Rankings get weight n / (n + QUIZ_TRUST) against the quiz, so after
# QUIZ_TRUST ranked places they count as much as the quiz does.
QUIZ_TRUST = 3

QUIZ_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                         'taste_quiz.json')

ANSWERS_ERROR = 'answers must be an object of {question_id: option_id}'
OVERRIDES_ERROR = ('overrides must be an object of {cuisine: level}, '
                   'level one of: ' + ', '.join(LEVELS))
RESTRICTIONS_ERROR = 'diet and allergies must be lists of text'

# These only document the request bodies in Swagger; the handlers validate.
QUIZ_ANSWERS_BODY = ns.model('TasteQuizAnswers', {
    'answers': fields.Raw(
        required=True,
        description='{question_id: option_id}, one for every question'),
})
OVERRIDES_BODY = ns.model('TasteOverrides', {
    'overrides': fields.Raw(
        required=True,
        description='{cuisine: level}, level one of: '
        + ', '.join(LEVELS) + '. Replaces all overrides; {} clears them'),
})
RESTRICTIONS_BODY = ns.model('TasteRestrictions', {
    'diet': fields.List(fields.String(enum=list(DIETS))),
    'allergies': fields.List(fields.String(enum=list(ALLERGIES))),
})
PROFILE_DOC = ('{profile: {cuisines: [{cuisine, score, source, ranked}], '
               'mean, ranked, quiz, overrides, restrictions}}')


def load_quiz(path=QUIZ_PATH):
    """Read the taste quiz questions from JSON."""
    with open(path, encoding='utf-8') as quiz_file:
        return json.load(quiz_file)


QUIZ = load_quiz()


def public_quiz(quiz=QUIZ):
    """The quiz as the client sees it: no scoring weights."""
    return {
        'version': quiz['version'],
        'questions': [{
            'id': question['id'],
            'text': question['text'],
            'options': [{'id': option['id'], 'text': option['text']}
                        for option in question['options']],
        } for question in quiz['questions']],
    }


def _clamp(score):
    return min(MAX_SCORE, max(MIN_SCORE, score))


def quiz_result(answers, quiz=QUIZ):
    """
    Score quiz answers, {question_id: option_id} for every question.

    Each option nudges some cuisines up or down from NEUTRAL and moves
    the personality axes. The type is one letter per axis: the first
    letter when the axis total is zero or more, else the second.

    Returns ({type, words, vector}, None), or (None, error_message).
    """
    if not isinstance(answers, dict):
        return None, ANSWERS_ERROR
    questions = {question['id']: question for question in quiz['questions']}
    unknown = sorted(set(answers) - set(questions))
    if unknown:
        return None, 'Unknown questions: ' + ', '.join(unknown)
    missing = [qid for qid in questions if qid not in answers]
    if missing:
        return None, 'Unanswered questions: ' + ', '.join(missing)

    axes = {axis['id']: 0 for axis in quiz['axes']}
    deltas = {}
    for qid, question in questions.items():
        options = {option['id']: option for option in question['options']}
        option = options.get(answers[qid])
        if option is None:
            return None, f'Unknown option for {qid}'
        for axis, delta in option['axes'].items():
            axes[axis] += delta
        for cuisine, delta in option['cuisines'].items():
            deltas[cuisine] = deltas.get(cuisine, 0) + delta

    letters, words = [], []
    for axis in quiz['axes']:
        side = 0 if axes[axis['id']] >= 0 else 1
        letters.append(axis['letters'][side])
        words.append(axis['words'][side])
    vector = {cuisine: _clamp(NEUTRAL + delta)
              for cuisine, delta in sorted(deltas.items()) if delta}
    return {'type': ''.join(letters), 'words': words, 'vector': vector}, None


def derive_from_rankings(scores, cuisine_of, prior=RANKING_PRIOR):
    """
    Turn personal scores into cuisine preferences.

    scores maps restaurant_id to a 0-10 personal score; cuisine_of maps
    restaurant_id to a canonical cuisine or None. Each cuisine gets
        (prior * mean + sum of its scores) / (prior + its count),
    where mean is over every ranked place, cuisine known or not.

    Returns (mean, {cuisine: (score, count)}); mean is None when nothing
    is ranked.
    """
    if not scores:
        return None, {}
    mean = sum(scores.values()) / len(scores)
    by_cuisine = {}
    for resid, score in scores.items():
        cuisine = cuisine_of.get(resid)
        if cuisine:
            by_cuisine.setdefault(cuisine, []).append(score)
    return mean, {
        cuisine: ((prior * mean + sum(found)) / (prior + len(found)),
                  len(found))
        for cuisine, found in by_cuisine.items()}


def blend(ranked, derived, quiz_vector, overrides, trust=QUIZ_TRUST):
    """
    Combine the three sources into {cuisine: {score, source, ranked}}.

    ranked is how many places the user has ranked in all; derived is
    {cuisine: (score, count)} from derive_from_rankings; quiz_vector is
    {cuisine: score}; overrides is {cuisine: level}. Cuisines no source
    covers are left out: unknown, not neutral.
    """
    weight = ranked / (ranked + trust)
    preferences = {}
    for cuisine in CUISINES:
        count = derived[cuisine][1] if cuisine in derived else 0
        if cuisine in overrides:
            score, source = LEVELS[overrides[cuisine]], 'override'
        elif cuisine in derived and cuisine in quiz_vector:
            score = (weight * derived[cuisine][0]
                     + (1 - weight) * quiz_vector[cuisine])
            source = 'blend'
        elif cuisine in derived:
            score, source = derived[cuisine][0], 'rankings'
        elif cuisine in quiz_vector:
            score, source = quiz_vector[cuisine], 'quiz'
        else:
            continue
        preferences[cuisine] = {
            'score': round(score, 1), 'source': source, 'ranked': count}
    return preferences


def _iso(when):
    # Mongo hands datetimes back without a timezone; they are UTC.
    return when.replace(tzinfo=timezone.utc).isoformat()


def build_profile(doc, ordered, cuisine_of):
    """
    Assemble a profile from the stored taste_profiles doc (or None), the
    user's ranked list and {restaurant_id: canonical cuisine}.
    """
    doc = doc or {}
    scores = personal_scores(ordered)
    mean, derived = derive_from_rankings(scores, cuisine_of)
    quiz = doc.get('quiz')
    preferences = blend(len(scores), derived,
                        quiz['vector'] if quiz else {},
                        doc.get('overrides', {}))
    restrictions = doc.get('restrictions', {})
    return {
        'cuisines': sorted(
            ({'cuisine': cuisine, **pref}
             for cuisine, pref in preferences.items()),
            key=lambda pref: (-pref['score'], pref['cuisine'])),
        'mean': None if mean is None else round(mean, 1),
        'ranked': len(scores),
        'quiz': quiz and {'type': quiz['type'], 'words': quiz['words'],
                          'taken_at': _iso(quiz['taken_at'])},
        'overrides': doc.get('overrides', {}),
        'restrictions': {
            'diet': restrictions.get('diet', []),
            'allergies': restrictions.get('allergies', []),
        },
    }


def profile_for(username):
    """Load everything a profile needs for username and build it."""
    doc = dbc.read_one(TASTE_COLLECT, {'_id': username})
    ordered, _ = _load_ranking(username)
    restaurants = dbc.read(RESTAURANTS_COLLECT, no_id=False,
                           filt={'user': username},
                           projection={'cuisine': 1})
    cuisine_of = {r['_id']: normalize_cuisine(r.get('cuisine'))
                  for r in restaurants}
    return build_profile(doc, ordered, cuisine_of)


def parse_overrides(data):
    """
    Validate {overrides: {cuisine: level}}; cuisines may be any spelling
    normalize_cuisine knows. Returns ({canonical: level}, None) or
    (None, error_message).
    """
    overrides = data.get('overrides') if isinstance(data, dict) else None
    if not isinstance(overrides, dict):
        return None, OVERRIDES_ERROR
    parsed = {}
    for text, level in overrides.items():
        cuisine = normalize_cuisine(text)
        if cuisine is None:
            return None, f'Unknown cuisine: {text}'
        if level not in LEVELS:
            return None, OVERRIDES_ERROR
        parsed[cuisine] = level
    return dict(sorted(parsed.items())), None


def _parse_choices(values, allowed, field):
    if not isinstance(values, list) or not all(
            isinstance(v, str) for v in values):
        return None, RESTRICTIONS_ERROR
    chosen = {v.strip().casefold() for v in values}
    unknown = sorted(chosen - set(allowed))
    if unknown:
        return None, (f'Unknown {field}: ' + ', '.join(unknown)
                      + '. Allowed: ' + ', '.join(allowed))
    return sorted(chosen), None


def parse_restrictions(data):
    """
    Validate {diet: [...], allergies: [...]}; a missing list means none.
    Returns ({diet, allergies}, None) or (None, error_message).
    """
    if not isinstance(data, dict):
        return None, 'JSON object required'
    diet, error = _parse_choices(data.get('diet', []), DIETS, 'diet')
    if error:
        return None, error
    allergies, error = _parse_choices(
        data.get('allergies', []), ALLERGIES, 'allergies')
    if error:
        return None, error
    return {'diet': diet, 'allergies': allergies}, None


def _save(fields_to_set):
    dbc.upsert(TASTE_COLLECT, {'_id': g.current_user},
               {**fields_to_set, 'updated_at': datetime.now(timezone.utc)})


@ns.route(TASTE_QUIZ_EP)
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class TasteQuiz(Resource):
    method_decorators = [login_required]

    @ns.response(200, 'The quiz, as {version, questions: [{id, text, '
                 'options: [{id, text}]}]}')
    def get(self):
        """Return the onboarding taste quiz questions."""
        return public_quiz()

    @ns.expect(QUIZ_ANSWERS_BODY)
    @ns.response(200, 'Saved, as {result: {type, words, vector}, '
                 'profile: {...}}')
    @ns.response(400, 'Answers are missing, unknown or not an object')
    def post(self):
        """
        Score your quiz answers from JSON {answers: {question_id:
        option_id}} and save them as your starting profile. Taking the
        quiz again replaces your earlier answers.
        """
        data = request.get_json(silent=True)
        answers = data.get('answers') if isinstance(data, dict) else None
        result, error = quiz_result(answers)
        if error:
            return {MESSAGE: error}, HTTPStatus.BAD_REQUEST
        _save({'quiz': {
            'version': QUIZ['version'], 'answers': answers,
            'type': result['type'], 'words': result['words'],
            'vector': result['vector'],
            'taken_at': datetime.now(timezone.utc)}})
        return {'result': result, 'profile': profile_for(g.current_user)}


@ns.route(TASTE_PROFILE_EP)
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class TasteProfile(Resource):
    method_decorators = [login_required]

    @ns.response(200, PROFILE_DOC)
    def get(self):
        """
        Return your taste profile: cuisine scores (best first, each with
        the source it came from), your quiz type, overrides, diet and
        allergies.
        """
        return {'profile': profile_for(g.current_user)}


@ns.route(TASTE_OVERRIDES_EP)
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class TasteOverrides(Resource):
    method_decorators = [login_required]

    @ns.expect(OVERRIDES_BODY)
    @ns.response(200, 'Saved; ' + PROFILE_DOC)
    @ns.response(400, 'Unknown cuisine or level, or not an object')
    def put(self):
        """
        Replace your explicit cuisine overrides from JSON {overrides:
        {cuisine: love|like|meh|avoid}}. Overrides beat rankings and
        the quiz.
        """
        overrides, error = parse_overrides(request.get_json(silent=True))
        if error:
            return {MESSAGE: error}, HTTPStatus.BAD_REQUEST
        _save({'overrides': overrides})
        return {'profile': profile_for(g.current_user)}


@ns.route(TASTE_RESTRICTIONS_EP)
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class TasteRestrictions(Resource):
    method_decorators = [login_required]

    @ns.expect(RESTRICTIONS_BODY)
    @ns.response(200, 'Saved; ' + PROFILE_DOC)
    @ns.response(400, 'Unknown diet or allergy, or not lists of text')
    def put(self):
        """
        Replace your diet and allergies from JSON {diet: [...],
        allergies: [...]}. A missing list means none.
        """
        restrictions, error = parse_restrictions(
            request.get_json(silent=True))
        if error:
            return {MESSAGE: error}, HTTPStatus.BAD_REQUEST
        _save({'restrictions': restrictions})
        return {'profile': profile_for(g.current_user)}
