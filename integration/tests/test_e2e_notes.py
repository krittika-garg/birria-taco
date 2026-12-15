"""Location notes on real Mongo: geo lookups, finds, limits and TTLs."""
from datetime import datetime, timedelta, timezone
from math import pi

from bson import ObjectId

import server.notes as nt

TIMES_SQUARE = (40.7580, -73.9855)
METERS_PER_DEG_LAT = 6371000 * pi / 180


def north(meters):
    """(lat, lon) meters due north of Times Square."""
    return TIMES_SQUARE[0] + meters / METERS_PER_DEG_LAT, TIMES_SQUARE[1]


def leave(client, text, meters=0, **body):
    lat, lon = north(meters)
    response = client.post('/notes', json={
        'text': text, 'lat': lat, 'lon': lon, 'place_name': 'Corner',
        **body})
    assert response.status_code == 201, response.get_json()
    return response.get_json()['note']


def look(client, where=TIMES_SQUARE):
    response = client.post('/notes/nearby',
                           json={'lat': where[0], 'lon': where[1]})
    assert response.status_code == 200, response.get_json()
    return response.get_json()['notes']


def test_followers_find_nearby_notes_nearest_first(login):
    alice, bob, cara = login('alice'), login('bob'), login('cara')
    assert bob.post('/users/alice/follow').status_code == 200
    far = leave(alice, 'far', 120)
    near = leave(alice, 'near', 30)
    leave(alice, 'too far', 200)

    found = look(bob)
    assert [n['id'] for n in found] == [near['id'], far['id']]
    assert [n['distance_m'] for n in found] == [50, 150]
    assert found[0]['author'] == 'alice'
    assert 'location' not in found[0] and 'lat' not in found[0]

    assert look(alice) == []    # never your own
    assert look(cara) == []     # only people you follow


def test_at_most_five(login):
    alice, bob = login('alice'), login('bob')
    bob.post('/users/alice/follow')
    for meters in range(0, 70, 10):
        leave(alice, f'{meters} m', meters)
    assert [n['text'] for n in look(bob)] == [
        '0 m', '10 m', '20 m', '30 m', '40 m']


def test_finds_are_recorded_once_without_location(login, db):
    alice, bob = login('alice'), login('bob')
    bob.post('/users/alice/follow')
    note = leave(alice, 'hello', 10)

    look(bob)
    first = db['note_finds'].find_one({'reader': 'bob'})
    look(bob)

    finds = list(db['note_finds'].find())
    assert len(finds) == 1
    assert finds[0]['note_id'] == note['id']
    assert finds[0]['found_at'] == first['found_at']
    assert set(finds[0]) == {'_id', 'reader', 'note_id', 'found_at'}
    for counter in db['rate_limits'].find():
        assert set(counter) == {'_id', 'count', 'expires_at'}
        assert counter['_id'].startswith('bob:')


def test_note_at_restaurant_uses_its_location(login, db):
    alice, bob = login('alice'), login('bob')
    response = alice.post('/restaurants', json={
        'name': 'Los Tacos', 'city': 'New York',
        'lat': TIMES_SQUARE[0], 'lon': TIMES_SQUARE[1]})
    resid = response.get_json()['restaurant']['_id']

    note = alice.post('/notes', json={'text': 'Birria!',
                                      'restaurant_id': resid}).get_json()
    assert note['note']['place_name'] == 'Los Tacos'
    stored = db['notes'].find_one({'_id': ObjectId(note['note']['id'])})
    assert stored['location']['coordinates'] == [
        TIMES_SQUARE[1], TIMES_SQUARE[0]]

    response = bob.post('/notes', json={'text': 'x', 'restaurant_id': resid})
    assert response.status_code == 404


def test_note_gets_real_neighborhood(login, neighborhoods):
    note = leave(login('alice'), 'hi')
    assert note['neighborhood']['name'] == 'Midtown-Times Square'
    assert set(note['neighborhood']) == {'name', 'code'}


def test_only_the_author_deletes_and_finds_stay(login, db):
    alice, bob = login('alice'), login('bob')
    bob.post('/users/alice/follow')
    note = leave(alice, 'bye', 10)
    look(bob)

    assert bob.delete(f"/notes/{note['id']}").status_code == 404
    assert alice.delete(f"/notes/{note['id']}").status_code == 200
    assert alice.delete(f"/notes/{note['id']}").status_code == 404
    assert look(bob) == []
    assert db['note_finds'].count_documents({}) == 1


def test_count_visible_to_self_and_followers(login):
    alice, bob, cara = login('alice'), login('bob'), login('cara')
    bob.post('/users/alice/follow')
    leave(alice, 'one')
    leave(alice, 'two')

    expected = {'username': 'alice', 'notes': 2}
    assert alice.get('/users/alice/notes/count').get_json() == expected
    assert bob.get('/users/alice/notes/count').get_json() == expected
    hidden = cara.get('/users/alice/notes/count')
    unknown = cara.get('/users/nobody/notes/count')
    assert hidden.status_code == unknown.status_code == 404
    assert hidden.get_json() == unknown.get_json()


def test_rate_limit(login, monkeypatch, db):
    # Frozen a day ahead, so the TTL monitor can't empty the counters
    # mid-test, and 20 s into the minute, so the wait is 40 s.
    now = (datetime.now(timezone.utc) + timedelta(days=1)).replace(
        second=20, microsecond=0)
    monkeypatch.setattr(nt, '_now', lambda: now)
    bob = login('bob')
    for _ in range(10):
        look(bob)
    response = bob.post('/notes/nearby', json={
        'lat': TIMES_SQUARE[0], 'lon': TIMES_SQUARE[1]})
    assert response.status_code == 429
    assert response.headers['Retry-After'] == '40'
    counts = sorted(d['count'] for d in db['rate_limits'].find())
    assert counts == [11, 11]


def test_ttl_and_unique_indexes(db):
    notes = db['notes'].index_information().values()
    assert any(ix['key'] == [('location', '2dsphere')] for ix in notes)
    # Notes outlive expires_at (it means "active until"): no TTL.
    assert not any('expireAfterSeconds' in ix for ix in notes)
    finds = db['note_finds'].index_information().values()
    assert any(ix['key'] == [('reader', 1), ('note_id', 1)]
               and ix.get('unique') for ix in finds)
    limits = db['rate_limits'].index_information().values()
    assert any(ix['key'] == [('expires_at', 1)]
               and ix.get('expireAfterSeconds') == 0 for ix in limits)
