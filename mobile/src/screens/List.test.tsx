import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as endpoints from '../api/endpoints';
import type { Venue } from '../api/endpoints';
import { List } from './List';

vi.mock('../api/endpoints');
const mocked = vi.mocked(endpoints);

const venue = (id: string, name: string, over: Partial<Venue> = {}): Venue => ({
  id,
  name,
  address: '12 Main St',
  cuisine: 'Mexican',
  location: { lat: 40.7, lon: -73.9 },
  neighborhood: { name: 'Bushwick', borough: 'Brooklyn', code: 'BK77' },
  distanceKm: null,
  ...over,
});

const getCurrentPosition = vi.fn();
const query = vi.fn();

function stubLocation(permission: 'granted' | 'prompt') {
  Object.defineProperty(window, 'isSecureContext', { value: true, configurable: true });
  Object.defineProperty(navigator, 'geolocation', { value: { getCurrentPosition }, configurable: true });
  Object.defineProperty(navigator, 'permissions', { value: { query }, configurable: true });
  query.mockResolvedValue({ state: permission });
  getCurrentPosition.mockImplementation((ok: (p: { coords: { latitude: number; longitude: number } }) => void) =>
    ok({ coords: { latitude: 40.71, longitude: -73.95 } }),
  );
}

let user: ReturnType<typeof userEvent.setup>;

beforeEach(() => {
  vi.resetAllMocks();
  vi.useFakeTimers({ shouldAdvanceTime: true });
  user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
  mocked.listRestaurants.mockResolvedValue([]);
  mocked.getRankings.mockResolvedValue([]);
  mocked.searchVenues.mockResolvedValue([]);
  mocked.addRestaurant.mockResolvedValue({ _id: 'r1', name: 'x', city: 'New York', cuisine: '', notes: '', rating: null });
  stubLocation('prompt');
});

afterEach(() => {
  vi.useRealTimers();
  Object.defineProperty(navigator, 'geolocation', { value: undefined, configurable: true });
  Object.defineProperty(navigator, 'permissions', { value: undefined, configurable: true });
});

async function openAdd() {
  render(<MemoryRouter><List /></MemoryRouter>);
  await screen.findByText('Add the last place you ate at, then rank it.');
  await user.click(screen.getByRole('button', { name: 'Add a place' }));
}

const box = () => screen.getByLabelText('Find the place');
const wait = (ms: number) => act(async () => { vi.advanceTimersByTime(ms); });

describe('List: add a place', () => {
  it('waits for two characters and 250 ms before searching', async () => {
    await openAdd();
    await user.type(box(), 'b');
    await wait(300);
    expect(mocked.searchVenues).not.toHaveBeenCalled();
    await user.type(box(), 'ir');
    expect(mocked.searchVenues).not.toHaveBeenCalled();
    await wait(250);
    expect(mocked.searchVenues).toHaveBeenCalledTimes(1);
    expect(mocked.searchVenues).toHaveBeenCalledWith({ q: 'bir', near: undefined, limit: 8 });
  });

  it('passes the location when permission was already granted', async () => {
    stubLocation('granted');
    await openAdd();
    await user.type(box(), 'bi');
    await wait(250);
    expect(mocked.searchVenues).toHaveBeenLastCalledWith({ q: 'bi', near: { lat: 40.71, lon: -73.95 }, limit: 8 });
  });

  it('never prompts for location and searches without it otherwise', async () => {
    await openAdd();
    await user.type(box(), 'bi');
    await wait(250);
    expect(getCurrentPosition).not.toHaveBeenCalled();
    expect(mocked.searchVenues).toHaveBeenCalledWith({ q: 'bi', near: undefined, limit: 8 });
  });

  it('ignores a stale response', async () => {
    let resolveOld: (v: Venue[]) => void = () => undefined;
    mocked.searchVenues
      .mockImplementationOnce(() => new Promise((resolve) => { resolveOld = resolve; }))
      .mockResolvedValueOnce([venue('v2', 'Birria Corner')]);
    await openAdd();
    await user.type(box(), 'bi');
    await wait(250);
    await user.type(box(), 'r');
    await wait(250);
    expect(await screen.findByText('Birria Corner')).toBeInTheDocument();
    await act(async () => resolveOld([venue('v1', 'Big Old Diner')]));
    expect(screen.queryByText('Big Old Diner')).toBeNull();
    expect(screen.getByText('Birria Corner')).toBeInTheDocument();
  });

  it('shows results and saves a picked venue by id', async () => {
    mocked.searchVenues.mockResolvedValue([venue('v1', 'Birria Corner', { distanceKm: 1.234, cuisine: null })]);
    await openAdd();
    await user.type(box(), 'birria');
    await wait(250);
    const result = await screen.findByRole('button', { name: /Birria Corner/ });
    expect(result).toHaveTextContent('Bushwick · 1.2 km');
    await user.click(result);
    const picked = screen.getByRole('group', { name: 'Picked place' });
    expect(picked).toHaveTextContent('12 Main St');
    expect(picked).toHaveTextContent('Cuisine unknown · Bushwick');
    await user.click(screen.getByRole('radio', { name: 'Want to try' }));
    await user.click(screen.getByRole('button', { name: 'Save' }));
    expect(mocked.addRestaurant).toHaveBeenCalledWith({
      name: 'Birria Corner',
      city: 'New York',
      status: 'want_to_try',
      venueId: 'v1',
    });
  });

  it('goes back to the search from a picked venue', async () => {
    mocked.searchVenues.mockResolvedValue([venue('v1', 'Birria Corner')]);
    await openAdd();
    await user.type(box(), 'birria');
    await wait(250);
    await user.click(await screen.findByRole('button', { name: /Birria Corner/ }));
    await user.click(screen.getByRole('button', { name: 'Change' }));
    expect(box()).toBeInTheDocument();
  });

  it('says when nothing matches and offers the manual path', async () => {
    await openAdd();
    await user.type(box(), 'zzz');
    await wait(250);
    expect(await screen.findByText('No matches.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Can’t find it? Add manually' }));
    expect(screen.getByLabelText('Name')).toHaveValue('zzz');
    await user.clear(screen.getByLabelText('Name'));
    await user.type(screen.getByLabelText('Name'), 'Corner Spot');
    await user.type(screen.getByLabelText('Cuisine'), 'Thai');
    await user.click(screen.getByRole('button', { name: 'Save' }));
    expect(mocked.addRestaurant).toHaveBeenCalledWith({
      name: 'Corner Spot',
      city: 'New York',
      cuisine: 'Thai',
      status: 'visited',
    });
  });

  it('shows a search error', async () => {
    mocked.searchVenues.mockRejectedValue(new Error('Search is down'));
    await openAdd();
    await user.type(box(), 'bi');
    await wait(250);
    expect(await screen.findByRole('alert')).toHaveTextContent('Search is down');
  });

  it('shows Searching… while waiting', async () => {
    mocked.searchVenues.mockReturnValue(new Promise(() => undefined));
    await openAdd();
    await user.type(box(), 'bi');
    expect(screen.getByText('Searching…')).toBeInTheDocument();
  });
});
