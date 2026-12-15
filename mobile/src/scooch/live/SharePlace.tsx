import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Link, useHref, useLocation } from 'react-router-dom';
import { dismissPanel } from './useNavigationMotion';

// No profile, attribution, visit notes, saved ID or meal token in the URL.
export function SharePlace({ name, venue, labeled, suggest, dish }: { dish?: string; suggest?: boolean; name: string; venue?: string; labeled?: boolean }) {
  const { pathname, search } = useLocation();
  const route = useHref(venue ? '/venue/' + encodeURIComponent(venue) : '/search?q=' + encodeURIComponent(name));
  const link = new URL(route, window.location.origin).href;
  const dialog = useRef<HTMLDialogElement>(null);
  const copy = useRef<HTMLButtonElement>(null);
  const [open, show] = useState(false);
  const [status, set] = useState('');
  async function share(system = false) {
    set('');
    if ((!suggest || system) && navigator.share) {
      try { return await navigator.share({ title: name, text: name, url: link }); }
      catch (error) { if (error instanceof Error && error.name === 'AbortError') return; }
    }
    flushSync(() => show(true));
    dialog.current?.showModal();
    copy.current?.focus();
  }
  return <>
    <button aria-haspopup="dialog" aria-label={'Share place ' + name} onClick={() => share()}><i className="ph ph-export" />{labeled && 'Share place'}</button>
    {open && <dialog onClose={() => show(false)} ref={dialog} className="venue-panel place-share" aria-label="Share place"
      onCancel={e => { e.preventDefault(); dismissPanel(e.currentTarget); }}
      onClick={e => { if (e.target === e.currentTarget) dismissPanel(e.currentTarget); }}>
      <h2>Share {name}</h2>
      <p className="cr-t-foot">{venue ? 'Restaurant link only' : 'Search link only'}</p>
      {(!suggest || status.startsWith('Select')) && <textarea aria-label="Place link" tabIndex={-1} rows={4} readOnly value={link} onClick={e => e.currentTarget.select()} />}
      {status && <p role="status">{status}</p>}
      <div className="cr-col">
        <button className="cr-btn" onClick={() => dismissPanel(dialog.current)}>Close</button>
        <button ref={copy} className="cr-btn" onClick={async () => {
          try { await navigator.clipboard.writeText(link); set('Copied'); }
          catch { flushSync(() => set('Select and copy the link above.')); dialog.current?.querySelector('textarea')?.select(); }
        }}>Copy link</button>
        {suggest && typeof navigator.share === 'function' && <button className="cr-btn" onClick={() => share(true)}>Share link</button>}
        {suggest && <Link className="cr-btn" to="/tonight"
          state={{ returnBack: true, from: pathname + search, tab: 'feed', name, venue, dish }}>Suggest for tonight</Link>}
      </div>
    </dialog>}
  </>;
}
