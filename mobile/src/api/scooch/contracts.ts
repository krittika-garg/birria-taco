// Proposed screen-facing types. These are NOT the wire format of the Flask routes.
// See docs/scooch-backend.md for feature IDs, dependencies and replacement tests.
import type { Answer, Bucket, Status } from '../endpoints';
import type { Allergy, Diet } from '../vocab';

export type Page<T> = { items: T[]; next: string | null };
export type Audience = 'private' | 'followers' | 'friends';
export type Person = { id: string; handle: string; name: string; avatarUrl: string | null };
export type Place = {
  venueId: string; name: string; cuisine: string | null; photoUrl: string | null;
  walkMinutes: number | null; openNow: boolean | null; price: number | null;
};
export type Saved = {
  restaurantId: string; place: Place; status: Status;
  rank: number | null; bucket: Bucket | null;
};
export type Visit = {
  restaurantId: string; visitedAt: string; mealId?: string; companions: string[];
  dishes: string[]; mediaIds: string[]; caption: string; audience: Audience;
};
export type Comparison = { done: false; sessionId: string; other: Saved }
  | { done: true; rank: number };
export type Collection = {
  id: string; title: string; note: string; audience: Audience; venueIds: string[];
};
export type Preferences = {
  budget: number | null; cuisines: string[]; allergies: Allergy[]; diet: Diet[];
  learnFromFriends: boolean; shareRanks: boolean; appearInRecaps: boolean;
};
export type Recommendation = { place: Place; matchPercent: number | null; why: string };
export type Post = {
  id: string; author: Person; place: Place; caption: string; photoUrls: string[];
  rank: number | null; rankedCount: number; tagged: Person[]; reactions: number;
  reacted: boolean; replyCount: number; publishedAt: string;
};
export type Activity = {
  id: string; label: string; needsAction: boolean; read: boolean;
  target: { kind: 'plan' | 'post' | 'person' | 'report'; id: string };
};
export type Reply = 'going' | 'maybe' | 'declined';
export type Vote = 'approve' | 'veto' | null;
export type Plan = {
  id: string; title: string; startsAt: string; host: Person; attendees: Person[];
  capacity: number; reply: Reply | null; version: number;
  phase: 'inviting' | 'voting' | 'decided' | 'live' | 'finished' | 'cancelled';
  options: { place: Place; why: string; myVote: Vote; out: boolean }[];
};
export type Failure = 'offline' | 'forbidden' | 'notFound' | 'conflict' | 'expired'
  | 'full' | 'closed' | 'rateLimited' | 'unimplemented';
export class ScoochError extends Error {
  constructor(readonly code: Failure, detail: string = code) { super(detail); }
}

// Use a single instance per signed-in UI tree. Keep existing endpoints behind adapters.
export interface LibraryApi {
  // Library, visits and ranking
  library(): Promise<Saved[]>;
  save(venueId: string): Promise<Saved>;
  logVisit(visit: Visit, requestId: string): Promise<{ visitId: string }>;
  startRank(restaurantId: string, bucket: Bucket): Promise<Comparison>;
  compare(sessionId: string, answer: Answer): Promise<Comparison>;
  unrank(restaurantId: string): Promise<void>;
  collections(): Promise<Collection[]>;
  putCollection(list: Collection): Promise<Collection>;
}

export interface DiscoveryApi {
  // Search, discovery and taste
  search(query: string): Promise<{ places: Place[]; people: Person[]; lists: Collection[] }>;
  place(venueId: string): Promise<Place>;
  picks(cursor?: string): Promise<Page<Recommendation>>;
  pass(venueId: string, reason: string): Promise<void>;
  preferences(): Promise<Preferences>;
  updatePreferences(changes: Partial<Preferences>): Promise<Preferences>;
}

export interface SocialApi {
  // Social
  feed(tab: 'following' | 'forYou', cursor?: string): Promise<Page<Post>>;
  react(postId: string, active: boolean): Promise<Post>;
  profile(id: string): Promise<Person & { bio: string; following: boolean; ranked: number }>;
  follow(id: string, active: boolean): Promise<void>;
  inbox(cursor?: string): Promise<Page<Activity>>;
  markRead(id: string): Promise<void>;
}

export interface PlanningApi {
  // Meal plans
  plans(): Promise<Plan[]>;
  plan(id: string): Promise<Plan>;
  rsvp(id: string, version: number, reply: Reply): Promise<Plan>;
  vote(id: string, version: number, venueId: string, vote: Vote): Promise<Plan>;
}

export interface PendingApi {
  // Explicit integration boundaries. A fixture must never imply external delivery.
  createPlan(draft: { title: string; startsAt: string; capacity: number; invitees: string[] },
    requestId: string): Promise<Plan>;
  publish(visitId: string, requestId: string): Promise<Post>;
  reply(postId: string, text: string, parentId?: string): Promise<{ id: string }>;
  upload(file: File): Promise<{ mediaId: string }>;
  report(kind: 'post' | 'reply' | 'person' | 'plan' | 'place' | 'photo', id: string,
    reason: string): Promise<{ reportId: string }>;
  guestInvite(token: string): Promise<GuestInvite>;
  registerDevice(token: string, platform: 'web' | 'ios'): Promise<void>;
  recap(period: string): Promise<{ meals: number; places: number; friends: Person[] }>;
}
export type GuestInvite = Pick<Plan, 'title' | 'startsAt' | 'phase'>;

export type ScoochApi = LibraryApi & DiscoveryApi & SocialApi & PlanningApi & PendingApi;
