"""
The shared restaurant catalog (venues), end to end: loading the small
fixture CSV, searching it, linking entries to it, and a linked and an
unlinked entry for the same restaurant counting as one place.
"""
import pytest
from bson import ObjectId

import places.load_venues as lv
import server.neighborhoods as nb
from places.load import read_neighborhoods

BIRRIA = 'dohmh-90000001'      # Birria Corner, Midtown-Times Square
THAI_BASIL = 'dohmh-90000003'  # Thai Basil, Flatiron
TIMES_SQUARE = {'lat': 40.7580, 'lon': -73.9855}
FLATIRON = {'lat': 40.7380, 'lon': -73.9880}


def load_fixture():
    venues = lv.build_venues(lv.read_csv(lv.FIXTURE_CSV),
                             read_neighborhoods()[lv.NYC_ID])
    lv.save_venues(venues)
    return venues


@pytest.fixture
def venues(neighborhoods):
    """The fixture venues, on top of the real neighborhoods."""
    load_fixture()
    return neighborhoods


def save(client, **body):
    response = client.post('/restaurants', json={'city': 'New York',
                                                 **body})
    assert response.status_code == 201
    return response.get_json()['restaurant']


def group_of(host, *guests, where=None):
    info = host.post('/groups').get_json()['group']
    for guest in guests:
        assert guest.post(
            f"/groups/join/{info['invite_token']}").status_code == 200
    for client in (host, *guests):
        if where:
            assert client.put(f"/groups/{info['_id']}/location",
                              json=where).status_code == 200
    return info['_id']


def test_loading_is_idempotent_and_indexed(venues, db):
    assert db['venues'].count_documents({}) == 9
    load_fixture()
    assert db['venues'].count_documents({}) == 9
    indexes = db['venues'].index_information()
    assert indexes['source.camis_1'].get('unique') is True
    assert {'location_2dsphere', 'neighborhood.code_1',
            'name_key_1'} <= set(indexes)
    joes = db['venues'].find_one({'_id': 'dohmh-90000002'})
    assert joes['name'] == "Joe's Pizza"
    assert joes['source'] == {'dataset': '43nn-pn8j', 'camis': '90000002'}


def test_search(login, venues):
    bob = login('bob')
    by_name = bob.get('/venues?q=TACO%20').get_json()['venues']
    assert [v['_id'] for v in by_name] == ['dohmh-90000004',
                                           'dohmh-90000005']

    near = bob.get('/venues', query_string={
        **TIMES_SQUARE, 'limit': 3}).get_json()['venues']
    assert near[0]['_id'] == BIRRIA and near[0]['distance_km'] == 0
    assert len(near) == 3
    assert [v['distance_km'] for v in near] == sorted(
        v['distance_km'] for v in near)

    in_flatiron = bob.get('/venues?neighborhood=mn0501').get_json()
    assert [v['name'] for v in in_flatiron['venues']] == [
        'Corner Coffee', 'Thai Basil']

    one = bob.get(f'/venues/{THAI_BASIL}')
    assert one.status_code == 200
    assert one.get_json()['venue']['cuisine'] == 'Thai'
    assert bob.get('/venues/dohmh-0').status_code == 404
    assert bob.get('/venues').status_code == 400


def test_link_copies_the_venue_and_matches_mongo(login, venues, db):
    bob = login('bob')
    linked = save(bob, venue_id=BIRRIA, name='whatever', rating=8)
    assert (linked['name'], linked['cuisine'], linked['venue_id']) == (
        'Birria Corner', 'Mexican', BIRRIA)
    assert linked['location']['coordinates'] == [-73.9855, 40.758]
    # The loader's neighborhood is the one Mongo finds for the point.
    unlinked = save(bob, name='Birria Corner', **TIMES_SQUARE)
    assert linked['neighborhood'] == unlinked['neighborhood']
    assert linked['neighborhood']['code'] == 'MN0502'
    assert 'venue_id' not in unlinked

    bad = bob.post('/restaurants', json={'venue_id': 'dohmh-0'})
    assert bad.status_code == 400

    # Updating without venue_id unlinks the entry.
    response = bob.put(f"/restaurants/{linked['_id']}",
                       json={'name': 'Birria Corner', 'city': 'New York',
                             **TIMES_SQUARE})
    assert response.status_code == 200
    stored = db['restaurants'].find_one({'_id': ObjectId(linked['_id'])})
    assert stored['venue_id'] is None and stored['rating'] is None


def test_linked_and_unlinked_are_one_suggestion(login, venues):
    bob, amy = login('bob'), login('amy')
    save(bob, venue_id=THAI_BASIL)
    save(amy, name='  thai   BASIL ', **FLATIRON)
    group_id = group_of(bob, amy, where=FLATIRON)
    response = bob.get(f'/groups/{group_id}/suggestions')
    assert response.status_code == 200
    suggestions = response.get_json()['suggestions']
    assert len(suggestions) == 1


def test_linked_and_unlinked_meals_share_a_place_key(login, venues, db):
    bob, amy = login('bob'), login('amy')
    linked = save(bob, venue_id=BIRRIA)
    unlinked = save(amy, name='birria  corner', **TIMES_SQUARE)
    for entry in (linked, unlinked):
        group_id = group_of(bob, amy)
        response = bob.post(f'/groups/{group_id}/decide',
                            json={'restaurant_id': entry['_id']})
        assert response.status_code == 201
    keys = [meal['place_key'] for meal in db['meals'].find()]
    assert keys == [{'name': 'birria corner', 'code': 'MN0502'}] * 2


def test_linked_and_unlinked_votes_are_one_option(login, venues, db):
    bob, amy = login('bob'), login('amy')
    linked = save(bob, venue_id=BIRRIA)
    unlinked = save(amy, name='birria  CORNER', **TIMES_SQUARE)
    group_id = group_of(bob, amy)
    for client, entry in ((bob, linked), (amy, unlinked)):
        assert client.put(f'/groups/{group_id}/vote', json={
            'restaurant_id': entry['_id']}).status_code == 200

    body = amy.get(f'/groups/{group_id}/votes').get_json()
    # One option with both votes, shown as the venue-linked entry.
    assert body['tally'] == [{'restaurant_id': linked['_id'],
                              'venue_id': BIRRIA,
                              'name': 'Birria Corner', 'votes': 2}]
    assert body['my_vote'] == linked['_id']

    # Not a tie: deciding with no body takes it.
    response = bob.post(f'/groups/{group_id}/decide')
    assert response.status_code == 201
    assert response.get_json()['meal']['restaurant_id'] == linked['_id']
    [meal] = db['meals'].find()
    assert meal['place_key'] == {'name': 'birria corner', 'code': 'MN0502'}


def rank(client, restaurant, *answers):
    """Rank restaurant as liked, answering each comparison in turn."""
    body = client.post('/rank-sessions', json={
        'restaurant_id': restaurant['_id'], 'bucket': 'liked'}).get_json()
    for answer in answers:
        body = client.post(f"/rank-sessions/{body['session_id']}/answer",
                           json={'answer': answer}).get_json()
    assert body['done'] is True


def test_linked_and_unlinked_rank_as_one_place(login, anon, venues):
    nb._bt_cache.clear()
    bob, amy = login('bob'), login('amy')
    bobs = [save(bob, venue_id=BIRRIA, rating=8),
            save(bob, name='Alpha Diner', **TIMES_SQUARE),
            save(bob, name='Beta Bistro', **TIMES_SQUARE)]
    amys = [save(amy, name='BIRRIA CORNER', rating=6, **TIMES_SQUARE),
            save(amy, name='alpha diner', **TIMES_SQUARE),
            save(amy, name='beta bistro', **TIMES_SQUARE)]
    board = '/neighborhoods/MN0502/leaderboard?method='

    rows = anon.get(board + 'avg').get_json()['restaurants']
    assert [(r['name'], r['ratings'], r['average']) for r in rows] == [
        ('Birria Corner', 2, 7.0)]

    # Bob: Birria > Alpha > Beta. Amy: Birria > Alpha, Beta > Alpha,
    # Birria > Beta. Birria Corner gets 1 comparison through bob's
    # linked entry and 2 through amy's unlinked one: 3 only if merged.
    rank(bob, bobs[0])
    rank(bob, bobs[1], 'worse')
    rank(bob, bobs[2], 'worse')
    rank(amy, amys[0])
    rank(amy, amys[1], 'worse')
    rank(amy, amys[2], 'better', 'worse')
    nb._bt_cache.clear()
    rows = anon.get(board + 'bt').get_json()['restaurants']
    assert {r['name']: r['comparisons'] for r in rows} == {
        'Birria Corner': 3, 'alpha diner': 4, 'beta bistro': 3}
    assert rows[0]['name'] == 'Birria Corner'


def test_suggestion_and_tally_show_the_same_entry(login, venues):
    # bob hosts and rated his unlinked entry 9; amy's is venue-linked
    # and rated 5. Both screens show amy's linked entry for the place.
    bob, amy = login('bob'), login('amy')
    unlinked = save(bob, name='birria corner', rating=9, **TIMES_SQUARE)
    linked = save(amy, venue_id=BIRRIA, rating=5)
    group_id = group_of(bob, amy, where=TIMES_SQUARE)

    response = bob.get(f'/groups/{group_id}/suggestions')
    assert response.status_code == 200
    [suggestion] = response.get_json()['suggestions']
    assert suggestion['restaurant_id'] == linked['_id']

    for client, entry in ((bob, unlinked), (amy, linked)):
        assert client.put(f'/groups/{group_id}/vote', json={
            'restaurant_id': entry['_id']}).status_code == 200
    [row] = bob.get(f'/groups/{group_id}/votes').get_json()['tally']
    assert row['restaurant_id'] == suggestion['restaurant_id']
    assert row['votes'] == 2


def test_menu_migration_is_additive(login, venues, db):
    from data import menus
    from pymongo.errors import WriteError

    bob = login('bob')
    url = f'/venues/{BIRRIA}/menu'
    assert bob.get(url).get_json() == {'menu': None}
    menus.migrate()
    collection = db[menus.COLLECTION]
    assert collection.count_documents({}) == 0
    sample = {'_id': BIRRIA, 'source_url': 'https://example.org/menu',
              'checked_on': '2026-01-01',
              'items': [{'section': 'Main', 'name': 'Taco'}]}
    collection.insert_one(sample)
    menus.migrate()
    load_fixture()
    assert bob.get(url).get_json() == {'menu': sample}
    assert bob.get(f'/venues/{THAI_BASIL}/menu').get_json() == {'menu': None}
    with pytest.raises(WriteError):
        collection.update_one({}, {'$set': {'items.0.price_cents': -1}})
    assert bob.get(url).get_json() == {'menu': sample}
