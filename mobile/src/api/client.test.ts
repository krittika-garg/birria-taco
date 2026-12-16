import { afterEach, describe, expect, it, vi } from 'vitest';
import { api, getSession, onSessionChange, setSession } from './client';

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const tokens = (n: number) => ({ access_token: `access-${n}`, refresh_token: `refresh-${n}`, token_type: 'Bearer', expires_in: 900 });

afterEach(() => vi.unstubAllGlobals());

describe('api', () => {
  it('sends the access token', async () => {
    setSession({ username: 'krisha', accessToken: 'access-1', refreshToken: 'refresh-1' });
    const fetchMock = vi.fn().mockResolvedValue(json(200, { ok: true }));
    vi.stubGlobal('fetch', fetchMock);

    await api('/restaurants');

    expect(fetchMock.mock.calls[0][1].headers.Authorization).toBe('Bearer access-1');
  });

  it('refreshes once on 401 and retries with the new token', async () => {
    setSession({ username: 'krisha', accessToken: 'old', refreshToken: 'refresh-1' });
    const fetchMock = vi.fn(async (url: string, init: RequestInit) => {
      if (url.endsWith('/refresh')) return json(200, tokens(2));
      const auth = (init.headers as Record<string, string>).Authorization;
      return auth === 'Bearer access-2' ? json(200, { restaurants: [] }) : json(401, { Message: 'expired' });
    });
    vi.stubGlobal('fetch', fetchMock);

    await expect(api('/restaurants')).resolves.toEqual({ restaurants: [] });
    expect(getSession()?.refreshToken).toBe('refresh-2');
  });

  it('shares one refresh between requests that fail together', async () => {
    setSession({ username: 'krisha', accessToken: 'old', refreshToken: 'refresh-1' });
    let refreshes = 0;
    const fetchMock = vi.fn(async (url: string, init: RequestInit) => {
      if (url.endsWith('/refresh')) {
        refreshes += 1;
        return json(200, tokens(2));
      }
      const auth = (init.headers as Record<string, string>).Authorization;
      return auth === 'Bearer access-2' ? json(200, {}) : json(401, {});
    });
    vi.stubGlobal('fetch', fetchMock);

    await Promise.all([api('/restaurants'), api('/rankings'), api('/groups')]);

    expect(refreshes).toBe(1);
  });

  it('logs out when the refresh token is rejected', async () => {
    setSession({ username: 'krisha', accessToken: 'old', refreshToken: 'used' });
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(json(401, { Message: 'Invalid or expired refresh token' })));

    await expect(api('/restaurants')).rejects.toMatchObject({ status: 401 });
    expect(getSession()).toBeNull();
  });

  it('reads the seconds to wait from Retry-After, else retry_after, else null', async () => {
    const limited = (headers: Record<string, string>, body: unknown) =>
      new Response(JSON.stringify(body), { status: 429, headers: { 'Content-Type': 'application/json', ...headers } });

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(limited({ 'Retry-After': '30' }, { retry_after: 99 })));
    await expect(api('/notes/nearby')).rejects.toMatchObject({ status: 429, retryAfter: 30 });

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(limited({}, { retry_after: 12.2 })));
    await expect(api('/notes/nearby')).rejects.toMatchObject({ retryAfter: 13 });

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(json(500, { Message: 'boom' })));
    await expect(api('/notes/nearby')).rejects.toMatchObject({ status: 500, retryAfter: null });
  });

  it('turns the server Message into the error message', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(json(409, { Message: 'username taken' })));

    await expect(api('/register', { method: 'POST', body: {}, auth: false }))
      .rejects.toMatchObject({ status: 409, message: 'username taken' });
  });
});

describe('account changes while another tab is open', () => {
  const first = { username: 'sam', accessToken: 'a', refreshToken: 'one' };
  const second = { username: 'lee', accessToken: 'b', refreshToken: 'two' };

  it('fails a stale write before the queued storage event, including a suspended tab', async () => {
    setSession(first);
    const switched = vi.fn();
    const stop = onSessionChange(vi.fn(), switched);
    vi.stubGlobal('fetch', vi.fn());
    try {
      localStorage.setItem('crumb.session', JSON.stringify(second));
      await expect(api('/restaurants', { method: 'POST' })).rejects.toMatchObject({ status: 401 });
      expect(fetch).not.toHaveBeenCalled();
      window.dispatchEvent(new Event('pageshow'));
      expect(switched).toHaveBeenCalledOnce();
    } finally { stop(); }
  });

  it('never retries an old request with the next diner’s credentials', async () => {
    setSession(first);
    const send = vi.fn(async () => {
      setSession(second);
      return json(401, {});
    });
    vi.stubGlobal('fetch', send);
    await expect(api('/restaurants')).rejects.toMatchObject({ status: 401 });
    expect(send).toHaveBeenCalledOnce();
    expect(getSession()).toEqual(second);
  });

  it('drops a late sign-in response if another account already signed in', async () => {
    setSession(null);
    vi.stubGlobal('fetch', vi.fn(async () => {
      setSession(second);
      return json(200, tokens(2));
    }));
    await expect(api('/login', { method: 'POST', auth: false })).rejects.toMatchObject({ status: 401 });
    expect(getSession()).toEqual(second);
  });

  it.each([200, 401])('ignores late refresh status %s after switching accounts', async status => {
    setSession(first);
    const send = vi.fn(async (url: string) => {
      if (!url.endsWith('/refresh')) return json(401, {});
      setSession(second);
      return json(status, tokens(2));
    });
    vi.stubGlobal('fetch', send);
    await expect(api('/restaurants')).rejects.toMatchObject({ status: 401 });
    expect(send).toHaveBeenCalledTimes(2);
    expect(getSession()).toEqual(second);
  });
});
