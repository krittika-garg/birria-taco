"""The group pick and group-scored suggestions, end to end."""
import pytest

BOB_AT = {'lat': 40.7359, 'lon': -73.9911}
AMY_AT = {'lat': 40.7400, 'lon': -73.9850}
NEAR = {'lat': 40.7380, 'lon': -73.9880}


def save(client, name, cuisine):
    response = client.post('/restaurants', json={
        'name': name, 'city': 'New York', 'cuisine': cuisine, **NEAR})
    assert response.status_code == 201
    return response.get_json()['restaurant']['_id']


def overrides(client, levels):
    response = client.put('/taste-profile/overrides',
                          json={'overrides': levels})
    assert response.status_code == 200


def start_group(host, guest):
    info = host.post('/groups').get_json()['group']
    assert guest.post(
        f"/groups/join/{info['invite_token']}").status_code == 200
    for client, where in ((host, BOB_AT), (guest, AMY_AT)):
        assert client.put(f"/groups/{info['_id']}/location",
                          json=where).status_code == 200
    return info['_id']


def get_pick(client, group_id):
    response = client.get(f'/groups/{group_id}/pick')
    assert response.status_code == 200
    return response.get_json()['pick']


@pytest.fixture
def people(login, neighborhoods):
    bob, amy = login('bob'), login('amy')
    overrides(bob, {'Mexican': 'love', 'Thai': 'like', 'Seafood': 'love'})
    overrides(amy, {'Mexican': 'like', 'Thai': 'like', 'Seafood': 'love'})
    assert amy.put('/taste-profile/restrictions',
                   json={'allergies': ['shellfish']}).status_code == 200
    return bob, amy


def test_pick_suggestions_decide_and_recency(people):
    bob, amy = people
    birria = save(bob, 'Birria Corner', 'tacos')
    save(amy, 'Oyster Bar', 'seafood')
    save(amy, 'Thai Basil', 'thai food')
    rank = bob.post('/rank-sessions',
                    json={'restaurant_id': birria, 'bucket': 'liked'})
    assert rank.get_json() == {'done': True, 'position': 0}

    group_id = start_group(bob, amy)
    pick = get_pick(amy, group_id)
    assert pick['cuisine'] == 'Mexican'
    assert pick['why'] == ("Everyone rates it 7+. Nobody's going to be "
                           "sad. Skipped Seafood for a shellfish allergy.")
    assert isinstance(pick['midpoint'], str) and pick['midpoint']

    body = bob.get(f'/groups/{group_id}/suggestions').get_json()
    assert body['pick'] == pick
    suggestions = body['suggestions']
    # Amy's shellfish allergy keeps the oyster bar out entirely.
    assert [s['name'] for s in suggestions] == ['Birria Corner',
                                                'Thai Basil']
    top = suggestions[0]
    assert top['cuisine'] == 'Mexican'
    assert top['estimated'] == 1  # bob ranked it; amy's is predicted
    assert top['group_score'] > suggestions[1]['group_score']
    assert top['est_trip_min'] >= 0

    decided = bob.post(f'/groups/{group_id}/decide',
                       json={'restaurant_id': top['restaurant_id']})
    assert decided.status_code == 201
    # The group's own meal doesn't count against its pick.
    assert get_pick(bob, group_id)['cuisine'] == 'Mexican'

    # The same two people tonight in a new group: Mexican was yesterday.
    again = start_group(bob, amy)
    assert get_pick(bob, again)['cuisine'] == 'Thai'


def test_pick_is_null_without_opinions(login):
    bob, amy = login('bob'), login('amy')
    info = bob.post('/groups').get_json()['group']
    amy.post(f"/groups/join/{info['invite_token']}")
    assert get_pick(amy, info['_id']) is None
    assert login('eve').get(
        f"/groups/{info['_id']}/pick").status_code == 404


RESTRICTION_WORDS = {'restrictions', 'diet', 'allergies'}


def walk(value):
    """Every dict key and string anywhere in a JSON value."""
    if isinstance(value, dict):
        for key, item in value.items():
            yield key
            yield from walk(item)
    elif isinstance(value, list):
        for item in value:
            yield from walk(item)
    elif isinstance(value, str):
        yield value


def test_restrictions_never_leak(people):
    bob, amy = people
    # Restrictions that change nothing here: no BBQ or Middle Eastern.
    assert bob.put('/taste-profile/restrictions', json={
        'diet': ['halal'], 'allergies': ['sesame']}).status_code == 200
    taco = save(bob, 'Birria Corner', 'tacos')
    amy_taco = save(amy, 'Birria Corner', 'tacos')
    save(amy, 'Oyster Bar', 'seafood')
    assert bob.post('/users/amy/follow').status_code == 200
    group_id = start_group(bob, amy)

    responses = [
        bob.get('/users/amy/similarity'),
        bob.get(f'/predicted-score?restaurant_id={taco}'),
        bob.get(f'/predicted-score?restaurant_id={amy_taco}'),
        amy.get(f'/groups/{group_id}/pick'),
        bob.get(f'/groups/{group_id}/suggestions'),
    ]
    for response in responses:
        assert response.status_code == 200
        found = list(walk(response.get_json()))
        assert not RESTRICTION_WORDS & set(found)
        text = ' '.join(found)
        for word in ('halal', 'sesame'):
            assert word not in text
    # The one restriction that changed the pick is named, never its owner.
    why = responses[3].get_json()['pick']['why']
    assert why.endswith('Skipped Seafood for a shellfish allergy.')
    assert 'amy' not in why and 'bob' not in why
