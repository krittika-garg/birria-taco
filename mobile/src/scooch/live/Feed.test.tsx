import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';
import { setSession } from '../../api/client';
import * as api from '../../api/endpoints';
import { AuthProvider } from '../../auth/AuthContext';
import { Feed } from './Feed';
import { feedItem, readReactions, updateReaction } from './feedStore';

vi.mock('../../api/endpoints');
const ranking = { user: 'alex', restaurantId: 'r1', rankedAt: '2026-12-10T12:00:00Z', bucket: 'liked' } as const;

beforeEach(() => {
  HTMLDialogElement.prototype.showModal = function () { this.open = true; };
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
  await user.click(screen.getByRole('link', { name: 'Saved' }));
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
  expect(readReactions('sam')[0].comments).toEqual(['Try it tonight']);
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
