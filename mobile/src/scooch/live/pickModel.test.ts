import { afterEach, expect, it, vi } from 'vitest';
import type { RankingEntry, Restaurant, TasteProfile, Venue } from '../../api/endpoints';
import { readFeedback, recommend, signals, writeFeedback, type Feedback } from './pickModel';

const location = { type: 'Point' as const, coordinates: [-74, 41] as [number, number] };
const place: Restaurant = { _id: 'first', name: 'Cafe', city: 'New York', venue_id: 'west', rating: null, notes: 'Private',
  cuisine: 'Italian', location, status: 'visited' };
const rank: RankingEntry = { restaurant_id: place._id, bucket: 'liked', ranked_at: '2026-12-11', score: 8 };
const taste: TasteProfile = { cuisines: [], ranked: 1, mean: 8, quiz: null, overrides: {}, restrictions: { diet: [], allergies: [] } };
const east: Venue = { id: 'east', name: 'Cafe', address: '1 East', cuisine: 'Italian', location: { lon: -73, lat: 41 }, neighborhood: null, distanceKm: 2 };
const hide: Feedback = { kind: 'hide', id: east.id, name: east.name, detail: east.address };

afterEach(() => { localStorage.removeItem('scooch.picks.sam'); vi.restoreAllMocks(); });

it('keeps same-name branches separate and attributes only actual visit evidence', () => {
  const rows = [place, { ...place, venue_id: 'east', _id: 'other', status: 'want_to_try' as const }];
  const data = signals(rows, [rank], taste, []);
  const choices = recommend([east, { ...east, id: 'west' }], data);
  expect(choices.matched).toHaveLength(1);
  expect(choices.matched[0].saved?._id).toBe('other');
  expect(choices.matched[0].evidence).toContain('only Italian ranking');
  expect(JSON.stringify(choices.matched[0].evidence)).not.toContain('Private');
  expect(recommend([east], { ...data, feedback: [hide] }).matched).toEqual([]);
});

it('rejects explicit avoids and conflicting ranks, retaining mixed evidence with a deliberate override', () => {
  const other = { ...place, _id: 'z', venue_id: null };
  const ranks = [rank, { ...rank, bucket: 'disliked' as const, restaurant_id: 'z' }];
  const data = signals([place, other], ranks, taste, []);
  expect(recommend([east], data)).toEqual({ matched: [], browse: [] });
  const love = { ...taste, overrides: { Italian: 'love' as const } };
  expect(recommend([east], { ...data, taste: love }).matched[0].evidence).toContain('1 of 2');
  const avoided = signals([place], [rank], { ...taste, overrides: { Italian: 'avoid' } }, []);
  expect(avoided.anchors).toEqual([]);
  expect(recommend([east], avoided)).toEqual({ matched: [], browse: [] });
});

it('removes rank evidence locally without removing the original visit or inventing cold-start matches', () => {
  const data = signals([place], [rank], taste, [{ ...hide, kind: 'exclude', id: 'first' }]);
  expect(data.anchors).toHaveLength(0);
  expect(data.places).toEqual([place]);
  expect(recommend([east], data).matched).toEqual([]);
  expect(recommend([east], data).browse[0].reason).toBe('');
});

it('scopes feedback to one account, honors skip expiry, supports restore and fails closed', () => {
  writeFeedback('sam', hide, false);
  expect(readFeedback('another-account')).toEqual([]);
  expect(readFeedback('sam')).toEqual([hide]);
  expect(writeFeedback('sam', hide, true)).toEqual([]);
  writeFeedback('sam', { ...hide, kind: 'skip', until: Date.now() - 1 }, false);
  expect(readFeedback('sam')).toEqual([]);
  vi.spyOn(Storage.prototype, 'setItem').mockImplementationOnce(() => { throw new Error(); });
  expect(writeFeedback('sam', hide, false)).toBeNull();
  expect(readFeedback('sam')).toEqual([]);
});

it('accepts a positive quiz-only signal and never leaks blended ranking evidence after an exclusion', () => {
  const data = signals([], [], taste, []);
  const quiz = { cuisine: 'Italian', score: 7, ranked: 0, source: 'quiz' as const };
  expect(recommend([east], { ...data, taste: { ...taste, cuisines: [quiz] } }).matched[0].reason).toContain('quiz');
  for (const source of ['blend', 'rankings'] as const) {
    expect(recommend([east], { ...data, taste: { ...taste, cuisines: [{ ...quiz, source }] } }).matched).toEqual([]);
  }
});
