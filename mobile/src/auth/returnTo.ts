/**
 * The login guard sends logged-out users to /login with the page they
 * wanted in the route state ({ from }), so Login can send them back after.
 * Only same-app paths are accepted: never another origin.
 */
export interface ReturnState {
  from: string;
}

// Any origin works as the base: a path stays on it, anything else leaves it.
const BASE = 'https://app.invalid';

/** from, percent-decoded until it stops changing; null if it can't be decoded. */
function decoded(from: string): string | null {
  let current = from;
  for (let i = 0; i < 5; i++) {
    let next: string;
    try {
      next = decodeURIComponent(current);
    } catch {
      return null;
    }
    if (next === current) return current;
    current = next;
  }
  return null; // Still changing: encoded too many times to be a real link.
}

const isControl = (ch: string) => ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f;

/** A path on this origin, or false: rejects //host, /\host, schemes. */
function sameOriginPath(path: string): boolean {
  if (!path.startsWith('/') || path.startsWith('//')) return false;
  // Browsers treat \ as /, and drop tabs and newlines inside URLs.
  if (path.includes('\\') || /\s/.test(path) || [...path].some(isControl)) return false;
  try {
    return new URL(path, BASE).origin === BASE;
  } catch {
    return false;
  }
}

export function returnTo(state: unknown): string | null {
  const from = (state as Partial<ReturnState> | null)?.from;
  if (typeof from !== 'string') return null;
  // Checked raw and decoded, so /%2F%2Fevil.com is caught as //evil.com.
  const plain = decoded(from);
  if (plain === null || !sameOriginPath(from) || !sameOriginPath(plain)) return null;
  const { pathname } = new URL(plain, BASE);
  if (pathname === '/login' || pathname.startsWith('/login/')) return null;
  return from;
}
