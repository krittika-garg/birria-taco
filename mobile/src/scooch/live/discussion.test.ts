import { beforeEach, expect, it } from 'vitest';
import { changeRankingComment, readReactions, updateReaction, clearReactions } from './feedStore';
import { applyComment, messages, StaleComment, visitDraft, writeVisitDraft } from './discussion';

const event = { user: 'kai', restaurantId: 'branch', rankedAt: '2026-12-12T00:00:00Z', bucket: 'liked' } as const;
const one = { id: 'one', text: 'Margherita', at: 1 };
const two = { id: 'two', text: 'Napoli', at: 2 };

beforeEach(() => localStorage.clear());

it('merges a stale edit into a newer thread and refuses a same-row conflict', () => {
  changeRankingComment('me', event, 'Cafe', { type: 'add', row: one });
  changeRankingComment('me', event, 'Cafe', { type: 'add', row: two });
  changeRankingComment('me', event, 'Cafe', { type: 'edit', row: one, text: 'Four cheeses' });
  expect(() => changeRankingComment('me', event, 'Cafe', { type: 'delete', row: one })).toThrow(StaleComment);
  expect(readReactions('me')[0].comments).toMatchObject([two, { text: 'Four cheeses', edited: true }]);
});

it('preserves an older string, marks it and does not erase its reply on removal or undo', () => {
  const old = messages(['Legacy'])[0];
  const marked = applyComment(['Legacy'], { type: 'mark', row: old })[0];
  expect(marked.marked).toBe(true);
  const reply = { ...two, parent: old.id };
  const rows = applyComment([reply, marked], { type: 'delete', row: marked });
  expect(rows).toEqual([reply]);
  expect(applyComment(rows, { type: 'restore', row: marked })).toEqual([reply, marked]);
  expect(() => applyComment([], { type: 'add', row: reply })).toThrow(StaleComment);
});

it('keeps drafts scoped to visit, account and exact ranking, with separate clear paths', () => {
  const draft = { text: 'Return after the game', edit: { id: 'one', text: 'New edit', before: 'Old' } };
  writeVisitDraft('sam', 'v1', draft);
  updateReaction('sam', event, 'Cafe', { draft });
  expect(visitDraft('sam', 'v1')).toEqual(draft);
  expect(visitDraft('sam', 'v2')).toBeUndefined();
  expect(visitDraft('alex', 'v1')).toBeUndefined();
  expect(readReactions('alex')).toEqual([]);
  const records = readReactions('sam');
  expect(records[0]).toMatchObject({ comments: [], draft });
  expect(clearReactions('sam', records)).toBe(true);
  expect(readReactions('sam')).toEqual([]);
  expect(visitDraft('sam', 'v1')).toEqual(draft);
  writeVisitDraft('sam', 'v1');
  expect(visitDraft('sam', 'v1')).toBeUndefined();
});
