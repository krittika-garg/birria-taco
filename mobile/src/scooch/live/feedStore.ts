import { applyComment, messages, validDraft, type Message, type Change, type Draft, type SavedMessage } from './discussion';
import { useEffect } from 'react';
import type { getFeed } from '../../api/endpoints';

export type RankingEvent = Awaited<ReturnType<typeof getFeed>>[number];
// Preserve the choice at the time of each action, independent of later carousel positions.
export type Choice = { dish?: string; venue?: string; address?: string };
export type Reaction = RankingEvent & {
  folder?: string; bookmark?: Choice; favorite?: Choice; discussion?: Choice;
  name: string; saved: boolean; liked: boolean; comments: SavedMessage[]; commentLikes?: string[]; draft?: Draft; updatedAt: number;
};

// /feed is a rolling window, with no stable event ID. Keep the exact published
// tuple that was acted on. A later ranking of the same place is a new thread.
export const eventKey = ({ user, restaurantId, rankedAt }: RankingEvent) =>
  JSON.stringify([user, restaurantId, rankedAt]);
export const feedItem = (event: RankingEvent) => '/feed?item=' + encodeURIComponent(eventKey(event));
const store = (owner: string) => 'scooch:feed:' + owner;

function validChoice(value?: Choice) {
  return value === undefined || (!!value && typeof value === 'object' &&
    [value.dish, value.venue, value.address].every(field => field === undefined || typeof field === 'string'));
}

export function readReactions(owner: string): Reaction[] {
  try {
    const rows = JSON.parse(localStorage.getItem(store(owner)) ?? '[]');
    return Array.isArray(rows) ? rows.filter(r => typeof r?.name === 'string' && typeof r?.user === 'string' &&
      (r.folder === undefined || typeof r.folder === 'string') && validChoice(r.discussion) && validChoice(r.bookmark) && validChoice(r.favorite) &&
      (!r.commentLikes || Array.isArray(r.commentLikes)) &&
      Array.isArray(r.comments) && r.comments.every((m: SavedMessage) =>
        typeof m === 'string' || (typeof m?.text === 'string' && typeof m.id === 'string')) &&
      (!r.draft || validDraft(r.draft))) : [];
  } catch { return []; }
}

export function updateReaction(owner: string, event: RankingEvent, name: string,
  change: Partial<Pick<Reaction, 'saved' | 'liked' | 'comments' | 'commentLikes' | 'draft' | 'bookmark' | 'favorite' | 'discussion' | 'folder'>>) {
  const records = readReactions(owner);
  const key = eventKey(event);
  const existing = records.find(row => eventKey(row) === key);
  const { user, restaurantId, rankedAt, bucket } = event;
  const next = { saved: false, liked: false, comments: [], ...existing, user, restaurantId, rankedAt, bucket, name, ...change, updatedAt: Date.now() };
  if (!next.saved) delete next.folder;
  const kept = records.filter(row => eventKey(row) !== key);
  if (next.saved || next.liked || next.comments.length || next.commentLikes?.length || next.draft) kept.unshift(next);
  localStorage.setItem(store(owner), JSON.stringify(kept));
  return kept;
}

// Read other diners from the current session only. Do not copy their words
// into the device journal or count their comments as this diner's activity.
export function conversation(record?: Reaction, others: Message[] = []) {
  const own = messages(record?.comments ?? []);
  return own.concat(others.map(row => ({ ...row, marked: record?.commentLikes?.includes(row.id) })));
}

export function changeRankingComment(owner: string, event: RankingEvent, name: string, change: Change, others?: Message[]) {
  const latest = readReactions(owner).find(r => eventKey(r) === eventKey(event));
  const comments = applyComment(conversation(latest, others), change);
  const commentLikes = comments.filter(m => m.author && m.marked).map(m => m.id);
  updateReaction(owner, event, name, {
    comments: comments.filter(m => !m.author), commentLikes: commentLikes.length ? commentLikes : undefined,
  });
  return comments;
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
