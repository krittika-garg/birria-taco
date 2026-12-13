"""
Bradley-Terry strengths from "which was better?" comparisons. Pure: no
database access.

Each place i has a strength p_i, and i beats j with chance
p_i / (p_i + p_j). The fit is the MM (Zermelo) iteration

    p_i <- W_i / sum_j n_ij / (p_i + p_j)

where W_i is i's wins (a tie is half a win for each side) and n_ij the
number of times i and j were compared.

Every place also plays PRIOR wins and PRIOR losses against a virtual
average place, ANCHOR, whose strength is fixed at exactly 1 and never
updated. Those games shrink places with few comparisons toward average
and pin the scale, so the strengths are not renormalized afterwards (no
geometric-mean step). A place's score is its chance of beating an
average place, out of 10: 10 * p / (p + 1). A place with nothing but the
prior scores exactly 5.0.
"""
from collections import Counter

ANCHOR = object()  # the virtual average place; can't clash with a key
PRIOR = 1
MAX_ITERATIONS = 200
TOLERANCE = 1e-6


def fit(pairs, items=(), prior=PRIOR):
    """
    Fit strengths from pairs of (winner, loser, tie), where tie means
    neither won. items adds places with no comparisons. Returns
    {place: p}, plus ANCHOR: 1.0.
    """
    wins = Counter()
    games = {}
    for winner, loser, tie in pairs:
        wins[winner] += 0.5 if tie else 1
        wins[loser] += 0.5 if tie else 0
        for a, b in ((winner, loser), (loser, winner)):
            games.setdefault(a, Counter())[b] += 1
    for item in items:
        games.setdefault(item, Counter())

    strength = dict.fromkeys(games, 1.0)
    for _ in range(MAX_ITERATIONS):
        updated = {}
        for i, opponents in games.items():
            p_i = strength[i]
            spread = sum(n / (p_i + strength[j])
                         for j, n in opponents.items())
            # PRIOR wins and PRIOR losses against ANCHOR, at p = 1.
            spread += 2 * prior / (p_i + 1.0)
            # No games at all (prior 0 and no comparisons): stay at 1.
            updated[i] = (wins[i] + prior) / spread if spread else p_i
        change = max((abs(updated[i] / strength[i] - 1) for i in games),
                     default=0.0)
        strength = updated
        if change < TOLERANCE:
            break
    return {**strength, ANCHOR: 1.0}


def score(strength):
    """A strength's chance of beating an average place, out of 10."""
    return round(10 * strength / (strength + 1), 2)


def place_pairs(comparisons, key_of):
    """
    Turn comparison docs {winner_id, loser_id, tie?} into (winner, loser,
    tie) place keys using key_of {restaurant id: key}. Drops comparisons
    whose places are gone or map to the same place. Returns (pairs,
    Counter of real comparisons per place).
    """
    pairs = []
    counts = Counter()
    for doc in comparisons:
        winner = key_of.get(doc['winner_id'])
        loser = key_of.get(doc['loser_id'])
        if winner is None or loser is None or winner == loser:
            continue
        pairs.append((winner, loser, bool(doc.get('tie'))))
        counts[winner] += 1
        counts[loser] += 1
    return pairs, counts
