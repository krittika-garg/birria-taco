import { Photo } from './Photo';
import './share.css';
import { CopyText } from './CopyText';
import { useId, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Link, useHref, useLocation, useNavigate } from 'react-router-dom';
import { dismissPanel } from './useNavigationMotion';

// No profile, attribution, visit notes, saved ID or meal token in the URL.
export function SharePlace({ name, venue, address, labeled, suggest, dish }: { address?: string; dish?: string; suggest?: boolean; name: string; venue?: string; labeled?: boolean }) {
  const { pathname, search, hash, state } = useLocation();
  const navigate = useNavigate();
  const key = useId();
  const active = state?.sharing === key;
  const route = useHref(venue ? '/venue/' + encodeURIComponent(venue) : '/search?q=' + encodeURIComponent(name));
  const link = new URL(route, window.location.origin).href;
  const dialog = useRef<HTMLDialogElement>(null);
  const copy = useRef<HTMLButtonElement>(null);
  // Back dismisses the sheet without discarding the selected dish. Store
  // only an instance key, never the share payload or the user's notes.
  useLayoutEffect(() => {
    if (!active) return;
    dialog.current?.showModal();
    copy.current?.focus();
  }, [active]);
  const [status, set] = useState<'' | 'Copied' | 'manual' | 'failed'>('');
  const [include, select] = useState(false);
  const withDish = suggest && include && dish && venue;
  const description = withDish ? dish + ' at ' + name : name;
  const message = withDish ? description + '\n' + link : link;
  function selectLink() {
    const field = dialog.current?.querySelector('textarea');
    field?.focus();
    field?.select();
  }
  async function share(system = false) {
    set('');
    if ((!suggest || system) && navigator.share) {
      try { return await navigator.share({ title: name, text: description, url: link }); }
      catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return;
        if (system) return set('failed');
      }
    }
    select(false);
    navigate({ pathname, search, hash }, { state: { ...state, sharing: key }, preventScrollReset: true });
  }
  return <>
    <button aria-haspopup="dialog" aria-label={'Share place ' + name} onClick={() => share()}><i className="ph ph-export" />{labeled && 'Share place'}</button>
    {active && <dialog onClose={() => { select(false); set(''); navigate(-1); }} ref={dialog} className="venue-panel place-share" aria-label="Share place"
      onCancel={e => { e.preventDefault(); dismissPanel(e.currentTarget); }}
      onClick={e => { if (e.target === e.currentTarget) dismissPanel(e.currentTarget); }}>
      <header className="share-heading">
        <span className="share-cover" aria-hidden="true">
          <i className="ph ph-fork-knife" />
          <Photo food id={venue} dish={dish} priority link={false} />
        </span>
        <div><h2>{name}</h2><small>{address || (withDish ? 'Dish and restaurant link' : venue ? 'Restaurant link only' : 'Search link only')}</small></div>
        <button aria-label="Close" onClick={() => dismissPanel(dialog.current)}><i className="ph ph-x" /></button>
      </header>
      {suggest && dish && venue && <label className="share-dish">
        <input type="checkbox" checked={include} onChange={e => { select(e.target.checked); set(''); }} />
        Include {dish}
      </label>}
      {status === 'failed' && <p role="status">Couldn’t share. Try copying the link.</p>}
      {status === 'manual' && <>
        <p role="status">Select and copy the text below.</p>
        <CopyText label="Place link" rows={3} text={message} />
      </>}
      <div className="share-actions">
        <button ref={copy} aria-live="polite" onClick={async () => {
          if (status === 'manual') return selectLink();
          try { await navigator.clipboard.writeText(message); set('Copied'); }
          catch {
            flushSync(() => set('manual'));
            selectLink();
          }
        }}>
          <i aria-hidden="true" className={'ph ph-' + (status === 'Copied' ? 'check' : 'link')} />
          {status === 'manual' ? 'Select text' : status === 'Copied' ? status : withDish ? 'Copy dish and link' : 'Copy link'}
        </button>
        {suggest && typeof navigator.share === 'function' && <button onClick={() => share(true)}>
          <i aria-hidden="true" className="ph ph-export" />{withDish ? 'Share dish and link' : 'Share link'}
        </button>}
        {suggest && <Link replace to="/tonight"
          state={{ returnBack: true, from: pathname + search, tab: 'feed', name, venue, dish }}>
          <i aria-hidden="true" className="ph ph-fork-knife" />Suggest for tonight
        </Link>}
      </div>
    </dialog>}
  </>;
}
