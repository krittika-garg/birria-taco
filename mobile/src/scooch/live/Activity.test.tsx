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
  setSession({ username: 'sam', accessToken: 'a', refreshToken: 'r' });
  vi.mocked(api.listGroups).mockResolvedValue([]);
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

it('never projects private visits, captions, companions or replies into the timeline', async () => {
  const post = { name: 'Rice', private: false, date: '2026-12-14', caption: 'Secret', companions: 'Jane',
    dishes: ['Pudding'], photos: [], comments: ['Message'], id: String(Date.now()) };
  vi.mocked(getPosts).mockResolvedValue([post, { ...post, name: 'Personal', private: true }]);
  open();
  expect(await screen.findByRole('link', { name: /Rice/ })).toHaveAttribute('href', '/feed?post=' + post.id);
  expect(getPosts).toHaveBeenCalledWith('sam');
  expect(document.body.textContent).not.toMatch(/Personal|Secret|Jane|Pudding|Message/);
});

it('links an actual decision to the room, without retaining expired groups or exposing invitation tokens', async () => {
  vi.mocked(api.listGroups).mockResolvedValue([{ ...group, id: 'old', expiresAt: new Date(0).toISOString() }, group]);
  vi.mocked(api.getVotes).mockResolvedValue({
    members: 2, myVote: null, voted: 1, tally: [],
    decision: { name: 'Cafe', mealId: 'm', restaurantId: 'r', cuisine: null, members: group.members, decidedBy: 'alex', decidedAt: new Date().toISOString() },
  });
  open();
  expect(await screen.findByRole('link', { name: /Chose Cafe/ })).toHaveAttribute('href', '/groups/room1');
  expect(api.getVotes).toHaveBeenCalledTimes(1);
  expect(document.body.innerHTML).not.toMatch(/not-shared|groups\/old/);
});

it('retains device actions through a failed table read, retry and unavailable tally', async () => {
  vi.mocked(api.listGroups).mockRejectedValueOnce(Error('Offline')).mockResolvedValue([group]);
  vi.mocked(api.getVotes).mockRejectedValue(Error('Offline'));
  updateReaction('sam', event, 'Deli', { saved: true });
  const user = open();
  expect(await screen.findByText('Couldn’t load active tables.')).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Retry' }));
  expect(await screen.findByRole('link', { name: /With alex/ })).toBeVisible();
  expect(screen.getByText('Deli')).toBeVisible();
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

it('opens local Comments from Activity and restores its link on Back', async () => {
  const user = open();
  await user.click(screen.getByRole('link', { name: 'Comments' }));
  expect(await screen.findByRole('heading', { name: 'Comments' })).toBeVisible();
  expect(screen.queryByRole('navigation', { name: 'Feed views' })).toBeNull();
  await user.click(screen.getByRole('link', { name: 'Back to activity' }));
  await waitFor(() => expect(screen.getByRole('link', { name: 'Comments' })).toHaveFocus());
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

it('shows saved plans during a group outage and avoids a second ballot for a fixed table', async () => {
  vi.mocked(api.listGroups).mockRejectedValueOnce(Error('Offline')).mockResolvedValue([group]);
  localStorage.setItem('scooch.plans.v1.sam', JSON.stringify([{
    id: group.id, title: 'Catch up', when: new Date().toISOString(), cover: 1,
    fixed: true, moved: true, pin: { name: 'Cafe' }, guests: [], note: 'Keep private',
  }]));
  const user = open();
  const plan = await screen.findByRole('link', { name: /Moved to Cafe/ });
  expect(plan).toHaveAttribute('href', '/groups/room1');
  expect(screen.getByText('Saved plans')).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Retry' }));
  expect(await screen.findByText('Active tables')).toBeVisible();
  expect(screen.getAllByText('Catch up')).toHaveLength(1);
  expect(api.getVotes).not.toHaveBeenCalled();
  expect(document.body.textContent).not.toMatch(/Keep private|Open until/);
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

it('keeps unfinished conversations ahead of newer likes without leaking draft text', async () => {
  updateReaction('sam', event, 'Maki', { draft: { text: 'Never on the row' } });
  updateReaction('sam', { ...event, restaurantId: '2' }, 'Bistro', { liked: true });
  open();
  const draft = await screen.findByRole('link', { name: /Maki/ });
  expect(screen.getByRole('heading', { name: 'Drafts' })).toBeVisible();
  expect(draft).toHaveTextContent('Continue draft');
  expect(document.body).not.toHaveTextContent('Never on the row');
  expect(draft.compareDocumentPosition(screen.getByRole('link', { name: /Bistro/ })) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
});
