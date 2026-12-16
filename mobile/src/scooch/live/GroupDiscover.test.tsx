import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';
import { ApiError, setSession } from '../../api/client';
import * as api from '../../api/endpoints';
import { AuthProvider } from '../../auth/AuthContext';
import { GroupDiscover } from './GroupDiscover';

vi.mock('../../api/endpoints');
const service = vi.mocked(api);
const group = {
  id: 'meal', members: ['ana', 'lou'], host: 'ana', inviteToken: 'test',
  expiresAt: new Date(Date.now() + 3600000).toISOString(),
};
const votes: api.Votes = { tally: [], catalogTally: [], myVoteVenueId: null, members: 2, voted: 0, myVote: null, decision: null };
const venues: api.Venue[] = Array.from({ length: 9 }, (_, n) => ({
  id: 'v' + n, name: n < 2 ? 'Cafe' : 'Deli ' + n, address: n + ' Main St',
  cuisine: n === 5 ? 'Italian' : 'French', neighborhood: null, location: { lat: 40.7, lon: -74 }, distanceKm: null,
}));
const saved = { _id: 'r0', venue_id: 'v0', name: 'Cafe', city: 'New York', notes: 'Private', cuisine: 'French', rating: null };

beforeEach(() => {
  vi.resetAllMocks();
  sessionStorage.clear();
  localStorage.clear();
  setSession({ username: 'ana', accessToken: 'a', refreshToken: 'r' });
  service.getGroup.mockResolvedValue(group);
  service.getVotes.mockResolvedValue(votes);
  service.getSuggestions.mockResolvedValue(null);
  service.getPick.mockResolvedValue(null);
  service.listRestaurants.mockResolvedValue([saved]);
  service.listNeighborhoods.mockResolvedValue([]);
  service.searchVenues.mockResolvedValue([...venues]);
  service.getVenue.mockImplementation(async id => venues.find(v => v.id === id)!);
  service.getVenueMenu.mockResolvedValue(null);
});

function open(venue?: string, search = '') {
  render(<AuthProvider><MemoryRouter initialEntries={[{ pathname: '/groups/meal/discover', search, state: { venue } }]}>
    <Routes><Route path="/groups/:id/discover" element={<GroupDiscover />} /></Routes>
  </MemoryRouter></AuthProvider>);
}

it('checks membership before any suggestions or ballots', async () => {
  service.getGroup.mockResolvedValue({ ...group, members: ['lou'] });
  open();
  expect(await screen.findByText(/isn’t available/)).toBeVisible();
  expect(service.getVotes).not.toHaveBeenCalled();
  expect(service.searchVenues).not.toHaveBeenCalled();
});

it('starts with the exact pin, keeps other branches, then pages through the catalog', async () => {
  service.getVenueMenu.mockResolvedValue({ items: [{ name: 'Duck confit', section: 'Dinner' }], checked_on: '', source_url: '' });
  open('v1');
  const entries = await screen.findAllByRole('article');
  expect(entries).toHaveLength(6);
  expect(within(entries[0]).getByRole('link')).toHaveAttribute('href', '/venue/v1');
  expect(within(entries[0]).getByText(/1 Main St/)).toBeVisible();
  expect(within(entries[1]).getByRole('link')).toHaveAttribute('href', '/venue/v0');
  expect(await within(entries[0]).findByText(/Duck confit/)).toBeVisible();
  expect(screen.queryByText('Private')).toBeNull();
  await userEvent.click(screen.getByText('More restaurants'));
  expect(screen.getAllByRole('article')).toHaveLength(venues.length);
});

it('separates a private shortlist from the explicit save and vote for a second branch', async () => {
  open('v1');
  const card = within((await screen.findAllByRole('article'))[0]);
  await userEvent.click(card.getByText('Shortlist'));
  expect(service.vote).not.toHaveBeenCalled();
  expect(service.addRestaurant).not.toHaveBeenCalled();
  await userEvent.click(screen.getByText('Shortlist 1'));
  const kept = within((await screen.findAllByRole('article'))[0]);
  expect(kept.getByText(/1 Main St/)).toBeVisible();
  service.addRestaurant.mockResolvedValue({ ...saved, _id: 'r1', venue_id: 'v1' });
  service.vote.mockResolvedValue(undefined);
  service.getVotes.mockResolvedValueOnce(votes).mockResolvedValue({ ...votes, myVote: 'host-row', voted: 1 });
  await userEvent.click(kept.getByText('Save & vote'));
  expect(await kept.findByText('Your vote')).toBeVisible();
  expect(service.addRestaurant).toHaveBeenCalledWith(expect.objectContaining({ venueId: 'v1', status: 'want_to_try' }));
  expect(service.vote).toHaveBeenCalledWith('meal', { restaurantId: 'r1' });
});

it('recovers a failed query, uses the actual group pick and never treats a suggested save as a venue ID', async () => {
  service.getSuggestions.mockResolvedValue({
    midpoint: { lat: 40.72, lon: -74.03 }, radiusKm: 5, catalog: [],
    suggestions: [{ restaurantId: 'r0', name: 'Cafe', cuisine: null, groupScore: 8, estimated: 2, rating: null, savedBy: 1, distanceKm: 0, avgKm: 1, estTripMin: 2 }],
    pick: { cuisine: 'Italian', score: 8, midpoint: null, why: 'Group result' },
  });
  service.searchVenues.mockRejectedValueOnce(new Error());
  open();
  await userEvent.click(await screen.findByText('Retry'));
  expect(await screen.findByText('Group pick for Italian')).toBeVisible();
  expect(screen.getAllByText('From the group’s saves')).toHaveLength(1);
  expect(service.getVenue).not.toHaveBeenCalledWith('r0');
  expect(service.searchVenues).toHaveBeenLastCalledWith({ near: { lat: 40.72, lon: -74.03 }, limit: 50 });
});

it('withdraws voting after a decision or loss of membership while away', async () => {
  open();
  await screen.findByText('Vote');
  service.getVotes.mockRejectedValue(new ApiError(404, 'Gone'));
  await act(async () => { document.dispatchEvent(new Event('visibilitychange')); });
  expect(await screen.findByText(/isn’t available/)).toBeVisible();
  expect(screen.queryByText('Vote')).toBeNull();
});

it('never loads a ballot for an already decided restaurant', async () => {
  service.getVotes.mockResolvedValue({ ...votes, decision: {
    mealId: 'm', venueId: null, restaurantId: 'r', name: 'Cafe', members: group.members, cuisine: 'French', decidedBy: 'ana', decidedAt: '',
  } });
  open();
  expect(await screen.findByText('Meeting at Cafe.')).toBeVisible();
  expect(service.searchVenues).not.toHaveBeenCalled();
});

it.each([{ myVote: 'elsewhere' }, { myVoteVenueId: 'v2' }])('checks a changed vote %o before saving', async changed => {
  open('v1');
  const card = within((await screen.findAllByRole('article'))[0]);
  service.getVotes.mockResolvedValue({ ...votes, ...changed, voted: 1 });
  await userEvent.click(await card.findByText('Save & vote'));
  expect(await card.findByRole('alert')).toHaveTextContent('Your vote changed');
  expect(service.addRestaurant).not.toHaveBeenCalled();
  expect(service.vote).not.toHaveBeenCalled();
});

it('honors only this user’s acknowledged branch and undoes switches inside a merged tally', async () => {
  service.listRestaurants.mockResolvedValue([saved, { ...saved, _id: 'r1', venue_id: 'v1' }]);
  service.getVotes.mockResolvedValue({ ...votes, myVote: 'rep', voted: 1 });
  sessionStorage.setItem('scooch.voteRow.lou.meal', JSON.stringify(['rep', 'r1']));
  sessionStorage.setItem('scooch.shortlist.lou.meal', JSON.stringify(['v1']));
  service.vote.mockResolvedValue(undefined);
  open('v1');
  const [second, first] = (await screen.findAllByRole('article')).map(node => within(node));
  expect(screen.queryByText('Shortlisted')).toBeNull();
  expect(screen.queryByText('Your vote')).toBeNull();
  await userEvent.click(await second.findByText('Switch vote'));
  expect(await second.findByText('Your vote')).toBeVisible();
  await userEvent.click(first.getByText('Switch vote'));
  expect(await first.findByText('Your vote')).toBeVisible();
  await userEvent.click(first.getByText('Undo vote change'));
  expect(service.vote).toHaveBeenLastCalledWith('meal', { restaurantId: 'r1' });
  expect(await second.findByText('Your vote')).toBeVisible();
  expect(first.queryByText('Your vote')).toBeNull();
});

it('keeps a completed save when the vote fails and retries without adding a second row', async () => {
  open('v1');
  const card = within((await screen.findAllByRole('article'))[0]);
  service.addRestaurant.mockResolvedValue({ ...saved, _id: 'r1', venue_id: 'v1' });
  service.vote.mockRejectedValueOnce(new Error('offline')).mockResolvedValue(undefined);
  await userEvent.click(await card.findByText('Save & vote'));
  expect(await card.findByRole('alert')).toHaveTextContent('Saved to Lists');
  service.getVotes.mockResolvedValue({ ...votes, myVote: 'rep', voted: 1 });
  await userEvent.click(card.getByText('Vote'));
  expect(await card.findByText('Your vote')).toBeVisible();
  expect(service.addRestaurant).toHaveBeenCalledTimes(1);
  expect(service.vote).toHaveBeenCalledTimes(2);
});

it('suppresses a deleted pin even while the catalog still returns it', async () => {
  service.getVenue.mockRejectedValue(new ApiError(404, 'Gone'));
  open('v0');
  await screen.findByText('The original restaurant couldn’t be loaded.');
  expect(screen.queryByText('French at 0 Main St')).toBeNull();
  expect(screen.getByText('French at 1 Main St')).toBeVisible();
});

it('redirects a provisional time poll back to the meal without dates or voting', async () => {
  localStorage.setItem('scooch.plans.v1.ana', JSON.stringify([{
    id: group.id, when: group.expiresAt, times: [group.expiresAt], title: 'Supper',
    pin: { name: 'Cafe' }, cover: 0, guests: [], hosting: true,
  }]));
  open();
  expect(await screen.findByText('Choosing a time.')).toBeVisible();
  expect(document.querySelector('time')).toBeNull();
  expect(screen.queryByText('Vote')).toBeNull();
  expect(service.searchVenues).not.toHaveBeenCalled();
});

it('shows only actual item prices and measures from a real midpoint in the shortlist', async () => {
  service.getSuggestions.mockResolvedValue({
    midpoint: { lat: 40.72, lon: -74.03 }, radiusKm: 5, catalog: [], pick: null, suggestions: [],
  });
  service.getVenueMenu.mockImplementation(async id => ({
    checked_on: '', source_url: '', items: [{ section: 'Dinner', name: 'Ravioli', price_cents: id === 'v1' ? 1450 : undefined }],
  }));
  open('v1');
  const entries = await screen.findAllByRole('article');
  expect(await within(entries[0]).findByText('$14.50')).toBeVisible();
  expect(within(entries[1]).queryByText(/\$/)).toBeNull();
  await userEvent.click(within(entries[0]).getByText('Shortlist'));
  await userEvent.click(screen.getByText('Shortlist 1'));
  const kept = within((await screen.findAllByRole('article'))[0]);
  expect(await kept.findByText('$14.50')).toBeVisible();
  expect(kept.getByText(/from midpoint, straight line/)).toBeVisible();
  expect(kept.getByText(/1 Main St/)).toBeVisible();
});

it('names the selected neighborhood even when no restaurants match it', async () => {
  service.searchVenues.mockResolvedValue([]);
  service.listNeighborhoods.mockResolvedValue([{ code: 'test', name: 'Chelsea', borough: 'Manhattan',
    residential: true, center: { lat: 40.7, lon: -74 } }]);
  open(undefined, '?area=test&food=French');
  expect(await screen.findByRole('button', { name: /French in Chelsea/ })).toBeVisible();
});
