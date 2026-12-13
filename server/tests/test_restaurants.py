from unittest.mock import MagicMock, patch

import pytest

import server.restaurants as rest
from server.endpoints import app
from server.neighborhoods import LAT_LON_RANGE_ERROR


from security.tokens import create_access_token

TEST_JWT_SECRET = 'test-only-secret-key-at-least-32-characters'


@pytest.fixture(autouse=True)
def jwt_config(monkeypatch):
    monkeypatch.setitem(app.config, 'JWT_SECRET_KEY', TEST_JWT_SECRET)


A_RESID = '507f1f77bcf86cd799439011'


@pytest.mark.parametrize('method', ['get', 'post'])
def test_login_required(method):
    response = getattr(app.test_client(), method)(rest.RESTAURANTS_EP)
    assert response.status_code == 401


@pytest.mark.parametrize('method', ['get', 'put', 'delete'])
def test_edit_delete_login_required(method):
    url = rest.RESTAURANTS_EP + f'/{A_RESID}'
    response = getattr(app.test_client(), method)(url)
    assert response.status_code == 401


@pytest.mark.parametrize('resid', [A_RESID, 'not-an-object-id'])
@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read_one', return_value=None, autospec=True)
@patch('data.db_connect.update', autospec=True)
@patch('data.db_connect.delete', autospec=True)
def test_edit_delete_not_found(delete, update, read_one, connect, resid):
    update.return_value = MagicMock(matched_count=0)
    delete.return_value = 0
    client = app.test_client()
    token = create_access_token(
        'bob', TEST_JWT_SECRET)
    client.environ_base['HTTP_AUTHORIZATION'] = f'Bearer {token}'
    url = rest.RESTAURANTS_EP + f'/{resid}'
    assert client.get(url).status_code == 404
    response = client.put(url, json={'name': 'Tacos', 'city': 'NY'})
    assert response.status_code == 404
    assert client.delete(url).status_code == 404


@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.update_raw', autospec=True)
@patch('data.db_connect.update', autospec=True)
@patch('data.db_connect.delete', autospec=True)
def test_edit_delete_success(delete, update, update_raw, connect):
    update.return_value = MagicMock(matched_count=1)
    delete.return_value = 1
    client = app.test_client()
    token = create_access_token(
        'bob', TEST_JWT_SECRET)
    client.environ_base['HTTP_AUTHORIZATION'] = f'Bearer {token}'
    url = rest.RESTAURANTS_EP + f'/{A_RESID}'

    response = client.put(url, json={'name': ' Tacos ', 'city': ' NY '})
    assert response.status_code == 200
    assert response.get_json()['restaurant'] == {
        '_id': A_RESID, 'user': 'bob', 'name': 'Tacos', 'city': 'NY',
        'cuisine': '', 'notes': '', 'rating': None, 'location': None,
        'neighborhood': None, 'status': 'visited', 'venue_id': None}

    assert client.delete(url).status_code == 200
    # The deleted place also leaves the user's ranked list.
    update_raw.assert_called_once_with(
        'rankings', {'_id': 'bob'},
        {'$pull': {'ordered': {'restaurant_id': A_RESID}},
         '$inc': {'version': 1}})


@pytest.mark.parametrize('resid', [A_RESID, 'not-an-object-id'])
@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.update_raw', autospec=True)
@patch('data.db_connect.delete', return_value=0, autospec=True)
def test_delete_not_found_leaves_rankings(delete, update_raw, connect,
                                          resid):
    client = _authed_client()
    response = client.delete(rest.RESTAURANTS_EP + f'/{resid}')
    assert response.status_code == 404
    update_raw.assert_not_called()


@pytest.mark.parametrize('payload', [
    {}, [], {'name': 'Tacos'}, {'name': ' ', 'city': 'NY'},
    {'name': 'Tacos', 'city': 'NY', 'notes': 42},
    {'name': 'Tacos', 'city': 'NY', 'rating': 11},
    {'name': 'Tacos', 'city': 'NY', 'rating': '9'},
    {'name': 'Tacos', 'city': 'NY', 'rating': True},
])
@patch('data.db_connect.create', autospec=True)
def test_invalid_restaurant(create, payload):
    client = app.test_client()
    token = create_access_token(
        'bob', TEST_JWT_SECRET)
    client.environ_base['HTTP_AUTHORIZATION'] = f'Bearer {token}'
    assert client.post(rest.RESTAURANTS_EP, json=payload).status_code == 400
    create.assert_not_called()


@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read', return_value=[], autospec=True)
@patch('data.db_connect.create', autospec=True)
def test_personal_list(create, read, connect):
    create.return_value.inserted_id = '123'
    for username in ('bob', 'alice'):
        client = app.test_client()
        token = create_access_token(
            username, TEST_JWT_SECRET)
        client.environ_base['HTTP_AUTHORIZATION'] = f'Bearer {token}'
        response = client.post(rest.RESTAURANTS_EP, json={
            'name': ' Tacos ', 'city': ' NY ', 'user': 'someone-else'})
        assert response.status_code == 201
        assert response.get_json()['restaurant'] == {
            '_id': '123', 'user': username, 'name': 'Tacos', 'city': 'NY',
            'cuisine': '', 'notes': '', 'rating': None,
            'neighborhood': None, 'status': 'visited'}
        response = client.get(rest.RESTAURANTS_EP + '?user=someone-else')
        assert response.get_json() == {'restaurants': []}
        read.assert_called_with(rest.RESTAURANTS_COLLECT, no_id=False,
                                filt={'user': username})


@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read', autospec=True)
def test_list_sorted_by_rating(read, connect):
    read.return_value = [{'name': 'a', 'rating': 5}, {'name': 'b'},
                         {'name': 'c', 'rating': 9.5},
                         {'name': 'd', 'rating': 0}]
    client = app.test_client()
    token = create_access_token(
        'bob', TEST_JWT_SECRET)
    client.environ_base['HTTP_AUTHORIZATION'] = f'Bearer {token}'
    names = [r['name'] for r in
             client.get(rest.RESTAURANTS_EP).get_json()['restaurants']]
    assert names == ['c', 'a', 'd', 'b']


SOHO = {
    '_id': 'nyc-soho', 'type': 'neighborhood', 'name': 'SoHo',
    'borough': 'Manhattan', 'code': 'MN0201',
    'boundary': {'type': 'MultiPolygon', 'coordinates': []},
}


@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read_one', return_value=dict(SOHO), autospec=True)
@patch('data.db_connect.create', autospec=True)
def test_create_in_neighborhood(create, read_one, connect):
    create.return_value.inserted_id = '123'
    client = app.test_client()
    token = create_access_token(
        'bob', TEST_JWT_SECRET)
    client.environ_base['HTTP_AUTHORIZATION'] = f'Bearer {token}'
    response = client.post(rest.RESTAURANTS_EP, json={
        'name': 'Tacos', 'city': 'NY', 'lat': 40.72, 'lon': -74.0})
    assert response.status_code == 201
    restaurant = response.get_json()['restaurant']
    assert restaurant['location'] == {
        'type': 'Point', 'coordinates': [-74.0, 40.72]}
    assert restaurant['neighborhood'] == {
        'name': 'SoHo', 'borough': 'Manhattan', 'code': 'MN0201'}
    stored = create.call_args.args[1]
    assert stored['location'] == restaurant['location']
    assert stored['neighborhood'] == restaurant['neighborhood']


@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read_one', return_value=None, autospec=True)
@patch('data.db_connect.create', autospec=True)
def test_create_outside_neighborhoods(create, read_one, connect):
    create.return_value.inserted_id = '123'
    client = app.test_client()
    token = create_access_token(
        'bob', TEST_JWT_SECRET)
    client.environ_base['HTTP_AUTHORIZATION'] = f'Bearer {token}'
    response = client.post(rest.RESTAURANTS_EP, json={
        'name': 'Tacos', 'city': 'NY', 'lat': 0, 'lon': 0})
    assert response.status_code == 201
    restaurant = response.get_json()['restaurant']
    assert restaurant['location'] == {
        'type': 'Point', 'coordinates': [0.0, 0.0]}
    assert restaurant['neighborhood'] is None
    assert create.call_args.args[1]['neighborhood'] is None


@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read_one', autospec=True)
@patch('data.db_connect.create', autospec=True)
def test_create_without_location(create, read_one, connect):
    create.return_value.inserted_id = '123'
    client = app.test_client()
    token = create_access_token(
        'bob', TEST_JWT_SECRET)
    client.environ_base['HTTP_AUTHORIZATION'] = f'Bearer {token}'
    response = client.post(
        rest.RESTAURANTS_EP, json={'name': 'Tacos', 'city': 'NY'})
    assert response.status_code == 201
    restaurant = response.get_json()['restaurant']
    assert 'location' not in restaurant
    assert restaurant['neighborhood'] is None
    read_one.assert_not_called()


@pytest.mark.parametrize('coords,message', [
    ({'lat': 40.72}, 'lat and lon must be given together'),
    ({'lon': -74.0}, 'lat and lon must be given together'),
    ({'lat': '40.72', 'lon': -74.0}, 'lat and lon must be numbers'),
    ({'lat': True, 'lon': -74.0}, 'lat and lon must be numbers'),
    ({'lat': 91, 'lon': -74.0}, LAT_LON_RANGE_ERROR),
    ({'lat': 40.72, 'lon': -181}, LAT_LON_RANGE_ERROR),
    ({'lat': 10 ** 400, 'lon': 0}, LAT_LON_RANGE_ERROR),
])
@patch('data.db_connect.create', autospec=True)
def test_invalid_location(create, coords, message):
    client = app.test_client()
    token = create_access_token(
        'bob', TEST_JWT_SECRET)
    client.environ_base['HTTP_AUTHORIZATION'] = f'Bearer {token}'
    response = client.post(
        rest.RESTAURANTS_EP, json={'name': 'Tacos', 'city': 'NY', **coords})
    assert response.status_code == 400
    assert response.get_json()[rest.MESSAGE] == message
    create.assert_not_called()


@patch('data.db_connect.create', autospec=True)
def test_nan_location(create):
    client = app.test_client()
    token = create_access_token(
        'bob', TEST_JWT_SECRET)
    client.environ_base['HTTP_AUTHORIZATION'] = f'Bearer {token}'
    # json= can't encode NaN; Flask's parser accepts the raw literal.
    response = client.post(
        rest.RESTAURANTS_EP, content_type='application/json',
        data='{"name": "Tacos", "city": "NY", "lat": NaN, "lon": 0}')
    assert response.status_code == 400
    assert response.get_json()[rest.MESSAGE] == LAT_LON_RANGE_ERROR
    create.assert_not_called()


@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read_one', return_value=dict(SOHO), autospec=True)
@patch('data.db_connect.update', autospec=True)
def test_update_with_location(update, read_one, connect):
    update.return_value = MagicMock(matched_count=1)
    client = app.test_client()
    token = create_access_token(
        'bob', TEST_JWT_SECRET)
    client.environ_base['HTTP_AUTHORIZATION'] = f'Bearer {token}'
    response = client.put(
        rest.RESTAURANTS_EP + f'/{A_RESID}',
        json={'name': 'Tacos', 'city': 'NY', 'lat': 40.72, 'lon': -74.0})
    assert response.status_code == 200
    stored = update.call_args.args[2]
    assert stored['location']['coordinates'] == [-74.0, 40.72]
    assert stored['neighborhood']['name'] == 'SoHo'


@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read_one', autospec=True)
@patch('data.db_connect.update', autospec=True)
def test_update_without_location_clears_it(update, read_one, connect):
    update.return_value = MagicMock(matched_count=1)
    client = app.test_client()
    token = create_access_token(
        'bob', TEST_JWT_SECRET)
    client.environ_base['HTTP_AUTHORIZATION'] = f'Bearer {token}'
    response = client.put(
        rest.RESTAURANTS_EP + f'/{A_RESID}',
        json={'name': 'Tacos', 'city': 'NY'})
    assert response.status_code == 200
    stored = update.call_args.args[2]
    assert stored['location'] is None
    assert stored['neighborhood'] is None
    restaurant = response.get_json()['restaurant']
    assert restaurant['location'] is None
    assert restaurant['neighborhood'] is None
    read_one.assert_not_called()


@pytest.mark.parametrize('method,path', [
    ('get', '/restaurants'),
    ('post', '/restaurants'),
    ('put', '/restaurants/' + A_RESID),
    ('delete', '/restaurants/' + A_RESID),
])
@pytest.mark.parametrize('kind', ['invalid', 'wrong-key', 'cookie'])
@patch('data.db_connect.connect_db', autospec=True)
def test_reject_bad_auth(connect, method, path, kind):
    client = app.test_client()
    headers = {}
    if kind == 'invalid':
        headers['Authorization'] = 'Bearer invalid-token'
    elif kind == 'wrong-key':
        token = create_access_token('bob', 'wrong-signing-key' * 3)
        headers['Authorization'] = f'Bearer {token}'
    else:
        with client.session_transaction() as sess:
            sess['user'] = 'bob'
    response = getattr(client, method)(path, headers=headers)
    assert response.status_code == 401
    connect.assert_not_called()


@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read_one', autospec=True)
def test_get_one(read_one, connect):
    read_one.return_value = {'_id': A_RESID, 'user': 'bob', 'name': 'Tacos'}
    client = app.test_client()
    token = create_access_token('bob', TEST_JWT_SECRET)
    client.environ_base['HTTP_AUTHORIZATION'] = f'Bearer {token}'
    response = client.get(rest.RESTAURANTS_EP + f'/{A_RESID}')
    assert response.status_code == 200
    assert response.get_json() == {'restaurant': read_one.return_value}
    filt = read_one.call_args.args[1]
    assert filt['user'] == 'bob' and str(filt['_id']) == A_RESID


NEAR_LAT, NEAR_LON = 40.72, -74.0


def _authed_client(username='bob'):
    client = app.test_client()
    token = create_access_token(username, TEST_JWT_SECRET)
    client.environ_base['HTTP_AUTHORIZATION'] = f'Bearer {token}'
    return client


@pytest.mark.parametrize('params,expected', [
    ({'q': ' RAMEN '}, ['Ramen House', 'Ramen Bar']),
    ({'cuisine': ' JAPANESE '}, ['Sushi', 'Ramen House', 'Ramen Bar']),
    ({'min_rating': '8'}, ['Sushi', 'Ramen House']),
    ({'q': 'ramen', 'cuisine': 'japanese', 'min_rating': '8'},
     ['Ramen House']),
    ({'min_rating': '0'}, ['Sushi', 'Ramen House', 'Tacos']),
    ({'min_rating': '10'}, ['Sushi']),
    ({'q': '.*'}, []),
    ({'q': '  ', 'cuisine': ' '},
     ['Sushi', 'Ramen House', 'Tacos', 'Ramen Bar']),
])
@patch('data.db_connect.read', autospec=True)
def test_list_filters(read, params, expected):
    read.return_value = [
        {'name': 'Ramen Bar', 'cuisine': 'Japanese', 'rating': None},
        {'name': 'Tacos', 'cuisine': 'Mexican', 'rating': 0},
        {'name': 'Ramen House', 'cuisine': 'Japanese', 'rating': 8},
        {'name': 'Sushi', 'cuisine': 'Japanese', 'rating': 10},
    ]
    response = _authed_client().get(
        rest.RESTAURANTS_EP, query_string={**params, 'user': 'alice'})
    assert response.status_code == 200
    assert [r['name'] for r in response.get_json()['restaurants']] == expected
    read.assert_called_once_with(
        rest.RESTAURANTS_COLLECT, no_id=False, filt={'user': 'bob'})


@pytest.mark.parametrize('rating', ['', 'abc', '-1', '11', 'nan', 'inf'])
@patch('data.db_connect.read', autospec=True)
def test_list_invalid_min_rating(read, rating):
    response = _authed_client().get(
        rest.RESTAURANTS_EP, query_string={'min_rating': rating})
    assert response.status_code == 400
    read.assert_not_called()


def _near_filter(lat, lon, radius_km, username='bob'):
    return {
        'user': username,
        'location': {'$geoWithin': {'$centerSphere': [
            [lon, lat], radius_km / 6371]}},
    }


@patch('data.db_connect.create', autospec=True)
@patch('data.db_connect.update', autospec=True)
def test_want_to_try_then_visit(update, create):
    create.return_value.inserted_id = A_RESID
    update.return_value.matched_count = 1
    client = _authed_client()
    payload = {'name': 'Tacos', 'city': 'NY', 'status': 'want_to_try'}
    response = client.post(rest.RESTAURANTS_EP, json=payload)
    assert response.status_code == 201
    assert response.json['restaurant']['status'] == 'want_to_try'
    assert response.json['restaurant']['rating'] is None
    payload.update(status='visited', rating=9)
    response = client.put(f'{rest.RESTAURANTS_EP}/{A_RESID}', json=payload)
    assert response.status_code == 200
    assert response.json['restaurant']['status'] == 'visited'
    assert response.json['restaurant']['rating'] == 9
    assert update.call_args.args[1]['user'] == 'bob'


@pytest.mark.parametrize('payload', [
    {'status': 'unknown'}, {'status': None}, {'status': []},
    {'status': 'want_to_try', 'rating': 8},
])
@patch('data.db_connect.create', autospec=True)
@patch('data.db_connect.update', autospec=True)
def test_invalid_status_payload(update, create, payload):
    client = _authed_client()
    body = {'name': 'Tacos', 'city': 'NY', **payload}
    assert client.post(rest.RESTAURANTS_EP, json=body).status_code == 400
    assert client.put(f'{rest.RESTAURANTS_EP}/{A_RESID}',
                      json=body).status_code == 400
    create.assert_not_called()
    update.assert_not_called()


@pytest.mark.parametrize('params,expected', [
    ({'status': 'visited'}, ['Old favorite']),
    ({'status': 'want_to_try'}, ['New place']),
    ({'status': 'want_to_try', 'min_rating': '0'}, []),
    ({'status': 'want_to_try', 'q': 'new', 'cuisine': 'Mexican'},
     ['New place']),
])
@patch('data.db_connect.read', autospec=True)
def test_status_filter_with_legacy_entries(read, params, expected):
    read.return_value = [
        {'name': 'Old favorite', 'rating': 8},
        {'name': 'New place', 'status': 'want_to_try',
         'rating': None, 'cuisine': 'Mexican'},
    ]
    response = _authed_client().get(rest.RESTAURANTS_EP, query_string=params)
    assert response.status_code == 200
    assert [r['name'] for r in response.json['restaurants']] == expected
    assert all('status' in r for r in response.json['restaurants'])
    assert read.call_args.kwargs['filt'] == {'user': 'bob'}


@patch('data.db_connect.read', autospec=True)
def test_invalid_status_filter(read):
    response = _authed_client().get('/restaurants?status=unknown')
    assert response.status_code == 400
    read.assert_not_called()


def _saved(name, lat, lon):
    return {'_id': name, 'user': 'bob', 'name': name,
            'location': {'type': 'Point', 'coordinates': [lon, lat]}}


@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read', autospec=True)
def test_nearby_sorted_by_distance(read, connect):
    read.return_value = [
        _saved('far', 40.73, -74.0),
        _saved('here', NEAR_LAT, NEAR_LON),
        _saved('near', 40.721, -74.0),
    ]
    response = _authed_client().get(rest.RESTAURANTS_NEARBY_EP, query_string={
        'lat': NEAR_LAT, 'lon': NEAR_LON, 'radius_km': 5})
    assert response.status_code == 200
    restaurants = response.get_json()['restaurants']
    assert [(r['name'], r['distance_km']) for r in restaurants] == [
        ('here', 0.0), ('near', 0.11), ('far', 1.11)]
    read.assert_called_once_with(
        rest.RESTAURANTS_COLLECT, no_id=False,
        filt=_near_filter(NEAR_LAT, NEAR_LON, 5))


@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read', return_value=[], autospec=True)
def test_nearby_default_radius(read, connect):
    response = _authed_client().get(rest.RESTAURANTS_NEARBY_EP, query_string={
        'lat': NEAR_LAT, 'lon': NEAR_LON})
    assert response.status_code == 200
    read.assert_called_once_with(
        rest.RESTAURANTS_COLLECT, no_id=False,
        filt=_near_filter(NEAR_LAT, NEAR_LON, 2))


@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read', return_value=[], autospec=True)
def test_nearby_empty(read, connect):
    response = _authed_client().get(rest.RESTAURANTS_NEARBY_EP, query_string={
        'lat': 0, 'lon': 0})
    assert response.status_code == 200
    assert response.get_json() == {'restaurants': []}


@pytest.mark.parametrize('params', [
    {},
    {'lat': 'abc', 'lon': '-74'},
    {'lat': '91', 'lon': '0'},
    {'lat': '0', 'lon': '181'},
    {'lat': 'nan', 'lon': '0'},
])
@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read', autospec=True)
def test_nearby_bad_lat_lon(read, connect, params):
    response = _authed_client().get(
        rest.RESTAURANTS_NEARBY_EP, query_string=params)
    assert response.status_code == 400
    read.assert_not_called()


@pytest.mark.parametrize('radius_km', ['0', '-1', '51', 'abc', 'nan', 'inf'])
@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read', autospec=True)
def test_nearby_bad_radius(read, connect, radius_km):
    response = _authed_client().get(rest.RESTAURANTS_NEARBY_EP, query_string={
        'lat': NEAR_LAT, 'lon': NEAR_LON, 'radius_km': radius_km})
    assert response.status_code == 400
    assert response.get_json() == {
        rest.MESSAGE: 'radius_km must be greater than 0 and at most 50'}
    read.assert_not_called()


@patch('data.db_connect.connect_db', autospec=True)
def test_nearby_login_required(connect):
    response = app.test_client().get(rest.RESTAURANTS_NEARBY_EP, query_string={
        'lat': NEAR_LAT, 'lon': NEAR_LON})
    assert response.status_code == 401
    connect.assert_not_called()


@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read', return_value=[], autospec=True)
@patch('data.db_connect.read_one', autospec=True)
def test_nearby_not_routed_as_resid(read_one, read, connect):
    client = _authed_client()
    response = client.get(rest.RESTAURANTS_NEARBY_EP, query_string={
        'lat': NEAR_LAT, 'lon': NEAR_LON})
    assert response.status_code == 200
    assert response.get_json() == {'restaurants': []}
    # Missing params get the nearby 400, not the single-restaurant 404.
    assert client.get(rest.RESTAURANTS_NEARBY_EP).status_code == 400
    read_one.assert_not_called()
    adapter = app.url_map.bind('localhost')
    endpoint, _ = adapter.match(rest.RESTAURANTS_NEARBY_EP)
    assert endpoint == 'restaurants_restaurants_nearby'


@pytest.mark.parametrize('cuisine,expected', [
    (' Mexican ', ['Tacos']),
    ('', ['Tacos', 'Sushi']),
])
@patch('data.db_connect.read', autospec=True)
def test_cuisine_filter(read, cuisine, expected):
    read.return_value = [
        {'name': 'Sushi', 'cuisine': 'Japanese', 'rating': None},
        {'name': 'Tacos', 'cuisine': 'Mexican', 'rating': 7},
    ]
    client = app.test_client()
    token = create_access_token('bob', TEST_JWT_SECRET)
    response = client.get(
        '/restaurants',
        query_string={'cuisine': cuisine, 'user': 'someone-else'},
        headers={'Authorization': f'Bearer {token}'})
    assert response.status_code == 200
    names = [r['name'] for r in response.get_json()['restaurants']]
    assert names == expected
    read.assert_called_once_with(
        rest.RESTAURANTS_COLLECT, no_id=False, filt={'user': 'bob'})


@pytest.mark.parametrize('borough, expected', [
    (' brooklyn ', ['Tacos']),
    ('Queens', ['Dumplings']),
    ('Bronx', []),
    ('', ['Tacos', 'Dumplings', 'No location', 'Null neighborhood']),
])
@patch('data.db_connect.read', autospec=True)
def test_borough_filter(read, borough, expected):
    read.return_value = [
        {'name': 'Tacos', 'neighborhood': {'borough': 'Brooklyn'}},
        {'name': 'Dumplings', 'neighborhood': {'borough': 'Queens'}},
        {'name': 'No location'},
        {'name': 'Null neighborhood', 'neighborhood': None},
    ]
    client = app.test_client()
    token = create_access_token('bob', TEST_JWT_SECRET)
    response = client.get(
        '/restaurants',
        query_string={'borough': borough},
        headers={'Authorization': f'Bearer {token}'})
    assert response.status_code == 200
    names = [r['name'] for r in response.get_json()['restaurants']]
    assert names == expected
    read.assert_called_once_with(
        rest.RESTAURANTS_COLLECT, no_id=False, filt={'user': 'bob'})


TIMES_SQUARE = {'name': 'Midtown-Times Square', 'borough': 'Manhattan',
                'code': 'MN0502'}
VENUE = {
    '_id': 'dohmh-90000001', 'name': 'Birria Corner',
    'name_key': 'birria corner',
    'location': {'type': 'Point', 'coordinates': [-73.9855, 40.758]},
    'neighborhood': TIMES_SQUARE, 'cuisine': 'Mexican',
    'address': '1501 Broadway, Manhattan, NY 10036',
    'source': {'dataset': '43nn-pn8j', 'camis': '90000001'},
}


@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read_one', return_value=dict(VENUE), autospec=True)
@patch('data.db_connect.create', autospec=True)
def test_create_from_venue_copies_it(create, read_one, connect):
    create.return_value.inserted_id = '123'
    response = _authed_client().post(rest.RESTAURANTS_EP, json={
        'venue_id': ' dohmh-90000001 ', 'name': 'my tacos',
        'cuisine': 'tacos', 'lat': 40.6, 'lon': -73.9, 'rating': 8})
    assert response.status_code == 201
    restaurant = response.get_json()['restaurant']
    assert restaurant == {
        '_id': '123', 'user': 'bob', 'name': 'Birria Corner',
        'city': 'New York', 'cuisine': 'Mexican', 'notes': '',
        'rating': 8, 'status': 'visited', 'venue_id': 'dohmh-90000001',
        'location': VENUE['location'], 'neighborhood': TIMES_SQUARE}
    # One lookup, of the venue: no neighborhood query of its own.
    read_one.assert_called_once_with('venues', {'_id': 'dohmh-90000001'})
    stored = create.call_args.args[1]
    assert stored['venue_id'] == 'dohmh-90000001'
    assert stored['name'] == 'Birria Corner'


@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read_one', autospec=True)
@patch('data.db_connect.create', autospec=True)
def test_create_from_venue_keeps_own_cuisine_and_city(create, read_one,
                                                      connect):
    read_one.return_value = {**VENUE, 'cuisine': None, 'neighborhood': None}
    create.return_value.inserted_id = '123'
    response = _authed_client().post(rest.RESTAURANTS_EP, json={
        'venue_id': 'dohmh-90000001', 'city': 'Brooklyn',
        'cuisine': 'birria'})
    assert response.status_code == 201
    restaurant = response.get_json()['restaurant']
    assert (restaurant['cuisine'], restaurant['city'],
            restaurant['neighborhood']) == ('birria', 'Brooklyn', None)


@pytest.mark.parametrize('payload, found', [
    ({'venue_id': 'dohmh-0'}, None),
    ({'venue_id': 42}, VENUE),
    ({'venue_id': '  '}, VENUE),
    ({'venue_id': 'dohmh-90000001', 'city': ' '}, VENUE),
    ({'venue_id': 'dohmh-90000001', 'rating': 11}, VENUE),
])
@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read_one', autospec=True)
@patch('data.db_connect.create', autospec=True)
def test_create_from_bad_venue(create, read_one, connect, payload, found):
    read_one.return_value = found and dict(found)
    response = _authed_client().post(rest.RESTAURANTS_EP, json=payload)
    assert response.status_code == 400
    create.assert_not_called()


@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read_one', return_value=None, autospec=True)
@patch('data.db_connect.create', autospec=True)
def test_unknown_venue_says_so(create, read_one, connect):
    response = _authed_client().post(
        rest.RESTAURANTS_EP, json={'venue_id': 'dohmh-0'})
    assert response.get_json() == {rest.MESSAGE: rest.VENUE_ID_ERROR}


@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read_one', return_value=dict(VENUE), autospec=True)
@patch('data.db_connect.update', autospec=True)
def test_update_links_to_a_venue(update, read_one, connect):
    update.return_value = MagicMock(matched_count=1)
    response = _authed_client().put(
        rest.RESTAURANTS_EP + f'/{A_RESID}',
        json={'venue_id': 'dohmh-90000001', 'notes': 'go early'})
    assert response.status_code == 200
    stored = update.call_args.args[2]
    assert (stored['venue_id'], stored['name'], stored['location'],
            stored['neighborhood'], stored['cuisine'], stored['notes']) == (
        'dohmh-90000001', 'Birria Corner', VENUE['location'],
        TIMES_SQUARE, 'Mexican', 'go early')


@patch('data.db_connect.connect_db', autospec=True)
@patch('data.db_connect.read_one', autospec=True)
@patch('data.db_connect.update', autospec=True)
def test_update_without_venue_unlinks(update, read_one, connect):
    update.return_value = MagicMock(matched_count=1)
    response = _authed_client().put(
        rest.RESTAURANTS_EP + f'/{A_RESID}',
        json={'name': 'Birria Corner', 'city': 'New York'})
    assert response.status_code == 200
    stored = update.call_args.args[2]
    assert stored['venue_id'] is None and stored['location'] is None
    read_one.assert_not_called()
