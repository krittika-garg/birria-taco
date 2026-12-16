import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import * as api from '../../api/endpoints';
import { setSession } from '../../api/client';
import { AuthProvider } from '../../auth/AuthContext';
import { blend, discover } from './discovery';
import { Feed } from './Feed';
import { day, tonight } from './tonightStore';
import { Tonight } from './Tonight';

vi.mock('../../api/endpoints');
const alex = { user: 'alex', restaurantId: 'saved', bucket: 'liked', rankedAt: '2026-12-01T10:00:00Z' } as const;
const area = { name: 'Tribeca', borough: 'Manhattan', code: 'test', residential: true, center: { lat: 40, lon: -74 } } as const;
const place = { name: 'Cafe', address: '123 Example', id: 'public', location: area.center, neighborhood: area, cuisine: 'Mexican', distanceKm: null };
const pick = { venue: place, reason: '', evidence: '' };

beforeEach(() => {
  vi.resetAllMocks();
  localStorage.clear();
  setSession({ username: 'jules', accessToken: 'a', refreshToken: 'r' });
  vi.mocked(api.getFeed).mockResolvedValue([]);
  vi.mocked(api.getRankings).mockResolvedValue([]);
  vi.mocked(api.listRestaurants).mockResolvedValue([]);
  vi.mocked(api.getTasteProfile).mockResolvedValue({ cuisines: [], mean: null, ranked: 0, quiz: null, overrides: {}, restrictions: { diet: [], allergies: [] } });
});

it('rotates authors, retains exact ranking provenance and never merges branches by name', () => {
  const second = { ...alex, restaurantId: 'repeat' };
  const taylor = { ...alex, restaurantId: 'other', user: 'taylor' };
  const another = { ...pick, venue: { ...place, id: 'different', address: 'Elsewhere' } };
  expect(blend([alex, second, taylor], [pick, another], { saved: 'a', repeat: 'a', other: 'public' }))
    .toEqual([alex, another, taylor]);
  expect(blend([alex, second], [pick], {})).toEqual([alex, second, pick]);
});

it('does not guess location and only widens an empty area to eligible places within three miles', async () => {
  expect(await discover('jules')).toEqual([]);
  expect(api.searchVenues).not.toHaveBeenCalled();
  localStorage.setItem('scooch.picks.jules', JSON.stringify([{ kind: 'hide', id: 'excluded', name: 'X', detail: '' }]));
  vi.mocked(api.searchVenues).mockResolvedValueOnce([]).mockResolvedValueOnce([
    { ...place, id: 'excluded', distanceKm: 1 }, { ...place, id: 'far', distanceKm: 6 }, { ...place, distanceKm: 3 },
  ]);
  expect((await discover('jules', area)).map(p => p.venue.id)).toEqual(['public']);
  expect(api.searchVenues).toHaveBeenLastCalledWith({ near: area.center, limit: 50 });
});

it('opens a cold-start catalog branch and saves only after a deliberate tap', async () => {
  vi.mocked(api.listNeighborhoods).mockResolvedValue([area]);
  vi.mocked(api.searchVenues).mockResolvedValue([{ ...place, neighborhood: { ...area, name: 'North-South' } }]);
  vi.mocked(api.addRestaurant).mockRejectedValueOnce(new Error('offline')).mockResolvedValue({ _id: 'mine', name: place.name, city: 'NYC', cuisine: '', rating: null, notes: '' });
  render(<AuthProvider><MemoryRouter initialEntries={['/feed']}><Feed /></MemoryRouter></AuthProvider>);
  await userEvent.type(await screen.findByLabelText('Find a neighborhood'), 'trib');
  await userEvent.click(await screen.findByText('Manhattan'));
  expect(await screen.findByLabelText('Plan a meal at Cafe')).toHaveAttribute('href', '/groups?plan=1&name=Cafe&venue=public');
  expect(api.addRestaurant).not.toHaveBeenCalled();
  await userEvent.click(screen.getByLabelText('Save Cafe to Want to try'));
  expect(await screen.findByRole('alert')).toHaveTextContent('Couldn’t save');
  expect(screen.getByText(place.address)).toBeVisible();
  expect(screen.queryByText('North-South')).toBeNull();
  await userEvent.click(screen.getByLabelText('Retry saving Cafe to Want to try'));
  expect(await screen.findByRole('link', { name: 'In your lists' })).toHaveAttribute('href', '/saved/mine');
  expect(screen.queryByRole('alert')).toBeNull();
  expect(api.addRestaurant).toHaveBeenCalledWith(expect.objectContaining({ venueId: place.id, status: 'want_to_try' }));
  await userEvent.click(screen.getByText('Following'));
  expect(await screen.findByText('No rankings yet')).toBeVisible();
  expect(screen.queryByText('Cafe')).toBeNull();
});

it('stores only a confirmed public branch and expires the local idea without contacting anyone', async () => {
  vi.mocked(api.getVenue).mockResolvedValue(place);
  render(<AuthProvider><MemoryRouter initialEntries={[{ pathname: '/tonight', state: { name: 'Cafe', venue: 'public' } }]}><Tonight /></MemoryRouter></AuthProvider>);
  const field = await screen.findByLabelText('Question');
  await userEvent.type(field, 'Pizza?');
  expect(tonight('jules')).toBeUndefined();
  await userEvent.click(screen.getByText('Keep for 24 hours'));
  expect(tonight('other')).toBeUndefined();
  expect(tonight('jules')).toMatchObject({ question: 'Pizza?', id: 'public', address: place.address });
  expect(screen.getByText('Plan a meal')).toHaveAttribute('href', '/groups?plan=1&name=Cafe&venue=public');
  const clock = vi.spyOn(Date, 'now').mockReturnValue(Date.now() + day + 1);
  try {
    act(() => document.dispatchEvent(new Event('visibilitychange')));
    expect(tonight('jules')).toBeUndefined();
    expect(screen.queryByText('Pizza?')).toBeNull();
  } finally { clock.mockRestore(); }
});

it('refuses a mismatched name even if the browser history state includes a venue ID', async () => {
  vi.mocked(api.getVenue).mockResolvedValue(place);
  render(<AuthProvider><MemoryRouter initialEntries={[{ pathname: '/tonight', state: { name: 'Other', venue: 'public' } }]}><Tonight /></MemoryRouter></AuthProvider>);
  expect(await screen.findByLabelText('Find a restaurant')).toHaveValue('Other');
  expect(screen.queryByText('Keep for 24 hours')).toBeNull();
});
