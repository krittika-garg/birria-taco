import { getRankings, getTasteProfile, listRestaurants, searchVenues, type Neighborhood } from '../../api/endpoints';
import { readFeedback, recommend, signals, type Pick } from './pickModel';
import type { RankingEvent } from './feedStore';

export async function discover(owner: string, area?: Neighborhood) {
  const feedback = readFeedback(owner);
  if (!feedback) return [];
  const [places, ranks, taste] = await Promise.all([listRestaurants(), getRankings(), getTasteProfile()]);
  const data = signals(places, ranks, taste, feedback);
  const point = data.anchors[0]?.place.location;
  const near = point && { lon: point.coordinates[0], lat: point.coordinates[1] };
  if (!area && !near) return [];
  const venues = await searchVenues(area ? { neighborhood: area.code, limit: 50 } : { near: near!, limit: 50 });
  const { matched, browse } = recommend(venues, data);
  if (area && !matched.length && !browse.length) {
    const adjacent = await searchVenues({ near: area.center, limit: 50 });
    const options = recommend(adjacent.filter(v => v.distanceKm != null && v.distanceKm <= 4.83), data);
    return [...options.matched, ...options.browse].slice(0, 8);
  }
  return [...matched, ...browse].slice(0, 8);
}

// Keep a recent ranking first, alternate people and space out catalog picks.
// A saved restaurant ID is never a venue ID. Only merge verified exact matches.
export function blend(events: RankingEvent[], picks: Pick[], venues: Record<string, string>) {
  const counts = new Map<string, number>();
  const seen = new Set<string>();
  const social = new Set(events.map(event => venues[event.restaurantId]));
  const ranked = events.map(event => {
    const index = counts.get(event.user) ?? 0;
    counts.set(event.user, index + 1);
    return { event, index };
  }).sort((a, b) => a.index - b.index);
  const result: (RankingEvent | Pick)[] = [];
  let cursor = 0;
  function suggest() {
    while (cursor < picks.length) {
      const pick = picks[cursor++];
      if (!seen.has(pick.venue.id) && !social.has(pick.venue.id)) {
        result.push(pick);
        seen.add(pick.venue.id);
        break;
      }
    }
  }
  for (const { event } of ranked) {
    const venue = venues[event.restaurantId];
    if (venue && seen.has(venue)) continue;
    if (venue) seen.add(venue);
    result.push(event);
    // With no mapping, space editorial picks farther from the first post.
    if (result.length % 3 === (venue ? 1 : 2)) suggest();
  }
  while (cursor < picks.length) suggest();
  return result;
}
