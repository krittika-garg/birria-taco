"""
Badge definitions: pure functions over one user's data, with no database
access. Each rule returns {earned, progress, target, earned_at}, where
progress is capped at target and earned_at is the (UTC) time of the
event that crossed the threshold, or None.

- First takeout: your first ranked place.
- Ranked 10: 10 ranked places.
- Group regular: 5 meals.
- Note dropper: your first note left.
- Spice tier: ranked places in 5 different SPICY cuisines.
- Late-night 5: 5 meals decided between 10pm and 4am New York time.
- All 5 boroughs: a ranked place in each borough.
- StreetPass 10: 10 notes found.
- Taste twin: similarity of at least 0.6 with someone you follow. It
  has no event of its own, so its earned_at is the moment it is first
  seen earned (now), which depends on when somebody first looks.

A badge seen earned once is stored, and stays earned with its stored
earned_at even if progress later drops (see merge).
"""
from datetime import datetime, timezone
from zoneinfo import ZoneInfo

from bson import ObjectId

from server.cuisines import normalize_cuisine
from server.neighborhoods import BOROUGHS

NY_TZ = ZoneInfo('America/New_York')
# Canonical cuisines (server.cuisines.CUISINES) that count as spicy.
SPICY = ('Caribbean', 'Chinese', 'Ethiopian', 'Indian', 'Korean',
         'Mexican', 'Thai')
LATE_START, LATE_END = 22, 4  # New York hours: [22:00, 04:00)

RANKED_TARGET = 10
MEALS_TARGET = 5
SPICE_TARGET = 5
LATE_TARGET = 5
FINDS_TARGET = 10
TWIN_THRESHOLD = 0.6

FIRST_TAKEOUT = 'first_takeout'
RANKED_10 = 'ranked_10'
GROUP_REGULAR = 'group_regular'
NOTE_DROPPER = 'note_dropper'
SPICE_TIER = 'spice_tier'
LATE_NIGHT_5 = 'late_night_5'
ALL_5_BOROUGHS = 'all_5_boroughs'
STREETPASS_10 = 'streetpass_10'
TASTE_TWIN = 'taste_twin'

# (id, label), in the order the response lists them.
BADGES = (
    (FIRST_TAKEOUT, 'First takeout'),
    (RANKED_10, 'Ranked 10'),
    (GROUP_REGULAR, 'Group regular'),
    (NOTE_DROPPER, 'Note dropper'),
    (SPICE_TIER, 'Spice tier'),
    (LATE_NIGHT_5, 'Late-night 5'),
    (ALL_5_BOROUGHS, 'All 5 boroughs'),
    (STREETPASS_10, 'StreetPass 10'),
    (TASTE_TWIN, 'Taste twin'),
)

_OLDEST = datetime.min.replace(tzinfo=timezone.utc)


def utc(when):
    """Mongo hands datetimes back without a timezone; they are UTC."""
    return when if when.tzinfo else when.replace(tzinfo=timezone.utc)


def ny_date(when):
    """The New York calendar date of a datetime, as YYYY-MM-DD."""
    return utc(when).astimezone(NY_TZ).date().isoformat()


def count_rule(times, target):
    """Earned at the target-th event in time order."""
    times = sorted(utc(t) for t in times)
    earned = len(times) >= target
    return {'earned': earned, 'progress': min(len(times), target),
            'target': target,
            'earned_at': times[target - 1] if earned else None}


def distinct_rule(pairs, target):
    """
    pairs is [(key, time)]; a None key doesn't count. Earned when the
    target-th distinct key first appears, in time order.
    """
    first = {}
    for key, when in sorted(((k, utc(t)) for k, t in pairs if k),
                            key=lambda pair: pair[1]):
        first.setdefault(key, when)
    return count_rule(first.values(), target)


def ranked_places(ordered, restaurants):
    """
    Pair each ranked entry with its restaurant doc ({} if missing) and
    the time it was ranked: ranked_at, or for old entries without one,
    the time the restaurant was saved (its ObjectId's timestamp).
    """
    by_id = {r['_id']: r for r in restaurants}
    return [(by_id.get(e['restaurant_id'], {}),
             e['ranked_at'] if e.get('ranked_at') is not None
             else ObjectId(e['restaurant_id']).generation_time)
            for e in ordered]


def spice_tier(ranked):
    """Ranked places in SPICE_TARGET different spicy cuisines."""
    def spicy(restaurant):
        cuisine = normalize_cuisine(restaurant.get('cuisine'))
        return cuisine if cuisine in SPICY else None
    return distinct_rule([(spicy(r), t) for r, t in ranked], SPICE_TARGET)


def all_boroughs(ranked):
    """A ranked place in every borough."""
    def borough(restaurant):
        found = (restaurant.get('neighborhood') or {}).get('borough')
        return found if found in BOROUGHS else None
    return distinct_rule([(borough(r), t) for r, t in ranked],
                         len(BOROUGHS))


def is_late_night(when):
    hour = utc(when).astimezone(NY_TZ).hour
    return hour >= LATE_START or hour < LATE_END


def late_night(meal_times):
    """Meals decided late at night, New York time."""
    return count_rule([t for t in meal_times if is_late_night(t)],
                      LATE_TARGET)


def taste_twin(scores, now):
    """
    scores are similarities with the people you follow. Progress is the
    best of them, kept within 0..TWIN_THRESHOLD. scores None means it
    wasn't computed because the badge is already stored: full progress.
    """
    if scores is None:
        return {'earned': False, 'progress': TWIN_THRESHOLD,
                'target': TWIN_THRESHOLD, 'earned_at': None}
    best = max(scores, default=0.0)
    earned = best >= TWIN_THRESHOLD
    return {'earned': earned,
            'progress': round(min(max(best, 0.0), TWIN_THRESHOLD), 3),
            'target': TWIN_THRESHOLD, 'earned_at': now if earned else None}


def recent_followees(follows, limit):
    """
    The followees of follows docs {followee, created_at}, most recently
    followed first (ties by name; a missing created_at counts as
    oldest), at most limit of them.
    """
    docs = sorted(follows, key=lambda d: d['followee'])
    docs.sort(key=lambda d: utc(d.get('created_at') or _OLDEST),
              reverse=True)
    return [d['followee'] for d in docs[:limit]]


def evaluate(data, now):
    """
    Every badge's rule result, as {id: result}. data holds ordered and
    restaurants (with string _id), and lists of datetimes meal_times,
    note_times and find_times, and twin_scores (see taste_twin).
    """
    ranked = ranked_places(data['ordered'], data['restaurants'])
    ranked_times = [t for _, t in ranked]
    return {
        FIRST_TAKEOUT: count_rule(ranked_times, 1),
        RANKED_10: count_rule(ranked_times, RANKED_TARGET),
        GROUP_REGULAR: count_rule(data['meal_times'], MEALS_TARGET),
        NOTE_DROPPER: count_rule(data['note_times'], 1),
        SPICE_TIER: spice_tier(ranked),
        LATE_NIGHT_5: late_night(data['meal_times']),
        ALL_5_BOROUGHS: all_boroughs(ranked),
        STREETPASS_10: count_rule(data['find_times'], FINDS_TARGET),
        TASTE_TWIN: taste_twin(data['twin_scores'], now),
    }


def merge(computed, stored):
    """
    Combine rule results with stored {badge_id: earned_at}. Returns
    (badges, new_rows): the response list, with earned_at as a New York
    date, and [(badge_id, earned_at)] earned now but not yet stored. A
    stored badge stays earned at its stored time; progress stays live.
    """
    badges, new_rows = [], []
    for badge_id, label in BADGES:
        result = computed[badge_id]
        earned_at = stored.get(badge_id)
        if earned_at is None and result['earned']:
            earned_at = result['earned_at']
            new_rows.append((badge_id, earned_at))
        badges.append({
            'id': badge_id, 'label': label,
            'earned': earned_at is not None,
            'progress': result['progress'], 'target': result['target'],
            'earned_at': ny_date(earned_at) if earned_at else None,
        })
    return badges, new_rows
