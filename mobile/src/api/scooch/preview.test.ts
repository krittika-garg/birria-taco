import { describe, expect, it, vi } from 'vitest';
import { createPreview } from './preview';
import type { Visit } from './contracts';

const visit: Visit = {
  restaurantId: 'r4', visitedAt: '2026-12-10T12:00:00Z', audience: 'private',
  caption: '', companions: [], mediaIds: [], dishes: [],
};

describe('preview library', () => {
  it('keeps one saved row and one visit on retry', async () => {
    const api = createPreview();
    expect(await api.save('v4')).toEqual(await api.save('v4'));
    await expect(api.startRank('r4', 'liked')).rejects.toMatchObject({ code: 'conflict' });
    const first = await api.logVisit(visit, 'key');
    expect(await api.logVisit(visit, 'key')).toEqual(first);
    await expect(api.logVisit({ ...visit, caption: 'new' }, 'key')).rejects.toMatchObject({ code: 'conflict' });
    expect((await api.library()).find(r => r.restaurantId === 'r4')?.status).toBe('visited');
  });

  it('compares, expires the session and removes only the rank', async () => {
    const api = createPreview();
    const step = await api.startRank('r3', 'liked');
    if (step.done) throw Error('Expected a comparison');
    expect(await api.compare(step.sessionId, 'same')).toEqual({ done: true, rank: 2 });
    await expect(api.compare(step.sessionId, 'better')).rejects.toMatchObject({ code: 'expired' });
    await api.unrank('r3');
    expect((await api.library()).map(r => r.rank)).toEqual([1, 2, 3, null, null]);
  });

  it('isolates sessions and rejects stale rank writes', async () => {
    const api = createPreview();
    const step = await api.startRank('r3', 'liked');
    if (step.done) throw Error('Expected a comparison');
    await api.unrank('r0');
    await expect(api.compare(step.sessionId, 'better')).rejects.toMatchObject({ code: 'conflict' });
    expect((await createPreview().library())[0].rank).toBe(1);
  });
});

describe('preview discovery and social', () => {
  it('supports cold start, search, save and pass', async () => {
    const api = createPreview({ empty: true });
    expect(await api.library()).toEqual([]);
    expect((await api.feed('following')).items).toEqual([]);
    const place = (await api.search('TACOMBI')).places[0];
    const row = await api.save(place.venueId);
    await api.logVisit({ ...visit, restaurantId: row.restaurantId }, 'new');
    expect(await api.startRank(row.restaurantId, 'fine')).toEqual({ done: true, rank: 1 });
    await api.pass('v1', 'later');
    expect((await api.picks()).items.map(p => p.place.venueId)).not.toContain('v1');
  });

  it('does not leak mutable fixture data and applies desired state once', async () => {
    const api = createPreview();
    const [first] = (await api.feed('following')).items;
    first.author.name = 'edited';
    expect((await api.react(first.id, true)).reactions).toBe(first.reactions + 1);
    expect((await api.react(first.id, true)).reactions).toBe(first.reactions + 1);
    await api.follow('maya', false);
    expect((await api.feed('following')).items).toEqual([]);
    expect((await api.profile('maya')).name).toBe('Maya');
    await api.markRead('a1');
    expect((await api.inbox()).items[0].read).toBe(true);
  });
});

describe('preview planning', () => {
  it('checks membership, version, capacity and one veto per voter', async () => {
    const api = createPreview();
    await expect(api.vote('m1', 1, 'v0', 'approve')).rejects.toMatchObject({ code: 'forbidden' });
    await api.rsvp('m1', 1, 'going');
    await expect(api.rsvp('m1', 1, 'maybe')).rejects.toMatchObject({ code: 'conflict' });
    await api.vote('m1', 2, 'v0', 'veto');
    await expect(api.vote('m1', 3, 'v1', 'veto')).rejects.toMatchObject({ code: 'conflict' });
    const result = await api.rsvp('m1', 3, 'declined');
    expect(result.options[0].myVote).toBeNull();
    await expect(createPreview({ full: true }).rsvp('m1', 1, 'going')).rejects.toMatchObject({ code: 'full' });
  });
  it('supports failure injection and never sends requests', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    try {
      await expect(createPreview({ failures: { feed: 'offline' } }).feed('forYou'))
        .rejects.toMatchObject({ code: 'offline' });
      await expect(createPreview().guestInvite('test')).rejects.toMatchObject({ code: 'unimplemented' });
      expect(fetchSpy).not.toHaveBeenCalled();
    } finally { fetchSpy.mockRestore(); }
  });
});

describe('additional preview boundaries', () => {
  it('returns detached lists and preference snapshots', async () => {
    const api = createPreview({ latencyMs: 1 });
    const list = { id: 'x', title: 'Dinner', audience: 'private' as const, note: '', venueIds: ['v1'] };
    await api.putCollection(list);
    list.venueIds.push('v2');
    expect((await api.search('Dinner')).lists[0].venueIds).toEqual(['v1']);
    await expect(api.place('missing')).rejects.toMatchObject({ code: 'notFound' });
    expect((await api.place('v1')).name).toBe('Birria-Landia');
    expect(await api.collections()).toHaveLength(2);
    const prefs = await api.updatePreferences({ budget: 25 });
    prefs.budget = 50;
    expect((await api.preferences()).budget).toBe(25);
  });

  it('can render either feed and refetch updated plans', async () => {
    const api = createPreview();
    expect((await api.feed('forYou')).items).toHaveLength(2);
    expect((await api.feed('following', 'end')).items).toHaveLength(0);
    const [meal] = await api.plans();
    await api.rsvp(meal.id, meal.version, 'going');
    await api.vote(meal.id, 2, 'v0', 'approve');
    expect((await api.plan(meal.id)).options[0].myVote).toBe('approve');
    expect((await api.inbox()).items[0].needsAction).toBe(false);
  });

  it('never reports successful delivery for unfinished integrations', async () => {
    const api = createPreview();
    for (const result of [
      api.createPlan({ title: 'Lunch', startsAt: visit.visitedAt, capacity: 3, invitees: [] }, 'key'),
      api.publish('v', 'key'), api.reply('p', 'test'), api.upload(new File([], 'test')),
      api.report('place', 'v1', 'test'), api.guestInvite('test'),
      api.registerDevice('test', 'web'), api.recap('fall'),
    ]) await expect(result).rejects.toMatchObject({ code: 'unimplemented' });
  });
});
