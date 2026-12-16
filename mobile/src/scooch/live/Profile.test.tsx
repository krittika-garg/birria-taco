import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';
import { ApiError, setSession } from '../../api/client';
import * as api from '../../api/endpoints';
import { AuthProvider } from '../../auth/AuthContext';
import { People, PeoplePicker } from './People';
import { Profile, Settings } from './Profile';
import { Privacy } from './Privacy';
import * as visits from './postStore';

vi.mock('../../api/endpoints');
const service = vi.mocked(api);
const place = { _id: '1', name: 'Semma', city: 'NYC', cuisine: 'Indian', rating: null, notes: '' };

function open(path = '/me') {
  render(<AuthProvider><MemoryRouter initialEntries={[path]}><Routes>
    <Route path="/me" element={<Profile />} />
    <Route path="/friends" element={<People />} />
    <Route path="/settings" element={<Settings />} />
    <Route path="/privacy" element={<Privacy />} />
  </Routes></MemoryRouter></AuthProvider>);
}

beforeEach(() => {
  vi.resetAllMocks();
  setSession({ username: 'amy', accessToken: 'a', refreshToken: 'r' });
  service.getTasteProfile.mockRejectedValue(new Error('Offline'));
  service.getFollowers.mockResolvedValue(['jo']);
  service.getFollowing.mockResolvedValue(['milo']);
  service.listRestaurants.mockResolvedValue([]);
  service.getRankings.mockResolvedValue([]);
  service.getSimilarity.mockResolvedValue({ method: 'none', score: 0, overlap: 0 });
  service.getFeed.mockResolvedValue([]);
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
  expect(screen.queryByRole('button', { name: 'Follow' })).toBeNull();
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

it('shows real similarity only for follows, explains indirect suggestions and filters them inline', async () => {
  service.getFollowing.mockImplementation(async n => n === 'amy' ? ['milo'] : ['amy', 'tony']);
  service.getSimilarity.mockResolvedValue({ method: 'tau', score: 0.32, overlap: 5 });
  open('/friends');
  await screen.findByText('5 places in common');
  expect(await screen.findByText('Followed by @milo')).toBeVisible();
  expect(service.getSimilarity).toHaveBeenCalledTimes(1);
  await userEvent.type(screen.getByLabelText('Username to follow'), 'to');
  expect(screen.queryByText('@milo')).toBeNull();
  expect(screen.getByText('@tony')).toBeVisible();
  await userEvent.click(screen.getByLabelText('Dismiss tony'));
  expect(screen.queryByText('@tony')).toBeNull();
  expect(service.follow).not.toHaveBeenCalled();
});

it('opens a referral without following, retries a failed follow and lets the organizer plan privately', async () => {
  service.follow.mockRejectedValueOnce(new Error('offline'));
  open('/friends?user=tony');
  const follow = await screen.findByRole('button', { name: 'Follow' });
  expect(service.follow).not.toHaveBeenCalled();
  expect(service.getSimilarity).not.toHaveBeenCalled();
  await userEvent.click(follow);
  expect(await screen.findByRole('alert')).toHaveTextContent('Try again');
  await userEvent.click(follow);
  expect(await screen.findByText('Not enough shared rankings yet')).toBeVisible();
  expect(screen.getByRole('link', { name: 'Plan a meal with @tony' })).toHaveAttribute('href', '/groups?plan=1&guest=tony');
  expect(service.follow).toHaveBeenCalledTimes(2);
});

it('does not post on expired or self links and allows recovery', async () => {
  service.getFollowing.mockRejectedValueOnce(new ApiError(404, 'unknown')).mockRejectedValue(new ApiError(404, 'unknown'));
  open('/friends?user=gone');
  await screen.findByRole('button', { name: 'Retry' });
  service.getFollowing.mockResolvedValueOnce([]);
  await userEvent.click(screen.getByText('Retry'));
  expect(await screen.findByText('No account found for @gone')).toBeVisible();
  await userEvent.click(screen.getByText('Find friends'));
  await userEvent.type(screen.getByLabelText('Username to follow'), '@amy');
  expect(screen.getByText('This is your account.')).toBeVisible();
  expect(service.follow).not.toHaveBeenCalled();
});

it('keeps the private picker independent of follows and includes a verified guest by exact handle', async () => {
  const change = vi.fn();
  render(<AuthProvider><PeoplePicker selected={['maya']} onChange={change} /></AuthProvider>);
  const checked = await screen.findByLabelText('@maya');
  expect(checked).toBeChecked();
  await userEvent.click(checked);
  expect(change).toHaveBeenCalledWith([]);
  await userEvent.type(screen.getByLabelText('Find a guest'), '@tony');
  await userEvent.click(await screen.findByLabelText('@tony'));
  expect(change).toHaveBeenCalledWith(['maya', 'tony']);
  expect(service.follow).not.toHaveBeenCalled();
});

it('rejects affinity guesses, follows a public connection and keeps private rows out of the ranking links', async () => {
  service.getFollowing.mockImplementation(async n => n === 'amy' ? ['milo'] : ['amy', 'maya']);
  service.getSimilarity.mockRejectedValue(new Error('No match data'));
  service.getFeed.mockResolvedValue([{ user: 'milo', restaurantId: 'private123', rankedAt: '2026-11-02', bucket: 'liked' }]);
  service.getPrediction.mockResolvedValue({ name: 'Taï & Co', score: null, method: 'none' });
  open('/friends');
  await screen.findByText('Plan with friends');
  expect(screen.queryByText('Similar tastes')).toBeNull();
  await userEvent.click(screen.getByText('@milo'));
  expect((await screen.findByText('Taï & Co')).closest('a')).toHaveAttribute('href', '/search?q=Ta%C3%AF%20%26%20Co');
  expect(screen.getByRole('link', { name: 'Plan at Taï & Co with @milo' })).toHaveAttribute('href', '/groups?plan=1&name=Ta%C3%AF+%26+Co');
  expect(service.getRestaurant).not.toHaveBeenCalled();
  expect((await screen.findByText('@maya')).closest('a')).toHaveAttribute('href', '/friends?user=maya');
});

it('keeps the handle through a transient lookup failure and clears without losing keyboard focus', async () => {
  service.getFollowing.mockResolvedValueOnce([]).mockRejectedValueOnce(new Error('offline')).mockResolvedValue([]);
  open('/friends');
  const input = await screen.findByLabelText('Username to follow');
  await userEvent.type(input, 'tony');
  await userEvent.click(await screen.findByText('Retry'));
  await screen.findByText('@tony');
  await userEvent.click(screen.getByLabelText('Clear username'));
  expect(input).toHaveFocus();
  expect(input).toHaveValue('');
  expect(service.follow).not.toHaveBeenCalled();
});

it('reviews retained data without signing out or showing private captions', async () => {
  HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  service.getNoteCount.mockResolvedValue(0);
  service.getBadges.mockResolvedValue([]);
  const read = vi.spyOn(visits, 'getPosts').mockResolvedValue([{
    id: 'v', private: true, name: 'Semma', caption: 'Personal notes', date: '2026-12-15',
    companions: 'Guest', dishes: [], photos: [], comments: [],
  }]);
  try {
    open('/settings');
    await userEvent.click(screen.getByRole('button', { name: 'Sign out' }));
    await userEvent.click(screen.getByRole('link', { name: 'Review privacy' }));
    expect(read).not.toHaveBeenCalled();
    await userEvent.click(screen.getByText('Your visits'));
    const visit = (await screen.findByText('Semma')).closest('a');
    expect(visit).toHaveAttribute('href', '/album/v');
    expect(visit).toHaveTextContent('Private');
    expect(read).toHaveBeenCalledWith('amy');
    expect(screen.queryByText('Personal notes')).toBeNull();
    expect(service.logout).not.toHaveBeenCalled();
    await userEvent.click(screen.getByLabelText('Back'));
    expect(screen.getByRole('heading', { name: 'Privacy' })).toBeVisible();
    await userEvent.click(screen.getByLabelText('Back'));
    expect(screen.getByRole('heading', { name: 'Settings' })).toBeVisible();
  } finally { read.mockRestore(); }
});
