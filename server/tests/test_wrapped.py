from datetime import datetime, timezone
from itertools import count

import pytest

import server.wrapped as wr
from security.tokens import create_access_token
from server.endpoints import ENDPOINT_EP, app

TEST_JWT_SECRET = 'test-only-secret-key-at-least-32-characters'
_serial = count(1)


@pytest.fixture(autouse=True)
def jwt_config(monkeypatch):
    monkeypatch.setitem(app.config, 'JWT_SECRET_KEY', TEST_JWT_SECRET)


def oid(year, month=6):
    """A unique ObjectId string whose timestamp falls in year."""
    seconds = int(datetime(year, month, 1, tzinfo=timezone.utc).timestamp())
    return f'{seconds:08x}{next(_serial):016x}'


def utc(year, month=6, day=1):
    return datetime(year, month, day, tzinfo=timezone.utc)


def place(name, saved=2026, cuisine='', hood=None):
    return {'_id': oid(saved), 'name': name, 'cuisine': cuisine,
            'neighborhood': {'name': hood, 'code': 'X'} if hood else None}


def entry(restaurant, bucket='liked', ranked=None):
    """A ranking entry; ranked_at naive, the way Mongo returns it."""
    when = ranked or utc(2026)
    return {'restaurant_id': restaurant['_id'], 'bucket': bucket,
            'ranked_at': when.replace(tzinfo=None)}


EMPTY = {'year': 2026, 'places': 0, 'top_cuisine': None,
         'top_cuisine_count': 0, 'number_1': None, 'beat': 0,
         'home_turf': None, 'eaten_with': None}


# --- build_wrapped ---

def test_empty_year():
    assert wr.build_wrapped(2026, 'bob', [], [], []) == EMPTY


def test_other_years_count_as_empty():
    old = place('Old', saved=2024, cuisine='tacos', hood='SoHo')
    ordered = [entry(old, ranked=utc(2025))]
    assert wr.build_wrapped(2026, 'bob', [old], ordered, []) == EMPTY


def test_a_full_year():
    tacos = place('Taco Spot', cuisine='tacos', hood='SoHo')
    birria = place('Birria Corner', cuisine='Mexican', hood='SoHo')
    pizza = place('Pizza Place', cuisine='pizza', hood='Chelsea')
    meh = place('Meh Diner', cuisine='', hood='Chelsea')
    unranked = place('Thai Basil', cuisine='thai food', hood='SoHo')
    ordered = [entry(birria), entry(tacos), entry(pizza, 'fine'),
               entry(meh, 'disliked')]
    meals = [{'members': ['bob', 'amy', 'cy']},
             {'members': ['amy', 'bob']},
             {'members': ['bob', 'dee']}]
    result = wr.build_wrapped(
        2026, 'bob', [tacos, birria, pizza, meh, unranked], ordered, meals)
    assert result == {
        'year': 2026, 'places': 5,
        'top_cuisine': 'Mexican', 'top_cuisine_count': 2,
        'number_1': 'Birria Corner', 'beat': 3,
        'home_turf': 'SoHo', 'eaten_with': 'amy'}


def test_ranked_at_beats_the_save_date():
    # Saved in 2025, ranked in 2026: a 2026 place.
    late = place('Late', saved=2025)
    # Saved in 2026, ranked in 2027: not a 2026 place.
    early = place('Early', saved=2026)
    ordered = [entry(late, ranked=utc(2026)),
               entry(early, ranked=utc(2027))]
    result = wr.build_wrapped(2026, 'bob', [late, early], ordered, [])
    assert (result['places'], result['number_1']) == (1, 'Late')


def test_year_edges_are_new_york_time():
    # Stored ranked_at is naive UTC. 03:00 UTC on Jan 1 is still 10pm on
    # Dec 31 in New York (EST, UTC-5); 05:00 UTC is midnight there.
    nye = place('New Years Eve')
    first = place('First')
    ordered = [entry(nye, ranked=datetime(2026, 1, 1, 3, 0)),
               entry(first, ranked=datetime(2026, 1, 1, 5, 0))]
    both = [nye, first]
    result = wr.build_wrapped(2026, 'bob', both, ordered, [])
    assert result['places'] == 1 and result['number_1'] == 'First'
    result = wr.build_wrapped(2025, 'bob', both, ordered, [])
    assert result['places'] == 1 and result['number_1'] == 'New Years Eve'


def oid_at(when):
    seconds = int(when.timestamp())
    return f'{seconds:08x}{next(_serial):016x}'


def test_save_date_edges_are_new_york_time():
    nye = {'_id': oid_at(utc(2026, 1, 1).replace(hour=3)),
           'name': 'Saved NYE'}
    first = {'_id': oid_at(utc(2026, 1, 1).replace(hour=5)),
             'name': 'Saved Jan 1'}
    assert wr.build_wrapped(2025, 'bob', [nye, first], [], [])[
        'places'] == 1
    assert wr.build_wrapped(2026, 'bob', [nye, first], [], [])[
        'places'] == 1
    assert wr.place_year(nye, None) == 2025
    assert wr.place_year(first, None) == 2026


def test_aware_ranked_at_also_works():
    spot = place('Spot', saved=2024)
    ordered = [{'restaurant_id': spot['_id'], 'bucket': 'liked',
                'ranked_at': utc(2026)}]
    assert wr.build_wrapped(2026, 'bob', [spot], ordered, [])[
        'places'] == 1


def test_number_1_is_this_years_best_even_if_not_overall():
    old_best = place('Old Best', saved=2025)
    new = place('New', saved=2026)
    worse = place('Worse', saved=2026)
    ordered = [entry(old_best, ranked=utc(2025)), entry(new),
               entry(worse, 'fine')]
    result = wr.build_wrapped(2026, 'bob', [old_best, new, worse],
                              ordered, [])
    assert (result['number_1'], result['beat']) == ('New', 1)


def test_unranked_only_year_has_no_number_1():
    result = wr.build_wrapped(2026, 'bob', [place('A', cuisine='pizza')],
                              [], [])
    assert result['places'] == 1 and result['top_cuisine'] == 'Pizza'
    assert (result['number_1'], result['beat']) == (None, 0)


def test_beat_skips_places_with_the_same_score():
    # Many liked places round to tied scores; a tie isn't a win.
    places = [place(f'P{i:02}') for i in range(100)]
    ordered = [entry(p) for p in places]
    result = wr.build_wrapped(2026, 'bob', places, ordered, [])
    scores = wr.personal_scores(ordered)
    top = scores[places[0]['_id']]
    assert scores[places[1]['_id']] == top  # 1st and 2nd both round to 10
    assert result['number_1'] == 'P00'
    assert result['beat'] == sum(s < top for s in scores.values()) < 99


@pytest.mark.parametrize('cuisines, expected', [
    (['', None, 'whatever'], (None, 0)),
    (['pizza', 'thai', 'Thai food', 'pizza'], ('Pizza', 2)),
    (['thai', 'pizza'], ('Pizza', 1)),   # tie: alphabetical
])
def test_top_cuisine(cuisines, expected):
    mine = [place(f'R{i}', cuisine=c) for i, c in enumerate(cuisines)]
    result = wr.build_wrapped(2026, 'bob', mine, [], [])
    assert (result['top_cuisine'], result['top_cuisine_count']) == expected


def test_home_turf_ties_and_missing_neighborhoods():
    mine = [place('A', hood='Chelsea'), place('B', hood='Astoria'),
            place('C'), place('D')]
    assert wr.build_wrapped(2026, 'bob', mine, [], [])[
        'home_turf'] == 'Astoria'


def test_eaten_with():
    meals = [{'members': ['bob', 'cy']}, {'members': ['amy', 'bob']},
             {'members': ['bob', 'bob', 'cy']}]
    assert wr.build_wrapped(2026, 'bob', [], [], meals)[
        'eaten_with'] == 'cy'
    # Ties go alphabetically; eating alone counts nobody.
    assert wr.build_wrapped(2026, 'bob', [], [], meals[:2])[
        'eaten_with'] == 'amy'
    assert wr.build_wrapped(2026, 'bob', [], [], [{'members': ['bob']}])[
        'eaten_with'] is None


# --- the endpoint ---

def client_for(username):
    client = app.test_client()
    token = create_access_token(username, TEST_JWT_SECRET)
    client.environ_base['HTTP_AUTHORIZATION'] = f'Bearer {token}'
    return client


@pytest.fixture
def store(monkeypatch):
    state = {'restaurants': [], 'ordered': [], 'meals': [], 'reads': []}

    def read(collection, no_id=True, filt=None, projection=None):
        state['reads'].append((collection, no_id, filt, projection))
        return [dict(doc) for doc in state[collection]]

    monkeypatch.setattr(wr.dbc, 'read', read)
    monkeypatch.setattr(wr, '_load_ranking',
                        lambda user: (state['ordered'], 3))
    monkeypatch.setattr(wr, '_this_year', lambda: 2026)
    return state


def wrapped_url(user, year=None):
    url = f'/users/{user}/wrapped'
    return url + (f'?year={year}' if year is not None else '')


def test_endpoint(store):
    spot = place('Spot', cuisine='tacos', hood='SoHo')
    store['restaurants'] = [spot]
    store['ordered'] = [entry(spot)]
    store['meals'] = [{'members': ['bob', 'amy']}]
    response = client_for('bob').get(wrapped_url('bob'))
    assert response.status_code == 200
    assert response.get_json() == {
        'year': 2026, 'places': 1, 'top_cuisine': 'Mexican',
        'top_cuisine_count': 1, 'number_1': 'Spot', 'beat': 0,
        'home_turf': 'SoHo', 'eaten_with': 'amy'}
    restaurants, meals = store['reads']
    assert restaurants == ('restaurants', False, {'user': 'bob'},
                           {'name': 1, 'cuisine': 1, 'neighborhood': 1})
    new_years = {
        '$gte': datetime(2026, 1, 1, tzinfo=wr.YEAR_TZ),
        '$lt': datetime(2027, 1, 1, tzinfo=wr.YEAR_TZ)}
    assert meals == ('meals', True,
                     {'members': 'bob', 'decided_at': new_years},
                     {'members': 1})
    # Midnight in New York is 05:00 UTC in winter.
    start = meals[2]['decided_at']['$gte']
    assert start == utc(2026, 1, 1).replace(hour=5)


def test_endpoint_empty_year(store):
    response = client_for('bob').get(wrapped_url('bob', 2024))
    assert response.status_code == 200
    assert response.get_json() == {**EMPTY, 'year': 2024}


@pytest.mark.parametrize('year', ['abc', '', '2.5', '1999', '2027'])
def test_endpoint_bad_year(store, year):
    response = client_for('bob').get(wrapped_url('bob', year))
    assert response.status_code == 400
    assert response.get_json() == {'Message': wr.YEAR_ERROR}
    assert store['reads'] == []


@pytest.mark.parametrize('user', ['amy', 'nobody', 'Bob'])
def test_only_for_yourself(store, user):
    response = client_for('bob').get(wrapped_url(user))
    assert response.status_code == 404
    assert response.get_json() == {'Message': 'User not found'}
    assert store['reads'] == []


def test_login_required():
    assert app.test_client().get(wrapped_url('bob')).status_code == 401


def test_this_year_is_new_york_time():
    assert wr._this_year() == datetime.now(wr.YEAR_TZ).year
    assert str(wr.YEAR_TZ) == 'America/New_York'


def test_route_listed():
    listed = app.test_client().get(ENDPOINT_EP).get_json()[
        'Available endpoints']
    assert wr.WRAPPED_EP in listed
