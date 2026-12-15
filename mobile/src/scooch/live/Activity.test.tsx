import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';
import { AppRoutes } from '../../App';
import { setSession } from '../../api/client';
import * as api from '../../api/endpoints';
import { AuthProvider } from '../../auth/AuthContext';
import { feedItem, updateReaction } from './feedStore';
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
  expect(await screen.findByRole('heading', { name: 'Post' })).toBeVisible();
  await user.click(screen.getByRole('link', { name: 'Back to activity' }));
  await waitFor(() => expect(screen.getByRole('link', { name: /Maki/ })).toHaveFocus());
  expect(api.getFeed).not.toHaveBeenCalled();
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
  expect(await screen.findByRole('heading', { name: 'Post' })).toBeVisible();
  expect(await screen.findByRole('link', { name: 'Cafe' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Back to Feed' })).toHaveAttribute('href', '/feed');
  expect(api.getFeed).not.toHaveBeenCalled();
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
