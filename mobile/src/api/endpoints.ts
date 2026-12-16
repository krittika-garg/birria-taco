/**
 * Typed wrappers for the backend endpoints the app uses.
 *
 * The API speaks snake_case; this file is the only place that does.
 * Each response goes through an explicit converter to the camelCase
 * types below (not a generic key mapper: some responses, like taste
 * overrides, are keyed by data that must stay as it is). Restaurant,
 * RankingEntry and RankStep predate this and are still the raw shapes.
 */
import { ApiError, BASE_URL, api, type TokenResponse } from './client';
import type { Allergy, Borough, Diet, TasteLevel } from './vocab';

export type Status = 'visited' | 'want_to_try';
export type Bucket = 'liked' | 'fine' | 'disliked';
export type Answer = 'better' | 'worse' | 'same';

export interface Restaurant {
  venue_id?: string | null;
  _id: string;
  name: string;
  city: string;
  cuisine: string;
  notes: string;
  rating: number | null;
  status?: Status;
  /** Where it is, as stored: null or absent when it was saved without one. */
  location?: ApiPoint | null;
}

export interface NewRestaurant {
  name: string;
  city: string;
  cuisine?: string;
  notes?: string;
  status?: Status;
  rating?: number;
  lat?: number;
  lon?: number;
  /** Link to a catalog venue: the server takes its name, location and cuisine. */
  venueId?: string;
}

export interface RankingEntry {
  restaurant_id: string;
  bucket: Bucket;
  ranked_at: string;
  score: number;
}

export type RankStep =
  | { done: true; position: number }
  | { done: false; session_id: string; compare: Restaurant };

export const login = (username: string, password: string) =>
  api<TokenResponse>('/login', { method: 'POST', body: { username, password }, auth: false });

export const register = (username: string, password: string) =>
  api<TokenResponse>('/register', { method: 'POST', body: { username, password }, auth: false });

export const logout = (refreshToken: string) =>
  api<unknown>('/logout', { method: 'POST', body: { refresh_token: refreshToken }, auth: false });

export const logoutAll = () =>
  api<{ sessions_ended: number }>('/logout/all', { method: 'POST' });

export const getFollowers = (username: string) =>
  api<{ followers: string[] }>(`/users/${encodeURIComponent(username)}/followers`).then((r) => r.followers);

export const getFollowing = (username: string) =>
  api<{ following: string[] }>(`/users/${encodeURIComponent(username)}/following`).then((r) => r.following);

export const follow = (username: string) =>
  api<unknown>(`/users/${encodeURIComponent(username)}/follow`, { method: 'POST' });

export const unfollow = (username: string) =>
  api<unknown>(`/users/${encodeURIComponent(username)}/follow`, { method: 'DELETE' });

export const listRestaurants = () =>
  api<{ restaurants: Restaurant[] }>('/restaurants').then((r) => r.restaurants);

export const addRestaurant = ({ venueId, ...rest }: NewRestaurant) =>
  api<{ restaurant: Restaurant }>('/restaurants', {
    method: 'POST',
    body: venueId === undefined ? rest : { ...rest, venue_id: venueId },
  }).then((r) => r.restaurant);

export const getRankings = () =>
  api<{ rankings: RankingEntry[] }>('/rankings').then((r) => r.rankings);

export const startRanking = (restaurantId: string, bucket: Bucket) =>
  api<RankStep>('/rank-sessions', {
    method: 'POST',
    body: { restaurant_id: restaurantId, bucket },
  });

export const answerRanking = (sessionId: string, answer: Answer) =>
  api<RankStep>(`/rank-sessions/${encodeURIComponent(sessionId)}/answer`, {
    method: 'POST',
    body: { answer },
  });

// --- helpers ---------------------------------------------------------

const enc = encodeURIComponent;

/** A query string from the params that are set, e.g. '?q=joe&limit=5'. */
function query(params: Record<string, string | number | undefined>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '') search.set(key, String(value));
  }
  const text = search.toString();
  return text ? `?${text}` : '';
}

export interface LatLon {
  lat: number;
  lon: number;
}

export interface ApiPoint {
  type: 'Point';
  coordinates: [number, number]; // GeoJSON order: [lon, lat]
}

const fromPoint = ({ coordinates: [lon, lat] }: ApiPoint): LatLon => ({ lat, lon });

// --- groups --------------------------------------------------------------

export interface Group {
  id: string;
  host: string;
  members: string[];
  inviteToken: string;
  /** ISO time the group closes. Expired groups 404. */
  expiresAt: string;
}

interface ApiGroup {
  _id: string;
  host: string;
  members: string[];
  invite_token: string;
  expires_at: string;
  // The raw doc also carries locations and votes; they are dropped here
  // on purpose (who is where, and who voted for what, stay private).
}

const toGroup = (g: ApiGroup): Group => ({
  id: g._id,
  host: g.host,
  members: g.members,
  inviteToken: g.invite_token,
  expiresAt: g.expires_at,
});

/** Your live groups, newest first. */
export const listGroups = () =>
  api<{ groups: ApiGroup[] }>('/groups').then((r) => r.groups.map(toGroup));

export const createGroup = () =>
  api<{ group: ApiGroup }>('/groups', { method: 'POST' }).then((r) => toGroup(r.group));

/** 404 when it doesn't exist, has expired, or you aren't a member. */
export const getGroup = (groupId: string) =>
  api<{ group: ApiGroup }>(`/groups/${enc(groupId)}`).then((r) => toGroup(r.group));

/** Join through an invite token; joining twice is fine. 404 when expired. */
export const joinGroup = (token: string) =>
  api<{ group: ApiGroup }>(`/groups/join/${enc(token)}`, { method: 'POST' }).then((r) =>
    toGroup(r.group),
  );

/** 409 for the host, who can't leave. */
export const leaveGroup = (groupId: string) =>
  api<unknown>(`/groups/${enc(groupId)}/leave`, { method: 'POST' }).then(() => undefined);

/** Share (or replace) your location with the group. */
export const shareLocation = (groupId: string, where: LatLon) =>
  api<{ location: LatLon }>(`/groups/${enc(groupId)}/location`, {
    method: 'PUT',
    body: { lat: where.lat, lon: where.lon },
  }).then((r) => r.location);

export interface GroupPick {
  cuisine: string;
  /** One line on why, e.g. "Everyone rates it 7+." */
  why: string;
  score: number;
  /** The neighborhood at the fair midpoint; null until someone shares a location. */
  midpoint: string | null;
}

interface ApiPick {
  cuisine: string;
  why: string;
  score: number;
  midpoint: string | null;
}

const toPick = (p: ApiPick | null): GroupPick | null =>
  p && { cuisine: p.cuisine, why: p.why, score: p.score, midpoint: p.midpoint };

/** The group's cuisine pick, or null when nobody has cuisine opinions yet. */
export const getPick = (groupId: string) =>
  api<{ pick: ApiPick | null }>(`/groups/${enc(groupId)}/pick`).then((r) => toPick(r.pick));

export interface Suggestion {
  restaurantId: string;
  name: string;
  cuisine: string | null;
  groupScore: number;
  /** How many members' scores were predicted rather than known. */
  estimated: number;
  /** The members' average own rating, or null when nobody rated it. */
  rating: number | null;
  savedBy: number;
  distanceKm: number;
  avgKm: number;
  estTripMin: number;
}

interface ApiSuggestion {
  restaurant_id: string;
  name: string;
  cuisine: string | null;
  group_score: number;
  estimated: number;
  rating: number | null;
  saved_by: number;
  distance_km: number;
  avg_km: number;
  est_trip_min: number;
}

const toSuggestion = (s: ApiSuggestion): Suggestion => ({
  restaurantId: s.restaurant_id,
  name: s.name,
  cuisine: s.cuisine,
  groupScore: s.group_score,
  estimated: s.estimated,
  rating: s.rating,
  savedBy: s.saved_by,
  distanceKm: s.distance_km,
  avgKm: s.avg_km,
  estTripMin: s.est_trip_min,
});

/** A catalog place no member has saved, in the picked cuisine. */
export interface CatalogSuggestion {
  venueId: string;
  name: string;
  cuisine: string | null;
  address: string | null;
  distanceKm: number;
  avgKm: number;
  estTripMin: number;
}

interface ApiCatalogSuggestion {
  venue_id: string;
  source: 'catalog';
  name: string;
  cuisine: string | null;
  address: string | null;
  distance_km: number;
  avg_km: number;
  est_trip_min: number;
}

const toCatalogSuggestion = (s: ApiCatalogSuggestion): CatalogSuggestion => ({
  venueId: s.venue_id,
  name: s.name,
  cuisine: s.cuisine,
  address: s.address,
  distanceKm: s.distance_km,
  avgKm: s.avg_km,
  estTripMin: s.est_trip_min,
});

export interface Suggestions {
  midpoint: LatLon;
  radiusKm: number;
  pick: GroupPick | null;
  /** Best group score first; empty when nobody saved a place nearby. */
  suggestions: Suggestion[];
  /** Nearest first; empty unless none of suggestions is in the picked cuisine. */
  catalog: CatalogSuggestion[];
}

interface ApiSuggestions {
  midpoint: LatLon;
  radius_km: number;
  pick: ApiPick | null;
  suggestions: ApiSuggestion[];
  /** Absent from an API older than this app. */
  catalog_suggestions?: ApiCatalogSuggestion[];
}

/** The backend's 404 message when no member has shared a location. */
const NO_LOCATIONS = 'No member has shared a location yet';

/**
 * Places members saved near the group's fair midpoint, or null when no
 * member has shared a location yet. Other errors (like the group being
 * gone) still throw.
 */
export async function getSuggestions(
  groupId: string,
  options: { radiusKm?: number; limit?: number } = {},
): Promise<Suggestions | null> {
  try {
    const r = await api<ApiSuggestions>(
      `/groups/${enc(groupId)}/suggestions${query({ radius_km: options.radiusKm, limit: options.limit })}`,
    );
    return {
      midpoint: { lat: r.midpoint.lat, lon: r.midpoint.lon },
      radiusKm: r.radius_km,
      pick: toPick(r.pick),
      suggestions: r.suggestions.map(toSuggestion),
      catalog: (r.catalog_suggestions ?? []).map(toCatalogSuggestion),
    };
  } catch (error) {
    if (error instanceof ApiError && error.status === 404 && error.message === NO_LOCATIONS) {
      return null;
    }
    throw error;
  }
}

// --- votes ---------------------------------------------------------------

/** A place any member saved, or a catalog venue. */
export type PlaceChoice = { restaurantId: string } | { venueId: string };

const choiceBody = (choice: PlaceChoice) =>
  'venueId' in choice ? { venue_id: choice.venueId } : { restaurant_id: choice.restaurantId };

/** Vote for a place, replacing your earlier vote. 409 once decided. */
export const vote = (groupId: string, choice: PlaceChoice) =>
  api<unknown>(`/groups/${enc(groupId)}/vote`, { method: 'PUT', body: choiceBody(choice) }).then(() => undefined);

export interface TallyEntry {
  /** One entry stands for each place; votes for its other entries count too. */
  restaurantId: string;
  /** The catalog venue it is linked to, or null. */
  venueId: string | null;
  name: string;
  votes: number;
}

/** Votes for a catalog venue no member has saved. */
export interface CatalogTallyEntry {
  venueId: string;
  name: string;
  votes: number;
}

export interface Meal {
  mealId: string;
  /** Null when it was decided on a catalog venue nobody had saved. */
  restaurantId: string | null;
  venueId: string | null;
  name: string;
  cuisine: string | null;
  members: string[];
  decidedBy: string;
  decidedAt: string;
}

interface ApiMeal {
  meal_id: string;
  restaurant_id: string | null;
  venue_id?: string | null;
  name: string;
  cuisine: string | null;
  members: string[];
  decided_by: string;
  decided_at: string;
}

const toMeal = (m: ApiMeal): Meal => ({
  mealId: m.meal_id,
  restaurantId: m.restaurant_id,
  venueId: m.venue_id ?? null,
  name: m.name,
  cuisine: m.cuisine,
  members: m.members,
  decidedBy: m.decided_by,
  decidedAt: m.decided_at,
});

export interface Votes {
  /** Most votes first. */
  tally: TallyEntry[];
  /** Most votes first. */
  catalogTally: CatalogTallyEntry[];
  /** The tally entry your vote counts for, or null. */
  myVote: string | null;
  /** The catalogTally entry your vote counts for, or null. */
  myVoteVenueId: string | null;
  voted: number;
  members: number;
  /** The host's decision; once set, voting is closed. */
  decision: Meal | null;
}

interface ApiVotes {
  tally: { restaurant_id: string; venue_id?: string | null; name: string; votes: number }[];
  /** This and the other optional fields are absent from an older API. */
  catalog_tally?: { venue_id: string; name: string; votes: number }[];
  my_vote: string | null;
  my_vote_venue_id?: string | null;
  voted: number;
  members: number;
  decision: ApiMeal | null;
}

export const getVotes = (groupId: string) =>
  api<ApiVotes>(`/groups/${enc(groupId)}/votes`).then(
    (r): Votes => ({
      tally: r.tally.map((t) => ({
        restaurantId: t.restaurant_id, venueId: t.venue_id ?? null, name: t.name, votes: t.votes,
      })),
      catalogTally: (r.catalog_tally ?? []).map((t) => ({ venueId: t.venue_id, name: t.name, votes: t.votes })),
      myVote: r.my_vote,
      myVoteVenueId: r.my_vote_venue_id ?? null,
      voted: r.voted,
      members: r.members,
      decision: r.decision && toMeal(r.decision),
    }),
  );

/**
 * Host only: settle on a place. Without a choice, takes the vote leader;
 * that 409s on a tie, no votes or a leader no member saved, so pass the
 * place the host taps.
 */
export const decide = (groupId: string, choice?: PlaceChoice) =>
  api<{ meal: ApiMeal }>(`/groups/${enc(groupId)}/decide`, {
    method: 'POST',
    body: choice ? choiceBody(choice) : {},
  }).then((r) => toMeal(r.meal));

// --- notes ---------------------------------------------------------------

export interface NoteNeighborhood {
  name: string;
  code: string;
}

/** A note as its author sees it after leaving it. */
export interface OwnNote {
  id: string;
  text: string;
  /** The saved place it was left at, or null for a note left "here". */
  restaurantId: string | null;
  placeName: string;
  neighborhood: NoteNeighborhood | null;
  createdAt: string;
  expiresAt: string;
  /** A square photo, or null. */
  photoUrl: string | null;
}

/** A note as a reader finds it: no coordinates, a rounded distance. */
export interface FoundNote {
  id: string;
  author: string;
  text: string;
  placeName: string;
  neighborhood: NoteNeighborhood | null;
  /** 50, 100 or 150. */
  distanceM: number;
  createdAt: string;
}

interface ApiOwnNote {
  id: string;
  text: string;
  restaurant_id: string | null;
  place_name: string;
  neighborhood: NoteNeighborhood | null;
  created_at: string;
  expires_at: string;
  photo_url?: string | null;
}

interface ApiFoundNote {
  id: string;
  author: string;
  text: string;
  place_name: string;
  neighborhood: NoteNeighborhood | null;
  distance_m: number;
  created_at: string;
}

const toNeighborhoodName = (n: NoteNeighborhood | null) => n && { name: n.name, code: n.code };

/** Leave a note at one of your saved places, or at a point you name. */
export type NewNote = (
  | { text: string; restaurantId: string }
  | { text: string; lat: number; lon: number; placeName: string }
) & {
  /** A square JPEG as a data: URL. */
  photo?: string;
};

export const MAX_NOTE_LENGTH = 280;

export const createNote = (note: NewNote) =>
  api<{ note: ApiOwnNote }>('/notes', {
    method: 'POST',
    body:
      'restaurantId' in note
        ? { text: note.text, restaurant_id: note.restaurantId, photo: note.photo }
        : { text: note.text, lat: note.lat, lon: note.lon, place_name: note.placeName, photo: note.photo },
  }).then(
    ({ note: n }): OwnNote => ({
      id: n.id,
      text: n.text,
      restaurantId: n.restaurant_id,
      placeName: n.place_name,
      neighborhood: toNeighborhoodName(n.neighborhood),
      createdAt: n.created_at,
      expiresAt: n.expires_at,
      photoUrl: n.photo_url ? BASE_URL + n.photo_url : null, // the server's link is relative to the API
    }),
  );

/** One of your notes, with where you left it (null when the server leaves it out). */
export interface MyNote extends OwnNote {
  lat: number | null;
  lon: number | null;
}

/** All your own notes, expired ones too, oldest first. Needs the backend's GET /notes (see the notes-view PR). */
export const listMyNotes = () =>
  api<{ notes: (ApiOwnNote & { lat?: number; lon?: number })[] }>('/notes').then((r) =>
    r.notes.map(
      (n): MyNote => ({
        id: n.id,
        text: n.text,
        restaurantId: n.restaurant_id,
        placeName: n.place_name,
        neighborhood: toNeighborhoodName(n.neighborhood),
        createdAt: n.created_at,
        expiresAt: n.expires_at,
        photoUrl: n.photo_url ? BASE_URL + n.photo_url : null, // the server's link is relative to the API
        lat: n.lat ?? null,
        lon: n.lon ?? null,
      }),
    ),
  );

/** Your own notes only; anyone else's 404s. */
export const deleteNote = (noteId: string) =>
  api<unknown>(`/notes/${enc(noteId)}`, { method: 'DELETE' }).then(() => undefined);

/**
 * Up to 5 notes by people you follow within 150 m, nearest first. The
 * location is sent in the body and never stored. Rate limited: a 429
 * throws an ApiError whose retryAfter gives the seconds to wait.
 */
export const nearbyNotes = (where: LatLon) =>
  api<{ notes: ApiFoundNote[] }>('/notes/nearby', {
    method: 'POST',
    body: { lat: where.lat, lon: where.lon },
  }).then((r) =>
    r.notes.map(
      (n): FoundNote => ({
        id: n.id,
        author: n.author,
        text: n.text,
        placeName: n.place_name,
        neighborhood: toNeighborhoodName(n.neighborhood),
        distanceM: n.distance_m,
        createdAt: n.created_at,
      }),
    ),
  );

/** How many live notes username has left: yourself or someone you follow. */
export const getNoteCount = (username: string) =>
  api<{ username: string; notes: number }>(`/users/${enc(username)}/notes/count`).then(
    (r) => r.notes,
  );

// --- badges and wrapped -------------------------------------------------

export type BadgeId =
  | 'first_ranking'
  | 'ranked_10'
  | 'group_regular'
  | 'note_dropper'
  | 'spice_tier'
  | 'late_night_5'
  | 'all_5_boroughs'
  | 'streetpass_10'
  | 'taste_twin';

export interface Badge {
  id: BadgeId;
  label: string;
  earned: boolean;
  /** Toward target, capped at it (Taste twin's is a 0-0.6 similarity). */
  progress: number;
  target: number;
  /** The New York date it was earned, YYYY-MM-DD, or null. */
  earnedAt: string | null;
}

interface ApiBadge {
  id: BadgeId;
  label: string;
  earned: boolean;
  progress: number;
  target: number;
  earned_at: string | null;
}

/** Every badge, in a fixed order: yours, or someone you follow. */
export const getBadges = (username: string) =>
  api<{ user: string; badges: ApiBadge[] }>(`/users/${enc(username)}/badges`).then((r) =>
    r.badges.map(
      (b): Badge => ({
        id: b.id,
        label: b.label,
        earned: b.earned,
        progress: b.progress,
        target: b.target,
        earnedAt: b.earned_at,
      }),
    ),
  );

/** Your year in food. Every field is null or 0 for an empty year. */
export interface Wrapped {
  year: number;
  places: number;
  topCuisine: string | null;
  topCuisineCount: number;
  number1: string | null;
  /** How many of the year's ranked places number1 beat. */
  beat: number;
  homeTurf: string | null;
  eatenWith: string | null;
}

interface ApiWrapped {
  year: number;
  places: number;
  top_cuisine: string | null;
  top_cuisine_count: number;
  number_1: string | null;
  beat: number;
  home_turf: string | null;
  eaten_with: string | null;
}

/** Only for yourself; anyone else 404s. year defaults to this one (New York time). */
export const getWrapped = (username: string, year?: number) =>
  api<ApiWrapped>(`/users/${enc(username)}/wrapped${query({ year })}`).then(
    (w): Wrapped => ({
      year: w.year,
      places: w.places,
      topCuisine: w.top_cuisine,
      topCuisineCount: w.top_cuisine_count,
      number1: w.number_1,
      beat: w.beat,
      homeTurf: w.home_turf,
      eatenWith: w.eaten_with,
    }),
  );

// --- taste -----------------------------------------------------------------

export interface TasteQuiz {
  version: number;
  questions: { id: string; text: string; options: { id: string; text: string }[] }[];
}

/** The quiz's shape is already camelCase-safe (ids and text only). */
export const getTasteQuiz = () =>
  api<TasteQuiz>('/taste-quiz').then(
    (q): TasteQuiz => ({
      version: q.version,
      questions: q.questions.map((question) => ({
        id: question.id,
        text: question.text,
        options: question.options.map((o) => ({ id: o.id, text: o.text })),
      })),
    }),
  );

export interface CuisineScore {
  cuisine: string;
  /** 0-10. */
  score: number;
  source: 'override' | 'blend' | 'rankings' | 'quiz';
  /** How many ranked places it is based on. */
  ranked: number;
}

export interface TasteProfile {
  /** Best first; only cuisines some source covers. */
  cuisines: CuisineScore[];
  /** Mean personal score over ranked places, or null with none ranked. */
  mean: number | null;
  ranked: number;
  /** The quiz result, or null if not taken. */
  quiz: { type: string; words: string[]; takenAt: string } | null;
  /** Keyed by canonical cuisine. */
  overrides: Partial<Record<string, TasteLevel>>;
  restrictions: { diet: Diet[]; allergies: Allergy[] };
}

interface ApiTasteProfile {
  cuisines: CuisineScore[];
  mean: number | null;
  ranked: number;
  quiz: { type: string; words: string[]; taken_at: string } | null;
  overrides: Record<string, TasteLevel>;
  restrictions: { diet: Diet[]; allergies: Allergy[] };
}

const toProfile = (p: ApiTasteProfile): TasteProfile => ({
  cuisines: p.cuisines.map((c) => ({
    cuisine: c.cuisine,
    score: c.score,
    source: c.source,
    ranked: c.ranked,
  })),
  mean: p.mean,
  ranked: p.ranked,
  quiz: p.quiz && { type: p.quiz.type, words: p.quiz.words, takenAt: p.quiz.taken_at },
  overrides: { ...p.overrides },
  restrictions: { diet: [...p.restrictions.diet], allergies: [...p.restrictions.allergies] },
});

export interface QuizResult {
  /** Four letters, one per personality axis. */
  type: string;
  words: string[];
  /** {cuisine: 0-10} the answers moved off neutral. */
  vector: Record<string, number>;
}

/** Answer every question ({questionId: optionId}); retaking replaces it. */
export const submitTasteQuiz = (answers: Record<string, string>) =>
  api<{ result: QuizResult; profile: ApiTasteProfile }>('/taste-quiz', {
    method: 'POST',
    body: { answers },
  }).then((r) => ({
    result: { type: r.result.type, words: r.result.words, vector: { ...r.result.vector } },
    profile: toProfile(r.profile),
  }));

export const getTasteProfile = () =>
  api<{ profile: ApiTasteProfile }>('/taste-profile').then((r) => toProfile(r.profile));

/** Replace all overrides; {} clears them. */
export const setTasteOverrides = (overrides: Partial<Record<string, TasteLevel>>) =>
  api<{ profile: ApiTasteProfile }>('/taste-profile/overrides', {
    method: 'PUT',
    body: { overrides },
  }).then((r) => toProfile(r.profile));

/** Replace diet and allergies; empty lists clear them. */
export const setTasteRestrictions = (restrictions: { diet: Diet[]; allergies: Allergy[] }) =>
  api<{ profile: ApiTasteProfile }>('/taste-profile/restrictions', {
    method: 'PUT',
    body: { diet: restrictions.diet, allergies: restrictions.allergies },
  }).then((r) => toProfile(r.profile));

// --- venues and neighborhoods ---------------------------------------------

export interface PlaceNeighborhood {
  name: string;
  borough: Borough;
  code: string;
}

/** A restaurant from the shared NYC catalog. */
export interface Venue {
  id: string;
  name: string;
  address: string;
  cuisine: string | null;
  location: LatLon;
  neighborhood: PlaceNeighborhood | null;
  /** Only when the search passed lat and lon. */
  distanceKm: number | null;
}

interface ApiVenue {
  _id: string;
  name: string;
  address: string;
  cuisine: string | null;
  location: ApiPoint;
  neighborhood: PlaceNeighborhood | null;
  distance_km?: number;
}

const toVenue = (v: ApiVenue): Venue => ({
  id: v._id,
  name: v.name,
  address: v.address,
  cuisine: v.cuisine,
  location: fromPoint(v.location),
  neighborhood: v.neighborhood && {
    name: v.neighborhood.name,
    borough: v.neighborhood.borough,
    code: v.neighborhood.code,
  },
  distanceKm: v.distance_km ?? null,
});

export interface VenueSearch {
  /** Name prefix; case and extra spaces don't matter. */
  q?: string;
  /** With a point, nearest first. */
  near?: LatLon;
  neighborhood?: string;
  limit?: number;
}

/** Search the catalog; give at least one of q, near or neighborhood (else 400). */
export const searchVenues = ({ q, near, neighborhood, limit }: VenueSearch) =>
  api<{ venues: ApiVenue[] }>(
    `/venues${query({ q, lat: near?.lat, lon: near?.lon, neighborhood, limit })}`,
  ).then((r) => r.venues.map(toVenue));

export const getVenue = (venueId: string) =>
  api<{ venue: ApiVenue }>(`/venues/${enc(venueId)}`).then((r) => toVenue(r.venue));

/** An NYC neighborhood with its center, for picking a location by hand. */
export interface Neighborhood {
  code: string;
  name: string;
  borough: Borough;
  center: LatLon;
  /** False for parks, airports, cemeteries and the like. */
  residential: boolean;
}

interface ApiNeighborhood {
  code: string;
  name: string;
  borough: Borough;
  location: ApiPoint;
  residential: boolean;
}

/** NYC neighborhoods by name, optionally in one borough. No login needed. */
export const listNeighborhoods = (borough?: Borough) =>
  api<{ neighborhoods: ApiNeighborhood[] }>(`/neighborhoods${query({ borough })}`, {
    auth: false,
  }).then((r) =>
    r.neighborhoods.map(
      (n): Neighborhood => ({
        code: n.code,
        name: n.name,
        borough: n.borough,
        center: fromPoint(n.location),
        residential: n.residential,
      }),
    ),
  );

// Following events are rankings, not posts. A name is available on demand
// through prediction, never through someone else's private restaurant row.
export const getFeed = () =>
  api<{ feed: (Omit<RankingEntry, 'score'> & { user: string })[] }>('/feed')
    .then(({ feed }) => feed.map(({ restaurant_id, ranked_at, user, bucket }) =>
      ({ restaurantId: restaurant_id, rankedAt: ranked_at, user, bucket })));

export const getSimilarity = (username: string) =>
  api<{ similarity: { score: number; method: 'tau' | 'cuisine' | 'none'; overlap: number } }>(
    `/users/${enc(username)}/similarity`,
  ).then(r => r.similarity);

export const getPrediction = (restaurantId: string) =>
  api<{ name: string; prediction: { score: number | null; method: 'ranked' | 'neighbors' | 'cuisine' | 'none' } }>(
    '/predicted-score' + query({ restaurant_id: restaurantId }),
  ).then(({ name, prediction }) => ({ name, ...prediction }));

export const getRestaurant = (id: string) =>
  api<{ restaurant: Restaurant }>(`/restaurants/${enc(id)}`).then(r => r.restaurant);

// PUT replaces the complete row. Keep the link and coordinates even on a status change.
export const updateRestaurant = (row: Restaurant) => {
  const { _id, name, city, cuisine, notes, rating, status, location, venue_id } = row;
  const [lon, lat] = location?.coordinates ?? [];
  return api<{ restaurant: Restaurant }>(`/restaurants/${enc(_id)}`, {
    method: 'PUT', body: { name, city, cuisine, notes, rating, status, venue_id, lat, lon },
  }).then(r => r.restaurant);
};

export const removeRestaurant = (id: string) =>
  api<unknown>(`/restaurants/${enc(id)}`, { method: 'DELETE' });

interface VenueMenu {
  source_url: string;
  checked_on: string;
  items: { name: string; section: string; price_cents?: number }[];
}

export const getVenueMenu = (venueId: string) =>
  api<{ menu: VenueMenu | null }>(`/venues/${enc(venueId)}/menu`).then(r => r.menu);
