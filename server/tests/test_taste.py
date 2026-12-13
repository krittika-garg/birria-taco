from datetime import datetime, timezone

import pytest
from bson import ObjectId

import data.db_connect as dbc
import server.taste as ts
from server.cuisines import CUISINES
from server.endpoints import app
from server.rankings import RANKINGS_COLLECT
from server.restaurants import RESTAURANTS_COLLECT

from security.tokens import create_access_token

TEST_JWT_SECRET = 'test-only-secret-key-at-least-32-characters'
# The first option of every question: a known, hand-checked result.
FIRST = {q['id']: q['options'][0]['id'] for q in ts.QUIZ['questions']}
TAKEN_AT = datetime(2026, 12, 1, 18, 30)


@pytest.fixture(autouse=True)
def jwt_config(monkeypatch):
    monkeypatch.setitem(app.config, 'JWT_SECRET_KEY', TEST_JWT_SECRET)


@pytest.fixture
def client():
    client = app.test_client()
    token = create_access_token('bob', TEST_JWT_SECRET)
    client.environ_base['HTTP_AUTHORIZATION'] = f'Bearer {token}'
    return client


@pytest.fixture
def db(monkeypatch):
    """In-memory {collection: [docs]} matching filters on equality."""
    store = {}

    def find(collection, filt):
        return [doc for doc in store.get(collection, [])
                if all(doc.get(k) == v for k, v in filt.items())]

    def read_one(collection, filt):
        docs = find(collection, filt)
        return {**docs[0], '_id': str(docs[0]['_id'])} if docs else None

    def read(collection, no_id=True, filt=None, projection=None):
        assert not no_id
        return [{**doc, '_id': str(doc['_id'])}
                for doc in find(collection, filt or {})]

    def upsert(collection, filt, fields):
        docs = find(collection, filt)
        if docs:
            docs[0].update(fields)
        else:
            store.setdefault(collection, []).append({**filt, **fields})

    monkeypatch.setattr(dbc, 'connect_db', lambda: None)
    monkeypatch.setattr(dbc, 'read_one', read_one)
    monkeypatch.setattr(dbc, 'read', read)
    monkeypatch.setattr(dbc, 'upsert', upsert)
    return store


def add_ranked(db, cuisines, user='bob'):
    """Save one liked, ranked restaurant per cuisine, best first."""
    ordered = []
    for cuisine in cuisines:
        obj_id = ObjectId()
        db.setdefault(RESTAURANTS_COLLECT, []).append(
            {'_id': obj_id, 'name': cuisine, 'user': user,
             'cuisine': cuisine})
        ordered.append({'restaurant_id': str(obj_id), 'bucket': 'liked'})
    db[RANKINGS_COLLECT] = [{'_id': user, 'version': 1,
                             'ordered': ordered}]


# --- the quiz data itself ---

def test_quiz_ids_are_unique():
    ids = [q['id'] for q in ts.QUIZ['questions']]
    assert len(ids) == len(set(ids))
    for question in ts.QUIZ['questions']:
        options = [o['id'] for o in question['options']]
        assert len(options) == len(set(options)) >= 2


def test_quiz_uses_only_known_cuisines_and_axes():
    axes = {axis['id'] for axis in ts.QUIZ['axes']}
    for question in ts.QUIZ['questions']:
        for option in question['options']:
            assert set(option['cuisines']) <= set(CUISINES)
            assert set(option['axes']) <= axes


def test_every_axis_has_two_sides():
    for axis in ts.QUIZ['axes']:
        assert len(axis['letters']) == len(axis['words']) == 2


def test_public_quiz_hides_weights():
    public = ts.public_quiz()
    assert public['version'] == ts.QUIZ['version']
    assert len(public['questions']) == len(ts.QUIZ['questions'])
    for question in public['questions']:
        assert set(question) == {'id', 'text', 'options'}
        for option in question['options']:
            assert set(option) == {'id', 'text'}


# --- scoring the quiz ---

def test_quiz_result_first_options():
    result, error = ts.quiz_result(FIRST)
    assert error is None
    # heat 4, novelty 2, setting 1 - 2 = -1, texture 3.
    assert result['type'] == 'SEDF'
    assert result['words'] == ['Spicy', 'Explorer', 'Sit-down', 'Fresh']
    vector = result['vector']
    assert vector['Mexican'] == 8.0  # truck +2, hot sauce +1
    assert vector['Korean'] == 8.0   # hot sauce +1, kimchi +2
    assert vector['Thai'] == 6.0
    assert 'Burgers' not in vector   # never touched


def test_quiz_result_dislikes_go_below_neutral():
    answers = {**FIRST, 'hot_sauce': 'help'}
    result, _ = ts.quiz_result(answers)
    assert result['vector']['Thai'] == 3.0
    # heat: truck +1, help -2, kimchi +1 = 0, and a tie takes 'S'.
    assert result['type'][0] == 'S'


def test_quiz_result_zero_axis_takes_first_letter():
    quiz = {'version': 1,
            'axes': [{'id': 'x', 'letters': ['A', 'B'],
                      'words': ['Ay', 'Bee']}],
            'questions': [{'id': 'q', 'text': '?', 'options': [
                {'id': 'o', 'text': 'o', 'axes': {'x': 0},
                 'cuisines': {}}]}]}
    result, _ = ts.quiz_result({'q': 'o'}, quiz)
    assert result == {'type': 'A', 'words': ['Ay'], 'vector': {}}


def test_quiz_result_clamps_and_drops_net_zero():
    quiz = {'version': 1, 'axes': [], 'questions': [
        {'id': 'a', 'text': '?', 'options': [{'id': 'o', 'text': 'o',
         'axes': {}, 'cuisines': {'Thai': 9, 'Greek': -9, 'Pizza': 1}}]},
        {'id': 'b', 'text': '?', 'options': [{'id': 'o', 'text': 'o',
         'axes': {}, 'cuisines': {'Pizza': -1}}]}]}
    result, _ = ts.quiz_result({'a': 'o', 'b': 'o'}, quiz)
    assert result['vector'] == {'Greek': 0.0, 'Thai': 10.0}


@pytest.mark.parametrize('answers, message', [
    (None, ts.ANSWERS_ERROR),
    (['friday'], ts.ANSWERS_ERROR),
    ({**FIRST, 'zodiac': 'leo'}, 'Unknown questions: zodiac'),
    ({k: v for k, v in FIRST.items() if k != 'menu'},
     'Unanswered questions: menu'),
    ({**FIRST, 'menu': 'nope'}, 'Unknown option for menu'),
])
def test_quiz_result_errors(answers, message):
    assert ts.quiz_result(answers) == (None, message)


# --- rankings and blending ---

def test_derive_from_rankings_empty():
    assert ts.derive_from_rankings({}, {}) == (None, {})


def test_derive_from_rankings_shrinks_toward_mean():
    scores = {'a': 8.0, 'b': 6.0, 'c': 2.0}
    cuisine_of = {'a': 'Mexican', 'b': 'Mexican', 'c': None}
    mean, derived = ts.derive_from_rankings(scores, cuisine_of)
    assert mean == pytest.approx(16 / 3)
    # (2 * 16/3 + 14) / 4; c has no cuisine but still counts in the mean.
    assert derived['Mexican'][0] == pytest.approx((32 / 3 + 14) / 4)
    assert derived['Mexican'][1] == 2
    assert set(derived) == {'Mexican'}


def test_blend_each_source():
    derived = {'Mexican': (6.0, 2), 'Thai': (8.0, 1), 'Greek': (5.0, 1)}
    quiz = {'Mexican': 8.0, 'Korean': 7.0, 'Greek': 2.0}
    prefs = ts.blend(3, derived, quiz, {'Greek': 'love'})
    assert prefs == {
        # 3 ranked, trust 3: rankings and quiz weigh half each.
        'Mexican': {'score': 7.0, 'source': 'blend', 'ranked': 2},
        'Thai': {'score': 8.0, 'source': 'rankings', 'ranked': 1},
        'Korean': {'score': 7.0, 'source': 'quiz', 'ranked': 0},
        'Greek': {'score': 9.0, 'source': 'override', 'ranked': 1},
    }


def test_blend_with_nothing_ranked_is_all_quiz():
    prefs = ts.blend(0, {}, {'Thai': 3.0}, {})
    assert prefs == {'Thai': {'score': 3.0, 'source': 'quiz', 'ranked': 0}}


def test_blend_trusts_rankings_more_as_they_grow():
    derived = {'Thai': (9.0, 30)}
    few = ts.blend(1, derived, {'Thai': 1.0}, {})['Thai']['score']
    many = ts.blend(30, derived, {'Thai': 1.0}, {})['Thai']['score']
    assert few < many < 9.0


def test_build_profile_empty():
    assert ts.build_profile(None, [], {}) == {
        'cuisines': [], 'mean': None, 'ranked': 0, 'quiz': None,
        'overrides': {},
        'restrictions': {'diet': [], 'allergies': []},
    }


def test_build_profile_sorts_and_reports_quiz():
    doc = {'quiz': {'type': 'SEDF', 'words': ['w'] * 4,
                    'vector': {'Thai': 6.0, 'Greek': 6.0, 'Pizza': 9.0},
                    'taken_at': TAKEN_AT},
           'restrictions': {'diet': ['vegan'], 'allergies': []}}
    profile = ts.build_profile(doc, [], {})
    assert [p['cuisine'] for p in profile['cuisines']] == [
        'Pizza', 'Greek', 'Thai']
    assert profile['quiz'] == {'type': 'SEDF', 'words': ['w'] * 4,
                               'taken_at': '2026-12-01T18:30:00+00:00'}
    assert profile['restrictions'] == {'diet': ['vegan'], 'allergies': []}


# --- parsing ---

def test_parse_overrides_normalizes_cuisines():
    parsed, error = ts.parse_overrides(
        {'overrides': {'tacos': 'love', 'thai food': 'avoid'}})
    assert error is None
    assert parsed == {'Mexican': 'love', 'Thai': 'avoid'}


def test_parse_overrides_empty_clears():
    assert ts.parse_overrides({'overrides': {}}) == ({}, None)


@pytest.mark.parametrize('data, message', [
    (None, ts.OVERRIDES_ERROR),
    ({}, ts.OVERRIDES_ERROR),
    ({'overrides': ['Thai']}, ts.OVERRIDES_ERROR),
    ({'overrides': {'martian': 'love'}}, 'Unknown cuisine: martian'),
    ({'overrides': {'Thai': 'adore'}}, ts.OVERRIDES_ERROR),
    ({'overrides': {'Thai': None}}, ts.OVERRIDES_ERROR),
])
def test_parse_overrides_errors(data, message):
    assert ts.parse_overrides(data) == (None, message)


def test_parse_restrictions_dedupes_and_ignores_case():
    parsed, error = ts.parse_restrictions(
        {'diet': ['Vegan', ' vegan '], 'allergies': ['Peanut', 'soy']})
    assert error is None
    assert parsed == {'diet': ['vegan'], 'allergies': ['peanut', 'soy']}


def test_parse_restrictions_missing_lists_mean_none():
    assert ts.parse_restrictions({}) == (
        {'diet': [], 'allergies': []}, None)


@pytest.mark.parametrize('data, start', [
    (None, 'JSON object required'),
    ({'diet': 'vegan'}, ts.RESTRICTIONS_ERROR),
    ({'allergies': [1]}, ts.RESTRICTIONS_ERROR),
    ({'diet': ['carnivore']}, 'Unknown diet: carnivore'),
    ({'allergies': ['gluten', 'kryptonite']},
     'Unknown allergies: kryptonite'),
])
def test_parse_restrictions_errors(data, start):
    parsed, error = ts.parse_restrictions(data)
    assert parsed is None
    assert error.startswith(start)


# --- endpoints ---

def test_get_quiz(client, db):
    response = client.get(ts.TASTE_QUIZ_EP)
    assert response.status_code == 200
    assert response.get_json() == ts.public_quiz()


def test_post_quiz_saves_and_returns_profile(client, db):
    response = client.post(ts.TASTE_QUIZ_EP, json={'answers': FIRST})
    assert response.status_code == 200
    body = response.get_json()
    assert body['result']['type'] == 'SEDF'
    assert body['profile']['quiz']['type'] == 'SEDF'
    top = body['profile']['cuisines'][0]
    assert top['source'] == 'quiz' and top['score'] == 8.0
    saved = db[ts.TASTE_COLLECT][0]
    assert saved['_id'] == 'bob'
    assert saved['quiz']['answers'] == FIRST
    assert saved['quiz']['version'] == ts.QUIZ['version']


@pytest.mark.parametrize('body', [None, {}, {'answers': {'friday': 'truck'}}])
def test_post_quiz_rejects_bad_answers(client, db, body):
    response = client.post(ts.TASTE_QUIZ_EP, json=body)
    assert response.status_code == 400
    assert ts.TASTE_COLLECT not in db


def test_get_profile_from_rankings(client, db):
    add_ranked(db, ['tacos', 'Thai food', ''])
    profile = client.get(ts.TASTE_PROFILE_EP).get_json()['profile']
    assert profile['ranked'] == 3
    sources = {p['cuisine']: p['source'] for p in profile['cuisines']}
    assert sources == {'Mexican': 'rankings', 'Thai': 'rankings'}
    # The best-ranked place's cuisine comes first.
    assert profile['cuisines'][0]['cuisine'] == 'Mexican'


def test_profile_ignores_other_users(client, db):
    add_ranked(db, ['Thai'], user='alice')
    profile = client.get(ts.TASTE_PROFILE_EP).get_json()['profile']
    assert profile['ranked'] == 0 and profile['cuisines'] == []


def test_put_overrides(client, db):
    add_ranked(db, ['Thai'])
    response = client.put(ts.TASTE_OVERRIDES_EP,
                          json={'overrides': {'Thai': 'avoid'}})
    assert response.status_code == 200
    profile = response.get_json()['profile']
    assert profile['overrides'] == {'Thai': 'avoid'}
    assert profile['cuisines'] == [{'cuisine': 'Thai', 'score': 1.5,
                                    'source': 'override', 'ranked': 1}]


def test_put_overrides_rejects_unknown(client, db):
    response = client.put(ts.TASTE_OVERRIDES_EP,
                          json={'overrides': {'martian': 'love'}})
    assert response.status_code == 400
    assert ts.TASTE_COLLECT not in db


def test_put_restrictions(client, db):
    response = client.put(ts.TASTE_RESTRICTIONS_EP,
                          json={'diet': ['halal'], 'allergies': ['peanut']})
    assert response.status_code == 200
    assert response.get_json()['profile']['restrictions'] == {
        'diet': ['halal'], 'allergies': ['peanut']}
    saved = db[ts.TASTE_COLLECT][0]
    assert isinstance(saved['updated_at'], datetime)
    assert saved['updated_at'].tzinfo == timezone.utc


def test_put_restrictions_rejects_unknown(client, db):
    response = client.put(ts.TASTE_RESTRICTIONS_EP,
                          json={'diet': ['carnivore']})
    assert response.status_code == 400


def test_saving_one_part_keeps_the_others(client, db):
    client.post(ts.TASTE_QUIZ_EP, json={'answers': FIRST})
    client.put(ts.TASTE_RESTRICTIONS_EP, json={'allergies': ['egg']})
    client.put(ts.TASTE_OVERRIDES_EP, json={'overrides': {'Pizza': 'like'}})
    profile = client.get(ts.TASTE_PROFILE_EP).get_json()['profile']
    assert profile['quiz']['type'] == 'SEDF'
    assert profile['restrictions']['allergies'] == ['egg']
    assert profile['overrides'] == {'Pizza': 'like'}
