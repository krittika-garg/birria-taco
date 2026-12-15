import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';
import { setSession } from '../../api/client';
import * as api from '../../api/endpoints';
import { AuthProvider } from '../../auth/AuthContext';
import { People, Profile } from './Profile';

vi.mock('../../api/endpoints');
const service = vi.mocked(api);
const place = { _id: '1', name: 'Semma', city: 'NYC', cuisine: 'Indian', rating: null, notes: '' };

function open() {
  render(<AuthProvider><MemoryRouter initialEntries={['/me']}><Routes>
    <Route path="/me" element={<Profile />} />
    <Route path="/friends" element={<People />} />
  </Routes></MemoryRouter></AuthProvider>);
}

beforeEach(() => {
  vi.resetAllMocks();
  setSession({ username: 'amy', accessToken: 'a', refreshToken: 'r' });
  service.getFollowers.mockResolvedValue(['jo']);
  service.getFollowing.mockResolvedValue(['milo']);
  service.listRestaurants.mockResolvedValue([]);
  service.getRankings.mockResolvedValue([]);
});

it('shows the signed-in account and switches between distinct follower lists', async () => {
  open();
  expect(await screen.findByText('Rank your first place')).toHaveAttribute('href', '/search');
  expect(screen.queryByText(/View all/)).toBeNull();
  await userEvent.click(screen.getByText('Followers'));
  await screen.findByText('@jo');
  await userEvent.click(screen.getByText('Following'));
  await screen.findByText('@milo');
  expect(screen.queryByText('@jo')).toBeNull();
});

it('keeps saved places out of the ranked photos, even when a social read fails', async () => {
  service.getFollowing.mockRejectedValueOnce(new Error('Offline'));
  service.listRestaurants.mockResolvedValue([place, { ...place, _id: '2', name: 'Nami', status: 'want_to_try' }]);
  service.getRankings.mockResolvedValue([{ restaurant_id: '1', bucket: 'liked', ranked_at: '2026-01-01', score: 8 }]);
  open();
  expect((await screen.findByText('Semma')).closest('a')).toHaveAttribute('href', '/saved/1');
  expect(screen.queryByText('Nami')).toBeNull();
  expect(screen.getByText('Want to try')).toHaveTextContent('Want to try 1');
  const retry = screen.getByRole('button', { name: 'Retry' });
  expect(retry.closest('a')).toBeNull();
  await userEvent.click(retry);
  await screen.findByText('Following');
});

it('accepts an exact handle, detects duplicate follows and offers undo', async () => {
  open();
  await userEvent.click(await screen.findByText('Following'));
  await userEvent.type(await screen.findByLabelText('Username to follow'), '@milo');
  await userEvent.click(screen.getByRole('button', { name: 'Follow' }));
  expect(screen.getByRole('alert')).toHaveTextContent('You already follow @milo.');
  expect(service.follow).not.toHaveBeenCalled();
  await userEvent.click(screen.getByRole('button', { name: 'Unfollow milo' }));
  expect(service.unfollow).toHaveBeenCalledWith('milo');
  await userEvent.click(await screen.findByRole('button', { name: 'Undo' }));
  expect(service.follow).toHaveBeenCalledWith('milo');
  expect(await screen.findByText('@milo')).toBeVisible();
});

it('retains the account destinations when ranking data fails', async () => {
  service.getRankings.mockRejectedValueOnce(new Error('Offline'));
  open();
  await screen.findByText('Offline');
  expect(screen.getByText('Your taste')).toHaveAttribute('href', '/me/taste');
  expect(screen.getByText('Your year')).toHaveAttribute('href', '/wrapped');
  expect(screen.getByText('Want to try')).toHaveAttribute('href', '/want');
});
