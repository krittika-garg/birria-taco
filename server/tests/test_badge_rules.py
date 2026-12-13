from datetime import datetime, timedelta, timezone
from itertools import count

import pytest

import server.badge_rules as br

_serial = count(1)
T0 = datetime(2026, 6, 1, 12, 0)  # naive UTC, the way Mongo returns it


def at(i):
    """The i-th event time, naive UTC."""
    return T0 + timedelta(hours=i)


def oid(when=T0):
    seconds = int(when.replace(tzinfo=timezone.utc).timestamp())
    return f'{seconds:08x}{next(_serial):016x}'


def place(cuisine='', borough=None):
    hood = {'name': 'X', 'borough': borough, 'code': 'X1'} \
        if borough else None
    return {'_id': oid(), 'cuisine': cuisine, 'neighborhood': hood}


def entry(restaurant, ranked=T0):
    return {'restaurant_id': restaurant['_id'], 'bucket': 'liked',
            'ranked_at': ranked}


def utc(when):
    return when.replace(tzinfo=timezone.utc)


def data(**kwargs):
    base = {'ordered': [], 'restaurants': [], 'meal_times': [],
            'note_times': [], 'find_times': [], 'twin_scores': []}
    return {**base, **kwargs}


# --- helpers ---

def test_utc_and_ny_date():
    aware = datetime(2026, 1, 1, 3, tzinfo=timezone.utc)
    assert br.utc(aware) is aware
    assert br.utc(datetime(2026, 1, 1, 3)) == aware
    # 03:00 UTC on Jan 1 is still Dec 31 in New York.
    assert br.ny_date(datetime(2026, 1, 1, 3)) == '2025-12-31'
    assert br.ny_date(datetime(2026, 1, 1, 5)) == '2026-01-01'
    # In summer New York is UTC-4: 03:59 UTC is still the day before.
    assert br.ny_date(datetime(2026, 7, 2, 3, 59)) == '2026-07-01'
    assert br.ny_date(datetime(2026, 7, 2, 4, 0)) == '2026-07-02'


@pytest.mark.parametrize('n, earned, progress', [
    (0, False, 0), (4, False, 4), (5, True, 5), (8, True, 5)])
def test_count_rule(n, earned, progress):
    times = [at(i) for i in reversed(range(n))]  # any order
    result = br.count_rule(times, 5)
    assert result == {'earned': earned, 'progress': progress, 'target': 5,
                      'earned_at': utc(at(4)) if earned else None}


def test_distinct_rule_counts_first_time_per_key():
    pairs = [('a', at(0)), ('a', at(1)), (None, at(2)), ('b', at(5)),
             ('b', at(3)), ('c', at(4))]
    assert br.distinct_rule(pairs, 3) == {
        'earned': True, 'progress': 3, 'target': 3,
        'earned_at': utc(at(4))}
    assert br.distinct_rule(pairs, 4)['progress'] == 3


def test_ranked_places_falls_back_to_save_time():
    saved = datetime(2024, 3, 1, tzinfo=timezone.utc)
    old = {'_id': oid(saved), 'cuisine': 'thai'}
    new = place('pizza')
    ordered = [{'restaurant_id': old['_id'], 'bucket': 'liked'},
               entry(new, at(1)),
               {'restaurant_id': oid(), 'bucket': 'fine',
                'ranked_at': at(2)}]  # restaurant doc missing
    assert br.ranked_places(ordered, [old, new]) == [
        (old, saved), (new, at(1)), ({}, at(2))]


# --- badges ---

def test_spice_tier_needs_five_distinct_spicy_cuisines():
    cuisines = ['tacos', 'birria', 'Sichuan', 'thai food', 'pizza',
                'Korean', 'curry']
    places = [place(c) for c in cuisines]
    ranked = [(p, at(i)) for i, p in enumerate(places)]
    # Mexican, Chinese, Thai, Korean, Indian; birria repeats Mexican and
    # pizza isn't spicy. The 5th cuisine (Indian) arrives at at(6).
    assert br.spice_tier(ranked) == {
        'earned': True, 'progress': 5, 'target': 5,
        'earned_at': utc(at(6))}
    assert br.spice_tier(ranked[:6])['progress'] == 4
    assert br.spice_tier([({}, at(0))])['progress'] == 0


def test_spicy_list_is_canonical():
    from server.cuisines import CUISINES
    assert set(br.SPICY) <= set(CUISINES) and len(br.SPICY) >= 5


def test_all_boroughs():
    boroughs = ['Manhattan', 'Brooklyn', 'Manhattan', 'Queens', 'Bronx',
                'Narnia', None, 'Staten Island']
    ranked = [(place(borough=b), at(i)) for i, b in enumerate(boroughs)]
    assert br.all_boroughs(ranked) == {
        'earned': True, 'progress': 5, 'target': 5,
        'earned_at': utc(at(7))}
    assert br.all_boroughs(ranked[:7])['progress'] == 4


@pytest.mark.parametrize('when, late', [
    (datetime(2026, 1, 15, 2, 59), False),   # 21:59 EST
    (datetime(2026, 1, 15, 3, 0), True),     # 22:00 EST
    (datetime(2026, 1, 15, 8, 59), True),    # 03:59 EST
    (datetime(2026, 1, 15, 9, 0), False),    # 04:00 EST
    (datetime(2026, 7, 15, 2, 0), True),     # 22:00 EDT
    (datetime(2026, 7, 15, 1, 59), False),   # 21:59 EDT
    (datetime(2026, 7, 15, 8, 0), False),    # 04:00 EDT
    (datetime(2026, 7, 15, 3, 0, tzinfo=timezone.utc), True),
])
def test_is_late_night(when, late):
    assert br.is_late_night(when) is late


def test_late_night_counts_only_late_meals():
    late = [datetime(2026, 1, d, 4, 0) for d in range(1, 6)]  # 23:00 EST
    early = [datetime(2026, 1, d, 18, 0) for d in range(1, 9)]
    result = br.late_night(early + late)
    assert result == {'earned': True, 'progress': 5, 'target': 5,
                      'earned_at': utc(late[-1])}
    assert br.late_night(early + late[:4])['earned'] is False


def test_taste_twin():
    now = datetime(2026, 6, 1, tzinfo=timezone.utc)
    assert br.taste_twin([], now) == {
        'earned': False, 'progress': 0.0, 'target': 0.6,
        'earned_at': None}
    assert br.taste_twin([-0.4], now)['progress'] == 0.0
    assert br.taste_twin([0.2, 0.45], now) == {
        'earned': False, 'progress': 0.45, 'target': 0.6,
        'earned_at': None}
    assert br.taste_twin([0.1, 0.6], now) == {
        'earned': True, 'progress': 0.6, 'target': 0.6, 'earned_at': now}
    assert br.taste_twin([0.9], now)['progress'] == 0.6
    # Not computed because already stored.
    assert br.taste_twin(None, now) == {
        'earned': False, 'progress': 0.6, 'target': 0.6,
        'earned_at': None}


def test_recent_followees():
    follows = [
        {'followee': 'old', 'created_at': datetime(2025, 1, 1)},
        {'followee': 'zed', 'created_at': datetime(2026, 1, 1)},
        {'followee': 'amy', 'created_at': datetime(2026, 1, 1)},
        {'followee': 'new', 'created_at':
            datetime(2026, 5, 1, tzinfo=timezone.utc)},
        {'followee': 'none'},
    ]
    assert br.recent_followees(follows, 10) == [
        'new', 'amy', 'zed', 'old', 'none']
    assert br.recent_followees(follows, 2) == ['new', 'amy']
    assert br.recent_followees([], 2) == []


# --- evaluate and merge ---

def test_evaluate_empty():
    now = datetime(2026, 6, 1, tzinfo=timezone.utc)
    result = br.evaluate(data(), now)
    assert list(result) == [badge_id for badge_id, _ in br.BADGES]
    assert not any(r['earned'] for r in result.values())
    assert all(r['progress'] == 0 for r in result.values())


def test_evaluate_everything():
    now = datetime(2026, 6, 1, tzinfo=timezone.utc)
    spicy = ['tacos', 'thai', 'korean', 'curry', 'jamaican']
    boroughs = ['Bronx', 'Brooklyn', 'Manhattan', 'Queens',
                'Staten Island']
    places = [place(c, b) for c, b in zip(spicy, boroughs)]
    places += [place('pizza') for _ in range(5)]
    ordered = [entry(p, at(i)) for i, p in enumerate(places)]
    late = [datetime(2026, 1, d, 4) for d in range(1, 6)]
    result = br.evaluate(data(
        ordered=ordered, restaurants=places, meal_times=late,
        note_times=[at(3)], find_times=[at(i) for i in range(10)],
        twin_scores=[0.7]), now)
    assert all(r['earned'] for r in result.values())
    assert result[br.FIRST_RANKING]['earned_at'] == utc(at(0))
    assert result[br.RANKED_10]['earned_at'] == utc(at(9))
    assert result[br.SPICE_TIER]['earned_at'] == utc(at(4))
    assert result[br.ALL_5_BOROUGHS]['earned_at'] == utc(at(4))
    assert result[br.GROUP_REGULAR]['earned_at'] == utc(late[-1])
    assert result[br.LATE_NIGHT_5]['earned_at'] == utc(late[-1])
    assert result[br.NOTE_DROPPER]['earned_at'] == utc(at(3))
    assert result[br.STREETPASS_10]['earned_at'] == utc(at(9))
    assert result[br.TASTE_TWIN]['earned_at'] == now


def test_merge():
    now = datetime(2026, 6, 1, tzinfo=timezone.utc)
    computed = br.evaluate(data(
        ordered=[entry(place(), datetime(2026, 1, 1, 3))]), now)
    stored = {br.RANKED_10: datetime(2025, 3, 2, 12)}  # progress dropped
    badges, new_rows = br.merge(computed, stored)
    assert [b['id'] for b in badges] == [i for i, _ in br.BADGES]
    assert [b['label'] for b in badges][3] == 'Note dropper'
    by_id = {b['id']: b for b in badges}
    assert by_id[br.FIRST_RANKING] == {
        'id': 'first_ranking', 'label': 'First ranking', 'earned': True,
        'progress': 1, 'target': 1, 'earned_at': '2025-12-31'}
    assert by_id[br.RANKED_10] == {
        'id': 'ranked_10', 'label': 'Ranked 10', 'earned': True,
        'progress': 1, 'target': 10, 'earned_at': '2025-03-02'}
    assert by_id[br.TASTE_TWIN]['earned'] is False
    assert by_id[br.TASTE_TWIN]['earned_at'] is None
    assert new_rows == [(br.FIRST_RANKING, utc(datetime(2026, 1, 1, 3)))]


def test_merge_does_not_rewrite_stored():
    now = datetime(2026, 6, 1, tzinfo=timezone.utc)
    computed = br.evaluate(data(ordered=[entry(place(), at(0))]), now)
    stored = {br.FIRST_RANKING: datetime(2024, 1, 1, 12)}
    badges, new_rows = br.merge(computed, stored)
    assert new_rows == []
    assert badges[0]['earned_at'] == '2024-01-01'


def test_merge_ignores_ids_no_badge_has():
    # A row stored under a retired id (first_takeout, renamed
    # first_ranking) is never read: the badge is recorded afresh.
    now = datetime(2026, 6, 1, tzinfo=timezone.utc)
    computed = br.evaluate(data(ordered=[entry(place(), at(0))]), now)
    stored = {'first_takeout': datetime(2024, 1, 1, 12)}
    badges, new_rows = br.merge(computed, stored)
    assert 'first_takeout' not in {b['id'] for b in badges}
    assert new_rows == [(br.FIRST_RANKING, utc(at(0)))]
