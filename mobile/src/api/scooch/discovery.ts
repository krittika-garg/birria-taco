import type { DiscoveryApi } from './contracts';
import { page, requireItem, type State } from './helpers';

export function discoveryPreview({ saved, places, people, lists, prefs }: State): DiscoveryApi {
  const passed = new Set<string>();
  const lookup = (id: string) => requireItem(places.find(p => p.venueId === id));
  return {
    async search(query) {
      const matches = (s: string) => s.toLowerCase().includes(query.trim().toLowerCase());
      return {
        places: places.filter(p => matches(p.name) || matches(p.cuisine ?? '')),
        people: people.filter(p => matches(p.name) || matches('@' + p.handle)),
        lists: lists.filter(l => matches(l.title)),
      };
    },
    async place(id) { return lookup(id); },
    async picks(cursor) {
      const available = places.filter(p => !passed.has(p.venueId) && !saved.some(r => r.place === p));
      return page(available.map(place => ({
        place, matchPercent: null, why: 'Explore ' + (place.cuisine ?? 'nearby places'),
      })), cursor);
    },
    async pass(id) { passed.add(lookup(id).venueId); },
    async preferences() { return prefs; },
    async updatePreferences(changes) { return Object.assign(prefs, changes); },
  };
}
