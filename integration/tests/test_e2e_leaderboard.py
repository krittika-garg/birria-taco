"""Bradley-Terry leaderboards from real ranking sessions on real Mongo."""
import pytest

import server.neighborhoods as nb

TIMES_SQUARE = {'lat': 40.7580, 'lon': -73.9855}


@pytest.fixture(autouse=True)
def fresh_bt_cache():
    nb._bt_cache.clear()
    yield
    nb._bt_cache.clear()


def save(client, name, **fields):
    response = client.post('/restaurants', json={
        'name': name, 'city': 'New York', **TIMES_SQUARE, **fields})
    assert response.status_code == 201
    return response.get_json()['restaurant']


def rank(client, restaurant, *answers):
    """Rank restaurant as liked, answering each comparison in turn."""
    body = client.post('/rank-sessions', json={
        'restaurant_id': restaurant['_id'], 'bucket': 'liked'}).get_json()
    for answer in answers:
        body = client.post(f"/rank-sessions/{body['session_id']}/answer",
                           json={'answer': answer}).get_json()
    assert body['done'] is True


def board(anon, code, method=None):
    url = f'/neighborhoods/{code}/leaderboard'
    response = anon.get(url + (f'?method={method}' if method else ''))
    assert response.status_code == 200
    return response.get_json()


def test_bt_leaderboard_from_rankings(login, anon, db, neighborhoods):
    bob, alice = login('bob'), login('alice')
    mine = {name: save(bob, name) for name in 'ABCD'}
    theirs = {name: save(alice, f' {name.lower()} ') for name in 'ABCD'}
    code = mine['A']['neighborhood']['code']

    rank(bob, mine['A'])
    rank(bob, mine['B'], 'worse')             # A > B
    rank(bob, mine['C'], 'worse')             # B > C
    rank(bob, mine['D'], 'same')              # D = B
    rank(alice, theirs['A'])
    rank(alice, theirs['C'], 'worse')         # A > C
    rank(alice, theirs['B'], 'better', 'worse')   # B > C, A > B
    rank(alice, theirs['D'], 'worse', 'better')   # B > D, D > C

    ties = [(c['user'], c['tie']) for c in db['comparisons'].find()]
    assert sorted(ties) == [('alice', False)] * 5 + [
        ('bob', False), ('bob', False), ('bob', True)]
    indexes = db['comparisons'].index_information()
    assert {'user_1', 'created_at_-1'} <= set(indexes)

    body = board(anon, code)
    assert body['method'] == 'bt'
    rows = body['restaurants']
    # Both users' entries are one place; on a spelling tie the
    # lowercase one wins, as on the avg board.
    assert rows[0]['name'] == 'a' and rows[-1]['name'] == 'c'
    assert {r['name']: r['comparisons'] for r in rows} == {
        'a': 3, 'b': 6, 'c': 4, 'd': 3}
    assert rows[0]['score'] > 5 > rows[-1]['score']
    assert board(anon, code, 'bt') == body

    avg = board(anon, code, 'avg')
    assert avg['method'] == 'avg' and avg['restaurants'] == []  # unrated


def test_default_falls_back_to_avg_until_three_comparisons(
        login, anon, neighborhoods):
    bob = login('bob')
    first = save(bob, 'First', rating=6)
    second = save(bob, 'Second', rating=9)
    rank(bob, first)
    rank(bob, second, 'better')  # one comparison each: too few for bt
    code = first['neighborhood']['code']

    explicit = board(anon, code, 'bt')
    assert explicit['method'] == 'bt' and explicit['restaurants'] == []

    fallback = board(anon, code)
    assert fallback['method'] == 'avg'
    assert [(r['name'], r['ratings']) for r in fallback['restaurants']] == [
        ('Second', 1), ('First', 1)]
    assert fallback == board(anon, code, 'avg')


def test_bad_method(anon, neighborhoods):
    response = anon.get('/neighborhoods/MN17/leaderboard?method=elo')
    assert response.status_code == 400
