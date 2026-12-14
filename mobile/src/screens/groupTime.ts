/** How long until a group ends, e.g. "1h 42m", "12m" or "45s" in the last minute. */
export function timeLeft(ms: number): string {
  if (ms <= 0) return '0s';
  const seconds = Math.ceil(ms / 1000);
  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  return hours > 0 ? `${hours}h ${minutes % 60}m` : `${minutes}m`;
}

/** The milliseconds left before an ISO expiry time, as seen at `now`. */
export const msLeft = (expiresAt: string, now: number) => Date.parse(expiresAt) - now;
