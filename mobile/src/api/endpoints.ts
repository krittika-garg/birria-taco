/** Typed wrappers for the backend endpoints the app uses. */
import { api, type TokenResponse } from './client';

export type Status = 'visited' | 'want_to_try';
export type Bucket = 'liked' | 'fine' | 'disliked';
export type Answer = 'better' | 'worse' | 'same';

export interface Restaurant {
  _id: string;
  name: string;
  city: string;
  cuisine: string;
  notes: string;
  rating: number | null;
  status?: Status;
  lat?: number;
  lon?: number;
}

export interface NewRestaurant {
  name: string;
  city: string;
  cuisine?: string;
  notes?: string;
  status?: Status;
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

export const addRestaurant = (restaurant: NewRestaurant) =>
  api<{ restaurant: Restaurant }>('/restaurants', { method: 'POST', body: restaurant }).then(
    (r) => r.restaurant,
  );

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

export interface Group {
  _id: string;
  host: string;
  members: string[];
  invite_token: string;
  expires_at: string;
}

export const listGroups = () =>
  api<{ groups: Group[] }>('/groups').then((r) => r.groups);
