import { useEffect, useState } from 'react';
import type { Venue } from '../../api/endpoints';
import { getSession } from '../../api/client';

export type Idea = Pick<Venue, 'id' | 'name' | 'address'> & {
  question: string; dish?: string; photo?: string; until: number;
};
export const day = 24 * 60 * 60 * 1000;
const key = (owner: string) => 'scooch:tonight:' + owner;

// A single private idea, never a record of attendance. Sweep expired bytes on
// entry and while the app is open. No claim of deletion on a sleeping device.
export function tonight(owner: string): Idea | undefined {
  try {
    const value = localStorage.getItem(key(owner));
    if (!value) return;
    const idea: Idea = JSON.parse(value);
    if (idea.until <= Date.now()) {
      localStorage.removeItem(key(owner));
      return;
    }
    if (Number.isSafeInteger(idea.until) && idea.until <= Date.now() + day &&
      [idea.id, idea.name, idea.address, idea.question].every(s => typeof s === 'string') &&
      (!idea.photo || /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(idea.photo))) return idea;
  } catch { /* Do not expose invalid or inaccessible data. */ }
}

export function useTonight(owner: string) {
  const [idea, show] = useState(() => tonight(owner));
  useEffect(() => {
    const sync = () => show(tonight(owner));
    const storage = (e: StorageEvent) => { if (!e.key || e.key === key(owner)) sync(); };
    const timer = idea && setTimeout(sync, Math.max(0, idea.until - Date.now()));
    window.addEventListener('storage', storage);
    window.addEventListener('pageshow', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('storage', storage);
      window.removeEventListener('pageshow', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [owner, idea]);
  function change(next?: Idea) {
    if (getSession()?.username !== owner || tonight(owner)?.until !== idea?.until) {
      show(tonight(owner));
      return false;
    }
    try {
      if (next) localStorage.setItem(key(owner), JSON.stringify(next));
      else localStorage.removeItem(key(owner));
      show(next);
      return true;
    } catch { return false; }
  }
  return { idea, change };
}
