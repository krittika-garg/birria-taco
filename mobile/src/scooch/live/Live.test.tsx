import { guideLink } from './Guide';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import { AppRoutes } from '../../App';
import * as storage from './postStore';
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

afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); });

it('filters after joining ranks, including unlinked rows', async () => {
  await act(async () => {
    open('/list', {
      'GET /restaurants': { restaurants: [place, { ...place, _id: 'r1', name: 'Soup', venue_id: null, status: 'visited' }] },
      'GET /rankings': { rankings: [{ restaurant_id: 'other' }, { restaurant_id: 'r1' }] },
    });
  });
  await screen.findByText('Soup');
  await act(() => userEvent.click(screen.getByLabelText('Search your lists')));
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
  await user.click(await screen.findByText('Log a visit'));
  expect(fetch.mock.calls.some(([, init]) => init.method === 'PUT')).toBe(false);
  await user.click(within(screen.getByRole('dialog', { name: 'Save visit' })).getByText('Cancel'));
  await user.click(screen.getByText('Log a visit'));
  await user.click(screen.getByRole('button', { name: 'Save visit' }));
  const put = fetch.mock.calls.find(([, init]) => init.method === 'PUT')!;
  expect(JSON.parse(String(put[1].body))).toMatchObject({
    venue_id: 'v2', lat: 41, lon: -74, status: 'visited', notes: 'Window seat',
  });
  await user.click(await screen.findByText('Would go back'));
  await user.click(screen.getByText('Next'));
  await user.click(await screen.findByText('Deli'));
  expect(await screen.findByText('Cafe lands at #2')).toBeVisible();
  expect(screen.getByText('Write a post')).toHaveAttribute('href', '/scooch/live/post?name=Cafe&venue=v2&saved=r2&rank=2');
  expect(screen.getByText('Plan a meal')).toHaveAttribute('href', '/scooch/live/groups?plan=1&name=Cafe&venue=v2&saved=r2');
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
  expect(await screen.findByRole('alert')).toHaveTextContent('Couldn’t load friends’ rankings.');
  routes['GET /feed'] = Response.json({ feed: [
    { user: 'alex', restaurant_id: 'x', ranked_at: '2026-12-01T12:00:00Z', bucket: 'liked' },
  ] });
  await userEvent.click(screen.getByText('Retry'));
  await screen.findByText('@alex');
  expect(await screen.findByText('Deli')).toBeVisible();
  expect(fetch.mock.calls.map(([url]) => url)).toEqual([
    '/api/feed', '/api/feed', '/api/predicted-score?restaurant_id=x', '/api/users/alex/similarity',
  ]);
  expect(await screen.findByText(/5 shared places/)).toBeVisible();
  expect(screen.getByText(/8.0\/10/)).toBeVisible();
  expect(fetch).toHaveBeenCalledTimes(4);
});

it('shows only genuine following activity on a new account', async () => {
  const fetch = open('/feed', { 'GET /feed': { feed: [] } });
  expect(await screen.findByText('No rankings yet')).toBeVisible();
  expect(screen.queryByText(/Maya|Friday birria/)).toBeNull();
  expect(screen.getByText('Find friends')).toHaveAttribute('href', '/scooch/live/friends');
  expect(fetch.mock.calls.map(([url]) => url)).toEqual([
    '/api/feed', '/api/restaurants', '/api/rankings', '/api/taste-profile',
  ]);
});

it('keeps links inside the authenticated app, including SVG seats', async () => {
  // Load the lazy Crew module before timing link rendering on a cold runner.
  await import('../views/planning');
  const fetch = open('/Crew', {});
  await screen.findAllByRole('link', {}, { timeout: 3000 });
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
  await screen.findByRole('button', { name: 'Save to Want to try' });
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
  ['Main', 'Feed'], ['following', 'Feed'], ['FeedFollowing', 'Feed'], ['Meals', 'Meals'], ['Plan', 'Meals'],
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
  if (label === 'Feed') expect(document.querySelector('.feed-sections [aria-current]')).toHaveTextContent(alias === 'Main' ? 'For you' : 'Following');
  expect(fetch).toHaveBeenCalled();
  expect(fetch.mock.calls.every(([, init]) => init.method === 'GET')).toBe(true);
});

it.each(['/saved/r2', '/venue/v2'])('combines the catalog, private history and ranking on %s', async path => {
  const visited = { ...place, status: 'visited' };
  const dish = { id: '1', venue: 'v2', name: 'Cafe', date: '2026-04-01', dishes: ['Ravioli'], companions: 'Mia',
    caption: '', photos: [], comments: [], private: true };
  const posts = vi.spyOn(storage, 'getPosts').mockResolvedValue([
    { ...dish, venue: 'other', dishes: ['Unrelated'] }, dish, { ...dish, date: '2025-06-01', dishes: ['Older'] },
  ]);
  open(path, {
    'GET /restaurants': { restaurants: [visited] },
    'GET /restaurants/r2': { restaurant: visited },
    'GET /venues/v2': { venue: { ...place, _id: 'v2', address: '1 Main Street', neighborhood: null } },
    'GET /venues/v2/menu': { menu: { source_url: 'https://cafe.test', items: [{ section: 'Drinks', name: 'Tea' }] } },
    'GET /rankings': { rankings: [{ restaurant_id: 'r2', bucket: 'liked', score: 9 }] },
  });
  expect(await screen.findByText('Tea')).toBeVisible();
  expect(await screen.findByText('Ravioli')).toBeVisible();
  expect(posts).toHaveBeenCalledWith('sam');
  expect(screen.queryByText(/Unrelated|Older/)).toBeNull();
  expect(screen.getByText('Window seat')).toBeVisible();
  expect(screen.queryByRole('textbox')).toBeNull();
  expect(screen.queryByRole('button', { name: 'Remove from Lists' })).toBeNull();
  expect(screen.getByText('Write a post')).toHaveAttribute('href', '/scooch/live/post?name=Cafe&venue=v2&saved=r2&rank=1');
  expect(screen.getByRole('link', { name: 'Directions to 1 Main Street' })).toHaveAttribute('href', 'https://maps.apple.com/?daddr=41%2C-74');
});

it('keeps an unlinked save actionable without inventing a venue or a visit', async () => {
  open('/saved/r2', {
    'GET /restaurants/r2': { restaurant: { ...place, name: 'A & B', venue_id: null, location: null } },
    'GET /rankings': { rankings: [] },
    'GET /predicted-score?restaurant_id=r2': { prediction: { score: null, method: 'none' } },
  });
  expect(await screen.findByText('Plan a meal')).toHaveAttribute('href', '/scooch/live/groups?plan=1&name=A+%26+B&saved=r2');
  expect(screen.getByText('Log a visit')).toBeVisible();
  expect(screen.queryByText(/Write a post|Menu highlights/)).toBeNull();
  expect(screen.queryByRole('link', { name: /Directions/ })).toBeNull();
});

it('keeps the glass bar and returns focus to the restaurant after backing out', async () => {
  const user = userEvent.setup();
  const visited = { ...place, status: 'visited' };
  open('/list', {
    'GET /restaurants': { restaurants: [visited] },
    'GET /restaurants/r2': { restaurant: visited },
    'GET /venues/v2': { venue: { ...place, _id: 'v2' } },
    'GET /venues/v2/menu': { menu: null },
    'GET /rankings': { rankings: [] },
  });
  const bar = await screen.findByRole('navigation', { name: 'Main' });
  await user.click(await screen.findByText('Cafe'));
  await user.click(await screen.findByRole('button', { name: 'Back' }));
  const source = (await screen.findByText('Cafe')).closest('a');
  await vi.waitFor(() => expect(source).toHaveFocus());
  expect(screen.getByRole('navigation', { name: 'Main' })).toBe(bar);
});

it('keeps the filtered list accessible when no matches have coordinates', async () => {
  const fetch = open('/want?q=Cafe', {
    'GET /restaurants': { restaurants: [{ ...place, location: null }] },
    'GET /rankings': { rankings: [] },
  });
  await screen.findByText('Cafe');
  await userEvent.click(screen.getByLabelText('Show map'));
  await screen.findByText('No places with a location', {}, { timeout: 3000 });
  await userEvent.click(screen.getByLabelText('Show list'));
  await screen.findByText('Cafe');
  expect(screen.getByLabelText('Search your lists')).toHaveValue('Cafe');
  expect(fetch.mock.calls.every(([url]) => url.startsWith('/api/'))).toBe(true);
});

it('resumes the filtered Want to try list after a tab switch', async () => {
  open('/want?q=Cafe', {
    'GET /restaurants': { restaurants: [place] }, 'GET /rankings': { rankings: [] }, 'GET /feed': { feed: [] },
  });
  await screen.findByText('Cafe');
  await userEvent.click(screen.getByRole('link', { name: 'Feed' }));
  await screen.findByText('No rankings yet');
  await userEvent.click(screen.getByRole('link', { name: 'Lists' }));
  await screen.findByText('Cafe');
  expect(screen.getByLabelText('Search your lists')).toHaveValue('Cafe');
});

it('opens the right list after manually saving a place for later', async () => {
  const fetch = open('/search?q=Cafe', {
    'GET /restaurants': { restaurants: [place] },
    'GET /rankings': { rankings: [] },
    'GET /venues?q=Cafe': { venues: [] },
    'POST /restaurants': { restaurant: place },
  });
  const user = userEvent.setup();
  await user.click(await screen.findByText('Add a place manually'));
  const name = await screen.findByLabelText('Name');
  const city = screen.getByLabelText('City');
  const submit = screen.getByRole('button', { name: 'Save as a different place' });
  expect(screen.getByRole('link', { name: 'Open saved place' })).toHaveAttribute('href', '/scooch/live/saved/r2');
  expect(name).toHaveValue('Cafe');
  await user.clear(name);
  await user.type(name, '  ');
  expect(submit).toBeDisabled();
  await user.type(name, 'Cafe');
  await user.clear(city);
  expect(submit).toBeDisabled();
  await user.type(city, 'New York');
  expect(submit).toBeEnabled();
  await user.click(screen.getByLabelText('Want to try'));
  await user.click(submit);
  expect(await screen.findByRole('tab', { name: /Want to try/, selected: true })).toBeVisible();
  const save = fetch.mock.calls.find(([, request]) => request.method === 'POST')!;
  expect(JSON.parse(String(save[1].body))).toMatchObject({ name: 'Cafe', status: 'want_to_try' });
});

it('stays on the selected restaurant if a ranking cannot start', async () => {
  open('/rank?id=r2', {
    'GET /restaurants': { restaurants: [{ ...place, status: 'visited' }] },
    'GET /rankings': { rankings: [] },
    'POST /rank-sessions': Response.json({ Message: 'Unable to rank' }, { status: 503 }),
  });
  const user = userEvent.setup();
  await user.click(await screen.findByText('Would go back'));
  await user.click(screen.getByText('Next'));
  // The loading view also reports the failure. Check the recovered sheet.
  await waitFor(() => {
    expect(screen.getByText('How was it?')).toBeVisible();
    expect(screen.getByRole('radio', { name: 'Would go back' })).toBeChecked();
    expect(screen.getByRole('alert')).toBeVisible();
    expect(screen.getByText('Cafe')).toBeVisible();
  });
});

it('replaces the save action with one saved result and returns to the same search', async () => {
  const venue = { ...place, _id: 'v2', address: '1 Main Street', neighborhood: null };
  const user = userEvent.setup();
  open('/search?q=Cafe', {
    'GET /restaurants': { restaurants: [] },
    'GET /venues?q=Cafe': { venues: [venue] },
    'POST /restaurants': { restaurant: place },
    'GET /restaurants/r2': { restaurant: place },
    'GET /rankings': { rankings: [] },
    'GET /venues/v2': { venue },
    'GET /venues/v2/menu': { menu: null },
    'GET /predicted-score?restaurant_id=r2': { name: 'Cafe', prediction: { score: null, method: 'none' } },
  });
  await user.click(await screen.findByLabelText('Save Cafe to Want to try'));
  expect(screen.queryByLabelText('Save Cafe to Want to try')).toBeNull();
  const result = await screen.findByLabelText('View Cafe in Lists');
  expect(result).toHaveAttribute('href', '/scooch/live/saved/r2');
  expect(result).toHaveTextContent('Want to try');
  expect(screen.getByText('Cafe').closest('a')).toBe(result);
  await user.click(result);
  expect(await screen.findByText('Log a visit')).toBeVisible();
  expect(screen.getByRole('link', { name: 'Search' })).toHaveAttribute('aria-current', 'page');
  await user.click(screen.getByLabelText('Back'));
  expect(await screen.findByLabelText('Find the place')).toHaveValue('Cafe');
});

const customKey = 'scooch.collections.sam';
const libraryRoutes = {
  'GET /restaurants': { restaurants: [place, { ...place, _id: 'r1', name: 'Soup', cuisine: 'Thai', status: 'visited' }] },
  'GET /rankings': { rankings: [{ restaurant_id: 'r1' }] },
};
function customLists() {
  HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  HTMLDialogElement.prototype.close = function () { this.open = false; this.dispatchEvent(new Event('close')); };
  return open('/list?custom=all', libraryRoutes);
}

it('keeps text search inside each list while retaining the query when switching tabs', async () => {
  open('/list', libraryRoutes);
  const field = await screen.findByLabelText('Search your lists');
  await userEvent.type(field, 'french');
  expect(screen.queryByText('Cafe')).toBeNull();
  expect(screen.getByText('No matches')).toBeVisible();
  await userEvent.click(screen.getByRole('tab', { name: /Want to try/ }));
  expect(await screen.findByText('Cafe')).toBeVisible();
  expect(screen.queryByText('Soup')).toBeNull();
  await userEvent.click(screen.getByLabelText('Clear search'));
  expect(screen.getByRole('searchbox')).toHaveFocus();
  await userEvent.click(screen.getByRole('tab', { name: /Visited/ }));
  expect(screen.getByLabelText('Ranked 1')).toBeVisible();
});

it('organizes saved and visited places, plans with the actual ID and deletes only the custom list', async () => {
  const fetch = customLists();
  await userEvent.click(await screen.findByText('New list'));
  const save = screen.getByText('Save');
  expect(save).toBeDisabled();
  await userEvent.type(screen.getByLabelText('List name'), 'Friday');
  await userEvent.click(screen.getByText('Soup'));
  await userEvent.click(screen.getByText('Cafe'));
  await userEvent.click(save);
  expect(await screen.findByLabelText('Plan a meal at Cafe')).toHaveAttribute('href', '/scooch/live/groups?plan=1&name=Cafe&venue=v2&saved=r2');
  expect(JSON.parse(localStorage.getItem(customKey)!)[0].ids).toEqual(['r1', 'r2']);
  await userEvent.click(screen.getByText('Edit list'));
  await userEvent.click(screen.getByText('Delete list'));
  await userEvent.click(screen.getByText('Confirm deletion'));
  await screen.findByText('New list');
  expect(JSON.parse(localStorage.getItem(customKey)!)).toEqual([]);
  expect(fetch.mock.calls.every(([, init]) => init.method === 'GET')).toBe(true);
});

it('keeps a private list draft available after storage failure and checks for duplicates', async () => {
  localStorage.setItem('scooch.collections.other', JSON.stringify([{ id: 'zz', name: 'Private', ids: [] }]));
  localStorage.setItem(customKey, JSON.stringify([{ id: 'yy', name: 'Friday', ids: [] }]));
  customLists();
  await userEvent.click(await screen.findByText('New list'));
  expect(screen.queryByText('Private')).toBeNull();
  const input = screen.getByLabelText('List name');
  await userEvent.type(input, ' friday ');
  expect(screen.getByText('Save')).toBeDisabled();
  await userEvent.clear(input);
  await userEvent.type(input, 'Saturday');
  vi.spyOn(Storage.prototype, 'setItem').mockImplementationOnce(() => { throw new Error('quota'); });
  await userEvent.click(screen.getByText('Save'));
  expect(await screen.findByRole('alert')).toHaveTextContent('Couldn’t save');
  expect(input).toHaveValue('Saturday');
  await userEvent.click(screen.getByText('Save'));
  await screen.findByText('Saturday');
  localStorage.removeItem(customKey);
  localStorage.removeItem('scooch.collections.other');
});

it('protects list drafts across Escape, Keep editing and explicit discard without writing', async () => {
  customLists();
  await userEvent.click(await screen.findByText('New list'));
  const editor = screen.getByRole('dialog', { name: 'New list' });
  await userEvent.type(screen.getByLabelText('List name'), 'Friday dinner');
  await userEvent.type(screen.getByLabelText('List note'), 'Movie');
  await userEvent.click(screen.getByText('Soup'));
  fireEvent(editor, new Event('cancel', { cancelable: true }));
  await userEvent.click(await screen.findByText('Keep editing'));
  expect(screen.getByLabelText('List name')).toHaveValue('Friday dinner');
  expect(screen.getByLabelText('List note')).toHaveValue('Movie');
  expect(screen.getByRole('checkbox', { name: /Soup/ })).toBeChecked();
  await userEvent.click(screen.getByText('Cancel'));
  await userEvent.click(screen.getByText('Discard'));
  expect(editor).not.toBeInTheDocument();
  expect(localStorage.getItem(customKey)).toBeNull();
});

it('cancels deletion back into the active edit and refuses to replace a newer version', async () => {
  const original = [{ id: 'xy', name: 'Friday', ids: ['r2'] }];
  localStorage.setItem(customKey, JSON.stringify(original));
  customLists();
  await userEvent.click(await screen.findByText('Friday'));
  await userEvent.click(await screen.findByText('Edit list'));
  await userEvent.type(screen.getByLabelText('List name'), ' dinner');
  await userEvent.click(screen.getByText('Delete list'));
  const confirm = screen.getByRole('dialog', { name: /Delete/ });
  await userEvent.click(within(confirm).getByText('Cancel'));
  expect(screen.getByLabelText('List name')).toHaveValue('Friday dinner');
  const newer = JSON.stringify([{ ...original[0], name: 'Weekend' }]);
  localStorage.setItem(customKey, newer);
  await userEvent.click(screen.getByText('Save'));
  expect(screen.getByRole('alert')).toHaveTextContent('Lists changed');
  expect(localStorage.getItem(customKey)).toBe(newer);
  expect(screen.getByLabelText('List name')).toHaveValue('Friday dinner');
  localStorage.removeItem(customKey);
});

const picksProfile = { profile: { ranked: 1, mean: 8, cuisines: [], overrides: {}, restrictions: { diet: [], allergies: [] } } };
const picksRoutes = {
  'GET /restaurants': { restaurants: [{ ...place, status: 'visited' }] },
  'GET /rankings': { rankings: [{ restaurant_id: 'r2', bucket: 'liked', score: 8 }] },
  'GET /taste-profile': picksProfile,
  'GET /venues/v2': { venue: { ...place, _id: 'v2', address: '1 Main Street', neighborhood: null } },
  'GET /venues?lat=41&lon=-74&limit=50': { venues: [
    { ...place, _id: 'v3', address: '1 West Street', distance_km: 5, neighborhood: null },
    { ...place, _id: 'v4', address: '1 East Street', distance_km: 1, neighborhood: null },
  ] },
};

it('filters Picks by actual distance and keeps the chosen branch through Save and Undo', async () => {
  HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  const fetch = open('/search?picks=1', { ...picksRoutes,
    'POST /restaurants': { restaurant: { ...place, _id: 'new', venue_id: 'v4' } } });
  const user = userEvent.setup();
  expect((await screen.findByText('3.1 mi')).parentElement).toHaveTextContent('Cafe');
  expect(screen.getByText('0.6 mi').closest('a')).toHaveAttribute('href', '/scooch/live/venue/v4');
  await user.click(await screen.findByRole('button', { name: 'Within 1 mi' }));
  expect(screen.queryByLabelText('Save Cafe at 1 West Street')).toBeNull();
  await user.click(await screen.findByLabelText('Save Cafe at 1 East Street'));
  expect(JSON.parse(String(fetch.mock.calls.find(([, init]) => init.method === 'POST')![1].body))).toMatchObject({ venue_id: 'v4' });
  expect(await screen.findByText('Want to try')).toHaveAttribute('href', '/scooch/live/saved/new');
  await user.click(screen.getByText('Why this pick?'));
  await user.click(await screen.findByText('Not for me'));
  expect(screen.queryByText('Why this pick?')).toBeNull();
  await user.click(screen.getByText('Undo'));
  expect(await screen.findByText('Why this pick?')).toBeVisible();
});

it('asks for a neighborhood without inventing a personal match or requesting GPS', async () => {
  const fetch = open('/search?picks=1', { ...picksRoutes, 'GET /rankings': { rankings: [] },
    'GET /restaurants': { restaurants: [] }, 'GET /neighborhoods': { neighborhoods: [] } });
  await screen.findByText('Where should we look?');
  expect(screen.queryByText('For your taste')).toBeNull();
  expect(fetch.mock.calls.every(([url]) => !url.includes('lat='))).toBe(true);
});

it('keeps category filters independent of text search and retains overall rank positions', async () => {
  open('/list', { ...libraryRoutes, 'GET /rankings': { rankings: [{ restaurant_id: 'other' }, { restaurant_id: 'r1' }] } });
  const user = userEvent.setup();
  const filter = await screen.findByLabelText('Filter and sort');
  await user.click(filter);
  const sheet = within(screen.getByRole('dialog', { name: 'List filters' }));
  expect(sheet.queryByText('French')).toBeNull();
  await user.click(sheet.getByRole('button', { name: 'Thai' }));
  expect(screen.getByLabelText('Ranked 2')).toBeVisible();
  await user.type(screen.getByLabelText('Search your lists'), 'Cafe');
  expect(screen.getByText('No matches')).toBeVisible();
  await user.click(screen.getByLabelText('Clear search'));
  expect(screen.getByLabelText('Ranked 2')).toBeVisible();
  await user.click(screen.getByRole('tab', { name: /Want to try/ }));
  expect(screen.getByText('No matches')).toBeVisible();
  await user.click(screen.getByText('Show all cuisines'));
  expect(screen.getByText('Cafe')).toBeVisible();
});

it('verifies shared dishes against each menu, tolerates a removed branch and keeps locally before saving to Lists', async () => {
  const venue = { ...place, name: 'Cafe', _id: 'v2', address: '11 Main', neighborhood: null };
  const fetch = open(guideLink('Sunday', [['v2', 'Toast'], ['v1', 'Fabricated'], ['removed']]), {
    'GET /restaurants': { restaurants: [] },
    'GET /venues/v2': { venue },
    'GET /venues/v1': { venue: { ...venue, _id: 'v1', address: '1 Pearl' } },
    'GET /venues/v2/menu': { menu: { items: [{ name: 'Toast' }] } },
    'GET /venues/v1/menu': { menu: null },
    'POST /restaurants': { restaurant: place },
  });
  await screen.findByText('Toast');
  expect(screen.queryByText('Fabricated')).toBeNull();
  expect(screen.getByText('Dish unavailable')).toBeVisible();
  expect(screen.getByText(/1 unavailable/)).toBeVisible();
  await userEvent.click(screen.getByText('Keep guide'));
  await userEvent.click(screen.getByText('Kept on device'));
  expect(fetch.mock.calls.every(([, init]) => init.method === 'GET')).toBe(true);
  await userEvent.click(screen.getByLabelText('Save Cafe at 11 Main'));
  expect(await screen.findByText('In Lists')).toHaveAttribute('href', '/scooch/live/saved/r2');
  const payload = fetch.mock.calls.find(([, init]) => init.method === 'POST')?.[1].body;
  expect(JSON.parse(String(payload))).toMatchObject({ venue_id: 'v2' });
});

it('recovers an incomplete guide from a fresh entry without venue reads or saving', async () => {
  const fetch = open('/list?guide=1#guide=abc', {
    'GET /restaurants': { restaurants: [] },
  });
  expect(await screen.findByRole('alert')).toHaveTextContent('incomplete');
  expect(screen.getByLabelText('Custom lists')).toHaveAttribute('href', '/scooch/live/list?custom=all');
  await userEvent.click(screen.getByRole('link', { name: 'Browse places' }));
  expect(await screen.findByLabelText('Find the place')).toBeVisible();
  expect(fetch.mock.calls.every(([url, init]) => !url.includes('/venues/') && init.method === 'GET')).toBe(true);
});

it('sorts only within the current list, keeps true ranks and saves the filtered selection', async () => {
  HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  HTMLDialogElement.prototype.close = function () { this.open = false; this.dispatchEvent(new Event('close')); };
  const diner = { ...place, _id: 'r3', venue_id: 'v3', name: 'Aster', city: 'Boston', status: 'visited' };
  const routes = {
    'GET /restaurants': { restaurants: [...libraryRoutes['GET /restaurants'].restaurants, diner] },
    'GET /rankings': { rankings: [{ restaurant_id: 'r1' }, { restaurant_id: 'r3' }] },
  };
  const fetch = open('/list', routes);
  const user = userEvent.setup();
  const filter = await screen.findByRole('button', { name: 'Filter and sort' });
  async function choose(name: string) {
    await user.click(filter);
    await user.click(within(screen.getByRole('dialog', { name: 'List filters' })).getByRole('button', { name: new RegExp(name) }));
  }
  expect(screen.getAllByLabelText(/^Ranked/)[0]).toHaveAccessibleName('Ranked 1');
  await choose('A–Z');
  expect(screen.getAllByLabelText(/^Ranked/)[0]).toHaveAccessibleName('Ranked 2');
  await choose('Boston');
  expect(screen.queryByText('Soup')).toBeNull();
  await user.click(screen.getByText('Save as list'));
  expect(screen.getByRole('checkbox', { name: /Aster/ })).toBeChecked();
  expect(screen.getByRole('checkbox', { name: /Soup/ })).not.toBeChecked();
  await user.type(screen.getByLabelText('List name'), 'North');
  await user.click(screen.getByText('Save'));
  expect(JSON.parse(localStorage.getItem(customKey)!)[0].ids).toEqual(['r3']);
  expect(fetch.mock.calls.every(([, init]) => init.method === 'GET')).toBe(true);
  localStorage.removeItem(customKey);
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
