/**
 * The one place the app talks to the Flask API.
 *
 * Access tokens last 15 minutes. When a request comes back 401, we trade
 * the refresh token for new ones and retry once. Refresh tokens work only
 * once, so every caller that hits a 401 at the same time waits on the SAME
 * refresh instead of sending its own (a second refresh would fail and log
 * the user out mid-ranking).
 */

const BASE_URL: string = import.meta.env.VITE_API_URL ?? '/api';
const STORAGE_KEY = 'crumb.session';

export interface Session {
  username: string;
  accessToken: string;
  refreshToken: string;
}

export interface TokenResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
}

export class ApiError extends Error {
  readonly status: number;
  /** Seconds to wait before retrying, from a 429's Retry-After; else null. */
  readonly retryAfter: number | null;

  constructor(status: number, message: string, retryAfter: number | null = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.retryAfter = retryAfter;
  }
}

/** Whole seconds from a Retry-After header or retry_after field, else null. */
function seconds(value: unknown): number | null {
  if (value === null || value === undefined || value === '') return null;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? Math.ceil(n) : null;
}

type Listener = (session: Session | null) => void;
const listeners = new Set<Listener>();
let refreshing: Promise<boolean> | null = null;
// A storage event may still be queued when a suspended tab handles a click.
let renderedOwner: string | undefined;

export function getSession(): Session | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

export function setSession(session: Session | null): void {
  try {
    if (session) localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Private mode or storage full: the session just won't survive a reload.
  }
  if (listeners.size) renderedOwner = session?.username;
  listeners.forEach((listener) => listener(session));
}

export function sessionFromTokens(username: string, tokens: TokenResponse): Session {
  return {
    username,
    accessToken: tokens.access_token,
    refreshToken: tokens.refresh_token,
  };
}

export function onSessionChange(listener: Listener, switched: () => void): () => void {
  renderedOwner = getSession()?.username;
  listeners.add(listener);
  function check() {
    if (getSession()?.username !== renderedOwner) switched();
  }
  function storage(event: StorageEvent) {
    if (!event.key || event.key === STORAGE_KEY) check();
  }
  window.addEventListener('storage', storage);
  window.addEventListener('pageshow', check);
  window.addEventListener('focus', check);
  document.addEventListener('visibilitychange', check);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) renderedOwner = undefined;
    window.removeEventListener('storage', storage);
    window.removeEventListener('pageshow', check);
    window.removeEventListener('focus', check);
    document.removeEventListener('visibilitychange', check);
  };
}

async function errorFrom(response: Response): Promise<ApiError> {
  let message = response.statusText || 'Something went wrong';
  let retryAfter = seconds(response.headers.get('Retry-After'));
  try {
    const body = await response.json();
    if (body && typeof body.Message === 'string') message = body.Message;
    else if (body && typeof body.message === 'string') message = body.message;
    if (retryAfter === null && body) retryAfter = seconds(body.retry_after);
  } catch {
    // Not JSON; keep the status text.
  }
  return new ApiError(response.status, message, retryAfter);
}

async function refreshTokens(): Promise<boolean> {
  const session = getSession();
  if (!session) return false;
  try {
    const response = await fetch(`${BASE_URL}/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: session.refreshToken }),
    });
    const tokens: TokenResponse | null = response.ok ? await response.json() : null;
    const current = getSession();
    if (current?.refreshToken !== session.refreshToken) return current?.username === session.username;
    if (!tokens) {
      setSession(null);
      return false;
    }
    setSession(sessionFromTokens(session.username, tokens));
    return true;
  } catch {
    // Network trouble: keep the session so the next request can try again.
    return false;
  }
}

/** Run at most one refresh at a time; everyone waiting shares its result. */
export function refreshOnce(): Promise<boolean> {
  if (!refreshing) {
    refreshing = refreshTokens().finally(() => {
      refreshing = null;
    });
  }
  return refreshing;
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: unknown;
  auth?: boolean;
}

export async function api<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, auth = true } = options;

  const owner = getSession()?.username;
  function checkOwner() {
    const session = getSession();
    if (owner !== session?.username || (listeners.size && renderedOwner !== owner)) {
      throw new ApiError(401, 'Account changed. Please try again.');
    }
    return session;
  }
  const send = () => {
    const session = checkOwner();
    const headers: Record<string, string> = {};
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    if (auth && session) headers.Authorization = `Bearer ${session.accessToken}`;
    return fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  };

  let response = await send();
  checkOwner();
  if (response.status === 401 && auth && owner) {
    if (await refreshOnce()) response = await send();
  }
  if (!response.ok) throw await errorFrom(response);
  const result = (await response.json()) as T;
  checkOwner();
  return result;
}
