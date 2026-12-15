import { ScoochError } from './contracts';
import type { LibraryApi, Saved } from './contracts';
import type { Bucket } from '../endpoints';
import { requireItem, type State } from './helpers';

// A single comparison is enough to exercise the frames. Flask owns the real ordering.
export function libraryPreview({ saved, places, lists }: State): LibraryApi {
  const visits = new Map<string, { visitId: string; body: string }>();
  const sessions = new Map<string, { row: Saved; bucket: Bucket; version: number; index: number }>();
  const rowFor = (id: string) => requireItem(saved.find(r => r.restaurantId === id));
  const ranked = () => saved.filter(r => r.rank !== null).sort((a, b) => Number(a.rank) - Number(b.rank));
  const buckets: Bucket[] = ['liked', 'fine', 'disliked'];
  let version = 0;
  let serial = 0;
  function reorder(rows: Saved[]) {
    rows.forEach((row, i) => { row.rank = i + 1; });
    version++;
  }
  function settle(row: Saved, bucket: Bucket, index: number) {
    const rows = ranked().filter(r => r !== row);
    rows.splice(index, 0, row);
    row.bucket = bucket;
    reorder(rows);
    return { done: true as const, rank: index + 1 };
  }
  return {
    async library() { return [...ranked(), ...saved.filter(r => r.rank === null)]; },
    async save(id) {
      const existing = saved.find(r => r.place.venueId === id);
      if (existing) return existing;
      const place = requireItem(places.find(p => p.venueId === id));
      const row: Saved = { restaurantId: 'r' + saved.length, place, status: 'want_to_try', rank: null, bucket: null };
      saved.push(row);
      return row;
    },
    async logVisit(visit, key) {
      const previous = visits.get(key);
      const body = JSON.stringify(visit);
      if (previous && previous.body !== body) throw new ScoochError('conflict');
      if (previous) return { visitId: previous.visitId };
      rowFor(visit.restaurantId).status = 'visited';
      const visitId = 'visit' + visits.size;
      visits.set(key, { visitId, body });
      return { visitId };
    },
    async startRank(id, bucket) {
      const row = rowFor(id);
      if (row.status !== 'visited') throw new ScoochError('conflict');
      const rows = ranked().filter(r => r !== row);
      const index = rows.findIndex(r => r.bucket === bucket);
      if (index < 0) {
        const before = rows.filter(r => r.bucket && buckets.indexOf(r.bucket) < buckets.indexOf(bucket));
        return settle(row, bucket, before.length);
      }
      const sessionId = 'session' + ++serial;
      sessions.set(sessionId, { row, bucket, index, version });
      return { done: false, other: rows[index], sessionId };
    },
    async compare(id, answer) {
      const session = sessions.get(id);
      if (!session) throw new ScoochError('expired');
      sessions.delete(id);
      if (version !== session.version) throw new ScoochError('conflict');
      return settle(session.row, session.bucket, session.index + (answer === 'better' ? 0 : 1));
    },
    async unrank(id) {
      const row = rowFor(id);
      row.bucket = row.rank = null;
      reorder(ranked());
    },
    async collections() { return lists; },
    async putCollection(list) {
      for (const id of list.venueIds) requireItem(places.find(p => p.venueId === id));
      const index = lists.findIndex(l => l.id === list.id);
      lists[index < 0 ? lists.length : index] = list;
      return list;
    },
  };
}
