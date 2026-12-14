"""
The fixed list of cuisines taste profiles and group picks work with.

Restaurants store cuisine as free text ("tacos", "Sichuan", ""), so
normalize_cuisine maps what people type onto one canonical name, or None
when it can't tell. Plain data and pure functions: no database access.
"""

CUISINES = (
    'American', 'BBQ', 'Bakery', 'Burgers', 'Cafe', 'Caribbean',
    'Chinese', 'Dessert', 'Ethiopian', 'French', 'Greek', 'Indian',
    'Italian', 'Japanese', 'Korean', 'Latin American', 'Mediterranean',
    'Mexican', 'Middle Eastern', 'Pizza', 'Seafood', 'Spanish',
    'Steakhouse', 'Thai', 'Vegetarian', 'Vietnamese',
)

# What people type -> canonical cuisine. Keys are casefolded.
ALIASES = {
    'bagels': 'Bakery', 'bakeries': 'Bakery', 'pastry': 'Bakery',
    'barbecue': 'BBQ', 'bbq': 'BBQ',
    'burger': 'Burgers', 'hamburgers': 'Burgers',
    'coffee': 'Cafe', 'café': 'Cafe', 'coffee shop': 'Cafe',
    'jamaican': 'Caribbean', 'trinidadian': 'Caribbean',
    'haitian': 'Caribbean', 'dominican': 'Caribbean',
    'cantonese': 'Chinese', 'dim sum': 'Chinese', 'sichuan': 'Chinese',
    'szechuan': 'Chinese', 'dumplings': 'Chinese', 'hot pot': 'Chinese',
    'ice cream': 'Dessert', 'desserts': 'Dessert', 'gelato': 'Dessert',
    'deli': 'American', 'diner': 'American', 'southern': 'American',
    'new american': 'American', 'sandwiches': 'American',
    'bistro': 'French',
    'gyro': 'Greek', 'gyros': 'Greek',
    'curry': 'Indian', 'south indian': 'Indian', 'pakistani': 'Indian',
    'pasta': 'Italian',
    'sushi': 'Japanese', 'ramen': 'Japanese', 'izakaya': 'Japanese',
    'korean bbq': 'Korean',
    'peruvian': 'Latin American', 'colombian': 'Latin American',
    'venezuelan': 'Latin American', 'argentinian': 'Latin American',
    'salvadoran': 'Latin American', 'brazilian': 'Latin American',
    'tacos': 'Mexican', 'taqueria': 'Mexican', 'taquería': 'Mexican',
    'birria': 'Mexican', 'tex-mex': 'Mexican',
    'falafel': 'Middle Eastern', 'lebanese': 'Middle Eastern',
    'turkish': 'Middle Eastern', 'israeli': 'Middle Eastern',
    'persian': 'Middle Eastern', 'halal': 'Middle Eastern',
    'shawarma': 'Middle Eastern',
    'pizzeria': 'Pizza', 'slice': 'Pizza',
    'fish': 'Seafood', 'oysters': 'Seafood', 'raw bar': 'Seafood',
    'tapas': 'Spanish',
    'steak': 'Steakhouse', 'steakhouse': 'Steakhouse',
    'vegan': 'Vegetarian', 'plant-based': 'Vegetarian',
    'pho': 'Vietnamese', 'banh mi': 'Vietnamese', 'bánh mì': 'Vietnamese',
    # NYC health inspection (DOHMH) cuisine_description values, for the
    # venues catalog. Mixed ones such as "Chinese/Japanese" or
    # "Asian/Asian Fusion" are left out on purpose: they stay None.
    'bagels/pretzels': 'Bakery', 'bakery products/desserts': 'Bakery',
    'donuts': 'Bakery',
    'chicken': 'American', 'hotdogs': 'American',
    'hotdogs/pretzels': 'American', 'pancakes/waffles': 'American',
    'sandwiches/salads/mixed buffet': 'American', 'cajun': 'American',
    'creole': 'American', 'creole/cajun': 'American',
    'californian': 'American', 'southwestern': 'American',
    'soul': 'American',  # "Soul Food", after the trailing "food" goes
    'coffee/tea': 'Cafe',
    'frozen desserts': 'Dessert', 'nuts/confectionary': 'Dessert',
    'bangladeshi': 'Indian',
    'chilean': 'Latin American',
    'egyptian': 'Middle Eastern', 'iranian': 'Middle Eastern',
    'basque': 'Spanish',
    'vietnamese/cambodian/malaysia': 'Vietnamese',
}

_CANONICAL = {cuisine.casefold(): cuisine for cuisine in CUISINES}
# Trailing words that don't change the cuisine: "Thai food".
_FILLER = (' food', ' cuisine', ' restaurant', ' place', ' spot')


def normalize_cuisine(text):
    """
    Return the canonical cuisine for free text, ignoring case, spacing
    and a trailing "food" or "cuisine", or None if it isn't recognized.
    """
    if not isinstance(text, str):
        return None
    key = ' '.join(text.split()).casefold()
    for filler in _FILLER:
        if key.endswith(filler):
            key = key[:-len(filler)].strip()
    return _CANONICAL.get(key) or ALIASES.get(key)
