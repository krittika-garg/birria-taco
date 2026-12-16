"""
Voting on a catalog place nobody in the group saved, end to end with two
users: from the suggestion through the votes to the host's decision.
"""
import pytest

import places.load_venues as lv
from places.load import read_neighborhoods

BIRRIA = 'dohmh-90000001'      # Birria Corner, at Times Square
TACO_SPOT = 'dohmh-90000004'   # two branches, both a block away
TIMES_SQUARE = {'lat': 40.7580, 'lon': -73.9855}


def save(client, **body):
    response = client.post('/restaurants', json={'city': 'New York',
                                                 **body})
    assert response.status_code == 201
    return response.get_json()['restaurant']['_id']


def ok(response, status=200):
    assert response.status_code == status, response.get_json()
    return response.get_json()


@pytest.fixture
def group(login, neighborhoods):
    """bob hosts alice at Times Square; both love Mexican food."""
    lv.save_venues(lv.build_venues(lv.read_csv(lv.FIXTURE_CSV),
                                   read_neighborhoods()[lv.NYC_ID]))
    bob, alice = login('bob'), login('alice')
    info = ok(bob.post('/groups'), 201)['group']
    ok(alice.post(f"/groups/join/{info['invite_token']}"))
    url = f"/groups/{info['_id']}"
    for client in (bob, alice):
        ok(client.put('/taste-profile/overrides',
                      json={'overrides': {'Mexican': 'love'}}))
        ok(client.put(url + '/location', json=TIMES_SQUARE))
    return url, bob, alice


def test_from_catalog_suggestion_to_decision(group, db):
    url, bob, alice = group
    pho = save(bob, name='Pho Place', cuisine='pho', **TIMES_SQUARE)
    body = ok(alice.get(url + '/suggestions'))
    assert body['pick']['cuisine'] == 'Mexican'
    # Old clients still find a restaurant_id on every suggestion.
    assert [s['restaurant_id'] for s in body['suggestions']] == [pho]
    first, second = body['catalog_suggestions']
    assert (first['venue_id'], first['source']) == (BIRRIA, 'catalog')
    assert first['distance_km'] == 0
    assert second['name'] == 'Taco Spot'

    rows = db['restaurants'].count_documents({})
    ok(bob.put(url + '/vote', json={'restaurant_id': pho}))
    ok(bob.put(url + '/vote', json={'venue_id': BIRRIA}))
    assert db['restaurants'].count_documents({}) == rows

    seen = ok(alice.get(url + '/votes'))
    assert seen['tally'] == [] and seen['voted'] == 1
    assert seen['catalog_tally'] == [
        {'venue_id': BIRRIA, 'name': 'Birria Corner', 'votes': 1}]
    assert seen['my_vote_venue_id'] is None
    assert 'bob' not in str(seen)
    assert ok(bob.get(url + '/votes'))['my_vote_venue_id'] == BIRRIA

    # It leads, but only an explicit venue_id may lock it in.
    ok(bob.post(url + '/decide', json={}), 409)
    ok(alice.post(url + '/decide', json={'venue_id': BIRRIA}), 403)
    meal = ok(bob.post(url + '/decide', json={'venue_id': BIRRIA}),
              201)['meal']
    assert (meal['restaurant_id'], meal['venue_id']) == (None, BIRRIA)
    assert meal['cuisine'] == 'Mexican'
    assert ok(alice.get(url + '/votes'))['decision'] == meal
    [stored] = db['meals'].find()
    assert stored['place_key'] == {'name': 'birria corner',
                                   'code': 'MN0502'}


def test_votes_merge_once_a_member_saves_the_place(group):
    url, bob, alice = group
    ok(bob.put(url + '/vote', json={'venue_id': BIRRIA}))
    entry = save(alice, name='birria  corner', **TIMES_SQUARE)
    ok(alice.put(url + '/vote', json={'restaurant_id': entry}))
    votes = ok(bob.get(url + '/votes'))
    assert [(t['restaurant_id'], t['votes']) for t in votes['tally']] == [
        (entry, 2)]
    assert votes['catalog_tally'] == []
    assert votes['my_vote'] == entry

    # A saved place is no longer offered from the catalog, linked or not.
    body = ok(bob.get(url + '/suggestions'))
    assert [s['venue_id'] for s in body['catalog_suggestions']] == [
        TACO_SPOT]
    meal = ok(bob.post(url + '/decide'), 201)['meal']
    assert meal['restaurant_id'] == entry


def test_venue_votes_need_a_real_venue_and_a_member(group, login):
    url, bob, _ = group
    ok(bob.put(url + '/vote', json={'venue_id': 'dohmh-0'}), 404)
    ok(login('eve').put(url + '/vote', json={'venue_id': BIRRIA}), 404)
    ok(bob.put(url + '/vote', json={
        'venue_id': BIRRIA, 'restaurant_id': 'x'}), 400)
    assert ok(bob.get(url + '/votes'))['voted'] == 0
