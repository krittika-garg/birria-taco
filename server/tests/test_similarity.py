from datetime import datetime
from math import sqrt

import pytest
from bson import ObjectId

import data.db_connect as dbc
import server.similarity as sm
from security.auth import USERNAME, USERS
from server.endpoints import app
from server.follows import FOLLOWS_COLLECT
from server.rankings import RANKINGS_COLLECT
from server.restaurants import RESTAURANTS_COLLECT
from server.taste import NEUTRAL, TASTE_COLLECT

from security.tokens import create_access_token

TEST_JWT_SECRET = 'test-only-secret-key-at-least-32-characters'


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
        if not docs:
            return None
        doc = dict(docs[0])
        if '_id' in doc:
            doc['_id'] = str(doc['_id'])
        return doc

    def read(collection, no_id=True, filt=None, projection=None):
        found = []
        for doc in find(collection, filt or {}):
            doc = dict(doc)
            if no_id:
                doc.pop('_id', None)
            else:
                doc['_id'] = str(doc['_id'])
            found.append(doc)
        return found

    monkeypatch.setattr(dbc, 'connect_db', lambda: None)
    monkeypatch.setattr(dbc, 'read_one', read_one)
    monkeypatch.setattr(dbc, 'read', read)
    for user in ('bob', 'alice', 'carol', 'dave'):
        store.setdefault(USERS, []).append({USERNAME: user})
    return store


def save(db, user, name, cuisine=''):
    obj_id = ObjectId()
    db.setdefault(RESTAURANTS_COLLECT, []).append(
        {'_id': obj_id, 'name': name, 'user': user, 'cuisine': cuisine,
         'neighborhood': None})
    return str(obj_id)


def rank(db, user, entries):
    """entries is [(restaurant_id, bucket)], best first."""
    db.setdefault(RANKINGS_COLLECT, []).append(
        {'_id': user, 'version': 1, 'ordered': [
            {'restaurant_id': resid, 'bucket': bucket}
            for resid, bucket in entries]})


def follow(db, follower, followee):
    db.setdefault(FOLLOWS_COLLECT, []).append(
        {'follower': follower, 'followee': followee})


def key(name):
    return (name.casefold(), None)


def data(places=None, cuisines=None, mean=None):
    return {'places': {key(k): v for k, v in (places or {}).items()},
            'cuisines': cuisines or {}, 'mean': mean}


# --- Kendall's tau-b ---

@pytest.mark.parametrize('xs, ys, expected', [
    ([1, 2, 3], [1, 2, 3], 1.0),
    ([1, 2, 3], [3, 2, 1], -1.0),
    ([1, 2, 3], [1, 3, 2], 1 / 3),
    # Pair 0-1 tied in x only: C=2, D=0, over sqrt((3-1) * 3).
    ([1, 1, 2], [1, 2, 3], 2 / sqrt(6)),
    # The same with the lists swapped: the tie is in y.
    ([1, 2, 3], [1, 1, 2], 2 / sqrt(6)),
    # Pair 0-1 tied in both: C=2, over sqrt((3-1) * (3-1)).
    ([1, 1, 2], [5, 5, 9], 1.0),
])
def test_kendall_tau_b(xs, ys, expected):
    assert sm.kendall_tau_b(xs, ys) == pytest.approx(expected)


@pytest.mark.parametrize('xs, ys', [
    ([], []), ([1], [2]), ([4, 4, 4], [1, 2, 3]),
])
def test_kendall_tau_b_undefined(xs, ys):
    assert sm.kendall_tau_b(xs, ys) is None


def test_pearson():
    assert sm.pearson([1, 2, 3], [2, 4, 6]) == pytest.approx(1.0)
    assert sm.pearson([1, 2, 3], [3, 2, 1]) == pytest.approx(-1.0)
    assert sm.pearson([1], [1]) is None
    assert sm.pearson([5, 5], [1, 2]) is None


# --- similarity ---

def test_similarity_by_places_is_shrunk():
    a = data({'x': 9, 'y': 5, 'z': 1})
    result = sm.similarity(a, data({'x': 8, 'y': 6, 'z': 2}))
    # tau 1, n 3: 1 * 3 / (3 + 5).
    assert result == {'score': 0.375, 'method': 'tau', 'overlap': 3,
                      'shared_cuisines': 0}


def test_similarity_opposite_places():
    names = 'abcde'
    a = data({n: i for i, n in enumerate(names)})
    b = data({n: -i for i, n in enumerate(names)})
    assert sm.similarity(a, b)['score'] == -0.5  # -1 * 5 / 10


def test_similarity_falls_back_to_cuisines():
    a = data({'x': 9}, {'Thai': 8.0, 'Greek': 2.0, 'Pizza': 5.0})
    b = data({'x': 3}, {'Thai': 9.0, 'Greek': 1.0, 'Pizza': 5.0,
                        'Korean': 7.0})
    assert sm.similarity(a, b) == {'score': 0.5, 'method': 'cuisine',
                                   'overlap': 1, 'shared_cuisines': 3}


def test_similarity_undefined_tau_falls_back_to_cuisines():
    cuisines = {'Thai': 8.0, 'Greek': 2.0, 'Pizza': 5.0}
    a = data({'x': 5, 'y': 5, 'z': 5}, cuisines)
    b = data({'x': 9, 'y': 5, 'z': 1}, cuisines)
    assert sm.similarity(a, b)['method'] == 'cuisine'


def test_similarity_with_nothing_shared():
    a = data({'x': 1}, {'Thai': 8.0})
    b = data({'y': 1}, {'Thai': 8.0, 'Greek': 2.0})
    assert sm.similarity(a, b) == {'score': 0.0, 'method': 'none',
                                   'overlap': 0, 'shared_cuisines': 1}


def test_similarity_flat_cuisines_is_none():
    flat = {'Thai': 5.0, 'Greek': 5.0, 'Pizza': 5.0}
    assert sm.similarity(data({}, flat), data({}, flat))['method'] == 'none'


def test_similarity_is_symmetric():
    a = data({'x': 9, 'y': 5, 'z': 1, 'w': 3})
    b = data({'x': 2, 'y': 8, 'z': 1, 'w': 4})
    assert sm.similarity(a, b) == sm.similarity(b, a)


# --- predict ---

ME = data({'p1': 9, 'p2': 5, 'p3': 1}, {'Mexican': 7.0}, mean=5.0)


def neighbor(their_x, mean, order=(9, 5, 1)):
    places = dict(zip(('p1', 'p2', 'p3'), order))
    places['x'] = their_x
    return data(places, mean=mean)


def test_predict_from_neighbors():
    candidates = [('u1', neighbor(8, mean=6.0)),   # 2 above their mean
                  ('u2', neighbor(4, mean=5.0))]   # 1 below theirs
    result = sm.predict(ME, candidates, key('x'), 'Mexican')
    # Equal similarity 0.375: lift (2 - 1) / 2 = 0.5 on my mean of 5.
    assert result == {'score': 5.5, 'method': 'neighbors', 'neighbors': [
        {'user': 'u1', 'similarity': 0.375, 'their_score': 8},
        {'user': 'u2', 'similarity': 0.375, 'their_score': 4}]}


def test_predict_ignores_dissimilar_and_absent():
    candidates = [
        ('opposite', neighbor(10, mean=5.0, order=(1, 5, 9))),
        ('never_been', data({'p1': 9, 'p2': 5, 'p3': 1}, mean=5.0)),
        ('no_mean', data({'x': 9})),
        ('u1', neighbor(8, mean=6.0)),
    ]
    result = sm.predict(ME, candidates, key('x'), 'Mexican')
    # One usable neighbor is too few: fall back to my cuisine score.
    assert result['method'] == 'cuisine' and result['score'] == 7.0
    assert [n['user'] for n in result['neighbors']] == ['u1']


def test_predict_with_nothing_to_go_on():
    result = sm.predict(ME, [], key('x'), 'Thai')
    assert result == {'score': None, 'method': 'none', 'neighbors': []}
    assert sm.predict(ME, [], key('x'), None)['method'] == 'none'


def test_predict_without_my_own_rankings_uses_cuisine_then_neutral():
    candidates = [('u1', neighbor(8, mean=6.0)),
                  ('u2', neighbor(8, mean=6.0))]
    me = data({'p1': 9, 'p2': 5, 'p3': 1}, {'Thai': 3.0}, mean=None)
    assert sm.predict(me, candidates, key('x'), 'Thai')['score'] == 5.0
    assert sm.predict(me, candidates, key('x'), 'Greek')['score'] == \
        NEUTRAL + 2


def test_predict_clamps_high():
    candidates = [('u1', neighbor(10, mean=1.0)),
                  ('u2', neighbor(10, mean=1.0))]
    # 5 + 9 would be 14.
    assert sm.predict(ME, candidates, key('x'), None)['score'] == 10.0


def test_predict_clamps_low():
    candidates = [('u1', neighbor(0, mean=9.0)),
                  ('u2', neighbor(0, mean=9.0))]
    # 5 - 9 would be -4.
    assert sm.predict(ME, candidates, key('x'), None)['score'] == 0.0


def test_predict_skips_zero_similarity():
    # These two share no places or cuisines with ME: similarity exactly 0.
    strangers = [(f's{i}', data({'x': 10, 'q': 1}, mean=1.0))
                 for i in range(3)]
    assert sm.similarity(ME, strangers[0][1])['score'] == 0.0
    result = sm.predict(ME, strangers, key('x'), 'Mexican')
    assert result == {'score': 7.0, 'method': 'cuisine', 'neighbors': []}


def test_predict_skips_negative_similarity():
    candidates = [(f'o{i}', neighbor(10, mean=1.0, order=(1, 5, 9)))
                  for i in range(3)]
    assert sm.similarity(ME, candidates[0][1])['score'] < 0
    result = sm.predict(ME, candidates, key('x'), None)
    assert result == {'score': None, 'method': 'none', 'neighbors': []}


def test_predict_caps_neighbors_and_breaks_ties_by_name():
    candidates = [(f'u{i:02}', neighbor(6, mean=5.0))
                  for i in reversed(range(sm.MAX_NEIGHBORS + 3))]
    result = sm.predict(ME, candidates, key('x'), None)
    assert [n['user'] for n in result['neighbors']] == [
        f'u{i:02}' for i in range(sm.MAX_NEIGHBORS)]
    assert result['score'] == 6.0


# --- building taste data ---

def test_build_taste_data():
    ids = [str(ObjectId()) for _ in range(4)]
    restaurants = [
        {'_id': ids[0], 'name': 'Taco Spot', 'cuisine': 'tacos'},
        {'_id': ids[1], 'name': ' taco  SPOT', 'cuisine': 'tacos'},
        {'_id': ids[2], 'name': 'Pho Place', 'cuisine': 'pho'},
        {'_id': ids[3], 'name': 'Unranked', 'cuisine': ''},
    ]
    ordered = [{'restaurant_id': ids[1], 'bucket': 'liked'},
               {'restaurant_id': ids[0], 'bucket': 'liked'},
               {'restaurant_id': ids[2], 'bucket': 'fine'}]
    built = sm.build_taste_data(ordered, restaurants, None)
    # Two entries for one place keep the better score (9.2 over 7.5).
    assert built['places'] == {('taco spot', None): 9.2,
                               ('pho place', None): 5.0}
    assert built['mean'] == pytest.approx((9.2 + 7.5 + 5.0) / 3)
    assert set(built['cuisines']) == {'Mexican', 'Vietnamese'}


def test_build_taste_data_empty_uses_quiz():
    doc = {'quiz': {'type': 'S', 'words': ['w'], 'vector': {'Thai': 8.0},
                    'taken_at': datetime(2026, 1, 1)}}
    built = sm.build_taste_data([], [], doc)
    assert built == {'places': {}, 'cuisines': {'Thai': 8.0}, 'mean': None,
                     'restrictions': {'diet': [], 'allergies': []}}


# --- endpoints ---

def three(db, user, extra=None):
    """user ranks A (liked), B (fine), C (disliked), plus extra."""
    ids = {name: save(db, user, name) for name in 'ABC'}
    liked = [(ids['A'], 'liked')]
    if extra:
        ids['D'] = save(db, user, 'D', 'tacos')
        d = (ids['D'], 'liked')
        liked = [d] + liked if extra == 'above' else liked + [d]
    rank(db, user, liked + [(ids['B'], 'fine'), (ids['C'], 'disliked')])
    return ids


def test_similarity_endpoint(client, db):
    three(db, 'bob')
    three(db, 'alice')
    follow(db, 'bob', 'alice')
    response = client.get('/users/alice/similarity')
    assert response.status_code == 200
    assert response.get_json() == {'user': 'alice', 'similarity': {
        'score': 0.375, 'method': 'tau', 'overlap': 3,
        'shared_cuisines': 0}}


@pytest.mark.parametrize('user, status', [
    ('bob', 400), ('nobody', 404), ('dave', 403)])
def test_similarity_endpoint_refuses(client, db, user, status):
    assert client.get(f'/users/{user}/similarity').status_code == status


def test_similarity_endpoint_refuses_people_who_only_follow_me(client, db):
    follow(db, 'dave', 'bob')
    response = client.get('/users/dave/similarity')
    assert response.status_code == 403
    assert response.get_json() == {'Message': sm.NOT_FOLLOWING}


def test_predicted_score_from_people_you_follow(client, db):
    three(db, 'bob')
    alice = three(db, 'alice', extra='below')
    three(db, 'carol', extra='above')
    follow(db, 'bob', 'alice')
    follow(db, 'bob', 'carol')
    response = client.get(f'{sm.PREDICTED_SCORE_EP}'
                          f'?restaurant_id={alice["D"]}')
    assert response.status_code == 200
    body = response.get_json()
    assert body['restaurant_id'] == alice['D'] and body['name'] == 'D'
    prediction = body['prediction']
    assert prediction['method'] == 'neighbors'
    # My mean (8.3 + 5.0 + 1.6) / 3, plus the mean lift of alice
    # (7.5 - 5.825) and carol (9.2 - 5.825).
    assert prediction['score'] == round(14.9 / 3 + (1.675 + 3.375) / 2, 1)
    assert {n['user'] for n in prediction['neighbors']} == {'alice', 'carol'}


def test_predicted_score_for_a_place_i_ranked(client, db):
    mine = three(db, 'bob')
    alice = three(db, 'alice')
    follow(db, 'bob', 'alice')
    for resid in (mine['A'], alice['A']):
        response = client.get(f'{sm.PREDICTED_SCORE_EP}?restaurant_id={resid}')
        assert response.get_json()['prediction'] == {
            'score': 8.3, 'method': 'ranked', 'neighbors': []}


def test_predicted_score_falls_back_to_cuisine(client, db):
    alice = three(db, 'alice', extra='below')
    follow(db, 'bob', 'alice')
    db.setdefault(TASTE_COLLECT, []).append(
        {'_id': 'bob', 'overrides': {'Mexican': 'love'}})
    response = client.get(f'{sm.PREDICTED_SCORE_EP}'
                          f'?restaurant_id={alice["D"]}')
    assert response.get_json()['prediction'] == {
        'score': 9.0, 'method': 'cuisine', 'neighbors': []}


@pytest.mark.parametrize('query, status', [
    ('', 400), ('?restaurant_id=', 400), ('?restaurant_id=nope', 404),
    (f'?restaurant_id={ObjectId()}', 404)])
def test_predicted_score_bad_ids(client, db, query, status):
    response = client.get(sm.PREDICTED_SCORE_EP + query)
    assert response.status_code == status


def test_predicted_score_hides_strangers_lists(client, db):
    dave = three(db, 'dave')
    response = client.get(f'{sm.PREDICTED_SCORE_EP}'
                          f'?restaurant_id={dave["A"]}')
    assert response.status_code == 404
