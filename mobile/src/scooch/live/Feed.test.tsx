import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';
import { setSession } from '../../api/client';
import * as api from '../../api/endpoints';
import { AuthProvider } from '../../auth/AuthContext';
import { remember } from '../../screens/GroupPlan';
import { nextMeal, NextMeal } from './NextMeal';
import { Feed } from './Feed';
import { Privacy } from './Privacy';
import { feedItem, readReactions, updateReaction } from './feedStore';

vi.mock('../../api/endpoints');
const ranking = { user: 'alex', restaurantId: 'r1', rankedAt: '2026-12-10T12:00:00Z', bucket: 'liked' } as const;

beforeEach(() => {
  HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  HTMLDialogElement.prototype.close = function () { this.open = false; this.dispatchEvent(new Event('close')); };
  localStorage.clear();
  vi.resetAllMocks();
  setSession({ username: 'sam', accessToken: 'a', refreshToken: 'b' });
  vi.mocked(api.getFeed).mockResolvedValue([ranking]);
  vi.mocked(api.getPrediction).mockResolvedValue({ name: 'Cafe', method: 'none', score: null });
});

function open(path = '/feed') {
  render(<AuthProvider><MemoryRouter initialEntries={[path]}><Feed /></MemoryRouter></AuthProvider>);
  return userEvent.setup();
}

it('isolates accounts and repeat rankings of the same place', () => {
  const other = { ...ranking, rankedAt: '2026-12-12T12:00:00Z' };
  updateReaction('sam', ranking, 'Cafe', { comments: ['Go early'] });
  updateReaction('sam', other, 'Cafe', { saved: true });
  expect(readReactions('sam')).toHaveLength(2);
  expect(readReactions('other')).toEqual([]);
  updateReaction('sam', other, 'Cafe', { saved: false });
  expect(readReactions('sam').map(r => r.comments)).toEqual([['Go early']]);
});

it('reopens bookmarks independently of the feed and private restaurant records', async () => {
  const user = open();
  expect(await screen.findByRole('link', { name: /@alex/ })).toHaveAttribute('href', '/friends?user=alex');
  expect(screen.getByRole('link', { name: 'Cafe' })).toHaveAttribute('href', '/search?q=Cafe');
  await user.click(screen.getByLabelText('Save post for Cafe'));
  expect(screen.queryByRole('link', { name: 'Saved' })).toBeNull();
  expect(screen.queryByRole('link', { name: 'Comments' })).toBeNull();
  await user.click(screen.getByRole('link', { name: /Saved on this device.*View/ }));
  expect(screen.getByRole('heading', { name: 'Saved posts' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Back to Feed' })).toBeVisible();
  expect(await screen.findByText('Cafe')).toBeVisible();
  expect(api.getFeed).toHaveBeenCalledOnce();
  await user.click(screen.getByLabelText('Remove saved post for Cafe'));
  expect(await screen.findByText('No saved posts yet')).toBeVisible();
  expect(api.getRestaurant).not.toHaveBeenCalled();
});

it('edits and removes a local comment without losing the bookmark', async () => {
  updateReaction('sam', ranking, 'Cafe', { saved: true });
  const user = open(feedItem(ranking));
  await user.click(await screen.findByLabelText('Comments on Cafe'));
  await user.type(screen.getByLabelText('Add a comment'), 'Try it');
  await user.click(screen.getByLabelText('Add'));
  await user.click(await screen.findByText('Edit'));
  await user.type(screen.getByLabelText('Edit comment'), ' tonight');
  await user.click(screen.getByLabelText('Save comment'));
  expect(readReactions('sam')[0].comments).toMatchObject([{ text: 'Try it tonight', edited: true }]);
  await user.click(screen.getByLabelText('Comment options'));
  await user.click(screen.getByText('Delete'));
  await user.click(screen.getByText('Confirm delete'));
  expect(readReactions('sam')[0]).toMatchObject({ saved: true, comments: [] });
});

it('reports blocked storage and leaves the bookmark unchanged', async () => {
  const user = open();
  const save = await screen.findByLabelText('Save post for Cafe');
  const put = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw Error('Quota'); });
  try {
    await user.click(save);
    expect(await screen.findByRole('alert')).toHaveTextContent('Check browser storage');
    expect(save).toHaveAttribute('aria-pressed', 'false');
  } finally { put.mockRestore(); }
});

const dinner = {
  id: 'dinner1', title: 'Catch up', cover: 1, pin: { name: 'Cafe' }, guests: ['private'],
  when: '2026-12-16T00:10:00', fixed: true,
};

it('shows just one nearby meal, favors changes and never assumes attendance', () => {
  const now = Date.parse('2026-12-16T00:08:00');
  remember('sam', dinner);
  remember('sam', { ...dinner, id: 'dinner2', when: '2026-12-16T00:35:00', moved: true });
  expect(nextMeal('alex', [], now)).toBeUndefined();
  expect(nextMeal('sam', [], now)?.plan.id).toBe('dinner2');
  remember('sam', { ...dinner, id: 'dinner2', cancelled: true });
  expect(nextMeal('sam', [], now)?.plan.id).toBe('dinner1');
  expect(nextMeal('sam', [], now + 12 * 3600000)?.recent).toBe(true);
  expect(nextMeal('sam', [], now + 25 * 3600000)).toBeUndefined();
  expect(nextMeal('sam', [{ fromMeal: dinner.id }], now)).toBeUndefined();
  remember('sam', { ...dinner, localId: 'invite-only' });
  expect(nextMeal('sam', [{ fromMeal: 'invite-only' }], now)).toBeUndefined();
  expect(nextMeal('sam', [{}], now)?.plan.id).toBe('dinner1');
});

it('suppresses a decline but invites review when its schedule changes', () => {
  const now = Date.parse(dinner.when);
  remember('sam', dinner);
  localStorage.setItem('scooch.replies.sam', JSON.stringify({ dinner1: { sam: { choice: 'Can’t go', schedule: 0 } } }));
  expect(nextMeal('sam', [], now)).toBeUndefined();
  remember('sam', { ...dinner, schedule: 1 });
  expect(nextMeal('sam', [], now)?.changed).toBe(true);
});

it('rolls over at midnight and does not send a diner to an undecided suggestion', () => {
  vi.useFakeTimers();
  try {
    vi.setSystemTime(new Date('2026-12-15T23:59:30'));
    remember('sam', { ...dinner, fixed: false });
    render(<MemoryRouter><NextMeal owner="sam" /></MemoryRouter>);
    expect(screen.getByRole('link', { name: /Tomorrow.*View plan/ })).toHaveAttribute('href', '/groups/dinner1');
    expect(document.body.textContent).not.toMatch(/private|Cafe|Arrival/);
    act(() => vi.advanceTimersByTime(60000));
    expect(screen.getByRole('link', { name: /Today/ })).toBeVisible();
    act(() => vi.advanceTimersByTime(660000));
    expect(screen.queryByRole('link')).toBeNull();
  } finally { vi.useRealTimers(); }
});

it('hides the whole author from Following, keeps saved posts and offers Undo', async () => {
  vi.mocked(api.getFeed).mockResolvedValue([ranking, { ...ranking, restaurantId: 'r2' }]);
  updateReaction('sam', ranking, 'Cafe', { saved: true });
  const user = open('/feed?following=1');
  await user.click((await screen.findAllByLabelText('Ranking options for @alex'))[0]);
  await user.click(screen.getByRole('button', { name: 'Hide rankings' }));
  expect(screen.queryByText('Cafe')).toBeNull();
  expect(readReactions('sam')).toHaveLength(1);
  expect(api.unfollow).not.toHaveBeenCalled();
  expect(screen.getByText('Manage hidden rankings')).toHaveAttribute('href', '/privacy');
  expect(localStorage.getItem('scooch.hidden.sam')).toBe('["alex"]');
  await user.click(screen.getByText('Undo'));
  expect(await screen.findAllByText('Cafe')).toHaveLength(2);
  expect(localStorage.getItem('scooch.hidden.sam')).toBeNull();
});

it('does not request predictions for a hidden person and offers a way out', async () => {
  localStorage.setItem('scooch.hidden.sam', '["alex"]');
  open();
  expect(await screen.findByText('Manage hidden rankings')).toHaveAttribute('href', '/privacy');
  expect(api.getPrediction).not.toHaveBeenCalled();
});

it('leaves rankings visible and reports failure when the hide cannot be saved', async () => {
  localStorage.setItem('scooch.hidden.other', '["alex"]');
  const user = open();
  await user.click(await screen.findByLabelText('Ranking options for @alex'));
  const put = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw Error('Quota'); });
  try {
    await user.click(screen.getByRole('button', { name: 'Hide rankings' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Check browser storage');
    expect(screen.getByText('Cafe')).toBeVisible();
  } finally { put.mockRestore(); }
});

it('reconfirms after a concurrent edit and clears only this account’s ranking activity', async () => {
  const user = userEvent.setup();
  for (const owner of ['sam', 'alex']) updateReaction(owner, ranking, 'Cafe', { saved: true });
  localStorage.setItem('scooch.hidden.sam', '["alex"]');
  render(<AuthProvider><MemoryRouter><Privacy /></MemoryRouter></AuthProvider>);
  await user.click(screen.getByText('Clear ranking activity'));
  updateReaction('sam', ranking, 'Cafe', { comments: ['late change'] });
  await user.click(screen.getByText('Clear activity'));
  expect(screen.getByRole('alert')).toHaveTextContent('activity changed');
  expect(readReactions('sam')).toHaveLength(1);
  await user.click(screen.getByText('Clear activity'));
  expect(readReactions('sam')).toEqual([]);
  expect(readReactions('alex')).toHaveLength(1);
  expect(localStorage.getItem('scooch.hidden.sam')).toBe('["alex"]');
});

it('drops stale activity after clearing it in another tab', async () => {
  updateReaction('sam', ranking, 'Cafe', { saved: true });
  open('/feed?saved=1');
  expect(await screen.findByText('Cafe')).toBeVisible();
  localStorage.removeItem('scooch:feed:sam');
  act(() => { window.dispatchEvent(new StorageEvent('storage', { key: 'scooch:feed:sam' })); });
  expect(await screen.findByText('No saved posts yet')).toBeVisible();
});

it('recovers from a malformed feed with retry without revealing internal errors', async () => {
  vi.mocked(api.getFeed).mockRejectedValueOnce(new TypeError('feed.map is not a function'));
  const user = open();
  expect(await screen.findByRole('alert')).toHaveTextContent('Couldn’t load friends’ rankings.');
  expect(screen.queryByText(/feed.map/)).toBeNull();
  await user.click(screen.getByText('Retry'));
  expect(await screen.findByText('Cafe')).toBeVisible();
  expect(api.getFeed).toHaveBeenCalledTimes(2);
});

it('finds a local comment draft without showing the draft text in the results', async () => {
  for (const name of ['Cafe', 'Bistro', 'Deli']) {
    updateReaction('sam', { ...ranking, restaurantId: name }, name, { draft: { text: name + ' tomorrow' } });
  }
  const user = open('/feed?comments=1');
  await user.type(screen.getByRole('searchbox'), 'cafe tomorrow');
  expect(screen.queryByText('Bistro')).toBeNull();
  expect(screen.queryByText('Cafe tomorrow')).toBeNull();
  await user.click(await screen.findByText('Continue draft'));
  expect(screen.getByLabelText('Add a comment')).toHaveValue('Cafe tomorrow');
});

it('recovers an interrupted reply from the comments archive, then undoes removal', async () => {
  updateReaction('sam', ranking, 'Cafe', { comments: ['Want to try the noodles'] });
  const user = open('/feed?comments=1');
  await user.click(await screen.findByLabelText('Comments (1) on Cafe'));
  await user.click(screen.getByText('Reply'));
  await user.type(screen.getByLabelText('Add a comment'), 'Go early');
  await user.click(screen.getByLabelText('Close comments'));
  await user.click(await screen.findByText('Continue draft'));
  expect(screen.getByLabelText('Add a comment')).toHaveValue('Go early');
  await user.click(screen.getByLabelText('Add'));
  expect(readReactions('sam')[0].comments[0]).toMatchObject({ text: 'Go early', parent: 'legacy-0' });
  await user.click(screen.getAllByLabelText('Comment options')[1]);
  await user.click(screen.getByText('Delete'));
  await user.click(screen.getByText('Confirm delete'));
  await user.click(await screen.findByText('Undo'));
  expect(readReactions('sam')[0].comments).toHaveLength(2);
});

it('keeps a surviving comment usable when its parent has been removed', async () => {
  const child = { id: 'answer', text: 'Try the deli', parent: 'question' };
  updateReaction('sam', ranking, 'Cafe', { comments: [child, { id: 'question', text: 'Lunch?' }] });
  const user = open('/feed?comments=1');
  await user.click(await screen.findByLabelText('Comments (2) on Cafe'));
  await user.click(screen.getAllByLabelText('Comment options')[0]);
  await user.click(screen.getByText('Delete'));
  await user.click(screen.getByText('Confirm delete'));
  await user.click(await screen.findByText('Reply'));
  await user.type(screen.getByLabelText('Add a comment'), 'What time?');
  await user.click(screen.getByLabelText('Add'));
  expect(readReactions('sam')[0].comments[0]).toMatchObject({ parent: 'answer', text: 'What time?' });
  expect(screen.getByText('What time?').closest('article')).toHaveAttribute('data-reply', 'true');
});

it('keeps different dish selections for one like and bookmark after reload', async () => {
  const bookmark = { venue: 'branch', dish: 'Mango', address: '99 Main' };
  updateReaction('sam', ranking, 'Cafe', { saved: true, bookmark });
  updateReaction('sam', ranking, 'Cafe', { liked: true, favorite: { ...bookmark, dish: 'Coconut' } });
  vi.mocked(api.listRestaurants).mockResolvedValue([]);
  const user = open('/feed?saved=1');
  expect(await screen.findByText('Mango')).toBeVisible();
  expect(screen.getByRole('link', { name: 'Cafe' })).toHaveAttribute('href', '/venue/branch');
  expect(screen.getByText('99 Main')).toBeVisible();
  await user.click(screen.getByText('Likes'));
  expect(await screen.findByText('Coconut')).toBeVisible();
  expect(screen.queryByText('Mango')).toBeNull();
  expect(api.addRestaurant).not.toHaveBeenCalled();
});

it('rechecks the exact account branch after a failed save and avoids duplicate rows', async () => {
  updateReaction('sam', ranking, 'Cafe', { saved: true, bookmark: { venue: 'branch', dish: 'Mango' } });
  const own = { _id: 'mine', name: 'Cafe', venue_id: 'branch', city: 'NYC', status: 'visited' as const,
    notes: 'Private', rating: null, cuisine: '' };
  vi.mocked(api.listRestaurants).mockResolvedValueOnce([]).mockResolvedValueOnce([{ ...own, venue_id: 'other' }]).mockResolvedValue([own]);
  vi.mocked(api.addRestaurant).mockRejectedValueOnce(new Error('network'));
  const user = open('/feed?saved=1');
  await user.click(await screen.findByText('Add to Want to try'));
  expect(api.addRestaurant).toHaveBeenCalledWith({ name: 'Cafe', city: 'New York', status: 'want_to_try', venueId: 'branch' });
  await user.click(await screen.findByText('Retry'));
  expect(await screen.findByText('In your lists')).toHaveAttribute('href', '/saved/mine');
  expect(api.addRestaurant).toHaveBeenCalledOnce();
  expect(screen.queryByText('Private')).toBeNull();
});
