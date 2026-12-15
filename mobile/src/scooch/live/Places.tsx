import { useAuth } from '../../auth/useAuth';
import { getPosts } from './postStore';
import { Photo } from './Photo';
import { createPortal } from 'react-dom';
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams, useLocation } from 'react-router-dom';
import {
  addRestaurant, getRankings, getRestaurant, getVenue, getVenueMenu, listRestaurants, removeRestaurant,
  searchVenues, updateRestaurant, type Restaurant, type RankingEntry, type Venue,
} from '../../api/endpoints';
import { matchesPlace, placeActions, verdicts } from './placeActions';
import './places.css';
import { Branch, ambiguous } from './Branch';
import { Guide } from './Guide';
import { Picks, usePicks } from './Picks';
import { SharePlace } from './SharePlace';
import { Collections, Membership, useCollections } from './Collections';
import { NeighborhoodPicker } from '../../location/NeighborhoodPicker';
import { AddForm } from '../../screens/List';
import { NumberBadge } from '../Ranking';
import { Prediction } from './Feed';
import { Load } from './Load';
import { dismissPanel } from './useNavigationMotion';

const PlaceMap = lazy(() => import('./PlaceMap').catch(() => ({ default: MapUnavailable })));

function MapUnavailable() {
  const [params, setParams] = useSearchParams();
  return <main className="sc__scroll"><p role="alert">Map unavailable</p>
    <button className="cr-btn" onClick={() => { params.delete('map'); setParams(params, { replace: true }); }}>Show list</button>
  </main>;
}

function OpenMap() {
  const [params] = useSearchParams();
  const query = new URLSearchParams(params);
  query.set('map', '1');
  return <Link replace className="cr-row view-map" aria-label="Show map" to={'?' + query}><i className="ph ph-map-trifold cr-ico" />Map</Link>;
}

const venuePath = (id: string) => '/venue/' + encodeURIComponent(id);
const savedPath = (id: string) => '/saved/' + encodeURIComponent(id);
const rankPath = (id: string) => '/rank?id=' + encodeURIComponent(id);

export function ManualPlace() {
  const navigate = useNavigate();
  return <div data-account="" className="account-ui">
    <AddForm live initial="" onAdded={status => navigate(status === 'visited' ? '/list' : '/want')} />
  </div>;
}

export function Thumbnail({ name, id }: { name: string; id?: string | null }) {
  return <span aria-hidden="true" className="spot-thumb" data-letter={name[0]}><Photo id={id} size={50} /></span>;
}

function Result({ place, saved, onSave }: { place: Venue; saved?: Restaurant; onSave: (row: Restaurant) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const status = saved && (saved.status === 'want_to_try' ? 'Want to try' : 'Visited');
  async function save() {
    setBusy(true);
    setError('');
    try {
      onSave(await addRestaurant({ name: place.name, city: 'New York', venueId: place.id, status: 'want_to_try' }));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not save place.');
    } finally { setBusy(false); }
  }
  return <div>
    <div className="spot-row cr-row">
      <Link className="cr-grow cr-row" to={saved ? savedPath(saved._id) : venuePath(place.id)}
        aria-description={status && place.address + ', ' + status}
        aria-label={saved ? 'View ' + place.name + ' in Lists' : undefined} state={{ returnBack: true, tab: 'search', previewName: place.name }}>
        <Thumbnail name={place.name} id={place.id} />
        <span className="cr-col cr-grow">
          <b>{place.name}</b>
          <span className="cr-t-foot">{place.address}</span>
          {status && <span className="cr-t-foot saved-status">{status}</span>}
        </span>
        {saved && <i className="ph ph-caret-right cr-row-item__chev" />}
      </Link>
      {!saved && <button className="cr-icon-btn cr-press" disabled={busy} onClick={save} aria-label={'Save ' + place.name + ' to Want to try'} aria-description={place.address}>
        <i className="ph ph-bookmark-simple cr-ico" />
      </button>}
    </div>
    {error && <p role="alert" className="error">{error}</p>}
  </div>;
}

// React Router transitions can trail the keyboard. Update locally before replacing the URL.
function PlaceQuery({ rows }: { rows?: Restaurant[] }) {
  const lists = !!rows;
  const [params, replace] = useSearchParams();
  const [text, type] = useState(params.get('q') ?? '');
  const ref = useRef<HTMLInputElement>(null);
  const food = params.get('cuisine') ?? '';
  const cuisines = [...new Set(rows?.map(r => r.cuisine).filter(Boolean))].sort();
  function filter(value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set('cuisine', value); else next.delete('cuisine');
    replace(next, { replace: true });
  }
  function update(value: string) {
    type(value);
    const next = new URLSearchParams(params);
    next.delete('area');
    if (value) next.set('q', value); else next.delete('q');
    replace(next, { replace: true });
  }
  return <div className="cr-search qp-search ql-search ql-search--on">
    <i className="ph ph-magnifying-glass cr-ico" aria-hidden="true" />
    <input type="search" className="cr-grow query" ref={ref} autoComplete="off"
      aria-label={lists ? 'Search your lists' : 'Find the place'} placeholder={lists ? 'Name, cuisine or city' : 'Restaurant name'}
      value={text} onChange={e => update(e.target.value.trimStart())} onKeyDown={e => {
        if (e.key === 'Enter') e.currentTarget.blur();
        if (e.key === 'Escape') { e.preventDefault(); update(''); }
      }} />
    {text && <button className="cr-icon-btn" aria-label="Clear search" onClick={() => { update(''); ref.current?.focus(); }}>
      <i className="ph-fill ph-x-circle" />
    </button>}
    {lists && (cuisines.length > 0 || food) && <label className="list-cuisine" data-active={!!food}>
      <i aria-hidden="true" className="ph ph-sliders-horizontal" />
      <select aria-label="Filter by cuisine" value={food} onChange={e => filter(e.target.value)}>
        <option value="">All cuisines</option>
        {cuisines.map(c => <option key={c}>{c}</option>)}
      </select>
    </label>}
    {lists && food && <button className="clear-cuisine" aria-label="Clear cuisine" onClick={() => filter('')}>
      {food}<i className="ph ph-x" /></button>}
  </div>;
}

export function Search() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [manual, setManual] = useState(false);
  const area = params.get('area') ?? '';
  const [added, setAdded] = useState<Restaurant[]>([]);
  const [term, search] = useState('');
  const query = params.get('q') ?? '';
  useEffect(() => {
    const timer = setTimeout(() => search(query.trim()), 180);
    return () => clearTimeout(timer);
  }, [query]);
  if (params.has('picks')) return <Picks />;
  if (params.has('map')) return <Suspense fallback={<main className="sc__scroll" role="status">Loading map…</main>}><PlaceMap scope="search" /></Suspense>;
  return <main className="sc__scroll places-search">
    <header className="sc__top"><h1 className="cr-t-large">{manual ? 'Add a place' : 'Search'}</h1>
      {manual ? <button className="cr-icon-btn" aria-label="Cancel" onClick={() => setManual(false)}><i className="ph ph-x cr-ico" /></button> : <OpenMap />}
    </header>
    {manual ? <>
      <Load read={() => listRestaurants().catch(() => [])}>{saved =>
        <AddForm saved={saved} initial={query} onAdded={status => navigate(status === 'visited' ? '/list' : '/want')} />}
      </Load>
    </> : <>
      <PlaceQuery />
      {!query && <Link className="pick-entry cr-row" to={'/search?picks=1' + (area ? '&area=' + encodeURIComponent(area) : '')}
        state={{ returnBack: true }}><i className="ph ph-compass" />Picks for you<i className="ph ph-caret-right" /></Link>}
      {!query && <div className="cr-row area-picker"><NeighborhoodPicker initial={area} onPick={n => setParams({ area: n.code }, { replace: true })} label="Browse by neighborhood" placeholder="Browse by neighborhood" key={area} />
        {area && <button className="cr-icon-btn" aria-label="Clear neighborhood" onClick={() => setParams({}, { replace: true })}><i className="ph ph-x" /></button>}
      </div>}
      {added.length > 0 && <span className="sr-only" role="status">{added[0].name} saved to Want to try</span>}
      <Load read={listRestaurants}>{rows => {
        const saved = [...added, ...rows];
        const wants = saved.filter(r => r.status === 'want_to_try');
        if (!query && !area) return wants.length > 0 && <>
          <Link className="cr-row cr-t-headline" to="/want">Want to try <i className="ph ph-caret-right" /></Link>
          <div className="place-rows">{wants.slice(0, 4).map(place => <SavedRow key={place._id} place={place} tab="search" branch={ambiguous(saved, place)} />)}</div>
        </>;
        if (query && (!term || query.trim() !== term)) return null;
        return <Load key={query || area} read={() => searchVenues(query ? { q: term } : { neighborhood: area })}>
          {places => places.length ? <div className="place-rows">{places.map(place =>
            <Result key={place.id} place={place} onSave={row => setAdded(prev => [row, ...prev])} saved={saved.find(r => r.venue_id === place.id)} />
          )}</div> : <p role="status">No places found</p>}
        </Load>;
      }}</Load>
      {!query && !area && <Link to="/nearby" className="cr-row cr-t-sub-em"><i className="ph ph-note" />Nearby notes</Link>}
      <button className="cr-row cr-t-sub-em" onClick={() => setManual(true)}><i className="ph ph-plus" />Add a place manually</button>
    </>}
  </main>;
}

export async function library() {
  const [places, rankings] = await Promise.all([listRestaurants(), getRankings()]);
  const ranks = new Map(rankings.map((r, index) => [r.restaurant_id, index + 1]));
  return places.map(place => ({ place, rank: ranks.get(place._id) }))
    .sort((a, b) => (a.rank ?? Infinity) - (b.rank ?? Infinity));
}

export function AccountSearch({ lists }: { lists: boolean }) {
  const [input, mount] = useState<HTMLInputElement | null>(null);
  const [query, type] = useState('');
  const [term, search] = useState('');
  const parent = input?.closest('.sc');
  useEffect(() => {
    const timer = setTimeout(() => search(query.trim()), 150);
    return () => clearTimeout(timer);
  }, [query]);
  const read = async () => lists
    ? (await library()).filter(({ place }) => matchesPlace(place, term))
        .map(({ place, rank }) => ({ path: savedPath(place._id), name: place.name, rank }))
    : (await searchVenues({ q: term })).map(p => ({ path: venuePath(p.id), name: p.name, rank: undefined }));
  return <>
    <input type="search" className="cr-grow query" ref={mount} value={query} onChange={e => type(e.target.value)}
      aria-label={lists ? 'Search your lists' : 'Find the place'} placeholder={lists ? 'Search your lists' : 'Restaurant name'} />
    {parent && term && term === query.trim() && createPortal(
      <div className={lists ? 'matches in-lists' : 'matches'} aria-live="polite">
        <Load key={term} read={read}>{results => results.length ? results.map(({ name, path, rank }) =>
          <Link key={path} className="cr-row-item" to={path}>{rank && <NumberBadge initial={rank} />}{name}</Link>
        ) : 'No matches'}</Load>
      </div>, parent)}
  </>;
}

function SavedRow({ place, rank, tab = 'list', branch }: { place: Restaurant; rank?: number; tab?: string; branch?: boolean }) {
  return <div className="spot-row cr-row">
    <Link className="cr-row cr-grow" to={savedPath(place._id)} state={{ returnBack: true, tab, previewName: place.name }}>
      {rank && <NumberBadge initial={rank} />}
      <Thumbnail name={place.name} id={place.venue_id} />
      <span className="cr-col cr-grow">
        <b>{place.name}</b>
        <span className="cr-t-foot">{branch ? <Branch place={place} /> : place.cuisine || place.city}</span>
      </span>
    </Link>
    {!rank && place.status !== 'want_to_try' ? <Link className="cr-btn cr-btn--sm" state={{ returnBack: true }} to={rankPath(place._id)}>Rank it</Link> :
      <i className="ph ph-caret-right cr-row-item__chev" aria-hidden="true" />}
  </div>;
}

export function MyLists({ want = false }: { want?: boolean }) {
  const [params] = useSearchParams();
  const query = params.get('q') ?? '';
  const custom = params.get('custom');
  const store = useCollections();
  if (params.has('guide')) return <Guide store={store} />;
  const current = store.items?.find(c => !c.guide && c.id === custom);
  const detail = custom && custom !== 'all';
  if (params.has('map') && (!custom || current)) return <Suspense fallback={<main className="sc__scroll" role="status">Loading map…</main>}>
    <PlaceMap scope={want ? 'want' : 'list'} collection={current} />
  </Suspense>;
  return <main className="sc__scroll my-lists">
    <header className="sc__top">
      {detail && <Link className="cr-icon-btn" to="/list?custom=all" replace aria-label="Back to custom lists"><i className="ph ph-caret-left cr-ico" /></Link>}
      <h1 className="cr-t-large">Lists</h1>
      {!custom && <Link className="cr-icon-btn" aria-label="Picks for you" to="/search?picks=1" state={{ returnBack: true, tab: 'list' }}>
        <i className="ph ph-compass cr-ico" /></Link>}
      {(!custom || current) && <OpenMap />}
      {!custom && <Link className="cr-icon-btn cr-glass cr-glass--tint cr-lens" to="/search" aria-label="Add a place">
        <i className="ph-bold ph-plus cr-ico" />
      </Link>}
    </header>
    {detail && !current ? <p role="status">This list isn’t available on this device.</p> :
      <Lists want={want} query={custom ? '' : query.trim()} store={store} custom={custom} />}
  </main>;
}

export function Lists({ want, query = '', store, custom }: {
  want: boolean; query?: string; store?: ReturnType<typeof useCollections>; custom?: string | null;
}) {
  const [params] = useSearchParams();
  const cuisine = custom ? '' : params.get('cuisine') ?? '';
  const suffix = cuisine ? '?cuisine=' + encodeURIComponent(cuisine) : '';
  return <Load read={library}>{rows => {
    const filtered = cuisine ? rows.filter(r => r.place.cuisine === cuisine) : rows;
    const saved = filtered.filter(r => !r.rank && r.place.status === 'want_to_try');
    const visited = filtered.filter(r => r.rank || r.place.status !== 'want_to_try');
    const all = rows.map(r => r.place);
    const matches = query ? filtered.filter(({ place }) => matchesPlace(place, query)) : want ? saved : visited;
    return <>
      {store && !custom && <PlaceQuery rows={all} key={String(want)} />}
      {!query && (!custom || custom === 'all') && <div className="list-switch" role="tablist" aria-label="Lists">
        <Link role="tab" replace to={'/list' + suffix} aria-selected={!custom && !want}><span>Visited</span><span className="list-count">{visited.length}</span></Link>
        <Link role="tab" replace to={'/want' + suffix} aria-selected={!custom && want}><span>Want to try</span><span className="list-count">{saved.length}</span></Link>
        {store && <Link role="tab" replace to="/list?custom=all" aria-selected={!!custom}>Custom</Link>}
      </div>}
      {custom && store ? <Collections store={store} places={rows.map(r => ({ ...r.place, rank: r.rank }))} current={store.items?.find(c => c.id === custom)} /> : matches.length ? <div className="place-rows">{matches.map(row => <SavedRow key={row.place._id} {...row} branch={ambiguous(all, row.place)} />)}</div> :
        <div className="empty f5-empty">
          <span className="pa-serif cr-t-title3">{query || cuisine ? 'No matches' : want ? 'Nothing saved yet' : 'No visits yet'}</span>
          {cuisine && !query ? <Link className="cr-btn cr-btn--primary" replace to={want ? '/want' : '/list'}>Show all cuisines</Link> :
            <Link className="cr-btn cr-btn--primary" to={'/search' + (query ? '?q=' + encodeURIComponent(query) : '')}>
              {query ? 'Search all places' : want ? 'Find a place' : 'Log a visit'}
            </Link>}
        </div>}
    </>;
  }}</Load>;
}

export function Place() {
  const { venue, saved } = useParams();
  const [bar, setBar] = useState<HTMLDivElement | null>(null);
  const { state } = useLocation();
  const navigate = useNavigate();
  const back = () => state?.returnBack ? navigate(-1) : navigate(saved ? '/list' : '/search', { replace: true });
  async function read() {
    if (saved) {
      const [row, ranks] = await Promise.all([getRestaurant(saved), getRankings()]);
      // An old or manual save remains editable when its catalog record is unavailable.
      const place = row.venue_id ? await getVenue(row.venue_id).catch(() => undefined) : undefined;
      return { row, place, ranks };
    }
    const [place, rows] = await Promise.all([getVenue(venue!), listRestaurants()]);
    const row = rows.find(r => r.venue_id === place.id);
    const ranks = row && row.status !== 'want_to_try' ? await getRankings() : [];
    return { row, place, ranks };
  }
  return <main className="sc__scroll place-details" data-preview={state?.previewName}
    onScroll={({ currentTarget }) => {
      const title = currentTarget.querySelector('.place-cover h1');
      if (bar && title) bar.toggleAttribute('data-compact', title.getBoundingClientRect().top <= bar.getBoundingClientRect().bottom);
    }} onLoadCapture={e => {
    if (e.target instanceof HTMLImageElement) e.target.dataset.loaded = '';
  }}>
    <div className="venue-bar" ref={setBar}>
      <button onClick={back} className="cr-icon-btn cr-glass cr-lens" aria-label="Back">
        <i className="ph ph-caret-left cr-ico" />
      </button>
    </div>
    <Load key={saved ? 'row-' + saved : venue} read={read}>{data => <Details {...data} back={back} bar={bar} />}</Load>
  </main>;
}

type Detail = { row?: Restaurant; place?: Venue; ranks: RankingEntry[]; back: () => void; bar: HTMLDivElement | null };

function LastOrder({ row }: { row: Restaurant }) {
  const owner = useAuth().session!.username;
  const [order, setOrder] = useState<{ dishes: string[]; companions: string }>();
  useEffect(() => {
    let active = true;
    getPosts(owner).then(posts => {
      const last = posts.filter(p => p.dishes.length && (p.saved === row._id || (row.venue_id && p.venue === row.venue_id)))
        .sort((a, b) => b.date.localeCompare(a.date))[0];
      if (active && last) setOrder({ dishes: last.dishes, companions: last.companions });
    }).catch(() => {}); // The catalog still works without local storage.
    return () => { active = false; };
  }, [owner, row._id, row.venue_id]);
  return order && <div className="cr-col venue-memory">
    <span className="cr-t-foot">Last order{order.companions && ' with ' + order.companions}</span>
    {order.dishes.join(', ')}
  </div>;
}

function Details({ place, row: initial, ranks, back, bar }: Detail) {
  const { state } = useLocation();
  const navigate = useNavigate();
  const choosing = state?.returnBack && /^\/groups\/[^/?]+\/discover(?:\?|$)/.test(state.from);
  const [row, setRow] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notes, edit] = useState(row?.notes ?? '');
  const dialog = useRef<HTMLDialogElement>(null);
  const [panel, setPanel] = useState<'note' | 'options' | 'remove' | 'discard'>();
  function cancel() {
    if (busy) return;
    if (panel === 'note' && notes !== (row?.notes ?? '')) setPanel('discard');
    else if (panel === 'discard') setPanel('note');
    else dismissPanel(dialog.current);
  }
  const name = place?.name ?? row!.name;
  const venue = place?.id ?? row?.venue_id;
  const cuisine = place?.cuisine || row?.cuisine;
  const index = ranks.findIndex(r => r.restaurant_id === row?._id);
  const rank = ranks[index];
  const { plan, post } = placeActions(name, venue, row?._id, index + 1);
  const picks = usePicks();
  const hidden = picks.rows?.find(f => f.kind !== 'exclude' && f.id === venue);
  const excluded = picks.rows?.find(f => f.kind === 'exclude' && f.id === row?._id);
  const location = place?.location;
  const destination = location ? [location.lat, location.lon].join(',') : row?.location?.coordinates.slice().reverse().join(',');
  function show(next: typeof panel) {
    setError('');
    setPanel(next);
    if (next === 'note') edit(row?.notes ?? '');
  }
  useLayoutEffect(() => {
    const sheet = dialog.current!;
    if (panel && !sheet.open) sheet.showModal();
    if (!panel && sheet.open) sheet.close();
  }, [panel]);
  async function save(action: 'bookmark' | 'visit' | 'note' | 'remove') {
    setBusy(true);
    setError('');
    try {
      if (action === 'remove') {
        if (!row) return;
        await removeRestaurant(row._id);
        if (excluded) picks.change(excluded, true);
        back();
        return;
      }
      const status = action === 'visit' ? 'visited' : row ? row.status : 'want_to_try';
      const result = row ? await updateRestaurant({ ...row, status, notes: action === 'note' ? notes : row.notes }) :
        await addRestaurant({ name, city: 'New York', venueId: place!.id, status });
      setRow(result);
      show(undefined);
      if (action === 'visit') navigate(rankPath(result._id), { state: { returnBack: true } });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not save changes.');
    } finally { setBusy(false); }
  }
  const menuSection = venue && <Load key={venue} read={() => getVenueMenu(venue)}>{menu => menu &&
      <section className="venue-menu">
        <div className="menu-heading"><h2>Menu highlights</h2>
          <a href={menu.source_url} target="_blank" rel="noreferrer">View menu <i className="ph ph-arrow-up-right" aria-hidden="true" /></a>
        </div>
        {menu.items.slice().sort((a, b) => Number(b.name === state?.dish) - Number(a.name === state?.dish)).map(({ section, name, price_cents }) =>
          <div className="cr-row" key={section + '/' + name}>
            <Photo id={venue} dish={name} size={64} />
            <span className="cr-col cr-grow"><b>{name}</b><span className="cr-t-foot">{section}</span></span>
            {price_cents != null && <span>${(price_cents / 100).toFixed(2)}</span>}
          </div>)}
      </section>}
    </Load>;
  return <>
    {bar && createPortal(<>
      <span aria-hidden="true" className="cr-ellipsis" data-name={name} />
      <SharePlace name={name} venue={place?.id} />
      <button className="cr-icon-btn cr-glass cr-lens" disabled={busy} aria-label={row ? 'More options' : 'Save to Want to try'} aria-haspopup={row ? 'dialog' : undefined}
        onClick={() => row ? show('options') : save('bookmark')}>
        <i className={'ph cr-ico ' + (row ? 'ph-dots-three' : 'ph-bookmark-simple')} />
      </button>
    </>, bar)}
    <header className="place-cover cr-photo">
      <span className="place-monogram" aria-hidden="true">{name.trim().charAt(0)}</span>
      <Photo id={venue} priority />
      <div className="cr-scrim cr-scrim--top" />
      <div className="hero-over">
        <h1 className="cr-wordmark">{name}</h1>
        {cuisine && <span className="cr-t-sub-em">{cuisine}</span>}
      </div>
    </header>
    {destination ? <a className="cr-row venue-address" target="_blank" rel="noreferrer"
      href={'https://maps.apple.com/?daddr=' + encodeURIComponent(destination)} aria-label={'Directions to ' + (place?.address || name)}>
      <i className="ph ph-map-pin" /><span className="cr-grow">{place?.address || row?.city || name}</span>
      <i className="ph ph-navigation-arrow" />
    </a> : row?.city && <span className="cr-t-sub">{row.city}</span>}
    {hidden && <div className="pick-undo cr-row"><span>{hidden.kind === 'hide' ? 'Hidden from Picks' : 'Skipped in Picks today'}</span>
      <button onClick={() => picks.change(hidden, true)}>Restore</button></div>}
    <div className="venue-actions">
      {choosing ? <button className="cr-btn cr-btn--primary" onClick={back}>Back to vote</button> :
        <Link className="cr-btn cr-btn--primary" state={{ returnBack: true }} to={plan}>Plan a meal</Link>}
      {!rank && (row && row.status !== 'want_to_try' ?
        <Link className="cr-btn" state={{ returnBack: true }} to={rankPath(row._id)}>Rank it</Link> :
        <button disabled={busy} className="cr-btn" onClick={() => save('visit')}>Log a visit</button>)}
      {rank && <Link className="cr-btn" state={{ returnBack: true }} to={post}>Write a post</Link>}
    </div>
    {error && !panel && <p className="error" role="alert">{error}</p>}
    {(state?.dish || choosing) && menuSection}
    {row && <section className="venue-personal">
      {rank ? <div className="cr-row venue-rank">
        <span className="pa-serif">{index + 1}</span>
        <span className="cr-t-foot cr-grow">of {ranks.length} on your list</span>
        <span className="cr-col"><b>{verdicts[rank.bucket]}</b>
          {rank.ranked_at && <time className="cr-t-foot" dateTime={rank.ranked_at}>
            {new Date(rank.ranked_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
          </time>}
        </span>
      </div> : row.status === 'want_to_try' && <div className="cr-row venue-saved" role="status">
        <i className="ph-fill ph-bookmark-simple" /><b className="cr-grow">Want to try</b><Prediction id={row._id} />
      </div>}
      {rank && excluded && <div className="pick-undo cr-row" role="status">
        <span>Left out of Picks on this device</span><button onClick={() => picks.change(excluded, true)}>Undo</button>
      </div>}
      {picks.error && !panel && <p role="alert">{picks.error}</p>}
      {rank && <LastOrder row={row} />}
      <Membership place={row} />
      <button className="cr-row" aria-haspopup="dialog" disabled={busy} onClick={() => show('note')} aria-label={row.notes ? 'Edit private note' : 'Add private note'}>
        <i className="ph ph-lock-simple" />
        <span className="cr-grow">{row.notes || 'Add private note'}</span>
        <i className="ph ph-pencil-simple" />
      </button>
    </section>}
    {!state?.dish && !choosing && menuSection}
    {place && <Link className="pick-entry cr-row" state={{ returnBack: true, tab: state?.tab ?? (initial ? 'list' : 'search') }}
      to={'/search?picks=1&around=' + encodeURIComponent(place.id)}>
      <i className="ph ph-compass" />Explore from here<i className="ph ph-caret-right" />
    </Link>}
    <dialog ref={dialog} closedby={busy || panel === 'note' || panel === 'discard' ? 'closerequest' : 'any'} onClick={e => { if (e.target === e.currentTarget) cancel(); }} onClose={() => setPanel(undefined)} className="venue-panel" onCancel={e => { e.preventDefault(); cancel(); }}
      aria-label={panel === 'note' ? 'Edit note' : panel === 'discard' ? 'Discard note changes?' : 'List options'}>
      {panel === 'discard' ? <>
        <h2>Discard note changes?</h2>
        <div className="cr-col"><button className="cr-btn" onClick={cancel}>Keep editing</button>
          <button className="cr-btn cr-btn--danger" onClick={() => dismissPanel(dialog.current)}>Discard</button>
        </div>
      </> : <>
      {panel === 'options' && <h2 className="cr-t-headline">{name}</h2>}
      {panel === 'note' ? <>
        <h2>Private notes</h2>
        <label className="field"><span className="sr-only">Private notes</span>
          <textarea autoFocus value={notes} onChange={e => edit(e.target.value)} />
        </label>
      </> : panel === 'remove' && <h2>Remove {name}, its notes and ranking from your list?</h2>}
      {panel && picks.error && <p role="alert">{picks.error}</p>}
      {error && panel && <p className="error" role="alert">{error}</p>}
      <div className={panel === 'note' ? 'cr-row' : 'cr-col'}>
        <button className="cr-btn" disabled={busy} onClick={cancel}>Cancel</button>
        {panel === 'note' ? <button className="cr-btn cr-btn--primary" disabled={busy || notes === (row?.notes ?? '')}
          onClick={() => save('note')}>Save note</button> :
          <button className="cr-btn cr-btn--danger" disabled={busy} onClick={() => panel === 'remove' ? save('remove') : show('remove')}>
            {panel === 'remove' ? 'Confirm removal' : 'Remove from Lists'}
          </button>}
        {panel === 'options' && row && rank && picks.rows && <button className="cr-btn" onClick={() => {
          if (picks.change({ kind: 'exclude', id: row._id, name, detail: place?.address || row.city }, !!excluded)) show(undefined);
        }}>{excluded ? 'Use this rank for Picks' : 'Leave this rank out of Picks'}</button>}
        {panel === 'options' && <button className="cr-btn" onClick={() => show('note')}>{row?.notes ? 'Edit private note' : 'Add private note'}</button>}
      </div>
      </>}
    </dialog>
  </>;
}
