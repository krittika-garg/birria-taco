import { useEffect } from 'react';
import type { getFeed } from '../../api/endpoints';

export type RankingEvent = Awaited<ReturnType<typeof getFeed>>[number];
export type Reaction = RankingEvent & {
  name: string; saved: boolean; liked: boolean; comments: string[]; updatedAt: number;
};

// /feed is a rolling window, with no stable event ID. Keep the exact published
// tuple that was acted on. A later ranking of the same place is a new thread.
export const eventKey = ({ user, restaurantId, rankedAt }: RankingEvent) =>
  JSON.stringify([user, restaurantId, rankedAt]);
export const feedItem = (event: RankingEvent) => '/feed?item=' + encodeURIComponent(eventKey(event));
const store = (owner: string) => 'scooch:feed:' + owner;

export function readReactions(owner: string): Reaction[] {
  try {
    const rows = JSON.parse(localStorage.getItem(store(owner)) ?? '[]');
    return Array.isArray(rows) ? rows.filter(r => typeof r?.name === 'string' && typeof r?.user === 'string' &&
      Array.isArray(r.comments) && r.comments.every((text: unknown) => typeof text === 'string')) : [];
  } catch { return []; }
}

export function updateReaction(owner: string, event: RankingEvent, name: string,
  change: Partial<Pick<Reaction, 'saved' | 'liked' | 'comments'>>) {
  const records = readReactions(owner);
  const key = eventKey(event);
  const existing = records.find(row => eventKey(row) === key);
  const { user, restaurantId, rankedAt, bucket } = event;
  const next = { saved: false, liked: false, comments: [], ...existing, user, restaurantId, rankedAt, bucket, name, ...change, updatedAt: Date.now() };
  const kept = records.filter(row => eventKey(row) !== key);
  if (next.saved || next.liked || next.comments.length) kept.unshift(next);
  localStorage.setItem(store(owner), JSON.stringify(kept));
  return kept;
}

export function clearReactions(owner: string, previous: Reaction[]) {
  if (JSON.stringify(readReactions(owner)) !== JSON.stringify(previous)) return false;
  localStorage.removeItem(store(owner));
  return true;
}

// Another tab clearing this account should also dismiss stale comment threads.
export function useReactionReset(owner: string, reset: () => void) {
  useEffect(() => {
    function sync(event: StorageEvent) {
      if ((!event.key || event.key === store(owner)) && event.newValue === null) reset();
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [owner, reset]);
}
