"""
The group pick: which cuisine a group should eat tonight, and how much
the group as a whole should like each suggested place. Deterministic, no
database access, no randomness: the same inputs always give the same
pick and the same explanation.

Each member is the taste data similarity.build_taste_data returns:
{places: {place key: score}, cuisines: {cuisine: score}, mean,
restrictions: {diet: [...], allergies: [...]}}.

Scoring a cuisine for the group:

- Allergies are hard constraints: a cuisine in ALLERGY_EXCLUDES for any
  member's allergy is never picked.
- Each member's 0-10 score is their taste-profile score, or their mean
  (NEUTRAL if they have none) when their profile doesn't cover it.
- The group score is 0.7 * mean + 0.3 * lowest, so one unhappy member
  pulls it down more than a plain average would.
- Veto: a member who actually dislikes it (score below VETO) costs
  VETO_WEIGHT per point below.
- Diets are a heavy penalty, not an exclusion: DIET_PENALTY for each
  member whose diet DIET_PENALTIES says the cuisine suits badly.
- Recency: RECENT_WEEK_PENALTY if the group ate it in the last 7 days,
  RECENT_FORTNIGHT_PENALTY within 14. These are subtracted rather than
  multiplied so a score already below zero can't improve.

The cuisine tables are deliberately coarse proxies (a Thai place may
well serve peanut-free food). Restaurant-level tags from a shared
catalog should replace them.
"""
from math import ceil, floor

from server.cuisines import CUISINES
from server.similarity import predict
from server.taste import NEUTRAL

# Allergy -> cuisines it rules out.
ALLERGY_EXCLUDES = {
    'dairy': ('Dessert', 'Pizza'),
    'egg': ('Bakery',),
    'fish': ('Seafood',),
    'gluten': ('Bakery', 'Pizza'),
    'peanut': ('Thai',),
    'sesame': ('Middle Eastern',),
    'shellfish': ('Seafood',),
    'soy': (),
    'tree_nut': ('Dessert',),
}
# Diet -> cuisines that usually suit it badly.
DIET_PENALTIES = {
    'gluten_free': ('Bakery', 'Pizza'),
    'halal': ('BBQ',),
    'kosher': ('BBQ', 'Seafood'),
    'vegan': ('BBQ', 'Bakery', 'Burgers', 'Dessert', 'Seafood',
              'Steakhouse'),
    'vegetarian': ('BBQ', 'Burgers', 'Seafood', 'Steakhouse'),
}

MEAN_WEIGHT, FLOOR_WEIGHT = 0.7, 0.3
VETO = 3.0
VETO_WEIGHT = 2.0
DIET_PENALTY = 3.0
RECENT_WEEK_PENALTY = 2.0
RECENT_FORTNIGHT_PENALTY = 1.0
RECENT_DAYS = 14
LIKES = 7.0          # "rates it 7+"
PICK_BONUS = 0.5     # a suggested place in the picked cuisine
NO_DISLIKE = 5.0     # nobody below this is "nobody's against it"


def _restrictions(member):
    restrictions = member.get('restrictions') or {}
    return restrictions.get('allergies', []), restrictions.get('diet', [])


def allergy_blocks(cuisine, members):
    """The sorted allergies among members that rule cuisine out."""
    return sorted({allergy for member in members.values()
                   for allergy in _restrictions(member)[0]
                   if cuisine in ALLERGY_EXCLUDES.get(allergy, ())})


def diet_conflicts(cuisine, members):
    """[(user, diet)] for each member whose diet cuisine suits badly."""
    return sorted((user, diet) for user, member in members.items()
                  for diet in _restrictions(member)[1]
                  if cuisine in DIET_PENALTIES.get(diet, ()))


def fair_score(scores):
    """0.7 * mean + 0.3 * lowest of a non-empty list of scores."""
    return (MEAN_WEIGHT * sum(scores) / len(scores)
            + FLOOR_WEIGHT * min(scores))


def recent_days(meals, members, now, group_id=None):
    """
    Return {cuisine: days since this group last ate it} from meals in the
    last RECENT_DAYS days. A meal counts for this group when at least
    half of its members (one, for a group of one) were there. The meal
    of group_id itself is ignored.
    """
    members = set(members)
    needed = max(1, ceil(len(members) / 2))
    days = {}
    for meal in meals:
        if meal.get('group_id') == group_id or not meal.get('cuisine'):
            continue
        if len(members & set(meal['members'])) < needed:
            continue
        decided_at = meal['decided_at']
        if decided_at.tzinfo is None:  # Mongo hands back naive UTC
            decided_at = decided_at.replace(tzinfo=now.tzinfo)
        ago = (now - decided_at).total_seconds() / 86400
        if 0 <= ago <= RECENT_DAYS:
            cuisine = meal['cuisine']
            days[cuisine] = min(ago, days.get(cuisine, ago))
    return days


def recency_penalty(days_ago):
    if days_ago is None:
        return 0.0
    if days_ago <= 7:
        return RECENT_WEEK_PENALTY
    return RECENT_FORTNIGHT_PENALTY


def _score_cuisine(cuisine, members, recent, restricted):
    """
    Score cuisine for the group, or None when no member has an opinion
    or (when restricted) an allergy rules it out. Returns
    (score, lowest known, how many know it).
    """
    if restricted and allergy_blocks(cuisine, members):
        return None
    known, filled = [], []
    for member in members.values():
        pref = member['cuisines'].get(cuisine)
        if pref is not None:
            known.append(pref)
        mean = member.get('mean')
        filled.append(pref if pref is not None
                      else NEUTRAL if mean is None else mean)
    if not known:
        return None
    worst = min(known)
    score = fair_score(filled)
    if worst < VETO:
        score -= VETO_WEIGHT * (VETO - worst)
    if restricted:
        score -= DIET_PENALTY * len(diet_conflicts(cuisine, members))
    score -= recency_penalty(recent.get(cuisine))
    return score, worst, len(known)


def _ranked(members, recent, restricted):
    scored = []
    for cuisine in CUISINES:
        result = _score_cuisine(cuisine, members, recent, restricted)
        if result is not None:
            score, worst, count = result
            scored.append((-score, -worst, -count, cuisine, score, worst))
    scored.sort()
    return scored


def _why(cuisine, worst, members):
    n = len(members)
    prefs = [m['cuisines'][cuisine] for m in members.values()
             if cuisine in m['cuisines']]
    likes = sum(p >= LIKES for p in prefs)
    if len(prefs) == n and worst >= LIKES:
        if n == 1:
            return f"You rate it {floor(worst)}+."
        return (f"Everyone rates it {floor(worst)}+. "
                "Nobody's going to be sad.")
    if worst >= NO_DISLIKE:
        if likes:
            return f"{likes} of {n} rate it 7+ and nobody's against it."
        return "Nobody's against it."
    return "Best compromise: the highest floor of what's left."


def _reasons(names, one, many):
    """'a peanut allergy', or 'fish and shellfish allergies'."""
    if len(names) == 1:
        return f'a {names[0]} {one}'
    return f"{' and '.join(names)} {many}"


def _restriction_note(cuisine, members):
    allergies = allergy_blocks(cuisine, members)
    if allergies:
        reasons = _reasons([a.replace('_', ' ') for a in allergies],
                           'allergy', 'allergies')
        return f' Skipped {cuisine} for {reasons}.'
    diets = sorted({diet for _, diet in diet_conflicts(cuisine, members)})
    reasons = _reasons([d.replace('_', '-') for d in diets],
                       'diet', 'diets')
    return f' Steered clear of {cuisine} for {reasons}.'


def group_pick(members, recent=None):
    """
    Pick a cuisine for members, {user: taste data}, given recent, {cuisine:
    days since the group ate it}. Returns {cuisine, why, score}, or None
    when nobody has any cuisine opinions (or allergies rule out all of
    them). why never names a member.
    """
    recent = recent or {}
    if not members:
        return None
    ranked = _ranked(members, recent, restricted=True)
    if not ranked:
        return None
    *_, cuisine, score, worst = ranked[0]
    why = _why(cuisine, worst, members)
    unrestricted = _ranked(members, recent, restricted=False)
    if unrestricted and unrestricted[0][3] != cuisine:
        why += _restriction_note(unrestricted[0][3], members)
    return {'cuisine': cuisine, 'why': why, 'score': round(score, 2)}


def member_score(user, members, place, cuisine, rating):
    """
    How much user would like place (a place key) of cuisine. Returns
    (score, estimated): their ranked score or their own 0-10 rating when
    they have one (estimated False), else predicted from the other
    members, their cuisine score, their mean or NEUTRAL (estimated True).
    """
    member = members[user]
    if place in member['places']:
        return member['places'][place], False
    if rating is not None:
        return rating, False
    others = [(other, data) for other, data in sorted(members.items())
              if other != user]
    predicted = predict(member, others, place, cuisine)['score']
    if predicted is not None:
        return predicted, True
    return (NEUTRAL if member['mean'] is None else member['mean']), True


def place_score(members, place, cuisine, ratings, pick_cuisine=None):
    """
    Score one place for the group, or None if an allergy rules its
    cuisine out. ratings is {user: that user's own rating of it}.
    Returns (group score, how many members' scores were estimated).
    """
    if cuisine and allergy_blocks(cuisine, members):
        return None
    scores, estimated = [], 0
    for user in sorted(members):
        score, guessed = member_score(user, members, place, cuisine,
                                      ratings.get(user))
        scores.append(score)
        estimated += guessed
    total = fair_score(scores)
    if cuisine:
        total -= DIET_PENALTY * len(diet_conflicts(cuisine, members))
        if cuisine == pick_cuisine:
            total += PICK_BONUS
    return total, estimated
