import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { AppRoutes } from '../../App';
import * as client from '../../api/client';
import { setSession } from '../../api/client';
import * as api from '../../api/endpoints';
import { AuthProvider } from '../../auth/AuthContext';
import { postPreview } from './activityPortraits';
import * as photos from './Photo';
import { eventKey, feedItem, updateReaction } from './feedStore';
import { getPosts } from './postStore';

vi.mock('../../api/endpoints');
vi.mock('./postStore');
const event = { user: 'alex', restaurantId: 'r1', rankedAt: '2026-10-01T08:00:00Z', bucket: 'liked' } as const;
const group = { id: 'room1', host: 'alex', members: ['sam', 'alex'], inviteToken: 'not-shared', expiresAt: new Date(Date.now() + 60000).toISOString() };

beforeEach(() => {
  localStorage.clear();
  vi.resetAllMocks();
  vi.mocked(api.getSimilarity).mockResolvedValue({ method: 'none', score: 0, overlap: 0 });
  setSession({ username: 'sam', accessToken: 'a', refreshToken: 'r' });
  vi.mocked(api.getFeed).mockResolvedValue([]);
  vi.mocked(api.listGroups).mockResolvedValue([]);
  vi.mocked(api.getFollowing).mockResolvedValue([]);
  vi.mocked(api.getFollowers).mockResolvedValue([]);
  vi.mocked(getPosts).mockResolvedValue([]);
});

function open(path = '/activity') {
  render(<AuthProvider><MemoryRouter initialEntries={[path]}><AppRoutes live /></MemoryRouter></AuthProvider>);
  return userEvent.setup();
}

it('opens the exact ranking, restores the link on Back and keeps the thread local', async () => {
  updateReaction('other', event, 'Not mine', { liked: true });
  updateReaction('sam', event, 'Maki', { comments: ['Hidden text'], liked: true });
  const user = open();
  const row = await screen.findByRole('link', { name: /Maki/ });
  expect(row).toHaveAttribute('href', feedItem(event));
  expect(screen.queryByText(/Not mine|Hidden text/)).toBeNull();
  await user.click(row);
  expect(await screen.findByRole('link', { name: 'For you' })).toBeVisible();
  expect(screen.queryByRole('heading', { name: 'Post' })).toBeNull();
  await user.click(screen.getByRole('link', { name: 'Back to activity' }));
  await waitFor(() => expect(screen.getByRole('link', { name: /Maki/ })).toHaveFocus());
  expect(api.getFeed).toHaveBeenCalledOnce();
});

it('leads with the exact linked event once and keeps other cards in the feed', async () => {
  const next = { ...event, user: 'max', restaurantId: 'r2' };
  vi.mocked(api.getFeed).mockResolvedValue([next, event]);
  vi.mocked(api.getPrediction).mockImplementation(async id =>
    ({ name: id === 'r1' ? 'Maki' : 'Tea', method: 'none', score: null }));
  open(feedItem(event));
  await screen.findByLabelText('Comments on Tea');
  expect(screen.getAllByRole('article').map(card => card.querySelector('.food-info b')?.textContent))
    .toEqual(['Maki', 'Tea']);
  expect(api.getRestaurant).not.toHaveBeenCalled();
});

it('never promotes hidden rankings or another account’s history through a stale link', async () => {
  updateReaction('sam', event, 'Hidden place', { liked: true });
  updateReaction('other', event, 'Someone else', { saved: true });
  localStorage.setItem('scooch.hidden.sam', JSON.stringify([event.user]));
  vi.mocked(api.getFeed).mockResolvedValue([event]);
  open(feedItem(event));
  expect(await screen.findByText('Post unavailable')).toBeVisible();
  expect(document.body).not.toHaveTextContent(/Hidden place|Someone else/);
  expect(api.getPrediction).not.toHaveBeenCalled();
});

it('keeps private visits out of stale links and shows other rankings below', async () => {
  vi.stubGlobal('indexedDB', {});
  vi.mocked(getPosts).mockResolvedValue([{ name: 'Private meal', id: 'private', photos: [],
    comments: [], private: true, date: '', caption: 'Secret', companions: '', dishes: [] }]);
  vi.mocked(api.getFeed).mockResolvedValue([event]);
  vi.mocked(api.getPrediction).mockResolvedValue({ name: 'Maki', method: 'none', score: null });
  open('/feed?post=private');
  expect(await screen.findByText('Visit unavailable on this device.')).toBeVisible();
  expect(await screen.findByLabelText('Comments on Maki')).toBeVisible();
  expect(document.body).not.toHaveTextContent(/Private meal|Secret/);
});

it('combines completed actions in one dated link without exposing the comment', async () => {
  updateReaction('sam', event, 'Maki', {
    liked: true, saved: true, comments: [{ id: 'c1', text: 'Noodles?', at: Date.now() }],
  });
  open();
  const row = await screen.findByRole('link', { name: /Maki/ });
  expect(row).toHaveTextContent('You saved, liked, and commented on @alex’s post');
  expect(row.querySelector('.ph-chat-circle')).toBeVisible();
  expect(row.querySelector('time')).toHaveAttribute('datetime');
  expect(row).not.toHaveTextContent(/Noodles|Continue draft/);
  expect(screen.getAllByRole('listitem')).toHaveLength(1);
});

it('groups one chronological list by local date without treating drafts as incoming alerts', async () => {
  const now = new Date();
  const when = vi.spyOn(Date, 'now');
  for (const days of [0, 1, 2, 6, 7]) {
    when.mockReturnValue(+new Date(now.getFullYear(), now.getMonth(), now.getDate() - days));
    updateReaction('sam', { ...event, restaurantId: String(days) }, 'Venue ' + days,
      days === 1 ? { draft: { text: 'Dinner?' } } : { liked: true });
  }
  when.mockRestore();
  open();
  await screen.findByText('Earlier');
  expect(screen.getAllByRole('heading', { level: 2 }).map(h => h.textContent))
    .toEqual(['Today', 'Yesterday', 'Last 7 days', 'Earlier']);
  expect(screen.getAllByRole('list')).toHaveLength(1);
  expect(screen.getByText('Continue draft').closest('a')).toHaveAttribute('data-draft');
  expect(document.body).not.toHaveTextContent(/Dinner\?|Unread|New alerts/);
});

it('reserves the local portrait for your own visits', async () => {
  const photo = 'data:image/jpeg;base64,QQ==';
  localStorage.setItem('scooch.profile.sam', JSON.stringify({ photo }));
  localStorage.setItem('scooch.profile.alex', JSON.stringify({ photo }));
  vi.mocked(getPosts).mockResolvedValue([{ name: 'Tacos', id: String(Date.now()), photos: [],
    comments: [], private: false, date: '', caption: '', companions: '', dishes: [] }]);
  updateReaction('sam', event, 'Pizza', { liked: true });
  open();
  const mine = await screen.findByRole('link', { name: /Tacos/ });
  expect(mine.querySelector('.avatar img')).toHaveAttribute('src', photo);
  const other = screen.getByRole('link', { name: /Pizza/ });
  expect(other.querySelector('.avatar')).toHaveTextContent('A');
  expect(other.querySelector('img')).toBeNull();
  expect(other).toHaveTextContent('You liked @alex’s post');
});

it('never projects private visits, captions, companions or replies into the timeline', async () => {
  const post = { name: 'Rice', private: false, date: '2026-12-14', caption: 'Secret', companions: 'Jane',
    dishes: ['Pudding'], photos: [], comments: ['Message'], id: String(Date.now()) };
  vi.mocked(getPosts).mockResolvedValue([post, { ...post, name: 'Personal', private: true }]);
  open();
  expect(await screen.findByRole('link', { name: /Rice/ })).toHaveAttribute('href', '/feed?post=' + post.id);
  expect(getPosts).toHaveBeenCalledWith('sam');
  expect(document.body.textContent).not.toMatch(/Personal|Secret|Jane|Pudding|Message/);
});

it('retains reactions when the visit database is unavailable', async () => {
  vi.mocked(getPosts).mockRejectedValue(new Error('Blocked'));
  updateReaction('sam', event, 'Sushi', { saved: true });
  open();
  expect(await screen.findByRole('alert')).toHaveTextContent('Couldn’t read visits');
  expect(screen.getByText('Sushi')).toBeVisible();
});

it('keeps an archived post address when following an old Feed link', async () => {
  updateReaction('sam', event, 'Cafe', { liked: true });
  open(feedItem(event).replace('/feed', '/following'));
  expect(await screen.findByRole('link', { name: 'Cafe' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'For you' })).toBeVisible();
  expect(screen.queryByRole('heading', { name: 'Post' })).toBeNull();
  expect(screen.getByRole('link', { name: 'Back to Feed' })).toHaveAttribute('href', '/feed');
  expect(api.getFeed).toHaveBeenCalledOnce();
});

it('retains old comments links without a nested Activity gateway', async () => {
  const user = open('/feed?comments=1');
  expect(await screen.findByRole('heading', { name: 'Comments' })).toBeVisible();
  await user.click(screen.getByRole('link', { name: 'Back to activity' }));
  expect(await screen.findByText('No activity on this device')).toBeVisible();
  expect(screen.queryByRole('link', { name: 'Comments' })).toBeNull();
});

it('counts bookmarks on You and returns directly from Likes', async () => {
  updateReaction('sam', event, 'Cafe', { saved: true });
  updateReaction('sam', { ...event, restaurantId: 'r2' }, 'Nami', { liked: true });
  vi.mocked(api.getFollowing).mockResolvedValue([]);
  vi.mocked(api.getFollowers).mockResolvedValue([]);
  vi.mocked(api.listRestaurants).mockResolvedValue([]);
  vi.mocked(api.getRankings).mockResolvedValue([]);
  vi.mocked(api.getTasteProfile).mockRejectedValue(new Error('Offline'));
  const user = open('/me');
  await user.click(screen.getByRole('link', { name: 'Saved posts 1' }));
  await screen.findByText('Cafe');
  await user.click(screen.getByRole('link', { name: 'Likes' }));
  await screen.findByText('Nami');
  expect(screen.getByRole('link', { name: 'You' })).toHaveAttribute('aria-current', 'page');
  await user.click(screen.getByRole('link', { name: 'Back to You' }));
  await waitFor(() => expect(screen.getByRole('link', { name: 'Saved posts 1' })).toHaveFocus());
});

it('never requests tables or mixes saved plans, people and shortcuts into activity', async () => {
  vi.mocked(api.listGroups).mockResolvedValue([group]);
  localStorage.setItem('scooch.plans.v1.sam', JSON.stringify([{
    id: group.id, title: 'Catch up', when: new Date().toISOString(), cover: 1,
    fixed: true, moved: true, pin: { name: 'Cafe' }, guests: [], note: 'Keep private',
  }]));
  open();
  expect(await screen.findByText('No activity on this device')).toBeVisible();
  expect(api.listGroups).not.toHaveBeenCalled();
  expect(api.getFollowing).not.toHaveBeenCalled();
  expect(document.body.textContent).not.toMatch(/Catch up|Saved plans|Active tables|Comments|Tonight/);
});

it('drops cleared ranking history from an open Activity tab for this account', async () => {
  updateReaction('sam', event, 'Deli', { liked: true });
  open();
  expect(await screen.findByText('Deli')).toBeVisible();
  localStorage.removeItem('scooch:feed:sam');
  act(() => { window.dispatchEvent(new StorageEvent('storage', { key: 'scooch:feed:sam' })); });
  expect(await screen.findByText('No activity on this device')).toBeVisible();
  expect(screen.queryByText('Deli')).toBeNull();
});

it('keeps unfinished conversations behind newer likes without leaking draft text', async () => {
  updateReaction('sam', event, 'Maki', { draft: { text: 'Never on the row' } });
  const timer = vi.spyOn(Date, 'now').mockReturnValue(Date.now() + 1000);
  updateReaction('sam', { ...event, restaurantId: '2' }, 'Bistro', { liked: true });
  timer.mockRestore();
  open();
  const draft = await screen.findByRole('link', { name: /Maki/ });
  expect(screen.getAllByRole('listitem')).toHaveLength(2);
  expect(draft).toHaveTextContent('Continue draft');
  expect(draft.querySelector('.ph-pencil-simple')).toBeVisible();
  expect(document.body).not.toHaveTextContent('Never on the row');
  expect(draft.compareDocumentPosition(screen.getByRole('link', { name: /Bistro/ })) & Node.DOCUMENT_POSITION_PRECEDING).toBeTruthy();
});

it('distinguishes followers from suggested diners and allows restoring a dismissal', async () => {
  vi.mocked(api.getFollowing).mockImplementation(async name => name === 'sam' ? ['alex'] : ['sam', 'jin']);
  vi.mocked(api.getFollowers).mockResolvedValue(['lee']);
  const user = open('/friends');
  await user.click(await screen.findByRole('button', { name: 'Dismiss jin' }));
  expect(screen.queryByText('@jin')).toBeNull();
  await user.click(screen.getByRole('button', { name: 'Undo' }));
  expect(screen.getByText('Followed by @alex')).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Follow back' }));
  expect(api.follow).toHaveBeenCalledWith('lee');
  expect(await screen.findByText('Following @lee')).toBeVisible();
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

it('opens the right simulated post, clears only that tint on Back and preserves the next arrival', async () => {
  vi.stubEnv('TEST', undefined);
  const portrait = 'data:image/jpeg;base64,QQ==';
  const time = Date.now() - 60000;
  const like = { id: 'like', user: 'alex', kind: 'like', time, read: false, ranking: { ...event, user: 'sam', name: 'Maki' } };
  const follow = { id: 'follow', user: 'jin', kind: 'follow', time: time - 10000, read: false };
  vi.spyOn(client, 'api').mockImplementation(async path => path === '/dev/activity'
    ? { incoming: [like, follow], portraits: { alex: portrait } } : null);
  const user = open();
  const row = await screen.findByRole('link', { name: /alex.*liked your post.*Maki/ });
  expect(row.querySelector('.avatar img')).toHaveAttribute('src', portrait);
  expect(row).toHaveAttribute('href', feedItem(like.ranking));
  expect(row).toHaveAttribute('data-unread');
  const key = 'scooch.dev.activity.sam';
  const { arrival } = JSON.parse(localStorage.getItem(key)!);
  await user.click(row);
  expect(await screen.findByText('Plan here')).toBeVisible();
  expect(api.getSimilarity).not.toHaveBeenCalled();
  expect(screen.queryByText('Plan with @sam')).toBeNull();
  await user.click(await screen.findByRole('link', { name: 'Back to activity' }));
  const returned = await screen.findByRole('link', { name: /alex.*liked/ });
  expect(returned).not.toHaveAttribute('data-unread');
  const pending = screen.getByRole('link', { name: /jin.*started/ });
  expect(pending).toHaveAttribute('data-unread');
  expect(pending).toHaveAttribute('href', '/friends?user=jin');
  expect(JSON.parse(localStorage.getItem(key)!)).toEqual({ arrival, opened: ['like'] });
  expect(vi.mocked(client.api).mock.calls.filter(([path]) => path === '/dev/activity')).toHaveLength(1);
});

it('keeps a sample caption on one event even when the place repeats', async () => {
  vi.stubEnv('TEST', undefined);
  const session = client.getSession()!;
  vi.spyOn(client, 'api').mockResolvedValue({ incoming: [{ kind: 'follow' }], portraits: {} });
  vi.spyOn(photos, 'demoCatalog').mockResolvedValue({ saved: { r1: 'place', r2: 'place' },
    venues: { place: { images: {}, caption: { ...event, text: 'Save me a slice' } } } });
  const read = (e: Parameters<typeof eventKey>[0]) => postPreview(session, eventKey(e), e.restaurantId);
  expect((await read(event)).caption).toBe('Save me a slice');
  expect((await read({ ...event, user: 'ren' })).caption).toBeUndefined();
  expect((await read({ ...event, restaurantId: 'r2' })).caption).toBeUndefined();
  expect((await read({ ...event, rankedAt: '2026-10-02T08:00:00Z' })).caption).toBeUndefined();
});

it('never requests simulated incoming activity outside development', async () => {
  vi.stubEnv('DEV', false);
  vi.stubEnv('TEST', undefined);
  const call = vi.spyOn(client, 'api');
  open();
  await screen.findByText('No activity on this device');
  expect(call).not.toHaveBeenCalledWith('/dev/activity');
  expect(localStorage.getItem('scooch.dev.activity.sam')).toBeNull();
});

it('keeps the pressed target in place until release, then shows the scheduled post', async () => {
  vi.stubEnv('TEST', undefined);
  const time = Date.now();
  localStorage.setItem('scooch.dev.activity.sam', JSON.stringify({ arrival: time + 500, opened: [] }));
  const incoming = [{ id: 'first', user: 'jin', kind: 'follow', time, read: true }];
  const next = { id: 'new', user: 'alex', kind: 'like', read: false, ranking: { ...event, user: 'sam', name: 'Maki' } };
  vi.spyOn(client, 'api').mockImplementation(async path =>
    path === '/dev/activity' ? { incoming, portraits: {}, next } : null);
  open();
  const target = (await screen.findByText('jin')).closest('a')!;
  target.setAttribute('data-pressed', '');
  await act(() => new Promise<void>(resolve => setTimeout(resolve, 600)));
  expect(screen.queryByText('Maki')).toBeNull();
  target.removeAttribute('data-pressed');
  await screen.findByText('Maki', {}, { timeout: 1700 });
  expect(screen.getAllByRole('listitem')[0]).toHaveTextContent(/alex.*liked your post/);
});

it('keeps the original New pair together when the second item opens first', async () => {
  vi.stubEnv('TEST', undefined);
  const time = Date.now() - 60000;
  const incoming = ['alex', 'jin', 'lee'].map((user, index) =>
    ({ id: user, user, time: time - index, read: index === 2, kind: 'follow' }));
  localStorage.setItem('scooch.dev.activity.sam', JSON.stringify({ opened: ['jin'] }));
  vi.spyOn(client, 'api').mockResolvedValue({ incoming, portraits: {} });
  open();
  const opened = (await screen.findByText('jin')).closest('li')!;
  expect(opened.querySelector('[data-unread]')).toBeNull();
  expect(opened.querySelector('h2')).toBeNull();
  expect(opened.nextElementSibling?.querySelector('h2')).toHaveTextContent('Earlier');
});

it('preserves date dividers as an unread notification arrives above a scrolled personal history', async () => {
  vi.stubEnv('TEST', undefined);
  const now = new Date();
  const time = +new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  updateReaction('sam', event, 'Bistro', { saved: true });
  const incoming = [{ id: 'seen', user: 'jin', kind: 'follow', time, read: true }];
  const next = { id: 'like', user: 'lee', kind: 'like', read: false, ranking: { ...event, user: 'sam', name: 'Maki' } };
  vi.spyOn(client, 'api').mockImplementation(async path =>
    path === '/dev/activity' ? { incoming, portraits: {}, next } : null);
  localStorage.setItem('scooch.dev.activity.sam', JSON.stringify({ arrival: Date.now() + 500, opened: [] }));
  open();
  const divider = await screen.findByText('Yesterday');
  divider.closest('main')!.scrollTop = 110;
  const notice = await screen.findByText('Maki', {}, { timeout: 1700 });
  expect(notice.closest('a')).toHaveAttribute('data-unread');
  expect(screen.getByText('Yesterday')).toBe(divider);
  expect(screen.queryByRole('heading', { name: 'Earlier' })).toBeNull();
});
