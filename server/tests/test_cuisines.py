import pytest

from server.cuisines import ALIASES, CUISINES, normalize_cuisine


def test_cuisines_are_sorted_and_unique():
    assert list(CUISINES) == sorted(set(CUISINES))


def test_every_alias_points_at_a_cuisine():
    assert set(ALIASES.values()) <= set(CUISINES)


def test_alias_keys_are_already_normalized():
    for key in ALIASES:
        assert key == ' '.join(key.split()).casefold()


@pytest.mark.parametrize('text, expected', [
    ('Mexican', 'Mexican'),
    ('  mexican  ', 'Mexican'),
    ('MEXICAN FOOD', 'Mexican'),
    ('tacos', 'Mexican'),
    ('Taquería', 'Mexican'),
    ('Thai   cuisine', 'Thai'),
    ('dim sum', 'Chinese'),
    ('Middle  Eastern', 'Middle Eastern'),
    ('sushi restaurant', 'Japanese'),
    ('Korean BBQ', 'Korean'),
    ('', None),
    ('food', None),
    ('martian', None),
    (None, None),
    (42, None),
])
def test_normalize_cuisine(text, expected):
    assert normalize_cuisine(text) == expected


def test_every_canonical_name_normalizes_to_itself():
    for cuisine in CUISINES:
        assert normalize_cuisine(cuisine.upper()) == cuisine
