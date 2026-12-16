import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import { AppRoutes } from '../../App';
import { setSession } from '../../api/client';
import { AuthProvider } from '../../auth/AuthContext';
import './LiveBoard';

// Load the lazy screens up front, so no test's wait includes a cold import. Opening
// one inside act also skips React's 300 ms minimum for a loading fallback.
import.meta.glob('../views/*.tsx', { eager: true });

const place = {
  _id: 'r2', venue_id: 'v2', name: 'Cafe', city: 'New York', notes: 'Window seat',
  cuisine: 'French', rating: null, status: 'want_to_try', location: { type: 'Point', coordinates: [-74, 41] },
};

function open(path: string, routes: Record<string, unknown>) {
  setSession({ username: 'sam', accessToken: 'access', refreshToken: 'refresh' });
  const fetch = vi.fn(async (url: string, init: RequestInit) => {
    const result = routes[init.method + ' ' + url.replace(/^\/api/, '')];
    return result instanceof Response ? result : Response.json(result ?? { Message: 'Unexpected request' },
      { status: result ? 200 : 500 });
  });
  vi.stubGlobal('fetch', fetch);
  render(<AuthProvider><MemoryRouter basename="/scooch/live" initialEntries={['/scooch/live' + path]}>
    <AppRoutes live />
  </MemoryRouter></AuthProvider>);
  return fetch;
}

afterEach(() => vi.unstubAllGlobals());

it('filters after joining ranks, including unlinked rows', async () => {
  await act(async () => {
    open('/list', {
      'GET /restaurants': { restaurants: [place, { ...place, _id: 'r1', name: 'Soup', venue_id: null, status: 'visited' }] },
      'GET /rankings': { rankings: [{ restaurant_id: 'other' }, { restaurant_id: 'r1' }] },
    });
  });
  await screen.findByText('Soup');
  await act(() => userEvent.click(screen.getByText('Search your lists')));
  await userEvent.type(await screen.findByLabelText('Search your lists'), 'soup');
  await screen.findByText('Soup');
  expect(screen.getByLabelText('Ranked 2')).toBeVisible();
  expect(screen.queryByText('Cafe')).toBeNull();
  expect(screen.getByText('Soup').closest('a')).toHaveAttribute('href', '/scooch/live/saved/r1');
});

it('opens a saved place, preserves its link and notes and answers a comparison', async () => {
  const visited = { ...place, status: 'visited' };
  const fetch = open('/saved/r2', {
    'GET /restaurants/r2': { restaurant: place },
    'GET /rankings': { rankings: [] },
    'GET /predicted-score?restaurant_id=r2': { name: 'Cafe', prediction: { score: null, method: 'none' } },
    'PUT /restaurants/r2': { restaurant: visited },
    'GET /restaurants': { restaurants: [visited] },
    'POST /rank-sessions': { done: false, session_id: 's1', compare: { _id: 'r1', name: 'Deli' } },
    'POST /rank-sessions/s1/answer': { done: true, position: 1 },
  });
  const user = userEvent.setup();
  await user.click(await screen.findByText('Mark visited & rank'));
  const put = fetch.mock.calls.find(([, init]) => init.method === 'PUT')!;
  expect(JSON.parse(String(put[1].body))).toMatchObject({
    venue_id: 'v2', lat: 41, lon: -74, status: 'visited', notes: 'Window seat',
  });
  await user.click(await screen.findByText('Would go back'));
  await user.click(screen.getByText('Next'));
  await user.click(await screen.findByText('Deli'));
  expect(await screen.findByText('Cafe lands at #2')).toBeVisible();
  expect(fetch).toHaveBeenCalledWith('/api/rank-sessions/s1/answer', expect.objectContaining({
    body: JSON.stringify({ answer: 'worse' }),
  }));
});

it('retries a failed feed without fixtures, loading only visible details on demand', async () => {
  const routes = {
    'GET /feed': Response.json({ Message: 'Offline' }, { status: 503 }),
    'GET /users/alex/similarity': { similarity: { method: 'tau', score: 0.5, overlap: 5 } },
    'GET /predicted-score?restaurant_id=x': { name: 'Deli', prediction: { score: 8, method: 'neighbors' } },
  };
  const fetch = open('/following', routes);
  expect(await screen.findByRole('alert')).toHaveTextContent('Offline');
  routes['GET /feed'] = Response.json({ feed: [
    { user: 'alex', restaurant_id: 'x', ranked_at: '2026-12-01T12:00:00Z', bucket: 'liked' },
  ] });
  await userEvent.click(screen.getByText('Retry'));
  await screen.findByText('@alex');
  expect(await screen.findByText('Deli')).toBeVisible();
  expect(fetch).toHaveBeenCalledTimes(3);
  await userEvent.click(screen.getByText('Taste match'));
  expect(await screen.findByText(/5 shared places/)).toBeVisible();
  expect(screen.getByText(/8.0\/10/)).toBeVisible();
  expect(fetch).toHaveBeenCalledTimes(4);
});

it('shows only genuine following activity on a new account', async () => {
  const fetch = open('/feed', { 'GET /feed': { feed: [] } });
  expect(await screen.findByText('No rankings yet')).toBeVisible();
  expect(screen.queryByText(/Maya|Friday birria/)).toBeNull();
  expect(screen.getByText('Find friends')).toHaveAttribute('href', '/scooch/live/friends');
  expect(fetch).toHaveBeenCalledTimes(1);
});

it('keeps links inside the authenticated app, including SVG seats', async () => {
  const fetch = open('/Crew', {});
  await screen.findAllByRole('link');
  const links = [...document.querySelectorAll('a[data-go]')];
  expect(links.some(a => a instanceof SVGElement)).toBe(true);
  for (const link of links) {
    expect(link.getAttribute('href')).toMatch(/^\/scooch\/live\//);
  }
  expect(fetch).not.toHaveBeenCalled();
});

it.each([null, { source_url: 'https://cafe.test', checked_on: '2026-01-01', items: [
  { section: 'Sides', name: 'Toast', price_cents: 350 }, { section: 'Drinks', name: 'Tea' },
] }])('reads an optional menu without guessing prices (%j)', async menu => {
  const fetch = open('/venue/v1', {
    'GET /venues/v1': { venue: { ...place, _id: 'v1', address: 'NYC', neighborhood: null } },
    'GET /restaurants': { restaurants: [] },
    'GET /venues/v1/menu': { menu },
  });
  await screen.findByText('Save to Want to try');
  await vi.waitFor(() => expect(screen.queryByRole('status')).toBeNull());
  expect(screen.queryAllByText('Menu highlights')).toHaveLength(menu ? 1 : 0);
  if (menu) {
    expect(screen.getByRole('link', { name: 'View menu' })).toHaveAttribute('href', menu.source_url);
    expect(screen.queryByText(/2026-01-01/)).toBeNull();
    expect(screen.getByText('Tea')).toBeVisible();
    expect(screen.getAllByText(/^\$/).map(el => el.textContent)).toEqual(['$3.50']);
  }
  expect(fetch.mock.calls.every(([, init]) => init.method === 'GET')).toBe(true);
});

it.each([
  ['Main', 'Feed'], ['FeedFollowing', 'Feed'], ['Meals', 'Meals'], ['Plan', 'Meals'],
  ['Lists', 'Lists'], ['ListsWant', 'Lists'], ['Profile', 'You'], ['FindFriends', 'You'],
])('opens the live tab for the old /%s design link', async (alias, label) => {
  const fetch = open('/' + alias, {
    'GET /restaurants': { restaurants: [] }, 'GET /rankings': { rankings: [] },
    'GET /users/sam/following': { following: [] }, 'GET /users/sam/followers': { followers: [] },
    'GET /groups': { groups: [] }, 'GET /feed': { feed: [] },
  });
  await screen.findByRole('navigation', { name: 'Main' }, { timeout: 4000 });
  expect(document.querySelectorAll('.cr-tabbar')).toHaveLength(1);
  expect(document.querySelector('.cr-tab[aria-current]')).toHaveAccessibleName(label);
  expect(fetch).toHaveBeenCalled();
  expect(fetch.mock.calls.every(([, init]) => init.method === 'GET')).toBe(true);
});

it.each(['/list', '/me'])('reminds you of the taste quiz on %s until dismissed', async path => {
  const profile = { cuisines: [], mean: null, ranked: 0, quiz: null, overrides: {}, restrictions: { diet: [], allergies: [] } };
  open(path, {
    'GET /taste-profile': { profile },
    'GET /restaurants': { restaurants: [] },
    'GET /rankings': { rankings: [] },
    'GET /users/sam/following': { following: [] },
    'GET /users/sam/followers': { followers: [] },
  });
  expect(await screen.findByText('Take the quiz')).toHaveAttribute('href', '/scooch/live/onboarding');
  await userEvent.click(screen.getByText('Dismiss'));
  expect(screen.queryByText('Finish your taste quiz')).toBeNull();
});
