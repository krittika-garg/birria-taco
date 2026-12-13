"""Palate Wrapped on real Mongo."""
from datetime import datetime
from zoneinfo import ZoneInfo

TIMES_SQUARE = {'lat': 40.7580, 'lon': -73.9855}
THIS_YEAR = datetime.now(ZoneInfo("America/New_York")).year


def save(client, name, cuisine):
    response = client.post('/restaurants', json={
        'name': name, 'city': 'New York', 'cuisine': cuisine,
        **TIMES_SQUARE})
    assert response.status_code == 201
    return response.get_json()['restaurant']


def rank(client, restaurant, *answers):
    body = client.post('/rank-sessions', json={
        'restaurant_id': restaurant['_id'], 'bucket': 'liked'}).get_json()
    for answer in answers:
        body = client.post(f"/rank-sessions/{body['session_id']}/answer",
                           json={'answer': answer}).get_json()
    assert body['done'] is True


def eat_together(host, guest, restaurant):
    info = host.post('/groups').get_json()['group']
    assert guest.post(
        f"/groups/join/{info['invite_token']}").status_code == 200
    decided = host.post(f"/groups/{info['_id']}/decide",
                        json={'restaurant_id': restaurant['_id']})
    assert decided.status_code == 201


def wrapped(client, user, year=None):
    url = f'/users/{user}/wrapped' + (f'?year={year}' if year else '')
    return client.get(url)


def test_wrapped_year(login, neighborhoods):
    bob, amy, carl = login('bob'), login('amy'), login('carl')
    birria = save(bob, 'Birria Corner', 'tacos')
    tacos = save(bob, 'Taco Spot', 'Mexican')
    save(bob, 'Pizza Place', 'pizza')
    rank(bob, tacos)
    rank(bob, birria, 'better')
    eat_together(bob, amy, birria)
    eat_together(amy, bob, tacos)
    eat_together(bob, carl, tacos)

    response = wrapped(bob, 'bob')
    assert response.status_code == 200
    body = response.get_json()
    assert body == {
        'year': THIS_YEAR, 'places': 3,
        'top_cuisine': 'Mexican', 'top_cuisine_count': 2,
        'number_1': 'Birria Corner', 'beat': 1,
        'home_turf': body['home_turf'], 'eaten_with': 'amy'}
    assert isinstance(body['home_turf'], str) and body['home_turf']
    assert wrapped(bob, 'bob', THIS_YEAR).get_json() == body

    # Nothing from another year leaks in.
    assert wrapped(bob, 'bob', 2020).get_json() == {
        'year': 2020, 'places': 0, 'top_cuisine': None,
        'top_cuisine_count': 0, 'number_1': None, 'beat': 0,
        'home_turf': None, 'eaten_with': None}


def test_wrapped_only_for_yourself(login):
    bob, amy = login('bob'), login('amy')
    for user in ('amy', 'nobody'):
        response = wrapped(bob, user)
        assert response.status_code == 404
        assert response.get_json() == {'Message': 'User not found'}
    assert wrapped(amy, 'amy').status_code == 200
    assert wrapped(bob, 'bob', 'soon').status_code == 400
