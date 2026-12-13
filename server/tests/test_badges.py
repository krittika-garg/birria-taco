from datetime import datetime, timezone

import pymongo.errors as pme
import pytest

import server.badges as bd
from security.tokens import create_access_token
from server.endpoints import ENDPOINT_EP, app

TEST_JWT_SECRET = 'test-only-secret-key-at-least-32-characters'
NOW = datetime(2026, 6, 1, 16, tzinfo=timezone.utc)
RESTAURANT = '6650a0000000000000000001'


@pytest.fixture(autouse=True)
def jwt_config(monkeypatch):
    monkeypatch.setitem(app.config, 'JWT_SECRET_KEY', TEST_JWT_SECRET)


def client_for(username):
    client = app.test_client()
    token = create_access_token(username, TEST_JWT_SECRET)
    client.environ_base['HTTP_AUTHORIZATION'] = f'Bearer {token}'
    return client


@pytest.fixture
def store(monkeypatch):
    """
    Fake collections keyed by name; read filters only on the fields the
    module queries by. users and follows back read_one.
    """
    state = {
        'users': {'bob', 'amy', 'cy'}, 'follows': [], 'restaurants': [],
        'meals': [], 'notes': [], 'note_finds': [], 'user_badges': [],
        'ordered': [], 'scores': {}, 'reads': [], 'writes': [],
        'taste_reads': [], 'duplicate': False,
    }

    def matches(doc, filt):
        for key, value in (filt or {}).items():
            have = doc.get(key)
            if isinstance(have, list) and value in have:
                continue
            if have != value:
                return False
        return True

    def read(collection, no_id=True, filt=None, projection=None):
        state['reads'].append((collection, no_id, filt, projection))
        return [dict(doc) for doc in state[collection]
                if matches(doc, filt)]

    def read_one(collection, filt):
        if collection == 'users':
            return {'username': filt['username']} \
                if filt['username'] in state['users'] else None
        found = [d for d in state[collection] if matches(d, filt)]
        return found[0] if found else None

    def update_raw(collection, filt, update, upsert=False):
        state['writes'].append((collection, filt, update, upsert))
        if state['duplicate']:
            raise pme.DuplicateKeyError('dup')

    def taste_data(user):
        state['taste_reads'].append(user)
        return user

    monkeypatch.setattr(bd.dbc, 'read', read)
    monkeypatch.setattr(bd.dbc, 'read_one', read_one)
    monkeypatch.setattr(bd.dbc, 'update_raw', update_raw)
    monkeypatch.setattr(bd, '_load_ranking',
                        lambda user: (state['ordered'], 1))
    monkeypatch.setattr(bd, 'taste_data', taste_data)
    monkeypatch.setattr(bd, 'similarity', lambda a, b: {
        'score': state['scores'].get(b, 0.0)})
    monkeypatch.setattr(bd, '_now', lambda: NOW)
    return state


def badges_of(user, viewer='bob'):
    return client_for(viewer).get(f'/users/{user}/badges')


def by_id(response):
    assert response.status_code == 200, response.get_json()
    return {b['id']: b for b in response.get_json()['badges']}


def test_empty_user(store):
    response = badges_of('bob')
    assert response.status_code == 200
    body = response.get_json()
    assert body['user'] == 'bob'
    assert [b['id'] for b in body['badges']] == [
        'first_takeout', 'ranked_10', 'group_regular', 'note_dropper',
        'spice_tier', 'late_night_5', 'all_5_boroughs', 'streetpass_10',
        'taste_twin']
    assert all(b['earned'] is False and b['earned_at'] is None
               and b['progress'] == 0 for b in body['badges'])
    assert store['writes'] == []
    # No followees: no taste data loaded.
    assert store['taste_reads'] == []


def test_reads(store):
    badges_of('bob')
    assert store['reads'] == [
        ('user_badges', True, {'user': 'bob'},
         {'badge_id': 1, 'earned_at': 1}),
        ('restaurants', False, {'user': 'bob'},
         {'cuisine': 1, 'neighborhood': 1}),
        ('meals', True, {'members': 'bob'}, {'decided_at': 1}),
        ('notes', True, {'author': 'bob'}, {'created_at': 1}),
        ('note_finds', True, {'reader': 'bob'}, {'found_at': 1}),
        ('follows', True, {'follower': 'bob'},
         {'followee': 1, 'created_at': 1}),
    ]


def test_earning_stores_with_event_time(store):
    ranked = datetime(2026, 1, 1, 3)  # Dec 31 in New York
    store['restaurants'] = [{'_id': RESTAURANT, 'user': 'bob',
                             'cuisine': 'tacos'}]
    store['ordered'] = [{'restaurant_id': RESTAURANT, 'bucket': 'liked',
                         'ranked_at': ranked}]
    store['notes'] = [{'author': 'bob', 'created_at': datetime(2026, 2, 3)},
                      {'author': 'bob'}]  # no created_at: ignored
    badges = by_id(badges_of('bob'))
    assert badges['first_takeout'] == {
        'id': 'first_takeout', 'label': 'First takeout', 'earned': True,
        'progress': 1, 'target': 1, 'earned_at': '2025-12-31'}
    assert badges['note_dropper']['earned_at'] == '2026-02-02'
    assert store['writes'] == [
        ('user_badges', {'user': 'bob', 'badge_id': badge_id},
         {'$setOnInsert': {'earned_at': when}}, True)
        for badge_id, when in (
            ('first_takeout', ranked.replace(tzinfo=timezone.utc)),
            ('note_dropper', datetime(2026, 2, 3, tzinfo=timezone.utc)))]


def test_stored_badge_stays_earned(store):
    store['user_badges'] = [{'user': 'bob', 'badge_id': 'ranked_10',
                             'earned_at': datetime(2025, 5, 5, 12)}]
    badges = by_id(badges_of('bob'))
    assert badges['ranked_10'] == {
        'id': 'ranked_10', 'label': 'Ranked 10', 'earned': True,
        'progress': 0, 'target': 10, 'earned_at': '2025-05-05'}
    assert store['writes'] == []


def test_duplicate_key_is_tolerated(store):
    store['duplicate'] = True
    store['meals'] = [{'members': ['bob', 'amy'],
                       'decided_at': datetime(2026, 3, d, 12)}
                      for d in range(1, 6)]
    badges = by_id(badges_of('bob'))
    assert badges['group_regular']['earned'] is True
    assert len(store['writes']) == 1


def test_taste_twin_uses_most_recent_followees(store, monkeypatch):
    monkeypatch.setattr(bd, 'TWIN_MAX_FOLLOWEES', 2)
    store['follows'] = [
        {'follower': 'bob', 'followee': 'amy',
         'created_at': datetime(2026, 1, 1)},
        {'follower': 'bob', 'followee': 'cy',
         'created_at': datetime(2026, 3, 1)},
        {'follower': 'bob', 'followee': 'dee',
         'created_at': datetime(2026, 2, 1)},
    ]
    store['scores'] = {'amy': 0.9, 'cy': 0.3, 'dee': 0.5}
    badges = by_id(badges_of('bob'))
    # amy is the twin, but the oldest follow, so she isn't compared.
    assert badges['taste_twin'] == {
        'id': 'taste_twin', 'label': 'Taste twin', 'earned': False,
        'progress': 0.5, 'target': 0.6, 'earned_at': None}
    assert store['taste_reads'] == ['bob', 'cy', 'dee']

    store['scores']['dee'] = 0.65
    badges = by_id(badges_of('bob'))
    assert badges['taste_twin']['earned'] is True
    assert badges['taste_twin']['earned_at'] == '2026-06-01'
    assert store['writes'][-1] == (
        'user_badges', {'user': 'bob', 'badge_id': 'taste_twin'},
        {'$setOnInsert': {'earned_at': NOW}}, True)


def test_stored_taste_twin_is_not_recomputed(store):
    store['user_badges'] = [{'user': 'bob', 'badge_id': 'taste_twin',
                             'earned_at': datetime(2026, 4, 1, 12)}]
    store['follows'] = [{'follower': 'bob', 'followee': 'amy',
                         'created_at': datetime(2026, 1, 1)}]
    badges = by_id(badges_of('bob'))
    assert badges['taste_twin'] == {
        'id': 'taste_twin', 'label': 'Taste twin', 'earned': True,
        'progress': 0.6, 'target': 0.6, 'earned_at': '2026-04-01'}
    assert store['taste_reads'] == []
    assert not any(c == 'follows' for c, *_ in store['reads'])


def test_follower_can_see(store):
    store['follows'] = [{'follower': 'bob', 'followee': 'amy'}]
    response = badges_of('amy', viewer='bob')
    assert response.status_code == 200
    assert response.get_json()['user'] == 'amy'
    assert ('user_badges', True, {'user': 'amy'},
            {'badge_id': 1, 'earned_at': 1}) in store['reads']


@pytest.mark.parametrize('target', ['amy', 'nobody', 'Bob'])
def test_others_get_404(store, target):
    # amy follows bob, but bob doesn't follow amy.
    store['follows'] = [{'follower': 'amy', 'followee': 'bob'}]
    response = badges_of(target, viewer='bob')
    assert response.status_code == 404
    assert response.get_json() == {'Message': 'User not found'}
    assert store['reads'] == []


def test_follow_doc_for_missing_user_is_404(store):
    store['follows'] = [{'follower': 'bob', 'followee': 'gone'}]
    assert badges_of('gone').status_code == 404


def test_login_required():
    assert app.test_client().get('/users/bob/badges').status_code == 401


def test_now_is_utc():
    assert bd._now().tzinfo is timezone.utc


def test_route_listed():
    listed = app.test_client().get(ENDPOINT_EP).get_json()[
        'Available endpoints']
    assert bd.BADGES_EP in listed
