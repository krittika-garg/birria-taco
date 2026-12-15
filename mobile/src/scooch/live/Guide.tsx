import { SearchPicker } from './SearchPicker';
import { CopyText } from './CopyText';
import { lazy, Suspense, useLayoutEffect, useRef, useState } from 'react';
import { Link, useHref, useLocation, useSearchParams } from 'react-router-dom';
import { addRestaurant, getVenue, getVenueMenu, listRestaurants, type Restaurant, type Venue } from '../../api/endpoints';
import type { useCollections } from './Collections';
import { Photo } from './Photo';
import { Load } from './Load';
import { dismissPanel } from './useNavigationMotion';
import { placeActions } from './placeActions';
import './guide.css';

const MapView = lazy(() => import('./PlaceMap'));
const route = '/list?guide=1';
const max = 12;
type Item = [string] | [string, string];
type Store = ReturnType<typeof useCollections>;
type Entry = { venue: Venue; dishes: string[]; dish?: string; missing?: boolean };

export function guideLink(name: string, items: Item[]) {
  const bytes = new TextEncoder().encode(JSON.stringify([name, items]));
  return route + '#guide=' + btoa(String.fromCharCode(...bytes)).replaceAll('/', '_').replaceAll('+', '-').replace(/=+$/, '');
}

// The fragment is user-controlled. Never send it to a resolver, render arbitrary
// menu text, or treat a supplied name as evidence of who shared this guide.
export function parseGuide(hash: string): { title: string; items: Item[] } | undefined {
  if (!/^#guide=[\w-]{1,1800}$/.test(hash)) return;
  try {
    const binary = atob(hash.slice(7).replaceAll('_', '/').replaceAll('-', '+'));
    const raw = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(binary, c => c.charCodeAt(0))));
    if (!Array.isArray(raw) || raw.length !== 2) return;
    const [title, items] = raw;
    if (typeof title !== 'string' || !title.trim() || title.length > 50 || !Array.isArray(items) ||
      !items.length || items.length > max || !items.every(r => Array.isArray(r) && typeof r[0] === 'string' &&
        /^[\w-]{1,80}$/.test(r[0]) && (r.length === 1 || (r.length === 2 && typeof r[1] === 'string' && r[1].length <= 120))) ||
      new Set(items.map(r => r[0])).size !== items.length) return;
    return { title, items };
  } catch { return; }
}

async function resolve(items: Item[]) {
  const entries = await Promise.all(items.map(async ([id, wanted]): Promise<Entry | undefined> => {
    const venue = await getVenue(id).catch(() => null);
    if (!venue || venue.id !== id) return;
    const menu = await getVenueMenu(id).catch(() => null);
    const dishes = [...new Set(menu?.items.map(d => d.name).filter(n => n.length <= 120))];
    const dish = dishes.find(d => d === wanted);
    return { venue, dishes, dish, missing: !!wanted && !dish };
  }));
  return entries.filter((e): e is Entry => !!e);
}

export function SendGuide({ rows }: { rows: Restaurant[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, show] = useState(false);
  const ids = [...new Set(rows.flatMap(r => r.venue_id ? [r.venue_id] : []))];
  useLayoutEffect(() => { if (open) ref.current?.showModal(); }, [open]);
  if (!ids.length) return null;
  return <>
    <button className="send-guide" aria-haspopup="dialog" onClick={() => show(true)}><i aria-hidden="true" className="ph ph-export" />Share a guide</button>
    {open && <dialog ref={ref} className="venue-panel guide-export" aria-label="Share a guide" closedby="any" onClose={() => show(false)}
      onCancel={e => { e.preventDefault(); dismissPanel(e.currentTarget); }}>
      <header><h2>Share a guide</h2>
        <button className="cr-icon-btn" aria-label="Close" onClick={() => dismissPanel(ref.current)}><i className="ph ph-x" /></button></header>
      <Load read={() => resolve(ids.slice(0, max).map(id => [id])).then(items => items.sort((a, b) => a.venue.name.localeCompare(b.venue.name)))}>
        {entries => <Compose entries={entries} total={rows.length} />}
      </Load>
    </dialog>}
  </>;
}

function Compose({ entries, total }: { entries: Entry[]; total: number }) {
  const [name, title] = useState('Places to try');
  const [status, notify] = useState('');
  const [picks, choose] = useState(() => new Map(entries.map(e => [e.venue.id, ''])));
  const items = Array.from(picks, ([id, dish]): Item => dish ? [id, dish] : [id]);
  const url = new URL(useHref(guideLink(name.trim(), items)), location.origin).href;
  const tooLong = url.length > 1800;
  const disabled = tooLong || !items.length || !name.trim();
  function change(id: string, dish?: string) {
    const next = new Map(picks);
    if (dish == null) next.delete(id); else next.set(id, dish);
    choose(next);
    notify('');
  }
  async function send(copy: boolean) {
    notify('');
    try {
      if (copy) { await navigator.clipboard.writeText(url); notify('Link copied'); }
      else await navigator.share({ title: name.trim(), url });
    } catch (e) {
      if (!(e instanceof Error && e.name === 'AbortError')) notify('Select and copy the link.');
    }
  }
  if (!entries.length) return <p role="alert">No verified places to share. Close and try again.</p>;
  return <>
    <p>Sign-in required. Notes and ranks stay private.</p>
    <input aria-label="Guide title" maxLength={50} value={name} onChange={e => { title(e.target.value); notify(''); }} />
    {total > entries.length && <small>Showing {entries.length} of {total}. Only the first {max} linked places can be included.</small>}
    <div className="guide-choices">
      {entries.map(({ venue: v, dishes }) => <div key={v.id}>
        <label><Photo id={v.id} size={48} dish={picks.get(v.id) || undefined} link={false} food />
          <span>{v.name}<small>{v.address}</small></span>
          <input type="checkbox" checked={picks.has(v.id)} onChange={e => change(v.id, e.target.checked ? '' : undefined)} /></label>
        {picks.has(v.id) && !!dishes.length && <DishChoice venue={v} dishes={dishes}
          value={picks.get(v.id)!} choose={dish => change(v.id, dish)} />}
      </div>)}
    </div>
    <small role="status">{picks.size} {picks.size === 1 ? 'place' : 'places'} selected</small>
    {tooLong && <small role="alert">Choose fewer places or dishes for a shorter link.</small>}
    {status && <small role="status">{status}</small>}
    {status.startsWith('Select') && <CopyText label="Guide link" text={url} />}
    <footer><button className="cr-btn" disabled={disabled} onClick={() => send(true)}>Copy link</button>
      {typeof navigator.share === 'function' && <button className="cr-btn cr-btn--primary" disabled={disabled} onClick={() => send(false)}>Share</button>}</footer>
  </>;
}

function DishChoice({ venue, dishes, value, choose }: {
  venue: Venue; dishes: string[]; value: string; choose: (dish: string) => void;
}) {
  return <SearchPicker title={'Dish at ' + venue.name} prompt="Add a dish" value={value} change={choose}
    options={[{ id: '', name: 'No dish' }, ...dishes.map(d => ({ id: d, name: d }))]} />;
}

export function Guide({ store }: { store: Store }) {
  const { hash, state } = useLocation();
  const [params] = useSearchParams();
  const guide = parseGuide(hash);
  const back = <Link className="cr-icon-btn" replace to="/list?custom=all" aria-label="Custom lists"><i className="ph ph-caret-left cr-ico" /></Link>;
  if (!guide) return <main className="sc__scroll guide">
    <header className="sc__top">{back}<span>Shared guide</span></header>
    <section className="guide-recovery">
      <h1>Can’t open this guide</h1>
      <p role="alert">This guide link is incomplete. Ask for a new copy.</p>
      <Link className="cr-btn cr-btn--primary" replace to="/search">Browse places</Link>
    </section>
  </main>;
  const map = params.has('map');
  const Root = map ? 'div' : 'main';
  return <Root className="sc__scroll guide" key={hash}>
    {!map && <header className="sc__top">{back}<span>Shared guide</span>
      <Link className="view-map cr-row" aria-label="Show map" replace state={state}
        to={route + '&map=1' + hash}><i className="ph ph-map-trifold" />Map</Link></header>}
    <Load read={() => resolve(guide.items)}>{entries => {
      if (map && entries.length) return <Suspense fallback={<p>Loading map…</p>}>
        <MapView scope="list" suggestions={entries} guide={guide.title} />
      </Suspense>;
      if (map) return <Link className="cr-btn" replace to={route + hash}>Show list</Link>;
      return <Reading entries={entries} total={guide.items.length} title={guide.title} store={store} />;
    }}</Load>
  </Root>;
}

function Reading({ entries, title, total, store }: { entries: Entry[]; title: string; total: number; store: Store }) {
  const { hash } = useLocation();
  const [error, fail] = useState('');
  const kept = store.items?.find(c => c.guide === hash);
  function toggle() {
    if (!store.items) return;
    const next = kept ? store.items.filter(c => c !== kept) :
      [{ name: title, id: crypto.getRandomValues(new Uint32Array(2)).join('-'), guide: hash, ids: [] }, ...store.items];
    fail(store.save(next) || '');
  }
  return <>
    <div className="guide-cover" aria-hidden="true">{entries.slice(0, 3).map(({ venue, dish }) =>
      <span key={venue.id}><Photo id={venue.id} dish={dish} food link={false} /></span>)}</div>
    <h1>{title}</h1>
    <div className="guide-actions"><small>{total} {total === 1 ? 'place' : 'places'}</small>
      {store.items && !!entries.length && <button className="cr-btn cr-btn--primary" aria-pressed={!!kept} onClick={toggle}>
        <i className={kept ? 'ph ph-check' : 'ph ph-bookmark-simple'} />{kept ? 'Kept on device' : 'Keep guide'}</button>}
    </div>
    {error && <p role="alert">{error}</p>}
    {entries.length < total && <p role="status">{total - entries.length} unavailable. Reload to check again.</p>}
    <Load read={listRestaurants} failure="Couldn’t check your saved restaurants.">
      {rows => entries.map(entry => <Stop key={entry.venue.id} entry={entry} existing={rows.find(r => r.venue_id === entry.venue.id)} />)}
    </Load>
  </>;
}

function Stop({ entry: { venue: v, dish, missing }, existing }: { entry: Entry; existing?: Restaurant }) {
  const { hash } = useLocation();
  const [saved, set] = useState(existing);
  const [busy, wait] = useState(false);
  const [error, fail] = useState(false);
  async function save() {
    wait(true);
    fail(false);
    try { set(await addRestaurant({ venueId: v.id, name: v.name, city: 'New York', status: 'want_to_try' })); }
    catch { fail(true); }
    finally { wait(false); }
  }
  const state = { from: route + hash, returnBack: true, tab: 'list', dish };
  return <article className="guide-stop">
    <Link state={state} to={'/venue/' + encodeURIComponent(v.id)}>
      <Photo id={v.id} size={60} dish={dish} link={false} food />
      <span><b>{v.name}</b><small>{v.address}</small>{dish || (missing && 'Dish unavailable')}</span>
    </Link>
    <div>{saved && <small>{saved.status === 'want_to_try' ? 'Want to try' : 'Visited'}</small>}{saved ? <Link to={'/saved/' + encodeURIComponent(saved._id)} state={state}>In Lists</Link> :
      <button aria-label={'Save ' + v.name + ' at ' + v.address} disabled={busy} onClick={save}>{busy ? 'Saving…' : 'Save'}</button>}
      <Link state={state} aria-label={'Plan a meal at ' + v.name} to={placeActions(v.name, v.id, saved?._id).plan}>Plan</Link>
    </div>
    {error && <p role="alert">Couldn’t save. Try again.</p>}
  </article>;
}
