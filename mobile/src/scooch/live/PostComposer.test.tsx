import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';
import { setSession } from '../../api/client';
import * as api from '../../api/endpoints';
import { AuthProvider } from '../../auth/AuthContext';
import { PostComposer } from './PostComposer';
import { getPost, savePost, VisitConflict } from './postStore';

vi.mock('../../api/endpoints');
vi.mock('./postStore');

function open(query = '', state?: unknown) {
  render(<AuthProvider><MemoryRouter initialEntries={[{ pathname: '/post', search: query, state }]}>
    <Routes><Route path="/album/:id" element={<p>Meal recap</p>} /><Route path="/post" element={<PostComposer />} /><Route path="/feed" element={<p>Feed</p>} /></Routes>
  </MemoryRouter></AuthProvider>);
  return userEvent.setup();
}

beforeEach(() => {
  vi.resetAllMocks();
  setSession({ username: 'sam', accessToken: 'token', refreshToken: 'token' });
  vi.mocked(api.getFollowing).mockResolvedValue([]);
  vi.mocked(api.getVenueMenu).mockResolvedValue({ checked_on: '', source_url: '', items: [
    { name: 'Tacos', section: 'Main', price_cents: 500 },
  ] });
});

it('leaves private notes behind, keeps edits through review and posts only on request', async () => {
  vi.mocked(api.listRestaurants).mockResolvedValue([{ _id: 'r1', venue_id: 'v1', name: 'Cafe', status: 'visited',
    city: 'NYC', cuisine: 'Mexican', notes: 'Private note', rating: null }]);
  vi.mocked(api.getRankings).mockResolvedValue([]);
  const user = open();
  await user.click(await screen.findByText('Cafe'));
  expect(screen.getByLabelText('Caption')).toHaveValue('');
  await user.click(await screen.findByLabelText('Choose dishes'));
  await user.click(screen.getByRole('button', { name: 'Tacos' }));
  await user.click(screen.getByRole('button', { name: 'Done' }));
  await user.click(screen.getByLabelText('Choose companions'));
  await user.type(screen.getByLabelText('With whom'), 'Maya{Enter}');
  await user.click(screen.getByRole('button', { name: 'Done' }));
  await user.click(screen.getByText('Preview'));
  expect(within(screen.getByRole('article')).getByText('Tacos')).toBeVisible();
  expect(savePost).not.toHaveBeenCalled();
  await user.click(screen.getByLabelText('Edit post'));
  expect(screen.getByLabelText('Choose companions')).toHaveTextContent('Maya');
  expect(await screen.findByLabelText('Choose dishes')).toHaveTextContent('Tacos');
  await user.click(screen.getByText('Save visit'));
  expect(await screen.findByText('Feed')).toBeVisible();
  expect(savePost).toHaveBeenCalledWith('sam', expect.objectContaining({
    venue: 'v1', saved: 'r1', name: 'Cafe', dishes: ['Tacos'], companions: 'Maya', private: false,
  }));
  expect(vi.mocked(savePost).mock.calls[0][1]).not.toHaveProperty('notes');
});

it('blocks future visits and preserves a private draft after a storage failure', async () => {
  vi.mocked(savePost).mockRejectedValueOnce(new Error('Quota'));
  const user = open('?name=Cafe&venue=v1&saved=r1&rank=2');
  expect(screen.getByText('New post')).toBeVisible();
  expect(screen.getByText('Preview')).toBeDisabled();
  await user.click(await screen.findByLabelText('Choose dishes'));
  await user.type(screen.getByLabelText('Dish name'), 'Corn{Enter}');
  await user.click(screen.getByRole('button', { name: 'Done' }));
  await user.click(screen.getByRole('switch'));
  const date = screen.getByLabelText('Visit date');
  fireEvent.change(date, { target: { value: '2099-12-01' } });
  expect(screen.getByText('Preview')).toBeDisabled();
  fireEvent.change(date, { target: { value: '2025-12-01' } });
  await user.click(screen.getByText('Save privately'));
  expect(await screen.findByRole('alert')).toHaveTextContent('Check storage');
  expect(screen.getByText('Corn')).toBeVisible();
  await user.click(screen.getByText('Save privately'));
  expect(await screen.findByText('Feed')).toBeVisible();
  expect(savePost).toHaveBeenCalledWith('sam', expect.objectContaining({ private: true, dishes: ['Corn'] }));
});

it('posts directly from the editor with the selected dish kept after choosing from the menu', async () => {
  vi.mocked(api.getVenueMenu).mockResolvedValue({ checked_on: '', source_url: '', items:
    ['Tamales', 'Flan', 'Elote'].map(name => ({ name, section: 'Menu', price_cents: 500 })) });
  const user = open('?name=Cafe&venue=v1');
  expect(screen.getByText('Add a dish, photo or caption')).toBeDisabled();
  await user.click(await screen.findByLabelText('Choose dishes'));
  await user.click(screen.getByRole('button', { name: 'Elote' }));
  await user.click(screen.getByRole('button', { name: 'Done' }));
  expect(screen.getByLabelText('Choose dishes')).toHaveTextContent('Elote');
  expect(screen.getByRole('switch')).toHaveAccessibleDescription(/Your feed on this device/);
  await user.click(screen.getByRole('switch'));
  expect(screen.getByText('Save privately')).toHaveAccessibleDescription(/Private visits on this device/);
  await user.click(screen.getByRole('switch'));
  await user.click(screen.getByText('Save visit'));
  expect(await screen.findByText('Feed')).toBeVisible();
  expect(savePost).toHaveBeenCalledWith('sam', expect.objectContaining({ dishes: ['Elote'] }));
});

it('leaves without prompting when a place was selected but content was cleared', async () => {
  vi.mocked(api.listRestaurants).mockResolvedValue([{ _id: 'r1', venue_id: 'v1', name: 'Cafe', status: 'visited',
    city: 'NYC', cuisine: 'Mexican', notes: '', rating: null }]);
  vi.mocked(api.getRankings).mockResolvedValue([]);
  const user = open();
  await user.click(await screen.findByText('Cafe'));
  const caption = screen.getByLabelText('Caption');
  await user.type(caption, 'Never mind');
  await user.clear(caption);
  await user.click(screen.getByLabelText('Cancel'));
  expect(await screen.findByText('Feed')).toBeVisible();
  expect(savePost).not.toHaveBeenCalled();
});

it('dates a past meal and includes only the diners explicitly selected', async () => {
  const user = open('?name=Cafe&venue=v1', {
    mealWhen: '2026-01-10T18:30:00', fromMeal: 'm1', companions: ['@sam', '@june', '@riley'],
  });
  expect(screen.getByLabelText('Visit date')).toHaveValue('2026-01-10');
  await user.click(screen.getByLabelText('Choose companions'));
  expect(screen.queryByRole('button', { name: '@sam' })).toBeNull();
  expect(screen.getByLabelText('With whom')).toHaveValue('');
  await user.click(screen.getByText('@june'));
  await user.click(screen.getByRole('button', { name: 'Done' }));
  await user.type(screen.getByLabelText('Caption'), 'Good');
  await user.click(screen.getByText('Save visit'));
  expect(await screen.findByText('Meal recap')).toBeVisible();
  expect(savePost).toHaveBeenCalledWith('sam', expect.objectContaining({
    date: '2026-01-10', fromMeal: 'm1', companions: '@june', venue: 'v1',
  }));
});

it('puts a new unranked visit within reach and expands older saved visits', async () => {
  const rows = Array.from({ length: 8 }, (_, i) => ({
    _id: String(i), name: 'Cafe ' + i, status: 'visited' as const,
    city: 'Queens', notes: '', cuisine: '', rating: null,
  }));
  vi.mocked(api.listRestaurants).mockResolvedValue(rows);
  vi.mocked(api.getRankings).mockResolvedValue(rows.slice(0, 7).map(row => ({
    restaurant_id: row._id, bucket: 'liked', ranked_at: '', score: 7,
  })));
  const user = open();
  expect(await screen.findByText('Cafe 7')).toBeVisible();
  expect(screen.queryByText('Cafe 6')).toBeNull();
  await user.click(screen.getByText('See all visits'));
  expect(screen.getByText('Cafe 6')).toBeVisible();
});

it('keeps the personal note off the preview while carrying labels through review', async () => {
  const user = open('?name=Cafe');
  await user.type(screen.getByLabelText('Caption'), 'Crisp edges');
  await user.type(screen.getByLabelText('Labels'), 'Lunch');
  await user.click(screen.getByLabelText('Add private note'));
  await user.type(screen.getByLabelText('Private note'), 'Take the window seat');
  await user.click(screen.getByText('Done'));
  await user.click(screen.getByText('Preview'));
  expect(screen.getByText('Lunch')).toBeVisible();
  expect(screen.queryByText('Take the window seat')).toBeNull();
  await user.click(screen.getByText('Save visit'));
  expect(savePost).toHaveBeenCalledWith('sam', expect.objectContaining({
    privateNote: 'Take the window seat', labels: 'Lunch', caption: 'Crisp edges',
  }));
});

it('accepts explicit companion toggles from Following without replacing a typed name', async () => {
  vi.mocked(api.getFollowing).mockResolvedValue(['mae', 'jonah']);
  const user = open('?name=Cafe');
  await user.click(await screen.findByLabelText('Choose companions'));
  await user.type(screen.getByLabelText('With whom'), 'Sue{Enter}');
  await user.click(screen.getByText('@mae'));
  await user.click(screen.getByText('@jonah'));
  await user.click(screen.getByText('@mae'));
  await user.click(screen.getByRole('button', { name: 'Done' }));
  expect(screen.getByLabelText('Choose companions')).toHaveTextContent('2 people');
  await user.click(screen.getByLabelText('Choose companions'));
  for (const name of ['Sue', '@jonah']) expect(screen.getByRole('button', { name, pressed: true })).toBeVisible();
});

it('starts a new ranked visit on the selected dish without copying private text', async () => {
  const user = open('?name=Cafe&venue=v1&rank=2', { dish: 'Tacos', privateNote: 'irrelevant' });
  expect(await screen.findByLabelText('Choose dishes')).toHaveTextContent('Tacos');
  await user.click(screen.getByLabelText('Add private note'));
  expect(screen.getByLabelText('Private note')).toHaveValue('');
  await user.type(screen.getByLabelText('Private note'), 'Cancel me');
  await user.click(screen.getByLabelText('Cancel note'));
  await user.click(screen.getByText('Save visit'));
  expect(vi.mocked(savePost).mock.calls[0][1].privateNote).toBeUndefined();
});

it('keeps stale edits until the diner chooses to reload the latest private visit', async () => {
  const original = { id: 'v', name: 'Cafe', date: '2025-01-01', caption: 'First',
    dishes: [], photos: [], companions: '', private: false, comments: [] };
  vi.mocked(getPost).mockResolvedValueOnce(original)
    .mockResolvedValue({ ...original, private: true, caption: 'Latest', revision: 1 });
  vi.mocked(savePost).mockRejectedValueOnce(new VisitConflict());
  const user = open('?edit=v');
  const caption = await screen.findByLabelText('Caption');
  await user.type(caption, ' draft');
  await user.click(screen.getByText('Save changes'));
  expect(await screen.findByRole('alert')).toHaveTextContent('another tab');
  expect(caption).toHaveValue('First draft');
  await user.click(screen.getByText('Discard edits and reload'));
  expect(await screen.findByLabelText('Caption')).toHaveValue('Latest');
  expect(screen.getByRole('switch', { name: 'Keep private' })).toBeChecked();
  expect(savePost).toHaveBeenCalledTimes(1);
});

it('abandons pending changes and keeps hand-entered dishes usable without a menu', async () => {
  vi.mocked(api.getVenueMenu).mockRejectedValue(new Error('Unavailable'));
  const user = open('?name=Cafe&venue=v1');
  await user.click(await screen.findByLabelText('Choose dishes'));
  await user.type(screen.getByLabelText('Dish name'), 'Plantains{Enter}');
  expect(screen.getByRole('button', { name: 'Plantains', pressed: true })).toBeVisible();
  await user.click(screen.getByLabelText('Cancel dishes'));
  expect(screen.getByText('Preview')).toBeDisabled();
  await user.click(screen.getByLabelText('Choose dishes'));
  await user.type(screen.getByLabelText('Dish name'), 'Plantains{Enter}plantains{Enter}');
  await user.click(screen.getByRole('button', { name: 'Done' }));
  await user.click(screen.getByText('Save visit'));
  expect(savePost).toHaveBeenCalledWith('sam', expect.objectContaining({ dishes: ['Plantains'] }));
});
