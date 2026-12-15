import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Composer, Cover, mealReference, type Pin, whenLabel } from './GroupPlan';

type Fields = { options?: string[]; seats?: number; solo?: boolean; replyBy?: string; title?: string; when: string; guests: string[]; pin: Pin; note: string; cover: number; fixed: boolean };
export type Draft = Fields & { key: string; updated: number };
const prefix = (user: string) => 'scooch.mealDrafts.' + user + '.';
const change = 'meal-drafts-changed';

export function drafts(user: string): Draft[] {
  try {
    return Object.keys(localStorage).filter(k => k.startsWith(prefix(user))).flatMap(key => {
      try {
        const d = JSON.parse(localStorage.getItem(key)!);
        return d?.key === key && typeof d.pin?.name === 'string' && Array.isArray(d.guests) &&
          d.guests.every((n: unknown) => typeof n === 'string') && Number.isInteger(d.cover) &&
          typeof d.when === 'string' && typeof d.note === 'string' && (!d.title || typeof d.title === 'string') ? [d] : [];
      } catch { return []; }
    }).sort((a, b) => b.updated - a.updated);
  } catch { return []; }
}

// One key per unsent meal. Never overwrite or delete a newer copy from another tab.
export function useDraft(user: string, resume: Draft | undefined, fields: Fields | undefined) {
  const last = useRef(resume);
  const [issue, setIssue] = useState('');
  const encoded = fields && JSON.stringify(fields);
  const write = useCallback((next?: Fields, copy = false) => {
    try {
      const prev = !copy && last.current;
      if (prev && localStorage.getItem(prev.key) !== JSON.stringify(prev)) {
        setIssue('Draft changed elsewhere. Save a copy to keep both.');
        return false;
      }
      if (next) {
        const draft = { ...next, key: prev ? prev.key : prefix(user) + mealReference(), updated: Date.now() };
        localStorage.setItem(draft.key, JSON.stringify(draft));
        last.current = draft;
      } else if (prev) localStorage.removeItem(prev.key);
      setIssue('');
      return true;
    } catch {
      setIssue('Couldn’t save the draft here.');
      return false;
    }
  }, [user]);
  useLayoutEffect(() => { if (encoded) queueMicrotask(() => write(JSON.parse(encoded))); }, [encoded, write]);
  useEffect(() => () => { window.dispatchEvent(new Event(change)); }, []);
  return { issue, keep: () => write(fields, !!issue), discard: () => write() };
}

export function DraftRows({ user }: { user: string }) {
  const [now] = useState(Date.now);
  const [rows, set] = useState(() => drafts(user));
  const [selected, open] = useState<Draft>();
  const close = useCallback(() => open(undefined), []);
  useEffect(() => {
    function refresh() { set(drafts(user)); }
    window.addEventListener(change, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(change, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [user]);
  return <>
    {!!rows.length && <section className="meal-drafts">
      <h2>Drafts on this device</h2>
      {rows.map(d => <button key={d.key} className="meal-draft cr-press" aria-haspopup="dialog" onClick={() => open(d)}>
        <span className="meal-cover"><Cover index={d.cover} venue={d.cover ? undefined : d.pin.venue} dish={d.pin.dish} /></span>
        <span className="meal-foot"><strong>{d.title || d.pin.name || 'Untitled meal'}</strong>
          {d.title && d.pin.name && <span>{d.pin.name}</span>}
          <span>{d.options?.length ? 'Choosing a time' : Date.parse(d.when) > now ? whenLabel(d.when) : 'Choose a new time'}</span>
          {d.guests.length > 0 && <span>{d.guests.slice(0, 2).map(n => '@' + n).join(', ')}{d.guests.length > 2 && ' +' + (d.guests.length - 2)}</span>}
        </span>
        <i className="ph ph-pencil-simple" aria-hidden="true" />
      </button>)}
    </section>}
    {selected && <Composer initial={selected.pin} resume={selected} close={close} />}
  </>;
}
