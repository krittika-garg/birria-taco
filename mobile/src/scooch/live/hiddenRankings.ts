import { useEffect, useState } from 'react';
import { useAuth } from '../../auth/useAuth';

// This filters For you and Following. A hidden person still follows and can be followed.
function read(key: string): string[] | null {
  try {
    const names = JSON.parse(localStorage.getItem(key) ?? '[]');
    if (Array.isArray(names) && names.every(name => typeof name === 'string')) return names;
  } catch { /* Do not overwrite an unreadable list. */ }
  return null;
}

export function useHiddenRankings() {
  const key = 'scooch.hidden.' + useAuth().session!.username;
  const [names, setNames] = useState(() => read(key));
  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === key || event.key === null) setNames(read(key));
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [key]);
  function change(name: string, hide: boolean) {
    const existing = read(key);
    if (!existing) return false;
    const next = existing.filter(person => person !== name);
    if (hide) next.unshift(name);
    try {
      if (next.length) localStorage.setItem(key, JSON.stringify(next));
      else localStorage.removeItem(key);
      setNames(next);
      return true;
    } catch { return false; }
  }
  return { names, change };
}
