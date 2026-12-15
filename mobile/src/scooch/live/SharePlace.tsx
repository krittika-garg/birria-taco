import { CopyText } from './CopyText';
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
  const [include, select] = useState(false);
  const withDish = suggest && include && dish && venue;
  const description = withDish ? dish + ' at ' + name : name;
  const message = withDish ? description + '\n' + link : link;
  async function share(system = false) {
    set('');
    if ((!suggest || system) && navigator.share) {
      try { return await navigator.share({ title: name, text: description, url: link }); }
      catch (error) { if (error instanceof Error && error.name === 'AbortError') return; }
    }
    flushSync(() => show(true));
    dialog.current?.showModal();
    copy.current?.focus();
  }
  return <>
    <button aria-haspopup="dialog" aria-label={'Share place ' + name} onClick={() => share()}><i className="ph ph-export" />{labeled && 'Share place'}</button>
    {open && <dialog onClose={() => { show(false); select(false); }} ref={dialog} className="venue-panel place-share" aria-label="Share place"
      onCancel={e => { e.preventDefault(); dismissPanel(e.currentTarget); }}
      onClick={e => { if (e.target === e.currentTarget) dismissPanel(e.currentTarget); }}>
      <h2>Share {name}</h2>
      <p className="cr-t-foot">{withDish ? description : venue ? 'Restaurant link only' : 'Search link only'}</p>
      {suggest && dish && venue && <label className="share-dish">
        <input type="checkbox" checked={include} onChange={e => { select(e.target.checked); set(''); }} />
        Include {dish}
      </label>}
      {(!suggest || status.startsWith('Select')) && <CopyText label="Place link" rows={4} text={message} />}
      {status && <p role="status">{status}</p>}
      <div className="cr-col">
        <button className="cr-btn" onClick={() => dismissPanel(dialog.current)}>Close</button>
        <button ref={copy} className="cr-btn" onClick={async () => {
          try { await navigator.clipboard.writeText(message); set('Copied'); }
          catch { flushSync(() => set('Select and copy the link above.')); dialog.current?.querySelector('textarea')?.select(); }
        }}>{withDish ? 'Copy dish and link' : 'Copy link'}</button>
        {suggest && typeof navigator.share === 'function' && <button className="cr-btn" onClick={() => share(true)}>{withDish ? 'Share dish and link' : 'Share link'}</button>}
        {suggest && <Link className="cr-btn" to="/tonight"
          state={{ returnBack: true, from: pathname + search, tab: 'feed', name, venue, dish }}>Suggest for tonight</Link>}
      </div>
    </dialog>}
  </>;
}
