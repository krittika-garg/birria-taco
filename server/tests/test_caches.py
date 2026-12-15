"""
The cached endpoints: a repeat request must not reach the database, and
must answer exactly what the first one did.
"""
from copy import deepcopy

import pytest

import data.db_connect as dbc
from security.tokens import create_access_token
from server import caches
from server.endpoints import app

TEST_JWT_SECRET = 'test-only-secret-key-at-least-32-characters'

NY = {'Abbrev': 'NY', 'State': 'New York',
      'Latitude': 42.9538, 'Longitude': -75.5268}
CA = {'Abbrev': 'CA', 'State': 'California',
      'Latitude': 36.7783, 'Longitude': -119.4179}
SOHO = {'type': 'neighborhood', 'name': 'SoHo', 'borough': 'Manhattan',
        'code': 'MN0201'}
ASTORIA = {'type': 'neighborhood', 'name': 'Astoria', 'borough': 'Queens',
           'code': 'QN0101'}
VENUE = {'_id': 'dohmh-1', 'name': "Joe's Pizza", 'cuisine': 'Pizza'}
MENU = {'_id': 'dohmh-1', 'items': [{'name': 'Slice'}]}


class FakeDb:
    """Stands in for dbc's reads; docs can change and calls are logged."""
    def __init__(self):
        self.docs = {'states': [NY, CA], 'places': [SOHO, ASTORIA],
                     'venues': [VENUE], 'venue_menus': [MENU]}
        self.calls = []

    def read(self, collection, **kwargs):
        self.calls.append(collection)
        return deepcopy(self.docs[collection])

    def read_one(self, collection, filt):
        self.calls.append(collection)
        return next((deepcopy(doc) for doc in self.docs[collection]
                     if doc['_id'] == filt['_id']), None)


@pytest.fixture
def db(monkeypatch):
    fake = FakeDb()
    monkeypatch.setattr(dbc, 'read', fake.read)
    monkeypatch.setattr(dbc, 'read_one', fake.read_one)
    return fake


@pytest.fixture
def client(monkeypatch):
    monkeypatch.setitem(app.config, 'JWT_SECRET_KEY', TEST_JWT_SECRET)
    client = app.test_client()
    token = create_access_token('bob', TEST_JWT_SECRET)
    client.environ_base['HTTP_AUTHORIZATION'] = f'Bearer {token}'
    return client


def x_cache(response):
    return response.headers.get(caches.X_CACHE)


@pytest.mark.parametrize('url, body', [
    ('/states', {'states': [NY, CA]}),
    ('/states/ny', {'state': NY}),
    ('/states/nearest?lat=42.9538&lon=-75.5268',
     {'state': NY, 'distance_km': 0.0}),
    ('/neighborhoods', {'neighborhoods': [ASTORIA, SOHO]}),
    ('/neighborhoods?borough=queens', {'neighborhoods': [ASTORIA]}),
    ('/venues/dohmh-1', {'venue': VENUE}),
])
def test_repeat_request_skips_the_database(db, client, url, body):
    first = client.get(url)
    assert (first.status_code, first.get_json()) == (200, body)
    assert x_cache(first) == 'miss'
    assert len(db.calls) == 1

    second = client.get(url)
    assert second.status_code == 200
    assert second.data == first.data
    assert x_cache(second) == 'hit'
    assert len(db.calls) == 1


def test_state_endpoints_share_one_read(db, client):
    for url in ('/states', '/states/ca', '/states/nearest?lat=0&lon=0'):
        assert client.get(url).status_code == 200
    assert db.calls == ['states']


def test_boroughs_share_one_read(db, client):
    for borough, hoods in (('Manhattan', [SOHO]), ('Queens', [ASTORIA]),
                           ('Bronx', [])):
        response = client.get('/neighborhoods',
                              query_string={'borough': borough})
        assert response.get_json() == {'neighborhoods': hoods}
    assert db.calls == ['places']


def test_menu_caches_only_the_venue_check(db, client):
    assert x_cache(client.get('/venues/dohmh-1')) == 'miss'
    response = client.get('/venues/dohmh-1/menu')
    assert response.get_json() == {'menu': MENU}
    assert x_cache(response) == 'hit'
    assert db.calls == ['venues', 'venue_menus']


@pytest.mark.parametrize('path', ['', '/menu'])
def test_missing_venue_appears_once_loaded(db, client, path):
    db.docs['venues'] = []
    for _ in range(2):
        response = client.get(f'/venues/dohmh-1{path}')
        assert response.status_code == 404
        assert x_cache(response) == 'miss'
    db.docs['venues'] = [VENUE]
    assert client.get(f'/venues/dohmh-1{path}').status_code == 200


def test_unseeded_database_is_not_cached(db, client):
    db.docs['states'] = []
    assert client.get('/states').get_json() == {'states': []}
    db.docs['states'] = [NY]
    assert client.get('/states').get_json() == {'states': [NY]}


def test_rejected_and_uncached_requests_have_no_header(db, client):
    for url in ('/states/nearest?lat=x&lon=0', '/neighborhoods?borough=x',
                '/hello'):
        assert x_cache(client.get(url)) is None
    assert x_cache(app.test_client().get('/venues/dohmh-1')) is None
    assert not db.calls


def test_cache_stats(db, client):
    nothing = {'hits': 0, 'misses': 0, 'size': 0}
    anon = app.test_client()
    assert anon.get(caches.CACHE_STATS_EP).get_json() == {
        'reference': nothing, 'venues': nothing}
    for url in ('/states', '/states', '/neighborhoods', '/venues/dohmh-1'):
        client.get(url)
    response = anon.get(caches.CACHE_STATS_EP)
    assert response.status_code == 200
    assert response.get_json() == {
        'reference': {'hits': 1, 'misses': 2, 'size': 2},
        'venues': {'hits': 0, 'misses': 1, 'size': 1}}


def test_venue_cache_is_bounded():
    for i in range(caches.MAX_VENUES + 1):
        caches.venues.get_or_load(f'venue:{i}', lambda: 1, 60)
    assert caches.venues.stats()['size'] == caches.MAX_VENUES
