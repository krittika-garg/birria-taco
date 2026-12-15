import { useSyncExternalStore } from 'react';
import { getSession } from '../../api/client';

export const preferences = {
  contrast: 'Increase contrast',
  motion: 'Reduce motion',
  counts: 'Hide like counts',
  compact: 'Smaller visit photos',
};
type Key = keyof typeof preferences;

function subscribe(refresh: () => void) {
  window.addEventListener('storage', refresh);
  window.addEventListener('scooch-display', refresh);
  return () => {
    window.removeEventListener('storage', refresh);
    window.removeEventListener('scooch-display', refresh);
  };
}

function key() { return 'scooch.display.' + getSession()?.username; }
function read() {
  try { return localStorage.getItem(key()) ?? ''; } catch { return ''; }
}

export function usePreferences() { return useSyncExternalStore(subscribe, read); }
export function preference(name: Key, saved = read()) { return saved.split(' ').includes(name); }

export function togglePreference(name: Key) {
  const current = read();
  localStorage.setItem(key(), (Object.keys(preferences) as Key[])
    .filter(k => preference(k, current) !== (name === k)).join(' '));
  window.dispatchEvent(new Event('scooch-display'));
}
