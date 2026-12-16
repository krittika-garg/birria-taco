import { ConfirmVisit } from './ConfirmVisit';
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { addRestaurant, updateRestaurant, getRankings, getTasteProfile, getVenue, listNeighborhoods, listRestaurants, searchVenues, type Restaurant } from '../../api/endpoints';
import { useAuth } from '../../auth/useAuth';
import { NeighborhoodPicker } from '../../location/NeighborhoodPicker';
import { Load } from './Load';
import { Branch, ambiguous } from './Branch';
import { Photo } from './Photo';
import { dismissPanel } from './useNavigationMotion';
import { readFeedback, recommend, signals, writeFeedback, type Feedback, type Pick, type Signals } from './pickModel';
import './picks.css';

const MapView = lazy(() => import('./PlaceMap'));
const base = '/search?picks=1';
const manage = base + '&manage=1';
const denied = 'Can’t access your Picks settings on this device.';

export function usePicks() {
  const owner = useAuth().session!.username;
  const [rows, update] = useState(() => readFeedback(owner));
  const [error, fail] = useState('');
  useEffect(() => {
    const refresh = () => update(readFeedback(owner));
    const sync = (event: StorageEvent) => {
      if (event.key === null || event.key === 'scooch.picks.' + owner) refresh();
    };
    const expires = rows?.find(r => r.kind === 'skip')?.until;
    const timeout = expires ? setTimeout(refresh, Math.max(1, expires - Date.now())) : undefined;
    window.addEventListener('storage', sync);
    return () => { clearTimeout(timeout); window.removeEventListener('storage', sync); };
  }, [owner, rows]);
  const [last, undo] = useState<Feedback>();
  useEffect(() => {
    if (!last) return;
    const timer = setTimeout(() => undo(undefined), 7000);
    return () => clearTimeout(timer);
  }, [last]);
  function change(entry: Feedback, restore = false) {
    const next = writeFeedback(owner, entry, restore);
    if (!next) { fail(denied); return false; }
    update(next);
    fail('');
    undo(restore ? undefined : entry);
    return true;
  }
  return { rows, error, last, change };
}
type Store = ReturnType<typeof usePicks>;

function PickSettings({ store }: { store: Store }) {
  return <>
    <p className="cr-t-sub">Picks on this device</p>
    {store.error && <p role="alert">{store.error}</p>}
    {(['exclude', 'hide', 'skip'] as const).map(kind => {
      const group = store.rows!.filter(r => r.kind === kind);
      return group.length > 0 && <section key={kind}>
        <h2>{{ exclude: 'Ranks left out', hide: 'Hidden places', skip: 'Skipped today' }[kind]}</h2>
        {group.map(r => <div key={r.id} className="cr-row pick-setting">
          <span className="cr-grow"><b>{r.name}</b><small>{r.detail}</small></span>
          <button onClick={() => store.change(r, true)} aria-label={'Restore ' + r.name} aria-description={r.detail}>Restore</button>
        </div>)}
      </section>;
    })}
    {!store.rows?.length && <p role="status">Nothing hidden.</p>}
    <Link className="cr-row pick-taste" state={{ from: manage }} to="/me/taste">Your taste<i className="ph ph-caret-right" /></Link>
  </>;
}

async function load() {
  const [places, ranks, taste] = await Promise.all([listRestaurants(), getRankings(), getTasteProfile()]);
  return { places, ranks, taste };
}

export function Picks() {
  const [params] = useSearchParams();
  const store = usePicks();
  const navigate = useNavigate();
  const { state } = useLocation();
  const editing = params.has('manage');
  const from = state?.returnBack;
  const Root = params.has('map') ? 'div' : 'main';
  const back = () => from ? navigate(-1) : navigate(editing ? base : '/search', { replace: true });
  const header = <header className="sc__top">
    <button className="cr-icon-btn" aria-label="Back" onClick={back}><i className="ph ph-caret-left cr-ico" /></button>
    <h1 className="cr-t-large">{editing ? 'Manage Picks' : 'Picks'}</h1>
    {!editing && <Link className="cr-icon-btn" aria-label="Manage Picks" state={{ ...state, returnBack: true }} to={manage}>
      <i className="ph ph-sliders-horizontal cr-ico" /></Link>}
  </header>;
  return <Root className="sc__scroll places-search picks">
    {header}
    {!store.rows ? <><p role="alert">{denied}</p><Link to="/search" className="cr-btn">Browse places</Link></> : editing ? <PickSettings store={store} /> :
      <Load read={load} pending="Looking at your rankings…" failure="Couldn’t load your preferences.">
        {({ places, ranks, taste }) => <Explore data={signals(places, ranks, taste, store.rows!)} store={store} />}
      </Load>}
  </Root>;
}

function Explore({ data, store }: { data: Signals; store: Store }) {
  const [params, setParams] = useSearchParams();
  const { state } = useLocation();
  const area = params.get('area');
  const [choosing, choose] = useState(false);
  const id = params.get('around') ?? data.anchors[0]?.place.venue_id;
  const view = params.has('view') && state?.mapCenter;
  const cold = !area && !id && !view;
  const miles = Number(params.get('mi'));
  const cap = [1, 2, 5, 10].includes(miles) ? miles : 0;
  function setCap(value: number) {
    const next = new URLSearchParams(params);
    if (value) next.set('mi', String(value)); else next.delete('mi');
    setParams(next, { replace: true, state });
  }
  function chooseLocation(key: 'around' | 'area', value: string) {
    setParams({ picks: '1', [key]: value, ...(cap ? { mi: String(cap) } : {}) }, { replace: true, state });
    choose(false);
  }
  const chooser = <section className="pick-choose">
    <div className="area-picker"><NeighborhoodPicker initial={area ?? ''} label="Choose a neighborhood" placeholder="Choose a neighborhood"
      onPick={n => chooseLocation('area', n.code)} /></div>
    {data.anchors.map(({ place, position }) => <button key={place._id} onClick={() => chooseLocation('around', place.venue_id!)}>
      <small>#{position}</small><span>{place.name}{ambiguous(data.places, place) && <small><Branch place={place} /></small>}</span></button>)}
  </section>;
  if (cold) return <>
    <section className="picks-cold">
      <h2>Where should we look?</h2>
    </section>
    {chooser}
    <Link to="/search" className="cr-btn cr-btn--primary">Find a place to rank</Link>
  </>;
  return <Load key={view ? 'map' : area ?? id} pending="Finding places…" read={async () => {
    const hood = area ? (await listNeighborhoods()).find(n => n.code === area) : null;
    const source = view ? { location: view, name: 'map center', address: 'Straight-line distance', id: undefined } :
      hood ? { location: hood.center, name: hood.name, address: 'Neighborhood center, ' + hood.borough, id: undefined } :
      !area && id ? await getVenue(id).catch(() => null) : null;
    if (!source) return null;
    const venues = await searchVenues({ near: source.location, limit: 50 });
    return { venues, source };
  }}>{result => {
    if (!result) return <><p role="status">Couldn’t find this location. Choose another starting point.</p>{chooser}</>;
    const { venues, source } = result;
    const offered = venues.filter(v => v.id !== source?.id && (!cap || (v.distanceKm != null && v.distanceKm <= cap * 1.609344)));
    const picks = recommend(offered, data);
    const empty = !picks.matched.length && !picks.browse.length;
    if (choosing) return <>
      <div className="pick-source cr-row"><h2>Starting point</h2><button onClick={() => choose(false)}>Cancel</button></div>
      {chooser}
    </>;
    return <>
      <div className="pick-source cr-row">
        <button onClick={() => choose(true)}>
          <i className="ph ph-map-pin" />From {source.name}<i className="ph ph-pencil-simple" />
        </button>
        {!empty && <Link className="view-map cr-row" aria-label="Show map" replace state={state} to={'?' + params + '&map=1'}>
          <i className="ph ph-map-trifold" />Map
        </Link>}
      </div>
      <div className="pick-range">
        <small>{source.address}</small>
      </div>
      <div className="radius-choice" role="group" aria-label="Maximum distance">
        {[0, 1, 2, 5, 10].map(n => <button key={n} aria-pressed={cap === n} aria-label={n ? 'Within ' + n + ' mi' : 'Any distance'}
          onClick={() => setCap(n)}>{n ? n + ' mi' : 'Any'}</button>)}
      </div>
      {empty && !choosing && <div className="pick-none">
        <small>{view && cap ? 'No new places within ' + cap + ' mi.' : 'No new places here.'}</small>
        <button onClick={() => cap ? setCap(0) : choose(true)}>{cap ? 'All distances' : 'Change area'}</button>
      </div>}
      <Results data={data} picks={picks} source={source.name} store={store} />
    </>;
  }}</Load>;
}

function milesAway(pick: Pick) {
  const km = pick.venue.distanceKm;
  if (km == null) return '';
  const miles = km / 1.609344;
  return miles < .1 ? 'Under 0.1 mi' : miles.toFixed(1) + ' mi';
}

function Results({ data, picks, source, store }: {
  data: Signals; picks: ReturnType<typeof recommend>; source: string; store: Store;
}) {
  const [params, setParams] = useSearchParams();
  const { state } = useLocation();
  const [saved, save] = useState<Restaurant[]>([]);
  const [detail, show] = useState<Pick>();
  const { matched, browse } = picks;
  const more = params.has('more');
  const featured = more ? matched : matched.slice(0, 8);
  const nearby = more ? browse : browse.slice(0, matched.length ? 4 : 8);
  const visible = [...featured, ...nearby];
  const remaining = matched.length + browse.length - visible.length;
  const row = (p: Pick) => p.saved ?? saved.find(r => r.venue_id === p.venue.id);
  if (params.has('map')) return <Suspense fallback={<p>Loading map…</p>}>
    <MapView scope="search" suggestions={visible.map(p => ({ venue: p.venue, saved: row(p)?._id }))} />
  </Suspense>;
  const render = (p: Pick) => <PickCard key={p.venue.id} pick={p} saved={row(p)}
    inspect={() => show(p)} added={r => save(prev => [...prev, r])} />;
  const restrictions = data.taste.restrictions;
  return <>
    {store.last && <div className="pick-undo pick-toast cr-row" role="status">
      <span>{store.last.name} {store.last.kind === 'skip' ? 'skipped today' : 'hidden'}</span>
      <button onClick={() => store.change(store.last!, true)}>Undo</button>
    </div>}
    {(restrictions.diet.length > 0 || restrictions.allergies.length > 0) &&
      <small>Dietary needs aren’t verified. Check with the restaurant.</small>}
    {!!matched.length && <section><h2>For your taste</h2>{featured.map(render)}</section>}
    {!matched.length && !!nearby.length && <div className="pick-none"><small>No taste matches here yet.</small>
      <Link state={{ from: '/search?' + params }} to="/me/taste">Edit taste</Link></div>}
    {!!nearby.length && <section><h2>{matched.length ? 'More to explore' : 'Explore from ' + source}</h2>{nearby.map(render)}</section>}
    {remaining > 0 && <button className="cr-btn" onClick={() => {
      const next = new URLSearchParams(params);
      next.set('more', '1');
      setParams(next, { replace: true, state });
    }}>Show {remaining} more</button>}
    {detail && <Why pick={detail} source={source} store={store} close={() => show(undefined)} />}
  </>;
}

function PickCard({ pick, saved, inspect, added }: { pick: Pick; saved?: Restaurant; inspect: () => void; added: (r: Restaurant) => void }) {
  const { venue, reason } = pick;
  const navigate = useNavigate();
  const distance = milesAway(pick);
  const { state } = useLocation();
  const tab = state?.tab ?? 'search';
  const hold = useRef<{ timer: number; x: number; y: number } | undefined>(undefined);
  const cancel = () => {
    window.clearTimeout(hold.current?.timer);
    hold.current = undefined;
  };
  useEffect(() => cancel, []);
  const [busy, pending] = useState(false);
  const [error, fail] = useState(false);
  async function visit() {
    pending(true);
    fail(false);
    try {
      const row = saved ? await updateRestaurant({ ...saved, status: 'visited' }) :
        await addRestaurant({ name: venue.name, city: 'New York', venueId: venue.id, status: 'visited' });
      navigate('/rank?id=' + encodeURIComponent(row._id), { state: { returnBack: true, tab } });
    } catch { fail(true); }
    finally { pending(false); }
  }
  async function bookmark() {
    pending(true);
    fail(false);
    try { added(await addRestaurant({ name: venue.name, city: 'New York', venueId: venue.id, status: 'want_to_try' })); }
    catch { fail(true); }
    finally { pending(false); }
  }
  return <article className="pick-card">
    <Link state={{ returnBack: true, tab, previewName: venue.name }}
      to={'/venue/' + encodeURIComponent(venue.id)}
      onPointerDown={e => {
        cancel();
        if (e.pointerType === 'touch' && e.isPrimary) {
          hold.current = { timer: window.setTimeout(inspect, 500), x: e.clientX, y: e.clientY };
        }
      }}
      onPointerMove={e => {
        if (hold.current && Math.hypot(e.clientX - hold.current.x, e.clientY - hold.current.y) > 9) cancel();
      }}
      onContextMenu={e => { if (hold.current) e.preventDefault(); }}
      onPointerCancel={cancel} onPointerUp={cancel} onPointerLeave={cancel}>
      <span className="pick-art"><Photo id={venue.id} food /></span>
      <span className="pick-copy">
        <span className="pick-heading"><b>{venue.name}</b>{distance && <span>{distance}</span>}</span>
        <span className="pick-caption">
          <small>{[venue.cuisine, venue.address].filter(Boolean).join(' at ')}</small>
          {reason && <span>{reason}</span>}
        </span>
      </span>
    </Link>
    <div className="pick-foot">
      <button onClick={inspect} aria-haspopup="dialog" aria-description={venue.name + ', ' + venue.address}>{reason ? 'Why this pick?' : 'Options'}</button>
      <ConfirmVisit name={venue.name} address={venue.address} saved={!!saved} compact busy={busy} commit={visit} />
      {saved ? <Link state={{ returnBack: true, tab, previewName: venue.name }} to={'/saved/' + encodeURIComponent(saved._id)}>
        <i className="ph-fill ph-bookmark-simple" />Want to try</Link> :
        <button aria-label={'Save ' + venue.name + ' at ' + venue.address} disabled={busy} onClick={bookmark}>
          <i className="ph ph-bookmark-simple" />{busy ? 'Saving…' : 'Save'}
        </button>}
    </div>
    {error && <p role="alert">Couldn’t save. Try again.</p>}
  </article>;
}

function Why({ pick, source, close, store }: { pick: Pick; source: string; close: () => void; store: Store }) {
  const ref = useRef<HTMLDialogElement>(null);
  const armed = useRef(false);
  useLayoutEffect(() => { ref.current!.showModal(); }, []);
  const { venue, evidence, reason } = pick;
  function hide(today: boolean) {
    const until = new Date().setHours(24, 0, 0, 0);
    if (store.change({ kind: today ? 'skip' : 'hide', id: venue.id, name: venue.name, detail: venue.address, until: today ? until : undefined })) close();
  }
  return <dialog ref={ref} className="venue-panel pick-why" aria-label="Pick details" onClose={close}
    onPointerDown={() => { armed.current = true; }}
    onClickCapture={e => {
      // A finger lifting from a held card may land directly on a freshly opened control.
      if (!armed.current && e.detail) { e.preventDefault(); e.stopPropagation(); return; }
      if (e.target === e.currentTarget) dismissPanel(e.currentTarget);
    }}
    onCancel={e => { e.preventDefault(); dismissPanel(e.currentTarget); }}>
    <h2>{venue.name}</h2>
    <small>{venue.address}</small>
    {reason && <p>{evidence && reason.startsWith('You liked') ? evidence : reason + '. ' + evidence}</p>}
    <p>{milesAway(pick) ? milesAway(pick) + ' from ' + source + ' in a straight line.' :
      'Exploring from ' + source + '.'}</p>
    {store.error && <p role="alert">{store.error}</p>}
    <div className="cr-col">
      <button className="cr-btn" onClick={() => dismissPanel(ref.current)}>Close</button>
      <button className="cr-btn" onClick={() => hide(false)}>Not for me</button>
      <button className="cr-btn" onClick={() => hide(true)}>Skip today</button>
    </div>
  </dialog>;
}
