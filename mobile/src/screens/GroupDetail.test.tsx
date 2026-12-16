import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Link, MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ApiError, setSession } from '../api/client';
import * as endpoints from '../api/endpoints';
import { AuthProvider } from '../auth/AuthContext';
import { GroupDetail } from './GroupDetail';
import { plans, readInvite, remember } from './GroupPlan';

vi.mock('../api/endpoints');
const mocked = vi.mocked(endpoints);

type Success = (p: { coords: { latitude: number; longitude: number } }) => void;
type Failure = (e: { code: number; PERMISSION_DENIED: 1; POSITION_UNAVAILABLE: 2; TIMEOUT: 3 }) => void;
let gps: { ok: Success; fail: Failure }[];
const getCurrentPosition = vi.fn((ok: Success, fail: Failure) => {
  gps.push({ ok, fail });
});

const HOUR = 3_600_000;
HTMLDialogElement.prototype.showModal = function () { this.open = true; };
HTMLDialogElement.prototype.close = function () { this.open = false; };

const group = (over: Partial<endpoints.Group> = {}): endpoints.Group => ({
  id: 'g1',
  host: 'anu',
  members: ['anu', 'dan', 'matt'],
  inviteToken: 't',
  expiresAt: new Date(Date.now() + HOUR).toISOString(),
  ...over,
});

const suggestion = (restaurantId: string, name: string, groupScore: number, estTripMin: number): endpoints.Suggestion => ({
  restaurantId, name, cuisine: 'Mexican', groupScore, estimated: 0, rating: null, savedBy: 1, distanceKm: 1, avgKm: 2, estTripMin,
});

const places: endpoints.Suggestions = {
  midpoint: { lat: 40.73, lon: -73.99 },
  radiusKm: 2,
  pick: null,
  suggestions: [suggestion('r1', 'Birria Corner', 8.64, 12.2), suggestion('r2', 'La Esquinita', 8.1, 15)],
  catalog: [],
};

const pick: endpoints.GroupPick = { cuisine: 'Mexican', why: 'Everyone rates it 7+.', score: 8.2, midpoint: 'Union Square' };

const row = (restaurantId: string, name: string, count: number, venueId: string | null = null): endpoints.TallyEntry => ({
  restaurantId, venueId, name, votes: count,
});

const votes = (over: Partial<endpoints.Votes> = {}): endpoints.Votes => ({
  tally: [
    row('r1', 'Birria Corner', 2),
    row('r9', 'Somewhere Else', 1),
  ],
  catalogTally: [],
  myVote: 'r1',
  myVoteVenueId: null,
  voted: 3,
  members: 3,
  decision: null,
  ...over,
});

const meal = (restaurantId: string, name: string): endpoints.Meal => ({
  mealId: 'm1', restaurantId, venueId: null, name, cuisine: 'Mexican', members: ['anu', 'dan', 'matt'], decidedBy: 'anu', decidedAt: '2026-12-13T19:00:00Z',
});

beforeEach(() => {
  vi.resetAllMocks();
  gps = [];
  getCurrentPosition.mockClear();
  Object.defineProperty(window, 'isSecureContext', { value: true, configurable: true });
  Object.defineProperty(navigator, 'geolocation', { value: { getCurrentPosition }, configurable: true });
  Object.defineProperty(navigator, 'permissions', {
    value: { query: vi.fn().mockResolvedValue({ state: 'prompt' }) },
    configurable: true,
  });
  setSession({ username: 'anu', accessToken: 'a', refreshToken: 'r' });
  mocked.getGroup.mockResolvedValue(group());
  mocked.getSuggestions.mockResolvedValue(places);
  mocked.getPick.mockResolvedValue(pick);
  mocked.getVotes.mockResolvedValue(votes());
});

afterEach(() => {
  vi.useRealTimers();
  Object.defineProperty(navigator, 'geolocation', { value: undefined, configurable: true });
  Object.defineProperty(navigator, 'permissions', { value: undefined, configurable: true });
});

const renderDetail = () =>
  render(
    <AuthProvider>
      <MemoryRouter initialEntries={['/groups/g1']}>
        <Routes>
          <Route path="/groups" element={<p>Group list</p>} />
          <Route path="/groups/:id" element={<GroupDetail />} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>,
  );

const card = (name: string | RegExp) => screen.getByRole('button', { name: typeof name === 'string' ? new RegExp(`^${name}`) : name });
const asGuest = () => setSession({ username: 'dan', accessToken: 'a', refreshToken: 'r' });

describe('GroupDetail', () => {
  it('keeps the host invite available when reopening a room and respects share cancellation', async () => {
    const share = vi.fn().mockRejectedValue(new DOMException('Cancelled', 'AbortError'));
    Object.defineProperty(navigator, 'share', { configurable: true, value: share });
    try {
      renderDetail();
      await userEvent.click(await screen.findByRole('button', { name: 'Invite friends' }));
      expect(share).toHaveBeenCalledWith(expect.objectContaining({ url: window.location.origin + '/join/t' }));
      expect(screen.queryByText('Copied')).toBeNull();
      expect(screen.queryByText('Press and hold to copy')).toBeNull();
    } finally {
      Reflect.deleteProperty(navigator, 'share');
    }
  });

  it('returns a guest to groups after leaving succeeds', async () => {
    asGuest();
    renderDetail();
    const trigger = await screen.findByRole('button', { name: 'Leave group' });
    await userEvent.click(trigger);
    await userEvent.click(screen.getByRole('button', { name: 'Stay' }));
    expect(mocked.leaveGroup).not.toHaveBeenCalled();
    await userEvent.click(trigger);
    await userEvent.click(screen.getByRole('button', { name: 'Leave' }));
    expect(mocked.leaveGroup).toHaveBeenCalledWith('g1');
    expect(await screen.findByText('Group list')).toBeInTheDocument();
  });

  it('shows members, the countdown, the pick and vote cards', async () => {
    renderDetail();
    expect(screen.getByText('Loading the group…')).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: /With dan, matt/ })).toBeInTheDocument();
    await userEvent.click(screen.getByText('You’re hosting'));
    for (const member of ['anu', 'dan', 'matt']) expect(screen.getByText('@' + member)).toBeVisible();
    expect(screen.getByLabelText('How voting works')).toBeInTheDocument();
    expect(screen.getByText(/ends in (59m|1h 0m)/)).toBeInTheDocument();
    expect(screen.getByText('Mexican', { selector: 'strong' })).toBeInTheDocument();
    expect(screen.getByText('Everyone rates it 7+. Fair midpoint: Union Square.')).toBeInTheDocument();
    expect(card('Birria Corner')).toHaveTextContent('12 min');
    expect(within(card('Birria Corner')).getByLabelText('2 votes')).toBeInTheDocument();
    expect(card('Birria Corner')).toHaveAttribute('aria-pressed', 'true');
    expect(within(card('La Esquinita')).getByLabelText('0 votes')).toBeInTheDocument();
    expect(card('La Esquinita')).toHaveAttribute('aria-pressed', 'false');
    // A voted place that isn't a suggestion still shows, with its votes.
    expect(within(card('Somewhere Else')).getByLabelText('1 vote')).toBeInTheDocument();
    expect(mocked.getSuggestions).toHaveBeenCalledWith('g1');
  });

  it('leaves out the midpoint when there is none', async () => {
    mocked.getPick.mockResolvedValue({ ...pick, midpoint: null });
    renderDetail();
    expect(await screen.findByText('Everyone rates it 7+.')).toBeInTheDocument();
    expect(screen.queryByText(/Fair midpoint/)).toBeNull();
  });

  describe('empty states', () => {
    it('no one has shared a location', async () => {
      mocked.getSuggestions.mockResolvedValue(null);
      mocked.getVotes.mockResolvedValue(votes({ tally: [], myVote: null, voted: 0 }));
      renderDetail();
      expect(await screen.findByText('Find a meeting point')).toBeInTheDocument();
      expect(screen.queryByRole('button', { name: /Lock it in/ })).toBeNull();
    });

    it('no pick', async () => {
      mocked.getPick.mockResolvedValue(null);
      renderDetail();
      expect(await screen.findByText('Vote on a place')).toBeInTheDocument();
      expect(screen.queryByText('Not enough taste info for a pick yet')).toBeNull();
    });

    it('no suggestions', async () => {
      mocked.getVotes.mockResolvedValue(votes({ tally: [], myVote: null, voted: 0 }));
      mocked.getSuggestions.mockResolvedValue({ ...places, suggestions: [] });
      renderDetail();
      expect(await screen.findByText('No saved places near the midpoint')).toBeInTheDocument();
      mocked.getSuggestions.mockResolvedValue(places);
      await userEvent.click(screen.getByText('Search within 10 km'));
      expect(mocked.getSuggestions).toHaveBeenLastCalledWith('g1', { radiusKm: 10 });
      expect(await screen.findByText('Birria Corner')).toBeVisible();
    });

    it('expired: a 404', async () => {
      mocked.getGroup.mockRejectedValue(new ApiError(404, 'Group not found'));
      renderDetail();
      expect(await screen.findByRole('heading', { name: 'This group has ended' })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Back to groups' })).toHaveAttribute('href', '/groups');
    });

    it('expired: the countdown reaches 0, and polling stops', async () => {
      vi.useFakeTimers({ shouldAdvanceTime: true });
      mocked.getGroup.mockResolvedValue(group({ expiresAt: new Date(Date.now() + 5_000).toISOString() }));
      renderDetail();
      expect(await screen.findByText(/ends in \ds/)).toBeInTheDocument();
      // One tick per act: each tick schedules the next after React re-renders.
      for (let s = 0; s < 6; s++) await act(() => vi.advanceTimersByTimeAsync(1_000));
      expect(screen.getByRole('heading', { name: 'This group has ended' })).toBeInTheDocument();
      const calls = mocked.getVotes.mock.calls.length;
      await act(() => vi.advanceTimersByTimeAsync(20_000));
      expect(mocked.getVotes).toHaveBeenCalledTimes(calls);
    });

    it('shows an error with a retry', async () => {
      mocked.getVotes.mockRejectedValueOnce(new Error('Network down'));
      renderDetail();
      expect(await screen.findByRole('alert')).toHaveTextContent('Network down');
      await userEvent.click(screen.getByRole('button', { name: 'Retry' }));
      expect(await screen.findByRole('heading', { name: /With dan, matt/ })).toBeInTheDocument();
    });
  });

  it('lets guests choose before showing the tally', async () => {
    asGuest();
    mocked.getVotes.mockResolvedValue(votes({ myVote: null }));
    renderDetail();
    await screen.findByText('Vote on a place');
    expect(within(card('Birria Corner')).queryByLabelText('2 votes')).toBeNull();
  });

  it('votes and refreshes the tally', async () => {
    mocked.vote.mockResolvedValue(undefined);
    renderDetail();
    await screen.findByRole('heading', { name: /With dan, matt/ });
    mocked.getVotes.mockResolvedValue(votes({
      tally: [row('r2', 'La Esquinita', 2), row('r1', 'Birria Corner', 1)],
      myVote: 'r2',
    }));
    await userEvent.click(card('La Esquinita'));
    expect(mocked.vote).toHaveBeenCalledWith('g1', { restaurantId: 'r2' });
    expect(await screen.findByRole('button', { name: /La Esquinita/, pressed: true })).toBeInTheDocument();
    expect(within(card('La Esquinita')).getByLabelText('2 votes')).toBeInTheDocument();
  });

  describe('polling', () => {
    beforeEach(() => {
      vi.useFakeTimers({ shouldAdvanceTime: true });
    });

    it('refreshes the tally every 10 s, not before', async () => {
      renderDetail();
      await screen.findByRole('heading', { name: /With dan, matt/ });
      expect(mocked.getVotes).toHaveBeenCalledTimes(1);
      await act(() => vi.advanceTimersByTimeAsync(9_000));
      expect(mocked.getVotes).toHaveBeenCalledTimes(1);
      mocked.getVotes.mockResolvedValue(votes({ tally: [row('r1', 'Birria Corner', 3)] }));
      await act(() => vi.advanceTimersByTimeAsync(1_000));
      expect(mocked.getVotes).toHaveBeenCalledTimes(2);
      expect(within(card('Birria Corner')).getByLabelText('3 votes')).toBeInTheDocument();
      expect(mocked.getSuggestions).toHaveBeenCalledTimes(1);
      expect(mocked.getPick).toHaveBeenCalledTimes(1);
    });

    it('stops on unmount', async () => {
      const { unmount } = renderDetail();
      await screen.findByRole('heading', { name: /With dan, matt/ });
      unmount();
      await act(() => vi.advanceTimersByTimeAsync(30_000));
      expect(mocked.getVotes).toHaveBeenCalledTimes(1);
    });

    it('stops once decided', async () => {
      const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
      mocked.decide.mockResolvedValue(meal('r1', 'Birria Corner'));
      renderDetail();
      await user.click(await screen.findByRole('button', { name: /Lock it in.*Birria Corner/ }));
      expect(await screen.findByRole('status')).toHaveTextContent('Birria Corner');
      expect(screen.getByRole('status')).toHaveTextContent('Meeting at');
      const calls = mocked.getVotes.mock.calls.length;
      await act(() => vi.advanceTimersByTimeAsync(30_000));
      expect(mocked.getVotes).toHaveBeenCalledTimes(calls);
    });
  });

  describe('deciding', () => {
    it('never presents a tied place as the sole winner', async () => {
      mocked.getVotes.mockResolvedValue(votes({ tally: [
        row('r1', 'A', 1), row('r2', 'B', 1),
      ] }));
      renderDetail();
      expect(await screen.findByRole('button', { name: 'Break the tie' })).toBeEnabled();
      expect(screen.queryByRole('button', { name: /^Lock it in:/ })).toBeNull();
    });

    it('the host sends the exact displayed choice even if a later vote changes the lead', async () => {
      mocked.decide.mockResolvedValue(meal('r1', 'Birria Corner'));
      renderDetail();
      await userEvent.click(await screen.findByRole('button', { name: /Lock it in.*Birria Corner/ }));
      expect(mocked.decide).toHaveBeenCalledWith('g1', { restaurantId: 'r1' });
      expect(await screen.findByRole('status')).toHaveTextContent('Birria Corner');
      expect(screen.getByRole('status')).toHaveTextContent('Meeting at');
      expect(screen.queryByRole('button', { name: /La Esquinita/ })).toBeNull();
      expect(screen.queryByRole('button', { name: /Lock it in/ })).toBeNull();
    });

    it('other members never see the lock controls', async () => {
      asGuest();
      renderDetail();
      expect(await screen.findByRole('heading', { name: /With anu, matt/ })).toBeInTheDocument();
      expect(screen.queryByRole('button', { name: /lock it in/i })).toBeNull();
    });

    it('shows a concurrent decision without treating a conflict as a tie', async () => {
      mocked.decide.mockRejectedValueOnce(new ApiError(409, 'Already decided'));
      mocked.getVotes.mockResolvedValueOnce(votes()).mockResolvedValue(votes({ decision: meal('r2', 'La Esquinita') }));
      renderDetail();
      await userEvent.click(await screen.findByRole('button', { name: /Lock it in.*Birria Corner/ }));
      expect(await screen.findByRole('status')).toHaveTextContent('La Esquinita');
      expect(screen.queryByRole('alert')).toBeNull();
    });

    it('lets a host revise a tie choice or return to voting before finalizing', async () => {
      mocked.getVotes.mockResolvedValue(votes({ tally: [
        row('r1', 'Birria Corner', 1),
        row('r2', 'La Esquinita', 1),
      ] }));
      mocked.decide.mockResolvedValue(meal('r2', 'La Esquinita'));
      renderDetail();
      await userEvent.click(await screen.findByRole('button', { name: 'Break the tie' }));
      await userEvent.click(card('Birria Corner'));
      await userEvent.click(screen.getByText('Back to voting'));
      await userEvent.click(screen.getByText('Break the tie'));
      await userEvent.click(card('Birria Corner'));
      await userEvent.click(card('La Esquinita'));
      expect(mocked.decide).not.toHaveBeenCalled();
      expect(mocked.vote).not.toHaveBeenCalled();
      await userEvent.click(screen.getByRole('button', { name: /Lock it in.*La Esquinita/ }));
      expect(mocked.decide).toHaveBeenCalledWith('g1', { restaurantId: 'r2' });
      expect(await screen.findByRole('status')).toHaveTextContent('La Esquinita');
    });

    it('with no votes the host taps a place to lock it in', async () => {
      mocked.getVotes.mockResolvedValue(votes({ tally: [], myVote: null, voted: 0 }));
      mocked.decide.mockResolvedValue(meal('r1', 'Birria Corner'));
      renderDetail();
      await userEvent.click(await screen.findByRole('button', { name: 'Pick the winner' }));
      await userEvent.click(card('Birria Corner'));
      await userEvent.click(screen.getByText('Lock it in'));
      expect(mocked.decide).toHaveBeenCalledWith('g1', { restaurantId: 'r1' });
    });

    it('shows a decision made by the host to everyone', async () => {
      asGuest();
      mocked.getVotes.mockResolvedValue(votes({ decision: meal('r1', 'Birria Corner') }));
      renderDetail();
      expect(await screen.findByRole('status')).toHaveTextContent('Birria Corner');
      expect(screen.getByRole('status')).toHaveTextContent('Meeting at');
      expect(screen.getByRole('link', { name: 'Directions' })).toHaveAttribute('href', 'https://maps.apple.com/?daddr=Birria%20Corner');
      expect(screen.queryByRole('button', { name: /La Esquinita/ })).toBeNull();
      expect(screen.queryByRole('button', { name: 'Share my location' })).toBeNull();
    });
  });

  describe('once decided', () => {
    it.each([
      ['the place you voted for', 'r1', 'Birria Corner', 'r1'],
      ['another place', 'r2', 'La Esquinita', 'r1'],
    ])('marks %s as decided, and your vote, in words', async (_, decidedId, decidedName, mine) => {
      mocked.getVotes.mockResolvedValue(votes({ myVote: mine, decision: meal(decidedId, decidedName) }));
      renderDetail();
      expect(await screen.findByRole('status')).toHaveTextContent(decidedName);
      await userEvent.click(screen.getByRole('button', { name: 'Voting results' }));
      expect(screen.getByText('Decided').nextElementSibling).toHaveTextContent(decidedName);
      expect(screen.getByText('Your vote').nextElementSibling).toHaveTextContent('Birria Corner');
    });

    it('keeps the cuisine pick in the closed ballot', async () => {
      mocked.getVotes.mockResolvedValue(votes({ decision: meal('r1', 'Birria Corner') }));
      renderDetail();
      await screen.findByRole('status');
      expect(screen.queryByText(/Everyone rates it 7/)).toBeNull();
      await userEvent.click(screen.getByRole('button', { name: 'Voting results' }));
      expect(screen.getByText(/Everyone rates it 7/)).toBeVisible();
    });
  });

  describe('places from the catalog', () => {
    const caribbean: endpoints.GroupPick = { ...pick, cuisine: 'Caribbean' };
    const spot = (venueId: string, name: string): endpoints.CatalogSuggestion => ({
      venueId, name, cuisine: 'Caribbean', address: '1 Main St', distanceKm: 1, avgKm: 2, estTripMin: 11.6,
    });
    const withCatalog = { ...places, catalog: [spot('v1', 'Jerk Spot'), spot('v2', 'Roti House')] };

    beforeEach(() => {
      mocked.getPick.mockResolvedValue(caribbean);
      mocked.getSuggestions.mockResolvedValue(withCatalog);
    });

    it('lists them under the picked cuisine, and votes by venue', async () => {
      renderDetail();
      expect(await screen.findByRole('heading', { name: 'More Caribbean nearby' })).toBeInTheDocument();
      expect(screen.queryByText('None of your saved places match.')).toBeNull();
      expect(card('Jerk Spot')).toHaveTextContent('1 Main St');
      expect(within(card('Jerk Spot')).getByLabelText('12 min average trip')).toBeVisible();
      mocked.getVotes.mockResolvedValue(votes({
        myVote: null, myVoteVenueId: 'v1', catalogTally: [{ venueId: 'v1', name: 'Jerk Spot', votes: 1 }],
      }));
      await userEvent.click(card('Jerk Spot'));
      expect(mocked.vote).toHaveBeenCalledWith('g1', { venueId: 'v1' });
      expect(await screen.findByRole('button', { name: /Jerk Spot/, pressed: true })).toBeVisible();
      expect(mocked.addRestaurant).not.toHaveBeenCalled();
      expect(screen.getAllByRole('button', { pressed: true })).toHaveLength(1);
    });

    it('undoes a switch from a catalog vote to a saved vote by the original venue', async () => {
      const before = votes({ myVote: null, myVoteVenueId: 'v1', catalogTally: [{ venueId: 'v1', name: 'Jerk Spot', votes: 1 }] });
      mocked.getVotes.mockResolvedValueOnce(before).mockResolvedValueOnce(votes()).mockResolvedValueOnce(votes()).mockResolvedValue(before);
      renderDetail();
      await userEvent.click(await screen.findByRole('button', { name: /^Birria Corner/ }));
      await userEvent.click(await screen.findByRole('button', { name: 'Undo vote change' }));
      expect(mocked.vote).toHaveBeenLastCalledWith('g1', { venueId: 'v1' });
      expect(await screen.findByRole('button', { name: /Jerk Spot/, pressed: true })).toBeVisible();
    });

    it('says so when the catalog has none either', async () => {
      mocked.getSuggestions.mockResolvedValue(places);
      renderDetail();
      expect(await screen.findByText('None of your saved places match.')).toBeInTheDocument();
      expect(screen.queryByRole('heading', { name: /^More/ })).toBeNull();
    });

    it('says nothing about matches when a saved place is the picked cuisine', async () => {
      mocked.getPick.mockResolvedValue(pick);
      mocked.getSuggestions.mockResolvedValue(places);
      renderDetail();
      await screen.findByText('Mexican', { selector: 'strong' });
      expect(screen.queryByText('None of your saved places match.')).toBeNull();
    });

    it('shows a place once a member has saved it only as theirs', async () => {
      mocked.getVotes.mockResolvedValue(votes({ tally: [row('r7', 'Jerk Spot', 2, 'v1')], myVote: 'r7' }));
      renderDetail();
      await screen.findByRole('heading', { name: 'More Caribbean nearby' });
      expect(within(card('Jerk Spot')).getByLabelText('2 votes')).toBeInTheDocument();
      expect(card('Roti House')).toBeInTheDocument();
    });

    it('still shows a voted place that is no longer suggested', async () => {
      mocked.getSuggestions.mockResolvedValue(places);
      mocked.getVotes.mockResolvedValue(votes({ catalogTally: [{ venueId: 'v5', name: 'Doubles Cart', votes: 1 }] }));
      renderDetail();
      expect(await screen.findByRole('heading', { name: 'More places nearby' })).toBeInTheDocument();
      expect(within(card('Doubles Cart')).getByLabelText('1 vote')).toBeInTheDocument();
    });

    it('uses the catalog address for a guest who has no local plan', async () => {
      asGuest();
      mocked.getVotes.mockResolvedValue(votes({ decision: {
        ...meal('', 'Jerk Spot'), restaurantId: null, venueId: 'v1',
      } }));
      mocked.getVenue.mockResolvedValue({ id: 'v1', name: 'Jerk Spot', address: '1 Main St',
        cuisine: 'Caribbean', neighborhood: null, distanceKm: null, location: { lat: 40, lon: -74 } });
      renderDetail();
      expect(await screen.findByText('1 Main St')).toBeVisible();
      expect(screen.getByRole('link', { name: 'Directions' })).toHaveAttribute('href', 'https://maps.apple.com/?daddr=1%20Main%20St');
    });

    it('locks in a clear leader by its venue, and shows it decided', async () => {
      mocked.getVotes.mockResolvedValue(votes({ catalogTally: [{ venueId: 'v1', name: 'Jerk Spot', votes: 3 }] }));
      mocked.decide.mockResolvedValue({ ...meal('', 'Jerk Spot'), restaurantId: null, venueId: 'v1' });
      renderDetail();
      await userEvent.click(await screen.findByRole('button', { name: /Lock it in.*Jerk Spot/ }));
      expect(mocked.decide).toHaveBeenCalledWith('g1', { venueId: 'v1' });
      expect(await screen.findByRole('status')).toHaveTextContent('Jerk Spot');
      expect(screen.queryByRole('button', { name: /Lock it in/ })).toBeNull();
    });

    it.each([
      ['a saved place', { tally: [row('r1', 'Birria Corner', 2)], catalogTally: [{ venueId: 'v1', name: 'Jerk Spot', votes: 2 }] }],
      ['another catalog place', { tally: [], catalogTally: [{ venueId: 'v1', name: 'Jerk Spot', votes: 1 }, { venueId: 'v2', name: 'Roti House', votes: 1 }] }],
    ])('leaves a tie with %s to the host', async (_, tied) => {
      mocked.getVotes.mockResolvedValue(votes(tied));
      renderDetail();
      await userEvent.click(await screen.findByRole('button', { name: 'Break the tie' }));
      expect(mocked.decide).not.toHaveBeenCalled();
      mocked.decide.mockResolvedValue({ ...meal('', 'Roti House'), restaurantId: null, venueId: 'v2' });
      await userEvent.click(card('Roti House'));
      await userEvent.click(screen.getByRole('button', { name: /Lock it in.*Roti House/ }));
      expect(mocked.decide).toHaveBeenLastCalledWith('g1', { venueId: 'v2' });
    });
  });

  describe('sharing a location', () => {
    it('shares a chosen neighborhood without a GPS prompt', async () => {
      const center = { lat: 40.7465, lon: -74.0014 };
      mocked.listNeighborhoods.mockResolvedValue([{ code: 'MN13', name: 'Chelsea', borough: 'Manhattan', center, residential: true }]);
      mocked.shareLocation.mockResolvedValue(center);
      renderDetail();
      await userEvent.click(await screen.findByRole('button', { name: 'Choose a neighborhood' }));
      await userEvent.click(await screen.findByLabelText('Share a neighborhood'));
      await userEvent.click(screen.getByRole('button', { name: 'Chelsea' }));
      expect(await screen.findByText('Location shared: Chelsea')).toBeInTheDocument();
      expect(getCurrentPosition).not.toHaveBeenCalled();
      expect(mocked.shareLocation).toHaveBeenCalledWith('g1', center);
    });

    it('says it is still looking when GPS is slow', async () => {
      vi.useFakeTimers({ shouldAdvanceTime: true });
      const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
      mocked.listNeighborhoods.mockResolvedValue([]);
      renderDetail();
      await user.click(await screen.findByRole('button', { name: 'Share my location' }));
      expect(screen.queryByText('Still finding you…')).toBeNull();
      await act(() => vi.advanceTimersByTimeAsync(5_000));
      expect(screen.getByText('Still finding you…')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Sharing…' })).toBeDisabled();
      act(() => gps[0].fail({ code: 3, PERMISSION_DENIED: 1, POSITION_UNAVAILABLE: 2, TIMEOUT: 3 }));
      expect(screen.queryByText('Still finding you…')).toBeNull();
    });

    it('does not ask for GPS until tapped, then shares it and reloads the pick and places', async () => {
      mocked.getVotes.mockResolvedValue(votes({ tally: [], myVote: null, voted: 0 }));
      mocked.getSuggestions.mockResolvedValueOnce(null);
      mocked.getPick.mockResolvedValueOnce(null);
      mocked.shareLocation.mockResolvedValue({ lat: 40.7, lon: -74 });
      renderDetail();
      expect(await screen.findByText('Find a meeting point')).toBeInTheDocument();
      expect(getCurrentPosition).not.toHaveBeenCalled();
      await userEvent.click(screen.getByRole('button', { name: 'Share my location' }));
      expect(getCurrentPosition).toHaveBeenCalledTimes(1);
      act(() => gps[0].ok({ coords: { latitude: 40.7, longitude: -74 } }));
      expect(await screen.findByText('Location shared')).toBeInTheDocument();
      expect(mocked.shareLocation).toHaveBeenCalledWith('g1', { lat: 40.7, lon: -74 });
      expect(mocked.shareLocation).toHaveBeenCalledTimes(1);
      expect(screen.getByText(/Fair midpoint: Union Square/)).toBeInTheDocument();
      expect(card('Birria Corner')).toBeInTheDocument();
      expect(screen.queryByText('Find a meeting point')).toBeNull();
    });

    it('falls back to a neighborhood when GPS is denied', async () => {
      const chelsea: endpoints.Neighborhood = {
        code: 'MN13', name: 'Chelsea', borough: 'Manhattan', center: { lat: 40.7465, lon: -74.0014 }, residential: true,
      };
      mocked.listNeighborhoods.mockResolvedValue([chelsea]);
      mocked.shareLocation.mockResolvedValue(chelsea.center);
      renderDetail();
      await userEvent.click(await screen.findByRole('button', { name: 'Share my location' }));
      act(() => gps[0].fail({ code: 1, PERMISSION_DENIED: 1, POSITION_UNAVAILABLE: 2, TIMEOUT: 3 }));
      await userEvent.click(await screen.findByLabelText('Or choose your neighborhood'));
      await userEvent.click(screen.getByRole('button', { name: 'Chelsea' }));
      expect(await screen.findByText('Location shared: Chelsea')).toBeInTheDocument();
      expect(mocked.shareLocation).toHaveBeenCalledWith('g1', chelsea.center);
    });

    it('offers the neighborhood picker straight away on plain http', async () => {
      Object.defineProperty(window, 'isSecureContext', { value: false, configurable: true });
      mocked.listNeighborhoods.mockResolvedValue([]);
      renderDetail();
      await userEvent.click(await screen.findByRole('button', { name: 'Share my location' }));
      expect(getCurrentPosition).not.toHaveBeenCalled();
      expect(screen.getByText(/HTTPS or on localhost/)).toBeInTheDocument();
      expect(await screen.findByText('No neighborhoods to choose from.')).toBeInTheDocument();
    });
  });
});

it('names a table on this device without changing the shared invitation', async () => {
  const user = userEvent.setup();
  renderDetail();
  await user.click(await screen.findByRole('button', { name: /Add name/ }));
  const link = screen.getByLabelText('Invite link') as HTMLInputElement;
  const original = link.value;
  await user.type(screen.getByLabelText('Table name on this device'), 'Dinner club');
  await user.click(screen.getByRole('button', { name: 'Save' }));
  expect(screen.getByRole('heading', { name: 'Dinner club' })).toBeVisible();
  expect(link.value).toEqual(original);
  expect(localStorage.getItem('scooch.tables.anu')).toContain('Dinner club');
  await user.click(screen.getByRole('button', { name: /Edit name/ }));
  await user.clear(screen.getByLabelText('Table name on this device'));
  await user.click(screen.getByRole('button', { name: 'Save' }));
  expect(localStorage.getItem('scooch.tables.anu')).toEqual('{}');
  localStorage.removeItem('scooch.tables.anu');
});

it.each([true, false])('restricts a reply to the host and keeps it through account switching (member %s)', async member => {
  asGuest();
  mocked.logout.mockResolvedValue(undefined);
  if (!member) mocked.getGroup.mockRejectedValue(new ApiError(404, 'Group not found'));
  const path = '/groups/g1#reply=matt&answer=Going&schedule=0';
  function AuthTarget() {
    return <p>{useLocation().state.from}</p>;
  }
  render(<AuthProvider>
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/groups/:id" element={<GroupDetail />} />
        <Route path="/login" element={<AuthTarget />} />
      </Routes>
    </MemoryRouter>
  </AuthProvider>);
  expect(await screen.findByText('This reply is for the host')).toBeVisible();
  expect(screen.queryByText(/matt|Going|Birria Corner|Record reply/)).toBeNull();
  await userEvent.click(screen.getByText('Switch account'));
  await userEvent.click(screen.getByText('Sign out'));
  expect(await screen.findByText(path)).toBeVisible();
});

it('refreshes membership for a same-tab reply and does not invent a ballot without a local plan', async () => {
  mocked.getGroup.mockResolvedValueOnce(group({ members: ['anu'] }));
  render(<AuthProvider>
    <MemoryRouter initialEntries={['/groups/g1']}>
      <Link to="#reply=dan&answer=Going&schedule=0">Open reply</Link>
      <Routes><Route path="/groups/:id" element={<GroupDetail />} /></Routes>
    </MemoryRouter>
  </AuthProvider>);
  await screen.findByText('Vote on a place');
  await userEvent.click(screen.getByText('Open reply'));
  expect(await screen.findByText('Record reply')).toBeVisible();
  expect(screen.getByText(/Meal details aren’t/)).toBeVisible();
  expect(screen.queryByText('Vote on a place')).toBeNull();
  await userEvent.click(screen.getByText('Record reply'));
  expect(screen.getByText(/Saved Going for @dan/)).toBeVisible();
  expect(screen.queryByText('Vote on a place')).toBeNull();
  localStorage.removeItem('scooch.replies.anu');
});

it('advances the host itinerary once after a vote and preserves the public branch through sharing', async () => {
  const user = userEvent.setup();
  const pin = { name: 'Birria Corner', saved: 'r1', venue: 'v1' };
  remember('anu', { id: 'g1', hosting: true, reference: '0123456789abcdef01234567', pin, title: 'Friday',
    when: '2099-02-11T20:00:00.000Z', guests: [], cover: 0 });
  mocked.getVotes.mockResolvedValue(votes({ decision: meal('r1', pin.name) }));
  mocked.getVenue.mockResolvedValue({ id: 'v1', name: pin.name, address: 'A Street', cuisine: null,
    neighborhood: null, distanceKm: null, location: { lat: 40, lon: -74 } });
  const first = renderDetail();
  expect(await screen.findByText('A Street')).toBeVisible();
  expect(plans('anu')[0].revision).toBe(1);
  first.unmount();
  renderDetail();
  await user.click(await screen.findByText('Share update'));
  await user.click(screen.getByText('Share link'));
  const url = (await navigator.clipboard.readText()).split('\n').at(-1)!;
  expect(readInvite(new URL(url).hash)).toMatchObject({ revision: 1, fixed: true, pin: { name: pin.name, venue: 'v1' } });
  expect(plans('anu')[0].revision).toBe(1);
  localStorage.removeItem('scooch.plans.v1.anu');
});

it('removes directions in an already open room when a cancellation is accepted in another tab', async () => {
  const snapshot = { id: 'g1', reference: '0123456789abcdef01234567', pin: { name: 'Cafe' }, fixed: true,
    title: 'Lunch', when: '2099-02-11T20:00:00.000Z', guests: [], cover: 0 };
  remember('anu', snapshot);
  renderDetail();
  expect(await screen.findByText('Directions')).toBeVisible();
  remember('anu', { ...snapshot, revision: 1, cancelled: true });
  act(() => { window.dispatchEvent(new StorageEvent('storage', { key: 'scooch.plans.v1.anu' })); });
  expect(screen.getByText('Cancelled')).toBeVisible();
  expect(screen.queryByText('Directions')).toBeNull();
  localStorage.removeItem('scooch.plans.v1.anu');
});

it('pauses a stale ballot and checks again on return before showing the live decision', async () => {
  // Let the initial requests and the visibility listener's passive effect settle.
  await act(async () => { renderDetail(); });
  expect(screen.getByText('Vote on a place')).toBeVisible();
  mocked.getVotes.mockRejectedValueOnce(new Error('Offline'));
  await act(async () => { document.dispatchEvent(new Event('visibilitychange')); });
  expect(screen.getByRole('alert')).toHaveTextContent('Voting paused');
  expect(card('La Esquinita')).toBeDisabled();
  expect(screen.getByRole('button', { name: /Lock it in/ })).toBeDisabled();
  mocked.getVotes.mockResolvedValue(votes({ decision: meal('r2', 'La Esquinita') }));
  await act(async () => { document.dispatchEvent(new Event('visibilitychange')); });
  expect(screen.getByRole('status')).toHaveTextContent('La Esquinita');
  expect(screen.queryByRole('alert')).toBeNull();
});

it('recognizes my merged vote on returning from discovery without inferring the winning street', async () => {
  asGuest();
  remember('dan', { id: 'g1', title: 'Maya’s lunch', when: '2099-03-01T15:00:00.000Z', cover: 1,
    pin: { name: 'Birria Corner', venue: 'v2' }, guests: [] });
  sessionStorage.setItem('scooch.voteRow.dan.g1', JSON.stringify(['r1', 'guest-save']));
  sessionStorage.setItem('scooch.shortlist.dan.g1', JSON.stringify(['v2']));
  mocked.listRestaurants.mockResolvedValue([{ _id: 'guest-save', venue_id: 'v2', name: 'Birria Corner',
    rating: null, city: 'NYC', cuisine: 'Mexican', notes: '' }]);
  try {
    renderDetail();
    expect(await screen.findByRole('link', { name: /Review my shortlist/ })).toHaveAttribute('href', '/groups/g1/discover?short=1');
    expect(await screen.findByText('By name and area')).toBeVisible();
    expect(screen.queryByRole('button', { name: 'Vote for Birria Corner' })).toBeNull();
    mocked.getVotes.mockResolvedValue(votes({ decision: meal('r1', 'Birria Corner') }));
    document.dispatchEvent(new Event('visibilitychange'));
    expect(await screen.findByText('Choose the branch')).toBeVisible();
    expect(screen.queryByText('Directions')).toBeNull();
    expect(mocked.vote).not.toHaveBeenCalled();
  } finally {
    localStorage.removeItem('scooch.plans.v1.dan');
    sessionStorage.clear();
  }
});
