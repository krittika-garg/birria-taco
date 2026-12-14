from datetime import datetime, timedelta, timezone

import pytest

import server.group_pick as gp
from server.cuisines import CUISINES
from server.taste import ALLERGIES, DIETS, NEUTRAL

NOW = datetime(2026, 12, 13, 20, 0, tzinfo=timezone.utc)


def m(cuisines=None, mean=None, allergies=(), diet=(), places=None):
    """One member's taste data."""
    return {'places': places or {}, 'cuisines': cuisines or {},
            'mean': mean,
            'restrictions': {'diet': list(diet), 'allergies': list(allergies)}}


def pick(members, recent=None):
    return gp.group_pick(members, recent)


# --- the tables ---

def test_every_allergy_and_diet_has_a_rule():
    assert set(gp.ALLERGY_EXCLUDES) == set(ALLERGIES)
    assert set(gp.DIET_PENALTIES) == set(DIETS)


def test_tables_only_name_known_cuisines():
    for cuisines in (*gp.ALLERGY_EXCLUDES.values(),
                     *gp.DIET_PENALTIES.values()):
        assert set(cuisines) <= set(CUISINES)


def test_fair_score():
    assert gp.fair_score([8.0]) == pytest.approx(8.0)
    # 0.7 * 6 + 0.3 * 2
    assert gp.fair_score([10.0, 2.0, 6.0]) == pytest.approx(4.8)


# --- picking ---

def test_nobody_or_no_opinions_means_no_pick():
    assert pick({}) is None
    assert pick({'a': m(), 'b': m(mean=7.0)}) is None


def test_single_member():
    result = pick({'a': m({'Thai': 8.0, 'Greek': 6.0})})
    assert result == {'cuisine': 'Thai', 'why': 'You rate it 8+.',
                      'score': 8.0}


def test_everyone_rates_it_seven_plus():
    result = pick({'a': m({'Mexican': 8.0, 'Thai': 9.0}),
                   'b': m({'Mexican': 7.5, 'Thai': 4.0})})
    assert result['cuisine'] == 'Mexican'
    assert result['why'] == ("Everyone rates it 7+. "
                             "Nobody's going to be sad.")
    # 0.7 * 7.75 + 0.3 * 7.5
    assert result['score'] == pytest.approx(7.68, abs=0.01)


def test_the_floor_matters_more_than_an_average():
    # Thai averages higher (7.5 vs 7) but leaves b at 5.
    result = pick({'a': m({'Thai': 10.0, 'Greek': 7.0}),
                   'b': m({'Thai': 5.0, 'Greek': 7.0})})
    assert result['cuisine'] == 'Greek'


@pytest.mark.parametrize('b_thai, expected', [
    (3.0, 'Thai'),   # at the veto line: no penalty, Thai wins
    (2.0, 'Pizza'),  # one point below: vetoed
])
def test_veto(b_thai, expected):
    members = {'a': m({'Thai': 10.0, 'Pizza': 5.5}),
               'b': m({'Thai': b_thai, 'Pizza': 5.5}),
               'c': m({'Thai': 10.0, 'Pizza': 5.5})}
    assert pick(members)['cuisine'] == expected


def test_unknown_opinions_use_the_members_mean_then_neutral():
    with_mean = pick({'a': m({'Thai': 8.0}), 'b': m(mean=4.0)})
    # 0.7 * 6 + 0.3 * 4
    assert with_mean['score'] == pytest.approx(5.4)
    assert with_mean['why'] == "1 of 2 rate it 7+ and nobody's against it."
    without = pick({'a': m({'Thai': 8.0}), 'b': m()})
    # 0.7 * 6.5 + 0.3 * NEUTRAL
    assert without['score'] == pytest.approx(0.7 * 6.5 + 0.3 * NEUTRAL,
                                             abs=0.01)


def test_everyone_line_needs_every_member_to_have_an_opinion():
    # b has no Thai opinion; a high mean must not count as one.
    result = pick({'a': m({'Thai': 8.0}), 'b': m(mean=9.0)})
    assert result['cuisine'] == 'Thai'
    assert result['why'] == "1 of 2 rate it 7+ and nobody's against it."
    assert not result['why'].startswith('Everyone')


def test_everyone_line_with_a_zero_opinion_is_not_everyone_7_plus():
    result = pick({'a': m({'Thai': 9.0}), 'b': m({'Thai': 0.0})})
    assert not result['why'].startswith('Everyone')


def test_ties_break_alphabetically():
    result = pick({'a': m({'Thai': 7.0, 'Greek': 7.0, 'Pizza': 7.0})})
    assert result['cuisine'] == 'Greek'


def test_ties_prefer_more_opinions():
    # Equal scores and floors; more members actually rated Korean.
    members = {'a': m({'Korean': 6.0, 'Indian': 6.0}, mean=6.0),
               'b': m({'Korean': 6.0}, mean=6.0)}
    assert pick(members)['cuisine'] == 'Korean'


def test_why_for_a_lukewarm_pick():
    result = pick({'a': m({'Pizza': 6.0}), 'b': m({'Pizza': 5.5})})
    assert result['why'] == "Nobody's against it."


def test_why_for_a_compromise():
    result = pick({'a': m({'Pizza': 4.0}), 'b': m({'Pizza': 9.0})})
    assert result['why'] == ("Best compromise: the highest floor of "
                             "what's left.")


def test_pick_is_deterministic():
    members = {'b': m({'Thai': 6.0, 'Greek': 6.0}, allergies=['peanut']),
               'a': m({'Greek': 6.0, 'Pizza': 9.0}, diet=['vegan'])}
    assert all(pick(members) == pick(dict(reversed(members.items())))
               for _ in range(5))


# --- allergies exclude, diets penalize ---

def test_allergy_hard_excludes_and_is_explained():
    members = {'a': m({'Seafood': 10.0, 'Pizza': 6.0},
                      allergies=['shellfish']),
               'b': m({'Seafood': 10.0, 'Pizza': 6.0})}
    result = pick(members)
    assert result['cuisine'] == 'Pizza'
    assert result['why'] == ("Nobody's against it. "
                             "Skipped Seafood for a shellfish allergy.")


def test_allergy_is_never_picked_even_alone():
    members = {'a': m({'Thai': 10.0}, allergies=['peanut'])}
    assert pick(members) is None


def test_two_allergies_are_named_together():
    members = {'a': m({'Seafood': 10.0, 'Pizza': 8.0},
                      allergies=['shellfish', 'fish'])}
    assert pick(members)['why'].endswith(
        'Skipped Seafood for fish and shellfish allergies.')


def test_diet_is_a_penalty_not_an_exclusion():
    loves_steak = {'a': m({'Steakhouse': 10.0, 'Pizza': 6.0},
                          diet=['vegetarian']),
                   'b': m({'Steakhouse': 10.0, 'Pizza': 6.0})}
    # 10 - 3 = 7 still beats 6.
    assert pick(loves_steak)['cuisine'] == 'Steakhouse'

    likes_steak = {'a': m({'Steakhouse': 8.5, 'Pizza': 6.0},
                          diet=['vegetarian']),
                   'b': m({'Steakhouse': 8.5, 'Pizza': 6.0})}
    result = pick(likes_steak)
    assert result['cuisine'] == 'Pizza'
    assert result['why'].endswith(
        'Steered clear of Steakhouse for a vegetarian diet.')


def test_each_member_with_the_diet_adds_a_penalty():
    members = {user: m({'BBQ': 10.0, 'Pizza': 5.0}, diet=['vegan'])
               for user in 'ab'}
    assert pick(members)['cuisine'] == 'Pizza'  # 10 - 6 < 5
    one = {**members, 'b': m({'BBQ': 10.0, 'Pizza': 5.0})}
    assert pick(one)['cuisine'] == 'BBQ'        # 10 - 3 > 5


def test_two_diets_are_named_together():
    members = {'a': m({'BBQ': 8.0, 'Pizza': 7.0}, diet=['halal']),
               'b': m({'BBQ': 8.0, 'Pizza': 7.0}, diet=['kosher'])}
    assert pick(members)['why'].endswith(
        'Steered clear of BBQ for halal and kosher diets.')


def test_gluten_free_is_hyphenated():
    members = {'a': m({'Pizza': 9.0, 'Thai': 7.0}, diet=['gluten_free'])}
    assert pick(members)['why'].endswith('for a gluten-free diet.')


# --- recency ---

@pytest.mark.parametrize('days, expected', [
    (None, 'Thai'), (3, 'Greek'), (7, 'Greek'), (10, 'Thai'),
])
def test_recency_penalty_picks(days, expected):
    members = {'a': m({'Thai': 8.0, 'Greek': 6.5})}
    recent = {} if days is None else {'Thai': days}
    # Within a week: 8 - 2 < 6.5. Within two: 8 - 1 > 6.5.
    assert pick(members, recent)['cuisine'] == expected


@pytest.mark.parametrize('days, penalty', [
    (None, 0.0), (0, 2.0), (7, 2.0), (7.5, 1.0), (14, 1.0)])
def test_recency_penalty(days, penalty):
    assert gp.recency_penalty(days) == penalty


def meal(cuisine, days_ago, members, group_id='old', naive=False):
    when = NOW - timedelta(days=days_ago)
    if naive:
        when = when.replace(tzinfo=None)
    return {'group_id': group_id, 'cuisine': cuisine, 'members': members,
            'decided_at': when}


def test_recent_days():
    group = ['a', 'b', 'c']
    meals = [
        meal('Thai', 9, ['a', 'b']),             # 2 of 3: counts
        meal('Thai', 4, ['a', 'b', 'z'], naive=True),
        meal('Greek', 2, ['a', 'z']),            # 1 of 3: doesn't
        meal('Pizza', 20, ['a', 'b', 'c']),      # too long ago
        meal('Korean', 1, ['a', 'b'], group_id='this'),  # this group
        meal(None, 1, ['a', 'b']),               # cuisine unknown
        meal('Indian', -1, ['a', 'b']),          # in the future
    ]
    days = gp.recent_days(meals, group, NOW, group_id='this')
    assert days == {'Thai': pytest.approx(4)}


def test_recent_days_for_one_person():
    assert gp.recent_days([meal('Thai', 2, ['a', 'z'])], ['a'], NOW) == {
        'Thai': pytest.approx(2)}


# --- scoring places ---

def k(name):
    """A place key: (name, neighborhood code)."""
    return (name, None)


X = k('x')


def neighbor(their_x, mean):
    return m(places={k('p1'): 9, k('p2'): 5, k('p3'): 1, X: their_x},
             mean=mean)


def test_member_score_prefers_rankings_then_own_rating():
    members = {'a': m(places={X: 8.3}, mean=5.0)}
    assert gp.member_score('a', members, X, None, 2.0) == (8.3, False)
    assert gp.member_score('a', members, k('y'), None, 2.0) == (2.0, False)


def test_member_score_uses_a_ranked_zero():
    # A last-place ranking can round to 0.0; it must not fall through to
    # the member's rating, a prediction, their mean or NEUTRAL.
    members = {'a': m({'Thai': 9.0}, mean=6.0, places={X: 0.0}),
               'b': neighbor(9, mean=5.0), 'c': neighbor(9, mean=5.0)}
    assert gp.member_score('a', members, X, 'Thai', 8.0) == (0.0, False)


def test_member_score_uses_a_zero_rating_and_zero_mean():
    members = {'a': m(mean=0.0)}
    assert gp.member_score('a', members, X, None, 0.0) == (0.0, False)
    assert gp.member_score('a', members, X, None, None) == (0.0, True)


def test_place_score_with_a_ranked_zero():
    members = {'a': m(places={X: 0.0}), 'b': m(places={X: 10.0})}
    total, estimated = gp.place_score(members, X, None, {})
    assert total == pytest.approx(0.7 * 5 + 0.3 * 0)
    assert estimated == 0


def test_member_score_predicts_from_other_members():
    members = {'me': m(places={k('p1'): 9, k('p2'): 5, k('p3'): 1},
                       mean=5.0),
               'u1': neighbor(8, mean=6.0),
               'u2': neighbor(4, mean=5.0)}
    # Same example as test_similarity: 5 + (2 - 1) / 2.
    assert gp.member_score('me', members, X, None, None) == (5.5, True)


def test_member_score_falls_back_to_cuisine_mean_then_neutral():
    members = {'a': m({'Thai': 7.5}, mean=4.0)}
    assert gp.member_score('a', members, X, 'Thai', None) == (7.5, True)
    assert gp.member_score('a', members, X, 'Greek', None) == (4.0, True)
    members = {'a': m()}
    assert gp.member_score('a', members, X, None, None) == (NEUTRAL, True)


def test_place_score():
    members = {'a': m(places={X: 9.0}), 'b': m()}
    total, estimated = gp.place_score(members, X, None, {})
    assert total == pytest.approx(0.7 * 7 + 0.3 * 5)
    assert estimated == 1


def test_place_score_uses_own_ratings():
    members = {'a': m(), 'b': m()}
    total, estimated = gp.place_score(members, X, None, {'a': 9.0,
                                                         'b': 7.0})
    assert total == pytest.approx(0.7 * 8 + 0.3 * 7)
    assert estimated == 0


def test_place_score_bonus_penalty_and_exclusion():
    members = {'a': m(diet=['vegetarian']), 'b': m()}
    base, _ = gp.place_score(members, X, 'Thai', {})
    bonus, _ = gp.place_score(members, X, 'Thai', {}, pick_cuisine='Thai')
    steak, _ = gp.place_score(members, X, 'Steakhouse', {})
    assert bonus == pytest.approx(base + gp.PICK_BONUS)
    assert steak == pytest.approx(base - gp.DIET_PENALTY)
    allergic = {'a': m(allergies=['peanut']), 'b': m()}
    assert gp.place_score(allergic, X, 'Thai', {}) is None
    assert gp.place_score(allergic, X, None, {}) is not None
