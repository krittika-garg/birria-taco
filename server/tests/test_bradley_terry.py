import pytest

import server.bradley_terry as bt
from server.bradley_terry import ANCHOR


def games(winner, loser, n, tie=False):
    return [(winner, loser, tie)] * n


# --- the anchor ---

@pytest.mark.parametrize('pairs', [
    [],
    games('A', 'B', 10),
    games('A', 'B', 7) + games('B', 'C', 7) + games('C', 'D', 7),
    games('A', 'B', 2, tie=True),
])
def test_anchor_stays_exactly_one(pairs):
    assert bt.fit(pairs, items=['Z'])[ANCHOR] == 1.0


def test_prior_only_place_scores_five():
    strength = bt.fit(games('A', 'B', 5), items=['Z'])
    assert strength['Z'] == 1.0
    assert bt.score(strength['Z']) == 5.0


def test_no_normalization_lopsided_games_shift_the_mean():
    # A geometric-mean step would force A * B == 1; the anchor doesn't.
    strength = bt.fit(games('A', 'B', 4))
    assert strength['A'] > 1 > strength['B']
    assert strength['A'] * strength['B'] != pytest.approx(1.0)
    even = bt.fit(games('A', 'B', 3) + games('B', 'A', 3))
    assert even['A'] == pytest.approx(1.0)


def test_fit_without_the_prior_gives_the_win_ratio():
    strength = bt.fit(games('A', 'B', 3) + games('B', 'A', 1), prior=0)
    assert strength['A'] / strength['B'] == pytest.approx(3.0, rel=1e-5)


def test_fit_without_prior_leaves_a_lone_item_alone():
    assert bt.fit([], items=['Z'], prior=0)['Z'] == 1.0


def test_three_way_cycle_is_symmetric():
    strength = bt.fit(games('A', 'B', 2) + games('B', 'C', 2)
                      + games('C', 'A', 2))
    assert strength['A'] == pytest.approx(strength['B'])
    assert strength['B'] == pytest.approx(strength['C'])
    assert bt.score(strength['A']) == 5.0


def test_ties_are_half_a_win_each():
    strength = bt.fit(games('A', 'B', 4, tie=True))
    assert strength['A'] == pytest.approx(1.0)
    assert strength['B'] == pytest.approx(1.0)


def test_prior_shrinks_few_comparisons():
    one = bt.fit(games('A', 'B', 1))
    many = bt.fit(games('A', 'B', 10))
    assert 5 < bt.score(one['A']) < bt.score(many['A']) < 10
    assert 0 < bt.score(many['B']) < bt.score(one['B']) < 5


def test_one_sided_wins_stay_finite():
    strength = bt.fit(games('A', 'B', 50))
    assert 0 < strength['B'] < 1 < strength['A'] < float('inf')


def test_transitive_order():
    strength = bt.fit(games('A', 'B', 3) + games('B', 'C', 3))
    assert strength['A'] > strength['B'] > strength['C']
    # B won as often as it lost.
    assert strength['B'] == pytest.approx(1.0, abs=1e-4)


def test_fit_converges_before_the_limit(monkeypatch):
    calls = []
    real_max = max

    def counting_max(*args, **kwargs):
        calls.append(1)
        return real_max(*args, **kwargs)

    monkeypatch.setattr(bt, 'max', counting_max, raising=False)
    bt.fit(games('A', 'B', 3) + games('B', 'C', 1))
    assert len(calls) < bt.MAX_ITERATIONS


@pytest.mark.parametrize('strength, expected', [
    (1.0, 5.0), (3.0, 7.5), (1 / 3, 2.5), (0.0, 0.0)])
def test_score(strength, expected):
    assert bt.score(strength) == expected


# --- place pairs ---

def test_place_pairs_maps_and_drops():
    key_of = {'r1': 'tacos', 'r2': 'pizza', 'r3': 'tacos'}
    comparisons = [
        {'winner_id': 'r1', 'loser_id': 'r2'},
        {'winner_id': 'r2', 'loser_id': 'r3', 'tie': True},
        {'winner_id': 'r1', 'loser_id': 'r3'},       # same place twice
        {'winner_id': 'r1', 'loser_id': 'gone'},     # deleted restaurant
        {'winner_id': 'gone', 'loser_id': 'r2', 'tie': False},
    ]
    pairs, counts = bt.place_pairs(comparisons, key_of)
    assert pairs == [('tacos', 'pizza', False), ('pizza', 'tacos', True)]
    assert counts == {'tacos': 2, 'pizza': 2}
