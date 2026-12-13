"""Badges end to end against real MongoDB."""
import re
from datetime import datetime
from math import pi

TIMES_SQUARE = (40.7580, -73.9855)
METERS_PER_DEG_LAT = 6371000 * pi / 180


def save(client, name, cuisine=''):
    response = client.post('/restaurants', json={
        'name': name, 'city': 'New York', 'cuisine': cuisine})
    assert response.status_code == 201
    return response.get_json()['restaurant']['_id']


def rank(client, resid):
    step = client.post('/rank-sessions', json={
        'restaurant_id': resid, 'bucket': 'liked'}).get_json()
    assert step['done'], step


def eat_together(host, guest, resid):
    info = host.post('/groups').get_json()['group']
    assert guest.post(
        f"/groups/join/{info['invite_token']}").status_code == 200
    decided = host.post(f"/groups/{info['_id']}/decide",
                        json={'restaurant_id': resid})
    assert decided.status_code == 201


def badges(client, user):
    response = client.get(f'/users/{user}/badges')
    assert response.status_code == 200, response.get_json()
    return {b['id']: b for b in response.get_json()['badges']}


def test_badges_earned_and_kept(login, db):
    bob = login('bob')
    assert not any(b['earned'] for b in badges(bob, 'bob').values())
    assert db.user_badges.count_documents({}) == 0

    resid = save(bob, 'Birria Corner', 'tacos')
    rank(bob, resid)
    first = badges(bob, 'bob')['first_ranking']
    assert first['earned'] is True and first['progress'] == 1
    assert re.fullmatch(r'\d{4}-\d{2}-\d{2}', first['earned_at'])
    assert db.user_badges.count_documents(
        {'user': 'bob', 'badge_id': 'first_ranking'}) == 1

    # Seen again: the same row and date.
    assert badges(bob, 'bob')['first_ranking'] == first
    assert db.user_badges.count_documents({'user': 'bob'}) == 1

    # Deleting the place drops progress but keeps the badge.
    assert bob.delete(f'/restaurants/{resid}').status_code == 200
    kept = badges(bob, 'bob')['first_ranking']
    assert kept == {**first, 'progress': 0}

    # No notes left or found yet: the note badges show zero.
    found = badges(bob, 'bob')
    assert found['note_dropper']['progress'] == 0
    assert found['streetpass_10']['progress'] == 0


def test_retired_badge_id_is_ignored(login, db):
    # first_ranking was called first_takeout; a row stored under the old
    # id is ignored and the badge is recorded under the new one.
    bob = login('bob')
    db.user_badges.insert_one({'user': 'bob', 'badge_id': 'first_takeout',
                               'earned_at': datetime(2024, 1, 1)})
    rank(bob, save(bob, 'Birria Corner', 'tacos'))
    found = badges(bob, 'bob')
    assert 'first_takeout' not in found
    assert found['first_ranking']['earned'] is True
    assert found['first_ranking']['earned_at'] != '2024-01-01'
    assert db.user_badges.count_documents(
        {'user': 'bob', 'badge_id': 'first_ranking'}) == 1


def test_group_regular(login, db):
    bob, amy = login('bob'), login('amy')
    resid = save(bob, 'Taco Spot', 'Mexican')
    for _ in range(4):
        eat_together(bob, amy, resid)
    regular = badges(amy, 'amy')['group_regular']
    assert (regular['earned'], regular['progress']) == (False, 4)
    eat_together(bob, amy, resid)
    regular = badges(amy, 'amy')['group_regular']
    assert (regular['earned'], regular['progress']) == (True, 5)
    assert db.user_badges.count_documents(
        {'user': 'amy', 'badge_id': 'group_regular'}) == 1


def test_only_yourself_and_followers(login):
    bob, amy, carl = login('bob'), login('amy'), login('carl')
    resid = save(bob, 'Birria Corner', 'tacos')
    rank(bob, resid)

    # amy doesn't follow bob yet; bob following amy doesn't help her.
    assert bob.post('/users/amy/follow').status_code == 200
    for viewer, user in ((amy, 'bob'), (carl, 'bob'), (bob, 'nobody')):
        response = viewer.get(f'/users/{user}/badges')
        assert response.status_code == 404
        assert response.get_json() == {'Message': 'User not found'}

    assert amy.post('/users/bob/follow').status_code == 200
    assert badges(amy, 'bob')['first_ranking']['earned'] is True
    # bob follows amy, so he can see hers.
    assert badges(bob, 'amy')['first_ranking']['earned'] is False


def north(meters):
    """(lat, lon) meters due north of Times Square."""
    return TIMES_SQUARE[0] + meters / METERS_PER_DEG_LAT, TIMES_SQUARE[1]


def leave(client, meters):
    lat, lon = north(meters)
    response = client.post('/notes', json={
        'text': f'{meters} m', 'lat': lat, 'lon': lon,
        'place_name': 'Corner'})
    assert response.status_code == 201, response.get_json()
    return response.get_json()['note']


def look(client, meters):
    lat, lon = north(meters)
    response = client.post('/notes/nearby', json={'lat': lat, 'lon': lon})
    assert response.status_code == 200, response.get_json()
    return response.get_json()['notes']


def test_note_dropper(login, db):
    alice = login('alice')
    assert badges(alice, 'alice')['note_dropper']['earned'] is False
    note = leave(alice, 0)
    dropper = badges(alice, 'alice')['note_dropper']
    assert (dropper['earned'], dropper['progress'], dropper['target']) == (
        True, 1, 1)
    assert re.fullmatch(r'\d{4}-\d{2}-\d{2}', dropper['earned_at'])
    assert db.user_badges.count_documents(
        {'user': 'alice', 'badge_id': 'note_dropper'}) == 1

    # Deleting the note drops progress but keeps the badge.
    assert alice.delete(f"/notes/{note['id']}").status_code == 200
    assert badges(alice, 'alice')['note_dropper'] == {
        **dropper, 'progress': 0}


def test_streetpass_10(login, db):
    alice, bob = login('alice'), login('bob')
    assert bob.post('/users/alice/follow').status_code == 200
    # Two clusters 1 km apart, 5 notes each: a lookup returns at most 5.
    for meters in (0, 10, 20, 30, 40, 1000, 1010, 1020, 1030, 1040):
        leave(alice, meters)

    assert len(look(bob, 0)) == 5
    look(bob, 0)  # the same 5 again: a note is found once
    streetpass = badges(bob, 'bob')['streetpass_10']
    assert (streetpass['earned'], streetpass['progress']) == (False, 5)

    assert len(look(bob, 1000)) == 5
    streetpass = badges(bob, 'bob')['streetpass_10']
    assert (streetpass['earned'], streetpass['progress'],
            streetpass['target']) == (True, 10, 10)
    assert db.user_badges.count_documents(
        {'user': 'bob', 'badge_id': 'streetpass_10'}) == 1
    # Finds are the reader's: alice, who left them, has none.
    assert badges(alice, 'alice')['streetpass_10']['progress'] == 0
