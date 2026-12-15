import copy
from datetime import datetime, timedelta, timezone

import pytest
from bson import ObjectId

import data.db_connect as dbc
import server.meetup as mt
import server.votes as vt
from server.endpoints import ENDPOINT_EP, app
from server.groups import GROUP_NOT_FOUND, GROUPS_COLLECT
from server.restaurants import (
    DEFAULT_RADIUS_KM, EARTH_RADIUS_KM, RADIUS_ERROR, RESTAURANTS_COLLECT,
)
from server.states import haversine_km
from server.venues import VENUES_COLLECT

from security.tokens import create_access_token

TEST_JWT_SECRET = 'test-only-secret-key-at-least-32-characters'
# Usernames are free-form; one with Mongo-special characters on purpose.
ODD_USER = 'a.b$c'


@pytest.fixture(autouse=True)
def jwt_config(monkeypatch):
    monkeypatch.setitem(app.config, 'JWT_SECRET_KEY', TEST_JWT_SECRET)


# The real loaders, before the tastes fixture stubs them.
LOAD_MEMBERS, RECENT_MEALS, MIDPOINT_NAME = (
    mt.load_members, mt.recent_meals, mt.midpoint_name)


def taste(cuisines=None, mean=None, places=None, allergies=(), diet=()):
    """One member's taste data, as similarity.taste_data builds it."""
    return {'places': places or {}, 'cuisines': cuisines or {},
            'mean': mean,
            'restrictions': {'diet': list(diet), 'allergies': list(allergies)}}


@pytest.fixture(autouse=True)
def tastes(monkeypatch):
    """
    Stub members' taste data, recent meals and the midpoint's
    neighborhood name: empty unless a test fills them in.
    """
    state = {'members': {}, 'meals': [], 'hood': None, 'meal_reads': []}

    def recent_meals(usernames, now):
        state['meal_reads'].append(list(usernames))
        return state['meals']

    monkeypatch.setattr(mt, 'load_members', lambda usernames: {
        user: state['members'].get(user, taste()) for user in usernames})
    monkeypatch.setattr(mt, 'recent_meals', recent_meals)
    monkeypatch.setattr(mt, 'midpoint_name', lambda lat, lon: state['hood'])
    return state


def client_for(user):
    client = app.test_client()
    token = create_access_token(user, TEST_JWT_SECRET)
    client.environ_base['HTTP_AUTHORIZATION'] = f'Bearer {token}'
    return client


@pytest.fixture
def db(monkeypatch):
    """
    In-memory groups collection. read_one matches like Mongo (a scalar
    against an array field means "array contains it") and returns a copy
    with a string _id; update_raw supports the $pull/$push meetup uses.
    """
    docs = []

    def matches(doc, filt):
        return all(v in doc.get(k, []) if isinstance(doc.get(k), list)
                   else doc.get(k) == v for k, v in filt.items())

    def read_one(collection, filt):
        assert collection == GROUPS_COLLECT
        found = [d for d in docs if matches(d, filt)]
        if not found:
            return None
        return {**copy.deepcopy(found[0]), '_id': str(found[0]['_id'])}

    def update_raw(collection, filt, update_doc):
        assert collection == GROUPS_COLLECT
        assert set(filt) == {'_id'}
        for doc in docs:
            if not matches(doc, filt):
                continue
            if '$pull' in update_doc:
                user = update_doc['$pull']['locations']['user']
                doc['locations'] = [e for e in doc.get('locations', [])
                                    if e['user'] != user]
            if '$push' in update_doc:
                doc.setdefault('locations', []).append(
                    update_doc['$push']['locations'])

    monkeypatch.setattr(dbc, 'read_one', read_one)
    monkeypatch.setattr(dbc, 'update_raw', update_raw)
    return docs


def add_group(db, members, locations=(), expired=False):
    """Insert a group doc and return its id as a string."""
    # Mongo returns naive UTC datetimes.
    now = datetime.now(timezone.utc).replace(tzinfo=None)
    delta = timedelta(minutes=-1 if expired else 60)
    doc = {
        '_id': ObjectId(),
        'host': members[0],
        'members': list(members),
        'expires_at': now + delta,
        'locations': [
            {'user': user,
             'location': {'type': 'Point', 'coordinates': [lon, lat]}}
            for user, lat, lon in locations],
    }
    db.append(doc)
    return str(doc['_id'])


def max_km(center, points):
    return max(haversine_km(*center, *p) for p in points)


def average(points):
    return (sum(p[0] for p in points) / len(points),
            sum(p[1] for p in points) / len(points))


# --- fair_midpoint ---------------------------------------------------

def test_one_point_is_itself():
    assert mt.fair_midpoint([(40.7, -74.0)]) == (40.7, -74.0)


def test_duplicate_points_are_one_point():
    assert mt.fair_midpoint([(40.7, -74.0)] * 3) == (40.7, -74.0)


def test_two_points_give_their_midpoint():
    lat, lon = mt.fair_midpoint([(40.70, -74.00), (40.80, -73.90)])
    assert lat == pytest.approx(40.75)
    assert lon == pytest.approx(-73.95)


def test_right_triangle_centers_on_hypotenuse():
    # Right angle at (40.70, -74.00) on the flat plane: one leg runs
    # east, the other north.
    points = [(40.70, -74.00), (40.70, -73.95), (40.75, -74.00)]
    lat, lon = mt.fair_midpoint(points)
    assert lat == pytest.approx(40.725)
    assert lon == pytest.approx(-73.975)


def test_collinear_points_use_the_outer_pair():
    points = [(40.70, -74.00), (40.75, -73.95), (40.80, -73.90)]
    lat, lon = mt.fair_midpoint(points)
    assert lat == pytest.approx(40.75)
    assert lon == pytest.approx(-73.95)


def test_acute_triangle_uses_circumcircle():
    points = [(40.70, -74.00), (40.70, -73.96), (40.73, -73.98)]
    center = mt.fair_midpoint(points)
    distances = [haversine_km(*center, *p) for p in points]
    # Every vertex is on the circle, so all are (nearly) equidistant.
    assert max(distances) - min(distances) < 0.01


def test_cluster_and_outlier_meet_halfway_not_at_average():
    cluster = [(40.700, -74.000), (40.701, -73.999), (40.700, -73.999)]
    far = (40.800, -73.900)
    points = cluster + [far]
    lat, lon = mt.fair_midpoint(points)
    # Halfway between the far point and the cluster point farthest
    # from it, (40.700, -74.000).
    assert lat == pytest.approx(40.75)
    assert lon == pytest.approx(-73.95)
    avg = average(points)
    assert haversine_km(lat, lon, *avg) > 3
    assert max_km((lat, lon), points) < max_km(avg, points) - 3


@pytest.mark.parametrize('points', [
    [(40.70, -74.00), (40.80, -73.90)],
    [(40.70, -74.00), (40.70, -73.95), (40.75, -74.00)],
    [(40.700, -74.000), (40.701, -73.999), (40.700, -73.999),
     (40.800, -73.900)],
    [(40.71, -74.01), (40.73, -73.99), (40.76, -73.98), (40.68, -73.94),
     (40.69, -73.99), (40.71, -73.95)],
    [(34.05, -118.25), (34.06, -118.24), (34.10, -118.33),
     (33.99, -118.47), (34.02, -118.40)],
])
def test_never_worse_than_average(points):
    center = mt.fair_midpoint(points)
    assert max_km(center, points) <= max_km(average(points), points) + 1e-6


# --- PUT /groups/<id>/location ---------------------------------------

def location_url(group_id):
    return f'/groups/{group_id}/location'


def midpoint_url(group_id):
    return f'/groups/{group_id}/midpoint'


def test_put_saves_and_replaces(db):
    group_id = add_group(db, ['bob', ODD_USER])
    me = client_for(ODD_USER)

    response = me.put(location_url(group_id),
                      json={'lat': 40.7, 'lon': -74.0})
    assert response.status_code == 200
    assert response.get_json() == {'location': {'lat': 40.7, 'lon': -74.0}}
    assert db[0]['locations'] == [{
        'user': ODD_USER,
        'location': {'type': 'Point', 'coordinates': [-74.0, 40.7]}}]

    response = me.put(location_url(group_id), json={'lat': 41, 'lon': -73})
    assert response.status_code == 200
    assert db[0]['locations'] == [{
        'user': ODD_USER,
        'location': {'type': 'Point', 'coordinates': [-73, 41]}}]


def test_put_keeps_other_members_locations(db):
    group_id = add_group(db, ['bob', 'alice'],
                         locations=[('bob', 40.7, -74.0)])
    client_for('alice').put(location_url(group_id),
                            json={'lat': 40.8, 'lon': -73.9})
    assert [e['user'] for e in db[0]['locations']] == ['bob', 'alice']


@pytest.mark.parametrize('group_id', ['not-an-id', str(ObjectId())])
def test_put_unknown_group(db, group_id):
    response = client_for('bob').put(location_url(group_id),
                                     json={'lat': 40.7, 'lon': -74.0})
    assert response.status_code == 404
    assert response.get_json() == {mt.MESSAGE: mt.GROUP_NOT_FOUND}


def test_put_non_member(db):
    group_id = add_group(db, ['bob'])
    response = client_for('alice').put(location_url(group_id),
                                       json={'lat': 40.7, 'lon': -74.0})
    assert response.status_code == 404
    assert db[0]['locations'] == []


def test_put_expired_group(db):
    group_id = add_group(db, ['bob'], expired=True)
    response = client_for('bob').put(location_url(group_id),
                                     json={'lat': 40.7, 'lon': -74.0})
    assert response.status_code == 404
    assert db[0]['locations'] == []


@pytest.mark.parametrize('body', [
    {'lon': -74.0},
    {'lat': 40.7},
    {},
    {'lat': 'abc', 'lon': -74.0},
    {'lat': '40.7', 'lon': '-74.0'},
    {'lat': True, 'lon': -74.0},
    {'lat': 40.7, 'lon': False},
    {'lat': None, 'lon': None},
    {'lat': 91, 'lon': -74.0},
    {'lat': 40.7, 'lon': -180.5},
    {'lat': 10 ** 400, 'lon': 0},
    [40.7, -74.0],
])
def test_put_bad_body(db, body):
    group_id = add_group(db, ['bob'])
    response = client_for('bob').put(location_url(group_id), json=body)
    assert response.status_code == 400
    assert db[0]['locations'] == []


@pytest.mark.parametrize('raw', [
    '{"lat": NaN, "lon": -74.0}',
    '{"lat": 40.7, "lon": Infinity}',
    'not json',
])
def test_put_non_finite_or_invalid_json(db, raw):
    group_id = add_group(db, ['bob'])
    response = client_for('bob').put(
        location_url(group_id), data=raw, content_type='application/json')
    assert response.status_code == 400
    assert db[0]['locations'] == []


@pytest.mark.parametrize('method, url', [
    ('put', location_url(ObjectId())),
    ('get', midpoint_url(ObjectId())),
])
def test_login_required(method, url):
    assert getattr(app.test_client(), method)(url).status_code == 401


# --- GET /groups/<id>/midpoint ---------------------------------------

def test_midpoint_two_members(db):
    group_id = add_group(db, ['bob', ODD_USER], locations=[
        ('bob', 40.70, -74.00), (ODD_USER, 40.80, -73.90)])
    response = client_for('bob').get(midpoint_url(group_id))
    assert response.status_code == 200
    body = response.get_json()
    assert body['midpoint'] == {'lat': 40.75, 'lon': -73.95}
    assert body['located'] == 2
    assert body['members'] == 2
    expected = haversine_km(40.75, -73.95, 40.70, -74.00)
    assert body['max_km'] == round(expected, 2)
    assert 6.5 < body['max_km'] < 7.5


def test_midpoint_rounds_to_six_decimals(db):
    group_id = add_group(db, ['bob', 'alice'], locations=[
        ('bob', 40.7000001, -74.0000003), ('alice', 40.7123457, -73.9876543)])
    body = client_for('bob').get(midpoint_url(group_id)).get_json()
    for value in body['midpoint'].values():
        assert value == round(value, 6)


def test_midpoint_ignores_people_who_left(db):
    group_id = add_group(db, ['bob', 'alice'], locations=[
        ('bob', 40.70, -74.00), ('carol', 41.50, -72.00),
        ('alice', 40.80, -73.90)])
    body = client_for('alice').get(midpoint_url(group_id)).get_json()
    assert body['midpoint'] == {'lat': 40.75, 'lon': -73.95}
    assert body['located'] == 2
    assert body['members'] == 2


def test_midpoint_counts_members_without_locations(db):
    group_id = add_group(db, ['bob', 'alice', 'dan'],
                         locations=[('bob', 40.70, -74.00)])
    body = client_for('dan').get(midpoint_url(group_id)).get_json()
    assert body == {'midpoint': {'lat': 40.70, 'lon': -74.00},
                    'located': 1, 'members': 3, 'max_km': 0}


def test_midpoint_uses_latest_entry_per_user(db):
    # Two interleaved PUTs could leave two entries; the last one wins.
    group_id = add_group(db, ['bob'], locations=[
        ('bob', 10.0, 10.0), ('bob', 40.7, -74.0)])
    body = client_for('bob').get(midpoint_url(group_id)).get_json()
    assert body['midpoint'] == {'lat': 40.7, 'lon': -74.0}
    assert body['located'] == 1


@pytest.mark.parametrize('locations', [
    [],
    [('carol', 40.7, -74.0)],
])
def test_midpoint_no_locations(db, locations):
    group_id = add_group(db, ['bob', 'alice'], locations=locations)
    response = client_for('bob').get(midpoint_url(group_id))
    assert response.status_code == 404
    assert response.get_json() == {mt.MESSAGE: mt.NO_LOCATIONS}


def test_midpoint_without_locations_field(db):
    group_id = add_group(db, ['bob'])
    del db[0]['locations']
    response = client_for('bob').get(midpoint_url(group_id))
    assert response.status_code == 404


@pytest.mark.parametrize('user, expired', [('alice', False), ('bob', True)])
def test_midpoint_hidden_from_non_members_and_when_expired(db, user,
                                                           expired):
    group_id = add_group(db, ['bob'], locations=[('bob', 40.7, -74.0)],
                         expired=expired)
    response = client_for(user).get(midpoint_url(group_id))
    assert response.status_code == 404
    assert response.get_json() == {mt.MESSAGE: mt.GROUP_NOT_FOUND}


def test_midpoint_bad_id(db):
    response = client_for('bob').get(midpoint_url('not-an-id'))
    assert response.status_code == 404


def test_midpoint_has_no_usernames_or_raw_locations(db):
    group_id = add_group(db, ['bob', ODD_USER], locations=[
        ('bob', 40.70, -74.00), (ODD_USER, 40.80, -73.90)])
    response = client_for('bob').get(midpoint_url(group_id))
    text = response.get_data(as_text=True)
    assert 'bob' not in text
    assert ODD_USER not in text
    assert '40.8' not in text and '40.7,' not in text
    assert set(response.get_json()) == {
        'midpoint', 'located', 'members', 'max_km'}


# --- /endpoints ------------------------------------------------------

def test_routes_listed_in_endpoints():
    listed = app.test_client().get(ENDPOINT_EP).get_json()[
        'Available endpoints']
    assert '/groups/<string:group_id>/location' in listed
    assert '/groups/<string:group_id>/midpoint' in listed


# --- GET /groups/<id>/suggestions ------------------------------------

BOB_AT = ('bob', 40.70, -74.00)
AMY_AT = ('amy', 40.80, -73.90)
MID_LAT, MID_LON = mt.fair_midpoint([BOB_AT[1:], AMY_AT[1:]])
LIMIT_ERROR = 'limit must be an integer from 1 to 50'


def suggestions_url(group_id):
    return f'/groups/{group_id}/suggestions'


class FakeRestaurants(list):
    """
    In-memory restaurants collection that records each read filter.
    venues is what a catalog read returns, and venue_reads its filters.
    """

    def __init__(self):
        super().__init__()
        self.reads = []
        self.venues = []
        self.venue_reads = []


@pytest.fixture
def restaurants(monkeypatch):
    docs = FakeRestaurants()

    def read(collection, no_id=True, filt=None, **kwargs):
        assert no_id is False
        if collection == VENUES_COLLECT:
            docs.venue_reads.append(filt)
            ids = filt.get('_id', {}).get('$in')
            return [copy.deepcopy(v) for v in docs.venues
                    if ids is None or v['_id'] in ids]
        assert collection == RESTAURANTS_COLLECT
        docs.reads.append(filt)
        # The geo read leaves out entries saved outside the radius.
        nearby = 'location' in (filt or {})
        return [{**d, '_id': str(d['_id'])} for d in docs
                if not (nearby and d.get('outside'))]

    monkeypatch.setattr(dbc, 'read', read)
    return docs


def add_rest(restaurants, user, name, rating=None, dlat=0.0, hood=None,
             cuisine='', venue_id=None, outside=False):
    """
    Save a restaurant dlat degrees north of the group midpoint; outside
    puts it beyond the search radius.
    """
    doc = {
        'venue_id': venue_id,
        'outside': outside,
        '_id': ObjectId(),
        'user': user,
        'name': name,
        'cuisine': cuisine,
        'rating': rating,
        'location': {'type': 'Point',
                     'coordinates': [MID_LON, MID_LAT + dlat]},
        'neighborhood': None if hood is None else {'code': hood},
    }
    restaurants.append(doc)
    return str(doc['_id'])


@pytest.fixture
def group(db):
    return add_group(db, ['bob', 'amy', 'cy'], locations=[BOB_AT, AMY_AT])


def suggest(group_id, user='bob', query=''):
    return client_for(user).get(suggestions_url(group_id) + query)


def names(response):
    return [s['name'] for s in response.get_json()['suggestions']]


def km_from_mid(dlat):
    return round(haversine_km(MID_LAT, MID_LON, MID_LAT + dlat, MID_LON), 2)


def test_suggestions_exact_read_filter(group, restaurants):
    response = suggest(group, query='?radius_km=3')
    assert response.status_code == 200
    # Places near the midpoint, then every member's entries, to show
    # the same entry per place as the vote tally.
    assert restaurants.reads == [{
        'user': {'$in': ['bob', 'amy', 'cy']},
        'location': {'$geoWithin': {'$centerSphere': [
            [MID_LON, MID_LAT], 3 / EARTH_RADIUS_KM]}},
    }, {'user': {'$in': ['bob', 'amy', 'cy']}}]


def test_suggestions_defaults_and_shape(group, restaurants):
    add_rest(restaurants, 'bob', 'Taco Spot', rating=8, dlat=0.01)
    body = suggest(group).get_json()
    assert body['radius_km'] == 2 == DEFAULT_RADIUS_KM
    assert body['midpoint'] == {
        'lat': round(MID_LAT, 6), 'lon': round(MID_LON, 6)}
    centre = restaurants.reads[0]['location']['$geoWithin']['$centerSphere']
    assert centre[1] == DEFAULT_RADIUS_KM / EARTH_RADIUS_KM
    assert body['pick'] is None  # nobody has cuisine opinions
    [only] = body['suggestions']
    assert set(only) == {'restaurant_id', 'name', 'cuisine', 'group_score',
                         'estimated', 'rating', 'saved_by', 'distance_km',
                         'avg_km', 'est_trip_min'}
    assert only['rating'] == 8 and only['saved_by'] == 1
    assert only['distance_km'] == km_from_mid(0.01)
    # bob rated it 8; amy and cy have nothing to go on, so 5 each.
    assert only['group_score'] == round(0.7 * 6 + 0.3 * 5, 1)
    assert only['estimated'] == 2
    assert only['cuisine'] is None


def test_suggestions_empty_is_ok(group, restaurants):
    response = suggest(group)
    assert response.status_code == 200
    assert response.get_json()['suggestions'] == []


def test_same_place_from_two_members_is_one_suggestion(group, restaurants):
    add_rest(restaurants, 'bob', 'Taco Spot', rating=9)
    add_rest(restaurants, 'amy', 'Taco Spot', rating=6)
    [only] = suggest(group).get_json()['suggestions']
    assert only['rating'] == 7.5
    assert only['saved_by'] == 2


def test_average_ignores_unrated_and_rounds(group, restaurants):
    add_rest(restaurants, 'bob', 'Taco Spot', rating=8)
    add_rest(restaurants, 'amy', 'Taco Spot', rating=7)
    add_rest(restaurants, 'cy', 'Taco Spot', rating=7)
    add_rest(restaurants, 'cy', 'Taco Spot')
    [only] = suggest(group).get_json()['suggestions']
    assert only['rating'] == 7.33
    assert only['saved_by'] == 3


def test_saved_by_counts_distinct_members(group, restaurants):
    add_rest(restaurants, 'bob', 'Taco Spot', rating=8)
    add_rest(restaurants, 'bob', 'Taco Spot', rating=6)
    [only] = suggest(group).get_json()['suggestions']
    assert only['saved_by'] == 1
    assert only['rating'] == 7


def test_names_differing_by_case_and_spacing_merge(group, restaurants):
    add_rest(restaurants, 'bob', 'Taco   Spot', rating=8)
    add_rest(restaurants, 'amy', ' taco spot ', rating=6)
    [only] = suggest(group).get_json()['suggestions']
    assert only['saved_by'] == 2
    # name_order picks the display name: collapsed spacing, then its order.
    assert only['name'] == 'taco spot'


def test_same_name_in_different_neighborhoods_stays_apart(group,
                                                          restaurants):
    add_rest(restaurants, 'bob', 'Taco Spot', rating=8, hood='MN01')
    add_rest(restaurants, 'amy', 'Taco Spot', rating=8, hood='BK02')
    add_rest(restaurants, 'cy', 'Taco Spot', rating=8)
    suggestions = suggest(group).get_json()['suggestions']
    assert len(suggestions) == 3
    assert all(s['saved_by'] == 1 for s in suggestions)


def test_full_sort_order(group, restaurants):
    # Added in scrambled order; expected order is listed top to bottom.
    # With no taste data, unrated members count as 5: R8-two (8, 8, 5)
    # beats R9 (9, 5, 5) because two members like it. Then ties go to
    # more members having saved it, then distance, then name.
    add_rest(restaurants, 'bob', 'U-far', dlat=0.03)
    add_rest(restaurants, 'bob', 'U-two')
    add_rest(restaurants, 'amy', 'U-two')
    add_rest(restaurants, 'bob', 'U-near', dlat=0.01)
    add_rest(restaurants, 'bob', 'R8-far', rating=8, dlat=0.03)
    add_rest(restaurants, 'bob', 'beta', rating=8, dlat=0.01)
    add_rest(restaurants, 'bob', 'Alpha', rating=8, dlat=0.01)
    add_rest(restaurants, 'bob', 'R8-near', rating=8, dlat=0.005)
    add_rest(restaurants, 'bob', 'R8-two', rating=8, dlat=0.04)
    add_rest(restaurants, 'amy', 'R8-two', rating=8, dlat=0.04)
    add_rest(restaurants, 'bob', 'R9', rating=9, dlat=0.04)
    assert names(suggest(group)) == [
        'R8-two', 'R9', 'R8-near', 'Alpha', 'beta', 'R8-far',
        'U-two', 'U-near', 'U-far']


def test_a_zero_rating_sinks_a_place(group, restaurants):
    add_rest(restaurants, 'bob', 'Unrated')
    add_rest(restaurants, 'bob', 'Zero', rating=0, dlat=0.03)
    assert names(suggest(group)) == ['Unrated', 'Zero']


def only_id(group):
    [only] = suggest(group).get_json()['suggestions']
    return only['restaurant_id']


def test_restaurant_id_prefers_a_venue_linked_entry(group, restaurants):
    # Not the best-rated (amy's 9), nor the host's (bob's): linked wins.
    add_rest(restaurants, 'bob', 'Taco Spot', rating=5)
    add_rest(restaurants, 'amy', 'Taco Spot', rating=9)
    linked = add_rest(restaurants, 'cy', 'Taco Spot', venue_id='dohmh-1')
    assert only_id(group) == linked


def test_restaurant_id_then_the_hosts_entry(group, restaurants):
    add_rest(restaurants, 'amy', 'Taco Spot', rating=9)  # saved first
    hosts = add_rest(restaurants, 'bob', 'Taco Spot', rating=5)
    assert only_id(group) == hosts


def test_restaurant_id_then_the_earliest_saved(group, restaurants):
    earliest = add_rest(restaurants, 'cy', 'Taco Spot')
    add_rest(restaurants, 'amy', 'Taco Spot', rating=9)
    assert only_id(group) == earliest


def test_restaurant_id_counts_entries_outside_the_radius(group,
                                                         restaurants):
    # The tally sees every member's entry, so suggestions do too.
    add_rest(restaurants, 'bob', 'Taco Spot', rating=9)
    linked = add_rest(restaurants, 'amy', 'Taco Spot', venue_id='dohmh-1',
                      outside=True)
    assert only_id(group) == linked


def test_restaurant_id_matches_the_tally(group, restaurants):
    add_rest(restaurants, 'amy', 'Taco Spot', rating=9)
    add_rest(restaurants, 'bob', 'Taco Spot')
    add_rest(restaurants, 'cy', 'Pho Place', rating=7, dlat=0.01)
    by_name = {s['name']: s['restaurant_id']
               for s in suggest(group).get_json()['suggestions']}
    entries = [{**d, '_id': str(d['_id'])} for d in restaurants]
    shown = vt.place_representatives(entries, 'bob')
    assert sorted(by_name.values()) == sorted(
        r['_id'] for r in shown.values())


def test_restaurant_id_when_saved_between_reads(group, restaurants,
                                                monkeypatch):
    monkeypatch.setattr(vt, 'member_restaurants', lambda group: [])
    hosts = add_rest(restaurants, 'bob', 'Taco Spot')
    add_rest(restaurants, 'amy', 'Taco Spot', rating=9)
    assert only_id(group) == hosts


def test_restaurant_id_when_none_rated_is_one_of_the_entries(group,
                                                             restaurants):
    ids = {add_rest(restaurants, 'bob', 'Taco Spot'),
           add_rest(restaurants, 'amy', 'Taco Spot')}
    [only] = suggest(group).get_json()['suggestions']
    assert only['rating'] is None
    assert only['restaurant_id'] in ids


def test_distance_uses_closest_entry(group, restaurants):
    add_rest(restaurants, 'bob', 'Taco Spot', dlat=0.05)
    add_rest(restaurants, 'amy', 'Taco Spot', dlat=0.01)
    [only] = suggest(group).get_json()['suggestions']
    assert only['distance_km'] == km_from_mid(0.01)


def test_default_limit_is_ten_and_limit_applies(group, restaurants):
    for i in range(12):
        add_rest(restaurants, 'bob', f'Place {i:02}', rating=5)
    assert len(names(suggest(group))) == 10
    assert len(names(suggest(group, query='?limit=3'))) == 3
    assert len(names(suggest(group, query='?limit=50'))) == 12


@pytest.mark.parametrize('query', [
    '?radius_km=0', '?radius_km=-1', '?radius_km=abc', '?radius_km=nan',
    '?radius_km=1e9'])
def test_suggestions_bad_radius(group, restaurants, query):
    response = suggest(group, query=query)
    assert response.status_code == 400
    assert response.get_json()['Message'] == RADIUS_ERROR
    assert restaurants.reads == []


@pytest.mark.parametrize('query', [
    '?limit=0', '?limit=51', '?limit=-2', '?limit=x', '?limit=1.5'])
def test_suggestions_bad_limit(group, restaurants, query):
    response = suggest(group, query=query)
    assert response.status_code == 400
    assert response.get_json()['Message'] == LIMIT_ERROR
    assert restaurants.reads == []


def test_suggestions_no_locations(db, restaurants):
    group_id = add_group(db, ['bob', 'amy'])
    response = suggest(group_id)
    assert response.status_code == 404
    assert response.get_json()['Message'] == mt.NO_LOCATIONS


def test_suggestions_hidden_from_non_members(group, restaurants):
    response = suggest(group, user='zed')
    assert response.status_code == 404
    assert response.get_json()['Message'] == GROUP_NOT_FOUND


def test_suggestions_bad_id(db, restaurants):
    assert suggest('not-an-id').status_code == 404


def test_suggestions_login_required():
    response = app.test_client().get(suggestions_url(ObjectId()))
    assert response.status_code == 401


def test_suggestions_have_no_usernames(group, restaurants):
    add_rest(restaurants, 'bob', 'Taco Spot', rating=8)
    add_rest(restaurants, 'amy', 'Taco Spot', rating=6)
    text = suggest(group).get_data(as_text=True)
    for user in ('bob', 'amy', 'cy'):
        assert user not in text


def test_suggestions_route_listed_in_endpoints():
    listed = app.test_client().get(ENDPOINT_EP).get_json()[
        'Available endpoints']
    assert '/groups/<string:group_id>/suggestions' in listed
    assert mt.PICK_EP in listed


# --- the group pick in suggestions -----------------------------------

def test_suggestions_carry_the_pick(group, restaurants, tastes):
    tastes['members'] = {'bob': taste({'Mexican': 8.0}),
                         'amy': taste({'Mexican': 7.5})}
    tastes['hood'] = 'Union Square'
    pick = suggest(group).get_json()['pick']
    assert pick['cuisine'] == 'Mexican'
    assert pick['why'] == "2 of 3 rate it 7+ and nobody's against it."
    assert pick['midpoint'] == 'Union Square'
    assert tastes['meal_reads'] == [['bob', 'amy', 'cy']]


def test_pick_bonus_and_diet_penalty_order_places(group, restaurants,
                                                  tastes):
    tastes['members'] = {'bob': taste({'Mexican': 8.0}, diet=['vegan']),
                         'amy': taste({'Mexican': 7.5})}
    add_rest(restaurants, 'bob', 'Steak Place', cuisine='steak')
    add_rest(restaurants, 'amy', 'Plain Place')
    add_rest(restaurants, 'cy', 'Taco Place', cuisine='tacos', dlat=0.02)
    body = suggest(group).get_json()
    by_name = {s['name']: s for s in body['suggestions']}
    assert names(suggest(group)) == ['Taco Place', 'Plain Place',
                                     'Steak Place']
    # Cuisine scores 8, 7.5 and 5, plus the pick bonus.
    assert by_name['Taco Place']['group_score'] == round(
        0.7 * 20.5 / 3 + 0.3 * 5 + 0.5, 1)
    assert by_name['Taco Place']['cuisine'] == 'Mexican'
    assert by_name['Plain Place']['group_score'] == 5.0
    # bob's vegan diet: 5 - 3.
    assert by_name['Steak Place']['group_score'] == 2.0


def test_allergy_leaves_a_place_out(group, restaurants, tastes):
    tastes['members'] = {'amy': taste(allergies=['shellfish'])}
    add_rest(restaurants, 'bob', 'Oyster Bar', rating=10,
             cuisine='Seafood')
    add_rest(restaurants, 'bob', 'Pizza Place', rating=4, cuisine='pizza')
    assert names(suggest(group)) == ['Pizza Place']


def test_ranked_scores_count_and_others_are_estimated(
        group, restaurants, tastes):
    tastes['members'] = {'bob': taste(places={('taco spot', None): 9.0})}
    add_rest(restaurants, 'amy', 'Taco Spot')
    [only] = suggest(group).get_json()['suggestions']
    assert only['group_score'] == round(0.7 * 19 / 3 + 0.3 * 5, 1)
    assert only['estimated'] == 2


def test_trip_estimate(group, restaurants):
    add_rest(restaurants, 'bob', 'Taco Spot')
    [only] = suggest(group).get_json()['suggestions']
    # The average trip from bob and amy, the members who are located.
    avg_km = sum(haversine_km(lat, lon, MID_LAT, MID_LON)
                 for _, lat, lon in (BOB_AT, AMY_AT)) / 2
    assert only['avg_km'] == round(avg_km, 2)
    assert only['est_trip_min'] == round(avg_km / mt.TRIP_KMH * 60)


def test_recent_meals_steer_the_pick(group, restaurants, tastes):
    tastes['members'] = {user: taste({'Mexican': 8.0, 'Thai': 7.0})
                         for user in ('bob', 'amy', 'cy')}
    assert suggest(group).get_json()['pick']['cuisine'] == 'Mexican'
    tastes['meals'] = [{
        'group_id': 'yesterday', 'cuisine': 'Mexican',
        'members': ['bob', 'amy'],
        'decided_at': datetime.now(timezone.utc) - timedelta(days=1)}]
    assert suggest(group).get_json()['pick']['cuisine'] == 'Thai'


# --- catalog suggestions -----------------------------------------------

def add_venue(restaurants, venue_id, name, dlat=0.0, code='MN17'):
    restaurants.venues.append({
        '_id': venue_id, 'name': name, 'cuisine': 'Mexican',
        'address': '1 Main St', 'neighborhood': {'code': code},
        'location': {'type': 'Point',
                     'coordinates': [MID_LON, MID_LAT + dlat]}})


@pytest.fixture
def mexican(tastes):
    """The group's pick is Mexican."""
    tastes['members'] = {'bob': taste({'Mexican': 8.0})}


def catalog_ids(response):
    return [s['venue_id'] for s in response.get_json()['catalog_suggestions']]


def test_catalog_fills_in_when_no_saved_place_matches(group, restaurants,
                                                      mexican):
    add_rest(restaurants, 'bob', 'Pho Place', cuisine='pho', hood='MN17')
    # Outside the radius, but still saved.
    add_rest(restaurants, 'amy', 'Far Taco', cuisine='tacos', hood='BK09',
             venue_id='v9', outside=True)
    add_venue(restaurants, 'v1', 'Birria Corner', dlat=0.01)
    body = suggest(group, query='?radius_km=3').get_json()
    assert [s['name'] for s in body['suggestions']] == ['Pho Place']
    avg_km = sum(haversine_km(lat, lon, MID_LAT + 0.01, MID_LON)
                 for _, lat, lon in (BOB_AT, AMY_AT)) / 2
    assert body['catalog_suggestions'] == [{
        'venue_id': 'v1', 'source': 'catalog', 'name': 'Birria Corner',
        'cuisine': 'Mexican', 'address': '1 Main St',
        'distance_km': km_from_mid(0.01), 'avg_km': round(avg_km, 2),
        'est_trip_min': round(avg_km / mt.TRIP_KMH * 60)}]
    [filt] = restaurants.venue_reads
    assert sorted(filt.pop('$nor'), key=str) == [
        {'name_key': 'far taco', 'neighborhood.code': 'BK09'},
        {'name_key': 'pho place', 'neighborhood.code': 'MN17'}]
    assert filt == {
        'cuisine': 'Mexican',
        'location': {'$near': {
            '$geometry': {'type': 'Point',
                          'coordinates': [MID_LON, MID_LAT]},
            '$maxDistance': 3000}},
        '_id': {'$nin': ['v9']}}


def test_catalog_stays_empty_when_a_saved_place_matches(
        group, restaurants, mexican):
    add_rest(restaurants, 'bob', 'Taco Place', cuisine='tacos')
    add_venue(restaurants, 'v1', 'Birria Corner')
    assert catalog_ids(suggest(group)) == []
    assert restaurants.venue_reads == []


def test_catalog_stays_empty_without_a_pick(group, restaurants):
    add_venue(restaurants, 'v1', 'Birria Corner')
    assert catalog_ids(suggest(group)) == []


def test_catalog_judges_the_places_within_the_limit(group, restaurants,
                                                    mexican):
    add_rest(restaurants, 'bob', 'Pho Place', cuisine='pho', rating=10)
    add_rest(restaurants, 'bob', 'Bad Taco', cuisine='tacos', rating=0)
    add_venue(restaurants, 'v1', 'Birria Corner')
    assert catalog_ids(suggest(group)) == []
    assert catalog_ids(suggest(group, query='?limit=1')) == ['v1']


def test_catalog_shows_three_places_and_one_branch_of_each(
        db, group, restaurants, mexican):
    for i, name in enumerate(['Taco A', 'taco  a', 'Taco B', 'Taco C',
                              'Taco D']):
        add_venue(restaurants, f'v{i}', name, dlat=i / 1000)
    assert catalog_ids(suggest(group)) == ['v0', 'v2', 'v3']
    # The branch someone voted for is the one the tally shows.
    db[0]['votes'] = [{'user': 'amy', 'restaurant_id': None,
                       'venue_id': 'v1'}]
    assert catalog_ids(suggest(group)) == ['v1', 'v2', 'v3']


# --- GET /groups/<id>/pick -------------------------------------------

def pick_url(group_id):
    return f'/groups/{group_id}/pick'


def test_pick_endpoint_works_before_anyone_is_located(db, tastes):
    group_id = add_group(db, ['bob', 'amy'])
    tastes['members'] = {'bob': taste({'Thai': 9.0}),
                         'amy': taste({'Thai': 8.0})}
    tastes['hood'] = 'never used'
    response = client_for('amy').get(pick_url(group_id))
    assert response.status_code == 200
    assert response.get_json() == {'pick': {
        'cuisine': 'Thai',
        'why': "Everyone rates it 8+. Nobody's going to be sad.",
        'score': round(0.7 * 8.5 + 0.3 * 8, 2),
        'midpoint': None}}


def test_pick_endpoint_names_the_midpoint(group, tastes):
    tastes['members'] = {'bob': taste({'Thai': 9.0})}
    tastes['hood'] = 'Union Square'
    pick = client_for('cy').get(pick_url(group)).get_json()['pick']
    assert pick['midpoint'] == 'Union Square'


def test_pick_endpoint_without_opinions_is_null(group):
    assert client_for('bob').get(pick_url(group)).get_json() == {
        'pick': None}


@pytest.mark.parametrize('user, expired', [('zed', False), ('bob', True)])
def test_pick_hidden_from_non_members_and_when_expired(db, user, expired):
    group_id = add_group(db, ['bob'], expired=expired)
    response = client_for(user).get(pick_url(group_id))
    assert response.status_code == 404
    assert response.get_json()['Message'] == GROUP_NOT_FOUND


def test_pick_login_required():
    assert app.test_client().get(pick_url(ObjectId())).status_code == 401


# --- the loaders the endpoints use -----------------------------------

def test_load_members(monkeypatch):
    import server.similarity as sm

    monkeypatch.setattr(sm, 'taste_data', lambda user: user.upper())
    assert LOAD_MEMBERS(['bob', 'amy']) == {'bob': 'BOB', 'amy': 'AMY'}


def test_recent_meals_reads_two_weeks_for_these_members(monkeypatch):
    reads = []

    def read(collection, **kwargs):
        reads.append((collection, kwargs))
        return ['meal']

    monkeypatch.setattr(dbc, 'read', read)
    now = datetime(2026, 12, 13, tzinfo=timezone.utc)
    assert RECENT_MEALS(('bob', 'amy'), now) == ['meal']
    assert reads == [('meals', {
        'filt': {'members': {'$in': ['bob', 'amy']},
                 'decided_at': {'$gte': now - timedelta(days=14)}},
        'projection': {'group_id': 1, 'members': 1, 'cuisine': 1,
                       'decided_at': 1}})]


@pytest.mark.parametrize('found, expected', [
    ({'name': 'Union Square', 'code': 'MN17'}, 'Union Square'),
    (None, None)])
def test_midpoint_name(monkeypatch, found, expected):
    monkeypatch.setattr(mt, 'find_neighborhood', lambda lat, lon: found)
    assert MIDPOINT_NAME(40.73, -73.99) == expected
