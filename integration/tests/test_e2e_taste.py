"""Taste profiles end to end against real MongoDB."""
import server.taste as ts

FIRST = {q['id']: q['options'][0]['id'] for q in ts.QUIZ['questions']}


def save(client, name, cuisine):
    response = client.post('/restaurants', json={
        'name': name, 'city': 'New York', 'cuisine': cuisine})
    assert response.status_code == 201
    return response.get_json()['restaurant']['_id']


def rank_first(client, resid):
    """Rank into an empty bucket: saved with no comparisons."""
    response = client.post('/rank-sessions', json={
        'restaurant_id': resid, 'bucket': 'liked'})
    assert response.get_json() == {'done': True, 'position': 0}


def profile(client):
    response = client.get(ts.TASTE_PROFILE_EP)
    assert response.status_code == 200
    return response.get_json()['profile']


def test_new_user_has_an_empty_profile(login):
    bob = login('bob')
    assert profile(bob) == {
        'cuisines': [], 'mean': None, 'ranked': 0, 'quiz': None,
        'overrides': {}, 'restrictions': {'diet': [], 'allergies': []}}


def test_quiz_then_rankings_then_overrides(login, db):
    bob = login('bob')
    quiz = bob.get(ts.TASTE_QUIZ_EP).get_json()
    assert len(quiz['questions']) == len(FIRST)

    taken = bob.post(ts.TASTE_QUIZ_EP, json={'answers': FIRST})
    assert taken.status_code == 200
    assert taken.get_json()['result']['type'] == 'SEDF'
    mexican = {p['cuisine']: p for p in profile(bob)['cuisines']}['Mexican']
    assert mexican == {'cuisine': 'Mexican', 'score': 8.0,
                       'source': 'quiz', 'ranked': 0}

    rank_first(bob, save(bob, 'Birria Corner', 'tacos'))
    current = profile(bob)
    assert current['ranked'] == 1
    mexican = {p['cuisine']: p for p in current['cuisines']}['Mexican']
    assert mexican['source'] == 'blend' and mexican['ranked'] == 1

    response = bob.put(ts.TASTE_OVERRIDES_EP,
                       json={'overrides': {'mexican': 'meh'}})
    assert response.status_code == 200
    mexican = {p['cuisine']: p for p in profile(bob)['cuisines']}['Mexican']
    assert mexican['score'] == 4.0 and mexican['source'] == 'override'

    stored = db[ts.TASTE_COLLECT].find_one({'_id': 'bob'})
    assert stored['quiz']['answers'] == FIRST
    assert stored['overrides'] == {'Mexican': 'meh'}


def test_restrictions_are_per_user(login):
    bob, alice = login('bob'), login('alice')
    response = bob.put(ts.TASTE_RESTRICTIONS_EP, json={
        'diet': ['vegetarian'], 'allergies': ['shellfish', 'Peanut']})
    assert response.status_code == 200
    assert profile(bob)['restrictions'] == {
        'diet': ['vegetarian'], 'allergies': ['peanut', 'shellfish']}
    assert profile(alice)['restrictions'] == {'diet': [], 'allergies': []}


def test_bad_input_is_rejected_and_not_saved(login, db):
    bob = login('bob')
    assert bob.post(ts.TASTE_QUIZ_EP, json={'answers': {}}).status_code == 400
    assert bob.put(ts.TASTE_OVERRIDES_EP,
                   json={'overrides': {'Thai': 'adore'}}).status_code == 400
    assert bob.put(ts.TASTE_RESTRICTIONS_EP,
                   json={'allergies': ['kryptonite']}).status_code == 400
    assert db[ts.TASTE_COLLECT].count_documents({}) == 0


def test_requires_login(anon):
    assert anon.get(ts.TASTE_PROFILE_EP).status_code == 401
