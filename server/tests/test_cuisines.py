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


@pytest.mark.parametrize('text, expected', [
    # DOHMH cuisine_description values, as the venues loader sees them.
    ('American', 'American'),
    ('Coffee/Tea', 'Cafe'),
    ('Bakery Products/Desserts', 'Bakery'),
    ('Bagels/Pretzels', 'Bakery'),
    ('Donuts', 'Bakery'),
    ('Frozen Desserts', 'Dessert'),
    ('Hamburgers', 'Burgers'),
    ('Chicken', 'American'),
    ('Hotdogs', 'American'),
    ('Sandwiches/Salads/Mixed Buffet', 'American'),
    ('Soul Food', 'American'),
    ('Creole/Cajun', 'American'),
    ('Tex-Mex', 'Mexican'),
    ('Latin American', 'Latin American'),
    ('Peruvian', 'Latin American'),
    ('Bangladeshi', 'Indian'),
    ('Iranian', 'Middle Eastern'),
    ('Barbecue', 'BBQ'),
    ('Vietnamese/Cambodian/Malaysia', 'Vietnamese'),
    ('Vegan', 'Vegetarian'),
    # Mixed or vague ones stay unrecognized.
    ('Chinese/Japanese', None),
    ('Asian/Asian Fusion', None),
    ('Juice, Smoothies, Fruit Salads', None),
    ('Not Listed/Not Applicable', None),
    ('Other', None),
])
def test_normalize_dohmh_cuisines(text, expected):
    assert normalize_cuisine(text) == expected


def test_every_canonical_name_normalizes_to_itself():
    for cuisine in CUISINES:
        assert normalize_cuisine(cuisine.upper()) == cuisine
