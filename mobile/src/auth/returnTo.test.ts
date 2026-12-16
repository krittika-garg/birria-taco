import { describe, expect, it } from 'vitest';
import { returnTo } from './returnTo';

describe('returnTo', () => {
  it.each([
    '/join/abc#meal=' + btoa(JSON.stringify(['Shared dinner', '2026-12-16T00:00:00.000Z', 1, 'Semma'])),
    '/join/abc123', '/groups/g1', '/list?status=visited', '/me#taste', '/search?q=caf%C3%A9',
  ])(
    'accepts the app path %s',
    (from) => {
      expect(returnTo({ from })).toBe(from);
    },
  );

  it.each([
    // Protocol-relative: another host, same scheme.
    ['protocol-relative', '//evil.com'],
    ['protocol-relative with a path', '//evil.com/x'],
    ['three slashes', '///evil.com'],
    // Backslashes: browsers read them as slashes.
    ['slash-backslash', '/\\evil.com'],
    ['backslash-slash', '\\/evil.com'],
    ['two backslashes', '\\\\evil.com'],
    ['a backslash later in the path', '/x/\\evil.com'],
    // Percent-encoded slashes and backslashes.
    ['encoded slashes', '/%2F%2Fevil.com'],
    ['encoded slashes, lowercase', '/%2f%2fevil.com'],
    ['one encoded slash', '/%2Fevil.com'],
    ['an encoded backslash', '/%5Cevil.com'],
    ['double-encoded slashes', '/%252F%252Fevil.com'],
    ['malformed encoding', '/%E0%A4%A'],
    // Tabs and newlines, which URL parsing drops.
    ['a tab between slashes', '/\t/evil.com'],
    ['a newline between slashes', '/\n/evil.com'],
    ['an encoded tab between slashes', '/%09/evil.com'],
    // Schemes.
    ['https', 'https://evil.com/x'],
    ['http', 'http://evil.com'],
    ['javascript', 'javascript:alert(1)'],
    ['javascript, mixed case', 'JaVaScRiPt:alert(1)'],
    ['data', 'data:text/html,<script>alert(1)</script>'],
    ['a scheme after leading space', ' https://evil.com'],
    ['an encoded scheme', '%6A%61%76%61script:alert(1)'],
    // Other relative forms.
    ['a relative path', 'groups'],
    ['an empty string', ''],
    // Login itself, which would loop.
    ['the login page', '/login'],
    ['the login page with a query', '/login?next=/x'],
    ['the login page, encoded', '/%6Cogin'],
    ['a non-string', 42],
  ])('rejects %s', (_, from) => {
    expect(returnTo({ from })).toBeNull();
  });

  it.each([[null], [undefined], ['/list'], [{}]])('is null without a from (%s)', (state) => {
    expect(returnTo(state)).toBeNull();
  });
});
