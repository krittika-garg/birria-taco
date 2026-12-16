import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ApiError, setSession } from './client';
import * as api from './endpoints';

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

/** Stub fetch with one response; returns the mock to inspect the request. */
function respond(status: number, body: unknown) {
  const fetchMock = vi.fn().mockResolvedValue(json(status, body));
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

/** The path, method and JSON body of the nth request. */
function sent(fetchMock: ReturnType<typeof vi.fn>, n = 0) {
  const [url, init] = fetchMock.mock.calls[n] as [string, RequestInit];
  return {
    path: url.replace(/^\/api/, ''),
    method: init.method,
    body: init.body === undefined ? undefined : JSON.parse(init.body as string),
  };
}

/** Every object key in value, at any depth. */
function keys(value: unknown): string[] {
  if (Array.isArray(value)) return value.flatMap(keys);
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) => [k, ...keys(v)]);
  }
  return [];
}

beforeEach(() => setSession({ username: 'anu', accessToken: 'a', refreshToken: 'r' }));
afterEach(() => vi.unstubAllGlobals());

const rawGroup = {
  _id: 'g1',
  host: 'anu',
  members: ['anu', 'dan'],
  invite_token: 'tok',
  expires_at: '2026-12-13T22:00:00+00:00',
  locations: [{ user: 'dan', location: { type: 'Point', coordinates: [-73.98, 40.75] } }],
  votes: [{ user: 'dan', restaurant_id: 'r1' }],
};
const group = {
  id: 'g1',
  host: 'anu',
  members: ['anu', 'dan'],
  inviteToken: 'tok',
  expiresAt: '2026-12-13T22:00:00+00:00',
};

describe('groups', () => {
  it('converts groups and drops members’ locations and votes', async () => {
    const fetchMock = respond(200, { groups: [rawGroup] });
    await expect(api.listGroups()).resolves.toEqual([group]);
    expect(sent(fetchMock)).toMatchObject({ path: '/groups', method: 'GET' });
  });

  it('lists no groups', async () => {
    respond(200, { groups: [] });
    await expect(api.listGroups()).resolves.toEqual([]);
  });

  it('creates, gets, joins and leaves', async () => {
    let fetchMock = respond(201, { group: rawGroup });
    await expect(api.createGroup()).resolves.toEqual(group);
    expect(sent(fetchMock)).toMatchObject({ path: '/groups', method: 'POST' });

    fetchMock = respond(200, { group: rawGroup });
    await expect(api.getGroup('g1')).resolves.toEqual(group);
    expect(sent(fetchMock).path).toBe('/groups/g1');

    fetchMock = respond(200, { group: rawGroup });
    await expect(api.joinGroup('a/b')).resolves.toEqual(group);
    expect(sent(fetchMock)).toMatchObject({ path: '/groups/join/a%2Fb', method: 'POST' });

    fetchMock = respond(200, { Message: 'Left group' });
    await expect(api.leaveGroup('g1')).resolves.toBeUndefined();
    expect(sent(fetchMock)).toMatchObject({ path: '/groups/g1/leave', method: 'POST' });
  });

  it('shares a location', async () => {
    const fetchMock = respond(200, { location: { lat: 40.7, lon: -73.9 } });
    await expect(api.shareLocation('g1', { lat: 40.7, lon: -73.9 })).resolves.toEqual({ lat: 40.7, lon: -73.9 });
    expect(sent(fetchMock)).toEqual({ path: '/groups/g1/location', method: 'PUT', body: { lat: 40.7, lon: -73.9 } });
  });

  it('gets a pick, with and without a midpoint, or none', async () => {
    respond(200, { pick: { cuisine: 'Mexican', why: 'Everyone rates it 7+.', score: 8.1, midpoint: 'Union Square' } });
    await expect(api.getPick('g1')).resolves.toEqual({
      cuisine: 'Mexican', why: 'Everyone rates it 7+.', score: 8.1, midpoint: 'Union Square',
    });
    respond(200, { pick: { cuisine: 'Thai', why: 'x', score: 7, midpoint: null } });
    expect((await api.getPick('g1'))?.midpoint).toBeNull();
    respond(200, { pick: null });
    await expect(api.getPick('g1')).resolves.toBeNull();
  });
});

describe('getSuggestions', () => {
  const rawSuggestion = {
    restaurant_id: 'r1', name: 'Birria Corner', cuisine: 'Mexican', group_score: 8.6, estimated: 1,
    rating: 8.5, saved_by: 2, distance_km: 0.4, avg_km: 3, est_trip_min: 12,
  };

  it('converts suggestions, including null cuisine, rating and pick', async () => {
    const fetchMock = respond(200, {
      midpoint: { lat: 40.73, lon: -73.99 },
      radius_km: 3,
      pick: null,
      suggestions: [rawSuggestion, { ...rawSuggestion, restaurant_id: 'r2', cuisine: null, rating: null }],
    });
    const result = await api.getSuggestions('g1', { radiusKm: 3, limit: 5 });
    expect(sent(fetchMock).path).toBe('/groups/g1/suggestions?radius_km=3&limit=5');
    expect(result).toEqual({
      midpoint: { lat: 40.73, lon: -73.99 },
      radiusKm: 3,
      pick: null,
      // Missing from an older API: none.
      catalog: [],
      suggestions: [
        {
          restaurantId: 'r1', name: 'Birria Corner', cuisine: 'Mexican', groupScore: 8.6, estimated: 1,
          rating: 8.5, savedBy: 2, distanceKm: 0.4, avgKm: 3, estTripMin: 12,
        },
        {
          restaurantId: 'r2', name: 'Birria Corner', cuisine: null, groupScore: 8.6, estimated: 1,
          rating: null, savedBy: 2, distanceKm: 0.4, avgKm: 3, estTripMin: 12,
        },
      ],
    });
  });

  it('sends no query string by default, and passes an empty list through', async () => {
    const fetchMock = respond(200, {
      midpoint: { lat: 1, lon: 2 }, radius_km: 2,
      pick: { cuisine: 'Thai', why: 'x', score: 7, midpoint: 'Astoria' }, suggestions: [],
    });
    const result = await api.getSuggestions('g1');
    expect(sent(fetchMock).path).toBe('/groups/g1/suggestions');
    expect(result?.suggestions).toEqual([]);
    expect(result?.pick?.midpoint).toBe('Astoria');
  });

  it('converts catalog suggestions', async () => {
    respond(200, {
      midpoint: { lat: 1, lon: 2 }, radius_km: 2, pick: null, suggestions: [],
      catalog_suggestions: [{
        venue_id: 'v1', source: 'catalog', name: 'Jerk Spot', cuisine: 'Caribbean', address: '1 Main St',
        distance_km: 0.4, avg_km: 3, est_trip_min: 12,
      }],
    });
    expect((await api.getSuggestions('g1'))?.catalog).toEqual([{
      venueId: 'v1', name: 'Jerk Spot', cuisine: 'Caribbean', address: '1 Main St',
      distanceKm: 0.4, avgKm: 3, estTripMin: 12,
    }]);
  });

  it('is null before anyone shares a location', async () => {
    respond(404, { Message: 'No member has shared a location yet' });
    await expect(api.getSuggestions('g1')).resolves.toBeNull();
  });

  it('still throws when the group is gone', async () => {
    respond(404, { Message: 'Group not found or expired' });
    await expect(api.getSuggestions('g1')).rejects.toMatchObject({ status: 404 });
  });
});

describe('votes', () => {
  const rawMeal = {
    meal_id: 'm1', restaurant_id: 'r1', name: 'Birria Corner', cuisine: null, members: ['anu', 'dan'],
    decided_by: 'anu', decided_at: '2026-12-13T20:00:00+00:00',
  };
  const meal = {
    mealId: 'm1', restaurantId: 'r1', venueId: null, name: 'Birria Corner', cuisine: null, members: ['anu', 'dan'],
    decidedBy: 'anu', decidedAt: '2026-12-13T20:00:00+00:00',
  };

  it('votes', async () => {
    let fetchMock = respond(200, { vote: { restaurant_id: 'r1' } });
    await api.vote('g1', { restaurantId: 'r1' });
    expect(sent(fetchMock)).toEqual({ path: '/groups/g1/vote', method: 'PUT', body: { restaurant_id: 'r1' } });

    fetchMock = respond(200, { vote: { restaurant_id: null, venue_id: 'v1' } });
    await api.vote('g1', { venueId: 'v1' });
    expect(sent(fetchMock).body).toEqual({ venue_id: 'v1' });
  });

  it('converts an open tally with no vote of mine', async () => {
    respond(200, { tally: [{ restaurant_id: 'r1', name: 'Birria Corner', votes: 2 }], my_vote: null, voted: 2, members: 3, decision: null });
    await expect(api.getVotes('g1')).resolves.toEqual({
      tally: [{ restaurantId: 'r1', venueId: null, name: 'Birria Corner', votes: 2 }],
      catalogTally: [], myVote: null, myVoteVenueId: null, voted: 2, members: 3, decision: null,
    });
  });

  it('converts votes for catalog places and a decision on one', async () => {
    respond(200, {
      tally: [{ restaurant_id: 'r1', venue_id: 'v9', name: 'Birria Corner', votes: 1 }],
      catalog_tally: [{ venue_id: 'v1', name: 'Jerk Spot', votes: 2 }],
      my_vote: null, my_vote_venue_id: 'v1', voted: 3, members: 3,
      decision: { ...rawMeal, restaurant_id: null, venue_id: 'v1' },
    });
    await expect(api.getVotes('g1')).resolves.toEqual({
      tally: [{ restaurantId: 'r1', venueId: 'v9', name: 'Birria Corner', votes: 1 }],
      catalogTally: [{ venueId: 'v1', name: 'Jerk Spot', votes: 2 }],
      myVote: null, myVoteVenueId: 'v1', voted: 3, members: 3,
      decision: { ...meal, restaurantId: null, venueId: 'v1' },
    });
  });

  it('converts a decided tally', async () => {
    respond(200, { tally: [], my_vote: 'r1', voted: 0, members: 2, decision: rawMeal });
    const votes = await api.getVotes('g1');
    expect(votes.myVote).toBe('r1');
    expect(votes.decision).toEqual(meal);
  });

  it('decides on the leader, or on a place', async () => {
    let fetchMock = respond(201, { meal: rawMeal });
    await expect(api.decide('g1')).resolves.toEqual(meal);
    expect(sent(fetchMock)).toEqual({ path: '/groups/g1/decide', method: 'POST', body: {} });

    fetchMock = respond(201, { meal: { ...rawMeal, cuisine: 'Mexican' } });
    expect((await api.decide('g1', { restaurantId: 'r2' })).cuisine).toBe('Mexican');
    expect(sent(fetchMock).body).toEqual({ restaurant_id: 'r2' });

    fetchMock = respond(201, { meal: { ...rawMeal, restaurant_id: null, venue_id: 'v1' } });
    expect(await api.decide('g1', { venueId: 'v1' })).toMatchObject({ restaurantId: null, venueId: 'v1' });
    expect(sent(fetchMock).body).toEqual({ venue_id: 'v1' });
  });

  it('surfaces a tie as a 409', async () => {
    respond(409, { Message: 'The vote is tied; pass restaurant_id to decide' });
    await expect(api.decide('g1')).rejects.toMatchObject({ status: 409 });
  });
});

describe('notes', () => {
  const rawOwn = {
    id: 'n1', text: 'Get the consomé', restaurant_id: null, place_name: 'Corner',
    neighborhood: null, created_at: '2026-12-01T00:00:00+00:00', expires_at: '2027-03-01T00:00:00+00:00',
  };

  it('leaves a note here, with no restaurant or neighborhood', async () => {
    const fetchMock = respond(201, { note: rawOwn });
    await expect(api.createNote({ text: 'Get the consomé', lat: 40.7, lon: -73.9, placeName: 'Corner' })).resolves.toEqual({
      id: 'n1', text: 'Get the consomé', restaurantId: null, placeName: 'Corner',
      neighborhood: null, createdAt: '2026-12-01T00:00:00+00:00', expiresAt: '2027-03-01T00:00:00+00:00', photoUrl: null,
    });
    expect(sent(fetchMock).body).toEqual({ text: 'Get the consomé', lat: 40.7, lon: -73.9, place_name: 'Corner' });
  });

  it('leaves a note at a saved place', async () => {
    const fetchMock = respond(201, {
      note: { ...rawOwn, restaurant_id: 'r1', neighborhood: { name: 'Flatiron', code: 'MN0501' } },
    });
    const note = await api.createNote({ text: 'hi', restaurantId: 'r1' });
    expect(sent(fetchMock).body).toEqual({ text: 'hi', restaurant_id: 'r1' });
    expect(note.restaurantId).toBe('r1');
    expect(note.neighborhood).toEqual({ name: 'Flatiron', code: 'MN0501' });
  });

  it('deletes a note', async () => {
    const fetchMock = respond(200, { Message: 'Note deleted' });
    await expect(api.deleteNote('n1')).resolves.toBeUndefined();
    expect(sent(fetchMock)).toMatchObject({ path: '/notes/n1', method: 'DELETE' });
  });

  it('finds nearby notes, with and without a neighborhood', async () => {
    const found = {
      id: 'n2', author: 'dan', text: 'hello', place_name: 'Corner',
      neighborhood: { name: 'Flatiron', code: 'MN0501' }, distance_m: 50, created_at: '2026-12-01T00:00:00+00:00',
    };
    const fetchMock = respond(200, { notes: [found, { ...found, id: 'n3', neighborhood: null, distance_m: 150 }] });
    const notes = await api.nearbyNotes({ lat: 40.7, lon: -73.9 });
    expect(sent(fetchMock)).toEqual({ path: '/notes/nearby', method: 'POST', body: { lat: 40.7, lon: -73.9 } });
    expect(notes).toEqual([
      {
        id: 'n2', author: 'dan', text: 'hello', placeName: 'Corner',
        neighborhood: { name: 'Flatiron', code: 'MN0501' }, distanceM: 50, createdAt: '2026-12-01T00:00:00+00:00',
      },
      {
        id: 'n3', author: 'dan', text: 'hello', placeName: 'Corner',
        neighborhood: null, distanceM: 150, createdAt: '2026-12-01T00:00:00+00:00',
      },
    ]);
  });

  it('finds no notes', async () => {
    respond(200, { notes: [] });
    await expect(api.nearbyNotes({ lat: 1, lon: 2 })).resolves.toEqual([]);
  });

  it('gives the seconds to wait when rate limited', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ Message: 'Too many nearby lookups; try again later', retry_after: 42 }), {
        status: 429, headers: { 'Content-Type': 'application/json', 'Retry-After': '42' },
      }),
    ));
    const error = await api.nearbyNotes({ lat: 1, lon: 2 }).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ status: 429, retryAfter: 42 });
  });

  it('counts notes', async () => {
    const fetchMock = respond(200, { username: 'anu', notes: 0 });
    await expect(api.getNoteCount('anu')).resolves.toBe(0);
    expect(sent(fetchMock).path).toBe('/users/anu/notes/count');
  });
});

describe('badges and wrapped', () => {
  it('converts earned and unearned badges', async () => {
    const fetchMock = respond(200, {
      user: 'anu',
      badges: [
        { id: 'first_ranking', label: 'First ranking', earned: true, progress: 1, target: 1, earned_at: '2026-12-01' },
        { id: 'ranked_10', label: 'Ranked 10', earned: false, progress: 3, target: 10, earned_at: null },
      ],
    });
    await expect(api.getBadges('anu')).resolves.toEqual([
      { id: 'first_ranking', label: 'First ranking', earned: true, progress: 1, target: 1, earnedAt: '2026-12-01' },
      { id: 'ranked_10', label: 'Ranked 10', earned: false, progress: 3, target: 10, earnedAt: null },
    ]);
    expect(sent(fetchMock).path).toBe('/users/anu/badges');
  });

  it('converts a full year', async () => {
    const fetchMock = respond(200, {
      year: 2026, places: 23, top_cuisine: 'Mexican', top_cuisine_count: 14, number_1: 'La Esquinita',
      beat: 11, home_turf: 'Williamsburg', eaten_with: 'dan',
    });
    await expect(api.getWrapped('anu', 2026)).resolves.toEqual({
      year: 2026, places: 23, topCuisine: 'Mexican', topCuisineCount: 14, number1: 'La Esquinita',
      beat: 11, homeTurf: 'Williamsburg', eatenWith: 'dan',
    });
    expect(sent(fetchMock).path).toBe('/users/anu/wrapped?year=2026');
  });

  it('converts an empty year, defaulting to this one', async () => {
    const fetchMock = respond(200, {
      year: 2026, places: 0, top_cuisine: null, top_cuisine_count: 0, number_1: null,
      beat: 0, home_turf: null, eaten_with: null,
    });
    await expect(api.getWrapped('anu')).resolves.toEqual({
      year: 2026, places: 0, topCuisine: null, topCuisineCount: 0, number1: null,
      beat: 0, homeTurf: null, eatenWith: null,
    });
    expect(sent(fetchMock).path).toBe('/users/anu/wrapped');
  });
});

describe('taste', () => {
  const rawProfile = {
    cuisines: [{ cuisine: 'Thai', score: 9, source: 'override', ranked: 0 }],
    mean: 7.2,
    ranked: 4,
    quiz: { type: 'HNCS', words: ['heat', 'new', 'casual', 'soft'], taken_at: '2026-12-01T00:00:00+00:00' },
    overrides: { Thai: 'love', 'Latin American': 'meh' },
    restrictions: { diet: ['gluten_free'], allergies: ['tree_nut'] },
  };
  const profile = {
    cuisines: [{ cuisine: 'Thai', score: 9, source: 'override', ranked: 0 }],
    mean: 7.2,
    ranked: 4,
    quiz: { type: 'HNCS', words: ['heat', 'new', 'casual', 'soft'], takenAt: '2026-12-01T00:00:00+00:00' },
    // Keys are data: kept as the server sends them.
    overrides: { Thai: 'love', 'Latin American': 'meh' },
    restrictions: { diet: ['gluten_free'], allergies: ['tree_nut'] },
  };
  const emptyRaw = {
    cuisines: [], mean: null, ranked: 0, quiz: null, overrides: {}, restrictions: { diet: [], allergies: [] },
  };

  it('gets the quiz', async () => {
    const quiz = { version: 1, questions: [{ id: 'friday', text: 'Friday night?', options: [{ id: 'truck', text: 'A truck' }] }] };
    respond(200, quiz);
    await expect(api.getTasteQuiz()).resolves.toEqual(quiz);
  });

  it('converts a full profile', async () => {
    const fetchMock = respond(200, { profile: rawProfile });
    await expect(api.getTasteProfile()).resolves.toEqual(profile);
    expect(sent(fetchMock).path).toBe('/taste-profile');
  });

  it('converts a new user’s empty profile', async () => {
    respond(200, { profile: emptyRaw });
    await expect(api.getTasteProfile()).resolves.toEqual({
      cuisines: [], mean: null, ranked: 0, quiz: null, overrides: {}, restrictions: { diet: [], allergies: [] },
    });
  });

  it('submits quiz answers', async () => {
    const fetchMock = respond(200, {
      result: { type: 'HNCS', words: ['heat'], vector: { 'Middle Eastern': 7.5 } },
      profile: rawProfile,
    });
    await expect(api.submitTasteQuiz({ friday: 'truck' })).resolves.toEqual({
      result: { type: 'HNCS', words: ['heat'], vector: { 'Middle Eastern': 7.5 } },
      profile,
    });
    expect(sent(fetchMock)).toEqual({ path: '/taste-quiz', method: 'POST', body: { answers: { friday: 'truck' } } });
  });

  it('replaces overrides and restrictions', async () => {
    let fetchMock = respond(200, { profile: emptyRaw });
    await api.setTasteOverrides({ Thai: 'avoid' });
    expect(sent(fetchMock)).toEqual({ path: '/taste-profile/overrides', method: 'PUT', body: { overrides: { Thai: 'avoid' } } });

    fetchMock = respond(200, { profile: rawProfile });
    const saved = await api.setTasteRestrictions({ diet: ['vegan'], allergies: [] });
    expect(sent(fetchMock)).toEqual({
      path: '/taste-profile/restrictions', method: 'PUT', body: { diet: ['vegan'], allergies: [] },
    });
    expect(saved).toEqual(profile);
  });
});

describe('venues and neighborhoods', () => {
  const rawVenue = {
    _id: 'dohmh-1', name: "Joe's Pizza", name_key: "joe's pizza", address: '7 Carmine Street, Manhattan, NY 10014',
    cuisine: 'Pizza', last_inspection: '2026-07-30', source: { dataset: '43nn-pn8j', camis: '1' },
    location: { type: 'Point', coordinates: [-74.0021, 40.7306] },
    neighborhood: { name: 'Greenwich Village', borough: 'Manhattan', code: 'MN0201' },
  };
  const venue = {
    id: 'dohmh-1', name: "Joe's Pizza", address: '7 Carmine Street, Manhattan, NY 10014', cuisine: 'Pizza',
    location: { lat: 40.7306, lon: -74.0021 },
    neighborhood: { name: 'Greenwich Village', borough: 'Manhattan', code: 'MN0201' },
    distanceKm: null,
  };

  it('searches by name', async () => {
    const fetchMock = respond(200, { venues: [rawVenue] });
    await expect(api.searchVenues({ q: "joe's" })).resolves.toEqual([venue]);
    expect(sent(fetchMock).path).toBe("/venues?q=joe%27s");
  });

  it('searches near a point, with null cuisine and neighborhood', async () => {
    const fetchMock = respond(200, {
      venues: [{ ...rawVenue, cuisine: null, neighborhood: null, distance_km: 0.27 }],
    });
    const [found] = await api.searchVenues({ q: 'joe', near: { lat: 40.73, lon: -74 }, limit: 5 });
    expect(sent(fetchMock).path).toBe('/venues?q=joe&lat=40.73&lon=-74&limit=5');
    expect(found).toEqual({ ...venue, cuisine: null, neighborhood: null, distanceKm: 0.27 });
  });

  it('gets one venue', async () => {
    const fetchMock = respond(200, { venue: rawVenue });
    await expect(api.getVenue('dohmh-1')).resolves.toEqual(venue);
    expect(sent(fetchMock).path).toBe('/venues/dohmh-1');
  });

  it('links a new restaurant to a venue', async () => {
    const saved = { _id: 'r1', name: "Joe's Pizza", city: 'New York', cuisine: 'Pizza', notes: '', rating: null };
    let fetchMock = respond(201, { restaurant: saved });
    await api.addRestaurant({ name: "Joe's Pizza", city: 'New York', venueId: 'dohmh-1' });
    expect(sent(fetchMock).body).toEqual({ name: "Joe's Pizza", city: 'New York', venue_id: 'dohmh-1' });

    fetchMock = respond(201, { restaurant: saved });
    await api.addRestaurant({ name: 'Somewhere', city: 'New York' });
    expect(sent(fetchMock).body).toEqual({ name: 'Somewhere', city: 'New York' });
  });

  it('lists neighborhoods with their centers, without logging in', async () => {
    const fetchMock = respond(200, {
      neighborhoods: [{
        ancestors: ['us'], borough: 'Brooklyn', code: 'BK0101', name: 'Greenpoint', parent_id: 'x',
        residential: true, type: 'neighborhood', location: { type: 'Point', coordinates: [-73.95, 40.73] },
      }],
    });
    await expect(api.listNeighborhoods('Brooklyn')).resolves.toEqual([
      { code: 'BK0101', name: 'Greenpoint', borough: 'Brooklyn', center: { lat: 40.73, lon: -73.95 }, residential: true },
    ]);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toMatch(/\/neighborhoods\?borough=Brooklyn$/);
    expect((init.headers as Record<string, string>).Authorization).toBeUndefined();
  });
});

describe('no snake_case reaches the screens', () => {
  it('has no underscore keys in converted results', async () => {
    const results: unknown[] = [];
    respond(200, { groups: [rawGroup] });
    results.push(await api.listGroups());
    respond(200, {
      venues: [{
        _id: 'v', name: 'n', name_key: 'n', address: 'a', cuisine: null, last_inspection: 'x',
        source: { dataset: 'd', camis: 'c' }, location: { type: 'Point', coordinates: [1, 2] },
        neighborhood: null, distance_km: 1,
      }],
    });
    results.push(await api.searchVenues({ q: 'n' }));
    respond(200, {
      year: 2026, places: 0, top_cuisine: null, top_cuisine_count: 0, number_1: null,
      beat: 0, home_turf: null, eaten_with: null,
    });
    results.push(await api.getWrapped('anu'));
    expect(keys(results).filter((k) => k.includes('_'))).toEqual([]);
  });
});
