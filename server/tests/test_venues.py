from unittest.mock import patch

import pytest

import server.venues as ven
from server import caches
from security.tokens import create_access_token
from server.endpoints import app
from server.neighborhoods import (
    LAT_LON_NUMERIC_ERROR, LAT_LON_RANGE_ERROR, LIMIT_ERROR)

TEST_JWT_SECRET = 'test-only-secret-key-at-least-32-characters'


@pytest.fixture(autouse=True)
def jwt_config(monkeypatch):
    monkeypatch.setitem(app.config, 'JWT_SECRET_KEY', TEST_JWT_SECRET)


def _client():
    client = app.test_client()
    token = create_access_token('bob', TEST_JWT_SECRET)
    client.environ_base['HTTP_AUTHORIZATION'] = f'Bearer {token}'
    return client


def venue(name, lon=-73.9855, lat=40.758, **fields):
    return {'_id': f'dohmh-{name}', 'name': name,
            'name_key': ' '.join(name.split()).casefold(),
            'location': {'type': 'Point', 'coordinates': [lon, lat]},
            **fields}


def test_search_filter_prefix_ignores_case_and_spacing():
    assert ven.search_filter('  Joe\'s   PIZZA ') == {
        'name_key': {'$regex': "^joe's\\ pizza"}}


def test_search_filter_escapes_regex():
    assert ven.search_filter('a.b (c)*') == {
        'name_key': {'$regex': '^a\\.b\\ \\(c\\)\\*'}}


def test_search_filter_near_and_in_neighborhood():
    assert ven.search_filter('', (40.7, -74.0), 'MN0502') == {
        'neighborhood.code': 'MN0502',
        'location': {'$near': {'$geometry': {
            'type': 'Point', 'coordinates': [-74.0, 40.7]}}},
    }


def test_search_filter_empty():
    assert ven.search_filter(None) == {}


def test_add_distances():
    venues = ven.add_distances([venue('A', -74.0, 40.7)], (40.7, -74.0))
    assert venues[0]['distance_km'] == 0
    far = ven.add_distances([venue('B', -74.0, 40.8)], (40.7, -74.0))
    assert far[0]['distance_km'] == pytest.approx(11.12, abs=0.01)


def test_by_name():
    names = [v['name'] for v in ven.by_name(
        [venue('b'), venue('B'), venue('a c'), venue('A')])]
    assert names == ['A', 'a c', 'B', 'b']


@pytest.mark.parametrize('url', [ven.VENUES_EP + '?q=a',
                                 ven.VENUES_EP + '/dohmh-1'])
def test_login_required(url):
    assert app.test_client().get(url).status_code == 401


@pytest.mark.parametrize('params, error', [
    ({}, ven.SEARCH_REQUIRED),
    ({'q': '   '}, ven.SEARCH_REQUIRED),
    ({'neighborhood': ' '}, ven.SEARCH_REQUIRED),
    ({'q': 'a', 'lat': '40.7'}, ven.LAT_LON_TOGETHER),
    ({'q': 'a', 'lon': '-74'}, ven.LAT_LON_TOGETHER),
    ({'lat': 'x', 'lon': '-74'}, LAT_LON_NUMERIC_ERROR),
    ({'lat': '91', 'lon': '-74'}, LAT_LON_RANGE_ERROR),
    ({'q': 'a', 'limit': '0'}, LIMIT_ERROR),
    ({'q': 'a', 'limit': '51'}, LIMIT_ERROR),
    ({'q': 'a', 'limit': 'ten'}, LIMIT_ERROR),
])
@patch('data.db_connect.read', autospec=True)
def test_search_bad_request(read, params, error):
    response = _client().get(ven.VENUES_EP, query_string=params)
    assert response.status_code == 400
    assert response.get_json() == {ven.MESSAGE: error}
    read.assert_not_called()


@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read', autospec=True)
def test_search_by_name_sorts_and_limits(read, connect):
    read.return_value = [venue('Taco Spot'), venue('Taco Bell'),
                         venue('taco bar')]
    response = _client().get(ven.VENUES_EP,
                             query_string={'q': 'TACO ', 'limit': '2'})
    assert response.status_code == 200
    assert [v['name'] for v in response.get_json()['venues']] == [
        'taco bar', 'Taco Bell']
    read.assert_called_once_with(
        'venues', no_id=False, filt={'name_key': {'$regex': '^taco'}})


@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read', autospec=True)
def test_search_in_neighborhood(read, connect):
    read.return_value = []
    response = _client().get(ven.VENUES_EP,
                             query_string={'neighborhood': ' mn0502 '})
    assert response.get_json() == {'venues': []}
    read.assert_called_once_with(
        'venues', no_id=False, filt={'neighborhood.code': 'MN0502'})


@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read', autospec=True)
def test_search_near_a_point(read, connect):
    read.return_value = [venue('Near', -74.0, 40.7),
                         venue('Far', -74.0, 40.8)]
    response = _client().get(ven.VENUES_EP, query_string={
        'q': 'x', 'lat': '40.7', 'lon': '-74'})
    assert response.status_code == 200
    venues = response.get_json()['venues']
    # Mongo's $near order is kept, with each venue's distance.
    assert [(v['name'], v['distance_km']) for v in venues] == [
        ('Near', 0), ('Far', 11.12)]
    read.assert_called_once_with(
        'venues', no_id=False, limit=10, filt={
            'name_key': {'$regex': '^x'},
            'location': {'$near': {'$geometry': {
                'type': 'Point', 'coordinates': [-74.0, 40.7]}}}})


@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read_one', autospec=True)
def test_get_venue(read_one, connect):
    read_one.return_value = venue('Joe\'s Pizza')
    response = _client().get(ven.VENUES_EP + "/dohmh-Joe's Pizza")
    assert response.status_code == 200
    assert response.get_json() == {'venue': venue('Joe\'s Pizza')}
    read_one.assert_called_once_with('venues', {'_id': "dohmh-Joe's Pizza"})


@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read_one', return_value=None, autospec=True)
def test_get_missing_venue(read_one, connect):
    response = _client().get(ven.VENUES_EP + '/dohmh-0')
    assert response.status_code == 404
    assert response.get_json() == {ven.MESSAGE: ven.VENUE_NOT_FOUND}


@patch('data.db_connect.read_one', autospec=True)
def test_menu(read):
    url = '/venues/branch/menu'
    assert app.test_client().post(url).status_code == 405
    read.return_value = None
    assert _client().get(url).status_code == 404
    read.assert_called_once_with('venues', {'_id': 'branch'})
    for snapshot in (None, {'_id': 'branch', 'items': [{'name': 'Taco'}]}):
        caches.clear_all()
        read.side_effect = [venue('branch'), snapshot]
        assert _client().get(url).get_json() == {'menu': snapshot}
        read.assert_called_with('venue_menus', {'_id': 'branch'})
