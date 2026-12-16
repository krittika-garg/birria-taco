import userEvent from '@testing-library/user-event';
import { act, render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';
import { setSession } from '../../api/client';
import { AuthProvider } from '../../auth/AuthContext';
import { Album } from './Album';
import { MealAlbumLink } from './MealAlbumLink';
import { getPost, getPosts, type DevicePost } from './postStore';
import { getRankings, getVenue, listRestaurants } from '../../api/endpoints';

vi.mock('./postStore');
vi.mock('../../api/endpoints');

const visit: DevicePost = { id: 'v1', fromMeal: 'm1', name: 'Cafe', venue: 'branch2', saved: 's2', date: '2026-01-08',
  caption: 'Great coffee', companions: '@june', dishes: [], photos: [], comments: ['Private reply'], private: false };

function open(path = '/album/v1', alias?: string) {
  render(<AuthProvider><MemoryRouter initialEntries={[path]}><Routes>
    <Route path="/album/:id" element={<Album />} />
    <Route path="/groups/m1" element={<MealAlbumLink meal="m1" alias={alias}>Log this meal</MealAlbumLink>} />
  </Routes></MemoryRouter></AuthProvider>);
}

beforeEach(() => {
  vi.resetAllMocks();
  setSession({ username: 'sam', accessToken: 'token', refreshToken: 'token' });
  vi.mocked(getRankings).mockResolvedValue([]);
  vi.mocked(listRestaurants).mockResolvedValue([{ _id: 's2', name: 'Cafe', city: 'New York', status: 'visited', cuisine: '', rating: null, notes: '' }]);
  vi.mocked(getVenue).mockRejectedValue(new Error('offline'));
});

it('finds the logged meal, skipping newer visits at the same restaurant', async () => {
  vi.mocked(getPosts).mockResolvedValue([{ ...visit, id: 'v2', fromMeal: 'm2' }, visit]);
  open('/groups/m1');
  expect(await screen.findByRole('link', { name: 'View recap' })).toHaveAttribute('href', '/album/v1');
  expect(getPosts).toHaveBeenCalledWith('sam');
  expect(screen.queryByText('Log this meal')).toBeNull();
});

it('uses exact venue and personal saved IDs even when the address is offline', async () => {
  vi.mocked(getPost).mockResolvedValue(visit);
  open();
  expect(await screen.findByText('Cafe')).toHaveAttribute('href', '/venue/branch2');
  expect(screen.getByText('Plan again')).toHaveAttribute('href', '/groups?plan=1&name=Cafe&venue=branch2&saved=s2');
  expect(screen.getByText('View meal')).toHaveAttribute('href', '/groups/m1');
  expect(await screen.findByText('Rank it')).toHaveAttribute('href', '/rank?id=s2');
  expect(screen.queryByText('Private reply')).toBeNull();
  expect(screen.getByText('Make a card')).toBeVisible();
});

it('omits sharing from private visits', async () => {
  vi.mocked(getPost).mockResolvedValue({ ...visit, private: true });
  open();
  expect(await screen.findByText('Private visit on this device')).toBeVisible();
  expect(screen.queryByLabelText('Share place Cafe')).toBeNull();
  expect(screen.queryByText('Make a card')).toBeNull();
});

it('leaves no editing or sharing controls on a missing visit', async () => {
  vi.mocked(getPost).mockResolvedValue(undefined);
  open();
  expect(await screen.findByText('Visit unavailable on this device.')).toBeVisible();
  expect(getPost).toHaveBeenCalledWith('sam', 'v1');
  expect(screen.queryByLabelText('Edit visit')).toBeNull();
  expect(screen.queryByText('Plan again')).toBeNull();
});

it('checks again before offering a second log after storage fails', async () => {
  vi.mocked(getPosts).mockRejectedValueOnce(Error('blocked')).mockResolvedValue([visit]);
  open('/groups/m1');
  expect(await screen.findByRole('alert')).toHaveTextContent('Couldn’t check');
  expect(screen.queryByText('Log this meal')).toBeNull();
  await userEvent.click(screen.getByRole('button', { name: 'Retry' }));
  expect(await screen.findByRole('link', { name: 'View recap' })).toHaveAttribute('href', '/album/v1');
});

it('retains a pre-join dinner under its promoted meal ID', async () => {
  vi.mocked(getPosts).mockResolvedValue([{ ...visit, fromMeal: 'invite-old' }]);
  open('/groups/m1', 'invite-old');
  expect(await screen.findByRole('link', { name: 'View recap' })).toHaveAttribute('href', '/album/v1');
  expect(screen.queryByText('Log this meal')).toBeNull();
});

it('keeps the album usable when the restaurant has already been ranked', async () => {
  vi.mocked(getPost).mockResolvedValue(visit);
  vi.mocked(getRankings).mockResolvedValue([{ restaurant_id: 's2', bucket: 'liked', score: 8, ranked_at: visit.date }]);
  // The meal link renders before the nested eligibility request has settled.
  await act(async () => { open(); });
  expect(screen.getByText('View meal')).toBeVisible();
  expect(getRankings).toHaveBeenCalledTimes(1);
  expect(screen.queryByText('Rank it')).toBeNull();
});
