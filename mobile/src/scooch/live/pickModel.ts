import type { RankingEntry, Restaurant, TasteProfile, Venue } from '../../api/endpoints';

export type Feedback = {
  kind: 'skip' | 'hide' | 'exclude'; id: string; name: string; detail: string; until?: number;
};

export function readFeedback(owner: string): Feedback[] | null {
  try {
    const rows = JSON.parse(localStorage.getItem('scooch.picks.' + owner) ?? '[]');
    if (Array.isArray(rows) && rows.every(r => r && ['skip', 'hide', 'exclude'].includes(r.kind)
      && [r.id, r.name, r.detail].every(v => typeof v === 'string') &&
      (r.kind !== 'skip' || Number.isFinite(r.until)))) {
      return rows.filter(row => row.kind !== 'skip' || row.until > Date.now());
    }
  } catch { /* Keep a damaged or inaccessible store intact. */ }
  return null;
}

export function writeFeedback(owner: string, entry: Feedback, restore: boolean) {
  const rows = readFeedback(owner);
  if (!rows) return null;
  const next = rows.filter(r => r.id !== entry.id || (r.kind === 'exclude') !== (entry.kind === 'exclude'));
  if (!restore) next.unshift(entry);
  try {
    localStorage.setItem('scooch.picks.' + owner, JSON.stringify(next));
    return next;
  } catch { return null; }
}

export type Signals = ReturnType<typeof signals>;

export function signals(places: Restaurant[], ranks: RankingEntry[], taste: TasteProfile, feedback: Feedback[]) {
  const include = ranks.flatMap((rank, i) => {
    const place = places.find(p => p._id === rank.restaurant_id);
    if (!place || feedback.some(f => f.kind === 'exclude' && f.id === place._id)) return [];
    return [{ place, liked: rank.bucket === 'liked', position: i + 1 }];
  });
  const anchors = include.filter(r => r.liked && r.place.venue_id && r.place.location &&
    !['avoid', 'meh'].includes(taste.overrides[r.place.cuisine] ?? ''));
  return { places, include, anchors, feedback, taste };
}

export type Pick = { venue: Venue; reason: string; evidence: string; saved?: Restaurant };

// Order by explicit likes, then cuisines with positive visit evidence, then query order.
// Avoid mixed or negative cuisine signals unless the diner explicitly favors that cuisine.
export function recommend(venues: Venue[], data: Signals) {
  const { places, feedback, include, taste } = data;
  const positive: Pick[] = [];
  const liked: Pick[] = [];
  const quiz: Pick[] = [];
  const browse: Pick[] = [];
  for (const venue of venues) {
    const saved = places.find(p => p.venue_id === venue.id);
    if ((saved && saved.status !== 'want_to_try') || feedback.some(f => f.kind !== 'exclude' && f.id === venue.id)) continue;
    const cuisine = venue.cuisine;
    const preference = cuisine ? taste.overrides[cuisine] : undefined;
    if (preference === 'avoid' || preference === 'meh') continue;
    const sample = cuisine ? include.filter(p => p.place.cuisine === cuisine) : [];
    const yes = sample.filter(p => p.liked);
    const evidence = sample.length === 1 ?
      'Your only ' + cuisine + ' ranking in Picks is ' + sample[0].place.name + (yes.length ? ' (would go back).' : ' (wouldn’t return).') :
      sample.length ? 'You’d revisit ' + yes.length + ' of ' + sample.length + ' ' + cuisine + ' places you ranked.' : '';
    const item = { venue, saved, evidence };
    if (preference === 'love' || preference === 'like') {
      positive.push({ ...item, reason: 'You marked ' + cuisine + ' as “' + preference + '”' });
    } else if (yes.length > 0 && yes.length === sample.length) {
      liked.push({ ...item, reason: 'You liked ' + yes[0].place.name });
    } else if (!sample.length) {
      // Quiz-only scores use the service's neutral 5 and Like 7. Never reuse a blended score
      // here because it can contain rankings the diner explicitly left out of Picks.
      const answer = taste.cuisines.find(c => c.cuisine === cuisine && c.source === 'quiz');
      if (answer && answer.score >= 7) quiz.push({ ...item, reason: 'Your quiz points to ' + cuisine + ' food' });
      else if (!answer || answer.score >= 5) browse.push({ ...item, reason: '' });
    }
  }
  return { matched: [...positive, ...liked, ...quiz], browse };
}
