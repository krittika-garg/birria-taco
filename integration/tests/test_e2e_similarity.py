"""Taste similarity and predicted scores end to end against real MongoDB."""
import server.similarity as sm


def save(client, name, cuisine=''):
    response = client.post('/restaurants', json={
        'name': name, 'city': 'New York', 'cuisine': cuisine})
    assert response.status_code == 201
    return response.get_json()['restaurant']['_id']


def rank(client, resid, bucket, answers=()):
    """Rank resid into bucket, answering each comparison in turn."""
    step = client.post('/rank-sessions', json={
        'restaurant_id': resid, 'bucket': bucket}).get_json()
    for reply in answers:
        step = client.post(f'/rank-sessions/{step["session_id"]}/answer',
                           json={'answer': reply}).get_json()
    assert step['done'], step


def three(client, d=None):
    """Rank A liked, B fine, C disliked; then D (tacos) above or below A."""
    ids = {name: save(client, name) for name in 'ABC'}
    for name, bucket in zip('ABC', ('liked', 'fine', 'disliked')):
        rank(client, ids[name], bucket)
    if d:
        ids['D'] = save(client, 'D', 'tacos')
        rank(client, ids['D'], 'liked',
             ['better' if d == 'above' else 'worse'])
    return ids


def predicted(client, resid):
    response = client.get(f'{sm.PREDICTED_SCORE_EP}?restaurant_id={resid}')
    assert response.status_code == 200, response.get_json()
    return response.get_json()['prediction']


def test_similarity_only_for_people_you_follow(login):
    bob, alice = login('bob'), login('alice')
    three(bob)
    three(alice)
    assert bob.get('/users/alice/similarity').status_code == 403

    # Alice following Bob lets Alice compare, not Bob.
    assert alice.post('/users/bob/follow').status_code == 200
    assert bob.get('/users/alice/similarity').status_code == 403
    assert alice.get('/users/bob/similarity').status_code == 200

    assert bob.post('/users/alice/follow').status_code == 200
    response = bob.get('/users/alice/similarity')
    assert response.status_code == 200
    assert response.get_json()['similarity'] == {
        'score': 0.375, 'method': 'tau', 'overlap': 3,
        'shared_cuisines': 0}
    assert bob.get('/users/nobody/similarity').status_code == 404


def test_predicted_score_from_similar_friends(login):
    bob, alice, carol = login('bob'), login('alice'), login('carol')
    three(bob)
    alice_ids = three(alice, d='below')
    three(carol, d='above')
    for friend in ('alice', 'carol'):
        assert bob.post(f'/users/{friend}/follow').status_code == 200

    prediction = predicted(bob, alice_ids['D'])
    assert prediction['method'] == 'neighbors'
    assert prediction['score'] == 7.5
    assert sorted(n['user'] for n in prediction['neighbors']) == [
        'alice', 'carol']

    # Bob's own copy of A is already ranked: his score comes back.
    assert predicted(bob, alice_ids['A']) == {
        'score': 8.3, 'method': 'ranked', 'neighbors': []}


def test_prediction_falls_back_to_taste_profile(login):
    bob, alice = login('bob'), login('alice')
    alice_ids = three(alice, d='below')
    bob.post('/users/alice/follow')
    assert bob.put('/taste-profile/overrides', json={
        'overrides': {'Mexican': 'like'}}).status_code == 200
    assert predicted(bob, alice_ids['D']) == {
        'score': 7.0, 'method': 'cuisine', 'neighbors': []}


def test_strangers_lists_stay_private(login):
    bob, dave = login('bob'), login('dave')
    dave_ids = three(dave)
    response = bob.get(f'{sm.PREDICTED_SCORE_EP}'
                       f'?restaurant_id={dave_ids["A"]}')
    assert response.status_code == 404
