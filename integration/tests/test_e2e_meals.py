"""Voting and the host's decision, end to end against real MongoDB."""
from datetime import datetime

import pymongo.errors as pme
import pytest
from bson import ObjectId


def save(client, name, cuisine=''):
    response = client.post('/restaurants', json={
        'name': name, 'city': 'New York', 'cuisine': cuisine})
    assert response.status_code == 201
    return response.get_json()['restaurant']['_id']


@pytest.fixture
def group(login):
    """bob hosts a group that alice and carol joined."""
    bob, alice, carol = login('bob'), login('alice'), login('carol')
    info = bob.post('/groups').get_json()['group']
    for client in (alice, carol):
        assert client.post(
            f"/groups/join/{info['invite_token']}").status_code == 200
    return info['_id'], bob, alice, carol


def test_vote_decide_and_keep_the_meal(group, db):
    group_id, bob, alice, carol = group
    tacos = save(alice, 'Birria Corner', 'tacos')
    pho = save(bob, 'Pho Place', 'pho')
    for client, choice in ((bob, tacos), (alice, tacos), (carol, pho)):
        response = client.put(f'/groups/{group_id}/vote',
                              json={'restaurant_id': choice})
        assert response.status_code == 200

    assert alice.post(f'/groups/{group_id}/decide').status_code == 403

    response = bob.post(f'/groups/{group_id}/decide')
    assert response.status_code == 201
    meal = response.get_json()['meal']
    assert meal['restaurant_id'] == tacos
    assert meal['name'] == 'Birria Corner'
    assert meal['cuisine'] == 'Mexican'
    assert meal['members'] == ['bob', 'alice', 'carol']
    datetime.fromisoformat(meal['decided_at'])

    # Decided once; voting is closed; everyone sees the decision.
    again = bob.post(f'/groups/{group_id}/decide',
                     json={'restaurant_id': pho})
    assert again.status_code == 409
    assert carol.put(f'/groups/{group_id}/vote',
                     json={'restaurant_id': tacos}).status_code == 409
    assert carol.get(f'/groups/{group_id}/votes').get_json()[
        'decision'] == meal

    # The meal outlives the group.
    db['groups'].delete_one({'_id': ObjectId(group_id)})
    stored = db['meals'].find_one({'_id': ObjectId(meal['meal_id'])})
    assert stored['group_id'] == group_id
    assert stored['place_key'] == {'name': 'birria corner', 'code': None}
    assert 'votes' not in stored and 'locations' not in stored


def test_host_breaks_a_tie_by_naming_the_place(group):
    group_id, bob, alice, _ = group
    a, b = save(bob, 'Alpha'), save(alice, 'Beta')
    bob.put(f'/groups/{group_id}/vote', json={'restaurant_id': a})
    alice.put(f'/groups/{group_id}/vote', json={'restaurant_id': b})
    tied = bob.post(f'/groups/{group_id}/decide', json={})
    assert tied.status_code == 409
    picked = bob.post(f'/groups/{group_id}/decide',
                      json={'restaurant_id': b})
    assert picked.status_code == 201
    assert picked.get_json()['meal']['restaurant_id'] == b


def test_outsiders_cannot_decide(group, login):
    group_id, bob, *_ = group
    a = save(bob, 'Alpha')
    eve = login('eve')
    response = eve.post(f'/groups/{group_id}/decide',
                        json={'restaurant_id': a})
    assert response.status_code == 404


def test_one_meal_per_group_is_enforced_by_the_index(db):
    db['meals'].insert_one({'group_id': 'g1'})
    with pytest.raises(pme.DuplicateKeyError):
        db['meals'].insert_one({'group_id': 'g1'})
