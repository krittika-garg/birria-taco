import { ConfirmVisit } from './ConfirmVisit';
import { useHiddenRankings } from './hiddenRankings';
import { CatalogFilters } from './CatalogFilters';
import { readCatalog, filterCatalog, type CatalogVenue } from './catalog';
import { VenueMenu } from './VenueMenu';
import { SearchPicker } from './SearchPicker';
import type { Session } from '../../api/client';
import { useAuth } from '../../auth/useAuth';
import { getPosts } from './postStore';
import { Photo } from './Photo';
import { createPortal } from 'react-dom';
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams, useLocation } from 'react-router-dom';
import {
  addRestaurant, getFeed, getPrediction, listNeighborhoods, getTasteProfile, getRankings, getRestaurant, getVenue, getVenueMenu, listRestaurants, removeRestaurant,
  searchVenues, updateRestaurant, type Restaurant, type RankingEntry, type Venue,
} from '../../api/endpoints';
import { usePosition } from '../../location/usePosition';
import { placeLatLon } from '../../location/places';
import { matchesPlace, milesBetween, milesFrom, placeActions, verdicts } from './placeActions';
import './places.css';
import { QuizCard } from '../../components/QuizCard';
import { Branch, ambiguous } from './Branch';
import { Guide } from './Guide';
import { readFeedback, recommend, signals } from './pickModel';
import { Picks, usePicks } from './Picks';
import { SharePlace } from './SharePlace';
import { type Collection, ListEditor, withOccasions, customListPath, Collections, SaveSelection, Membership, useCollections } from './Collections';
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

function OpenMap({ fromList = false }: { fromList?: boolean }) {
  const [params] = useSearchParams();
  const query = new URLSearchParams(params);
  query.set('map', '1');
  return <Link replace={!fromList} state={fromList ? { mapFromList: true } : null} className="cr-row view-map" aria-label="Show map" to={'?' + query}><i className="ph ph-map-trifold cr-ico" />Map</Link>;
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

function Result({ place, saved, onSave }: { place: CatalogVenue; saved?: Restaurant; onSave: (row: Restaurant) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const session = useAuth().session!;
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
        onClick={() => opened.set(session, [place, ...(opened.get(session) ?? []).filter(v => v.id !== place.id)].slice(0, 6))}
        aria-description={status && place.address + ', ' + status}
        aria-label={saved ? 'View ' + place.name + ' in Lists' : undefined} state={{ returnBack: true, tab: 'search', previewName: place.name, checkRating: !!place.rating }}>
        <Thumbnail name={place.name} id={place.id} />
        <span className="cr-col cr-grow">
          <b>{place.name}</b>
          <span className="cr-t-foot">{place.address}</span>
          {place.rating && <span className="cr-t-foot">{place.rating.average}/10 from {place.rating.ratings} local {place.rating.ratings === 1 ? 'rating' : 'ratings'}</span>}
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

// The browser can commit an area reset before React commits the new route.
function currentQuery(params: URLSearchParams) {
  return new URLSearchParams(window.location.pathname.endsWith('/search') ? window.location.search : params);
}

// React Router transitions can trail the keyboard. Update locally before replacing the URL.
function PlaceQuery({ lists = false, friends = false }: { lists?: boolean; friends?: boolean }) {
  const [params, replace] = useSearchParams();
  const [text, type] = useState(params.get('q') ?? '');
  const ref = useRef<HTMLInputElement>(null);
  function update(value: string) {
    type(value);
    const next = currentQuery(params);
    if (!lists) { next.delete('cuisine'); next.delete('min'); next.delete('order'); }
    if (value) next.set('q', value); else next.delete('q');
    replace(next, { replace: true });
  }
  return <div className="cr-search qp-search ql-search ql-search--on">
    <i className="ph ph-magnifying-glass cr-ico" aria-hidden="true" />
    <input type="search" className="cr-grow query" ref={ref} autoComplete="off"
      aria-label={friends ? 'Search recent favorites' : lists ? 'Search your lists' : 'Find the place'}
      placeholder={friends ? 'Restaurant or @username' : lists ? 'Search' : 'Restaurant name'}
      value={text} onChange={e => update(e.target.value.trimStart())} onKeyDown={e => {
        if (e.key === 'Enter') e.currentTarget.blur();
        if (e.key === 'Escape') { e.preventDefault(); update(''); }
      }} />
    {text && <button className="cr-icon-btn" aria-label="Clear search" onClick={() => { update(''); ref.current?.focus(); }}>
      <i className="ph-fill ph-x-circle" />
    </button>}
  </div>;
}

function ListFilters({ rows, lists, shortlist, query, value, city, sort, change, want }: {
  lists: Collection[]; shortlist?: Collection; rows: Restaurant[]; query: string; value: string; city: string; sort: string; want: boolean;
  change: (key: string, name: string) => void;
}) {
  const [search, find] = useState('');
  const sheet = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const candidates = rows.filter(p => matchesPlace(p, query));
  const searched = candidates.filter(p => !shortlist || shortlist.ids.includes(p._id));
  const area = searched.filter(p => !city || p.city === city);
  const types = searched.filter(p => !value || p.cuisine === value);
  const counts = new Map(rows.filter(p => p.cuisine).map(p => [p.cuisine, 0]));
  for (const { cuisine } of area) if (cuisine) counts.set(cuisine, counts.get(cuisine)! + 1);
  if (value && !counts.has(value)) counts.set(value, 0);
  const cities = [...new Set(rows.map(p => p.city).filter(Boolean))].sort();
  if (!rows.length && !value && !city && !sort && !shortlist) return null;
  const selected = [value, city, shortlist?.name, sort === 'name' ? 'A–Z' : sort === 'near' ? 'Nearest' : ''].filter(Boolean);
  const label = selected.length ? selected[0] + (selected.length > 1 ? ' +' + (selected.length - 1) : '') : 'Filters';
  const list = Array.from(counts.keys()).sort().filter(c => c.toLowerCase().includes(search.trim().toLowerCase()));
  const close = () => dismissPanel(sheet.current);
  function choose(key: string, name: string) { change(key, name); close(); }
  return <>
    <button className="list-cuisine" ref={trigger} data-active={!!selected.length} aria-label="Filter and sort"
      onPointerDown={e => { e.currentTarget.dataset.touch = String(e.pointerType === 'touch'); }}
      onKeyDown={e => { delete e.currentTarget.dataset.touch; }}
      aria-description={selected.join(', ') || 'All cuisines'} aria-haspopup="dialog" onClick={() => {
        trigger.current?.focus({ preventScroll: true });
        sheet.current?.showModal();
        sheet.current?.querySelector<HTMLElement>('h2')?.focus();
      }}>
      <span>{label}</span><i className="ph-bold ph-sliders-horizontal" />
    </button>
    <dialog className="venue-panel cuisine-picker" ref={sheet} aria-label="List filters" closedby="any"
      onClose={() => { find(''); trigger.current?.focus({ preventScroll: true }); }}
      onCancel={e => { e.preventDefault(); close(); }}>
      <header><h2 tabIndex={-1} id="cuisine-title">Filter and sort</h2>
        {!!selected.length && <button className="list-reset" onClick={() => choose('reset', '')}>Reset</button>}
        <button className="cr-icon-btn" aria-label="Close filters" onClick={close}><i className="ph ph-x" /></button>
      </header>
      <div className="cuisine-options">
        <h3>Sort by</h3>
        <div className="list-order">
          {Object.entries({ '': want ? 'Default' : 'My rank', name: 'A–Z', ...(rows.some(r => r.location) && { near: 'Near me' }) })
            .map(([id, title]) => <button key={id} aria-pressed={sort === id} onClick={() => choose('sort', id)}>{title}</button>)}
        </div>
        {!!lists.length && <><h3>Shortlist</h3>
          {[undefined, ...lists].map(c => <button key={c?.id ?? ''} aria-label={c?.name ?? 'All places'} aria-pressed={shortlist === c} onClick={() => choose('subset', c?.id ?? '')}>
            <span>{c?.name ?? 'All places'}</span><small>{candidates.filter(p => (!c || c.ids.includes(p._id)) && (!value || p.cuisine === value) && (!city || p.city === city)).length}</small>
            {shortlist === c && <i className="ph-bold ph-check" />}</button>)}</>}
        {(cities.length > 1 || city) && <><h3>City</h3>
          {['', ...cities].map(name => <button key={name} aria-pressed={city === name} onClick={() => choose('city', name)}>
            <span>{name || 'All cities'}</span><small>{name ? types.filter(p => p.city === name).length : types.length}</small>
            {city === name && <i className="ph-bold ph-check" />}</button>)}</>}
        {!!counts.size && <h3>Cuisine</h3>}
        {counts.size > 8 && <input type="search" aria-label="Find a cuisine" value={search} placeholder="Find a cuisine" onFocus={e => e.currentTarget.scrollIntoView({ block: 'start' })} onChange={e => find(e.target.value)} />}
        {!!counts.size && ['', ...list].map(name => {
          const count = name ? counts.get(name)! : area.length;
          return <button key={name} aria-label={name || 'All cuisines'} aria-pressed={value === name}
            aria-description={count + (count === 1 ? ' place' : ' places')} onClick={e => { change('cuisine', name); dismissPanel(e.currentTarget.closest('dialog')); }}>
            <span>{name || 'All cuisines'}</span><small>{count}</small>
            {value === name && <i className="ph-bold ph-check" />}
          </button>;
        })}
        {!list.length && !!search && <p role="status">No matching cuisines</p>}
      </div>
    </dialog>
  </>;
}

// Only actual selections are kept, scoped to the signed-in session in memory.
const opened = new WeakMap<Session, Venue[]>();

function RecentVenues() {
  const owner = useAuth().session!;
  const [rows, show] = useState(() => opened.get(owner) ?? []);
  function update(next: Venue[]) { opened.set(owner, next); show(next); }
  if (!rows.length) return null;
  return <section className="recent-venues">
    <header><h2>Recently viewed</h2><button onClick={() => update([])}>Clear all</button></header>
    {rows.map(v => <div className="cr-row" key={v.id}>
      <Link className="cr-grow cr-row" state={{ tab: 'search', returnBack: true, previewName: v.name }} to={venuePath(v.id)}>
        <i className="ph ph-clock-counter-clockwise" /><span><b>{v.name}</b><small>{v.address}</small></span>
      </Link>
      <button className="cr-icon-btn" aria-label={'Remove ' + v.name + ' from recent places'} onClick={() => update(rows.filter(x => x.id !== v.id))}>
        <i className="ph ph-x" /></button>
    </div>)}
  </section>;
}

function FriendsLiked() {
  const [params] = useSearchParams();
  const query = params.get('q')?.trim().toLowerCase() ?? '';
  const terms = query.split(/\s+/);
  const { names } = useHiddenRankings();
  const navigate = useNavigate();
  return <main className="sc__scroll places-search">
    <header className="sc__top">
      <button className="cr-icon-btn" aria-label="Back" onClick={() => navigate(-1)}><i className="ph ph-caret-left" /></button>
      <h1 className="cr-t-large">Following</h1>
    </header>
    {!names ? <p role="alert">Couldn’t check hidden rankings.</p> :
      <Load key={JSON.stringify(names)} read={async () => {
        const events = (await getFeed()).filter(e => e.bucket === 'liked' && !names.includes(e.user));
        return Promise.all(events.slice(0, 8).map(async e => ({ ...e, name: (await getPrediction(e.restaurantId)).name })));
      }}>{rows => {
        // A ranking identifies a saved place, not a public branch. Always resolve the name in Search.
        const hits = rows.filter(({ name, user }) => terms.every(term =>
          (name + ' @' + user).toLowerCase().includes(term)));
        return <>
          {!!rows.length && <PlaceQuery friends />}
          {hits.length ? <section className="recent-venues">
            <header><h2>Liked by people you follow</h2></header>
            {hits.map(e => <Link key={e.restaurantId + e.rankedAt} className="cr-row" to={'/search?q=' + encodeURIComponent(e.name)}>
              <i className="ph ph-magnifying-glass" aria-hidden="true" /><span><b>{e.name}</b><small>@{e.user}</small></span>
            </Link>)}
          </section> : <div className="discovery-none"><p role="status">{rows.length ? 'No matching favorites' : 'No recent favorites'}</p>
            <Link className="cr-btn" to={'/friends' + (/^@[a-z0-9_-]+$/i.test(query) ? '?q=' + query.slice(1) : '')}
              state={{ returnBack: true, tab: 'search', from: '/search?' + params }}>Find friends</Link>
          </div>}
        </>;
      }}</Load>}
  </main>;
}

export function Search() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  function filter(key: string, value: string) {
    const next = currentQuery(params);
    if (key === 'area') { next.delete('cuisine'); next.delete('min'); next.delete('order'); }
    if (value) next.set(key, value); else next.delete(key);
    setParams(next, { replace: true });
  }
  const [manual, setManual] = useState(false);
  const area = params.get('area') ?? '';
  const [added, setAdded] = useState<Restaurant[]>([]);
  const [term, search] = useState('');
  const query = params.get('q') ?? '';
  useEffect(() => {
    const timer = setTimeout(() => search(query.trim()), 180);
    return () => clearTimeout(timer);
  }, [query]);
  if (params.has('friends')) return <FriendsLiked />;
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
      <div className="discovery-area">
        <i className="ph ph-map-pin" />
        <Load read={listNeighborhoods} pending="">{hoods => <SearchPicker title="Browse by neighborhood" prompt="All neighborhoods" value={area}
          change={id => filter('area', id)} options={hoods.filter(n => n.residential).map(n => ({ id: n.code, name: n.name, detail: n.borough }))} />}</Load>
        {area && <button className="cr-icon-btn" aria-label="Clear neighborhood" onClick={() => filter('area', '')}><i className="ph ph-x" /></button>}
        <Link state={{ returnBack: true, tab: 'search', from: '/search?' + params }} to={'/friends' + (query ? '?q=' + encodeURIComponent(query.replace(/^@/, '')) : '')}>
          <i aria-hidden="true" className="ph ph-users" />People</Link>
      </div>
      {!query && !area && <RecentVenues />}
      {!query && <div className="discovery-paths"><Link className="cr-row" aria-label="Picks for you" to={'/search?picks=1' + (area ? '&area=' + encodeURIComponent(area) : '')}
        state={{ returnBack: true }}><i className="ph ph-compass" aria-hidden="true" />Picks for you</Link>
        {!area && <Link className="cr-row" to="/search?friends=1"><i className="ph ph-heart" aria-hidden="true" />Following</Link>}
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
        return <Load key={JSON.stringify([query, area])} read={() => readCatalog(query.trim(), area)}>
          {places => {
            const filtered = filterCatalog(places, params);
            return <>
              <CatalogFilters rows={places} />
              {filtered.length ? <div className="place-rows">{filtered.map(place =>
                <Result key={place.id} place={place} onSave={row => setAdded(prev => [row, ...prev])} saved={saved.find(r => r.venue_id === place.id)} />
              )}</div> : <div className="discovery-none"><p role="status">No places found</p>
                {params.has('min') ? <button onClick={() => filter('min', '')}>Clear rating</button> :
                  params.has('cuisine') ? <button onClick={() => filter('cuisine', '')}>Show all cuisines</button> :
                  area && <button onClick={() => filter('area', '')}>Try all neighborhoods</button>}</div>}
            </>;
          }}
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

function SavedRow({ place, rank, tab = 'list', branch, distance, groups }: { place: Restaurant; distance?: string | null; groups?: string; rank?: number; tab?: string; branch?: boolean }) {
  return <div className="spot-row cr-row">
    <Link className="cr-row cr-grow" to={savedPath(place._id)} state={{ returnBack: true, tab, previewName: place.name }}>
      <Thumbnail name={place.name} id={place.venue_id} />
      <span className="cr-col cr-grow">
        <b>{place.name}</b>
        <span className="cr-t-foot">{branch ? <Branch place={place} /> : [place.cuisine, place.city].filter(Boolean).join(', ')}</span>
        {distance && <span className="cr-t-foot">{distance} away</span>}
        {groups && <span className="cr-t-foot cr-ellipsis">{groups}</span>}
      </span>
      {rank && <NumberBadge initial={rank} />}
    </Link>
    {!rank && place.status !== 'want_to_try' && <Link className="cr-btn cr-btn--sm" state={{ returnBack: true }} to={rankPath(place._id)}>Rank it</Link>}
  </div>;
}

function Suggestions({ places, added, add, dismiss, store }: {
  store: ReturnType<typeof useCollections>;
  dismiss: () => void;
  places: Restaurant[]; added: Restaurant[]; add: (rows: Restaurant[]) => void;
}) {
  const user = useAuth().session!.username;

  const [editing, edit] = useState<Restaurant>();
  const [busy, setBusy] = useState('');
  const [error, fail] = useState<{id: string; text: string}>();
  const [area, pick] = useState('');
  async function toggle(venue: Venue, saved?: Restaurant) {
    setBusy(venue.id);
    fail(undefined);
    try {
      if (saved) {
        const current = await getRestaurant(saved._id);
        if (current.status !== 'want_to_try' || current.notes || current.venue_id !== venue.id) {
          return fail({ id: venue.id, text: 'Place changed. Open it in Lists.' });
        }
        await removeRestaurant(saved._id);
        add(added.filter(r => r._id !== saved._id));
      } else {
        const row = await addRestaurant({ name: venue.name, venueId: venue.id, city: 'New York', status: 'want_to_try' });
        add([...added, row]);
      }
    } catch { fail({ id: venue.id, text: 'Couldn’t save. Try again.' }); }
    finally { setBusy(''); }
  }

  return <Load key={area} pending="" read={async () => {
    const feedback = readFeedback(user);
    if (!feedback) return null;
    const [ranks, taste] = await Promise.all([getRankings(), getTasteProfile()]);
    const data = signals(places, ranks, taste, feedback);
    const anchor = data.anchors[0]?.place;
    if (!area && !anchor) return { source: '', options: [] };
    const source = !area && anchor?.venue_id ? await getVenue(anchor.venue_id) : null;
    const venues = await searchVenues({ near: source?.location, neighborhood: area || undefined, limit: 30 });
    const { matched, browse } = recommend(venues, data);
    return { source: source?.name, options: [...matched, ...browse].filter(r => !r.saved).slice(0, 3) };
  }} failure="Couldn’t load suggestions.">{result => !result ? null :
    <section className="list-suggestions">
      {editing && <ListEditor store={store} place={editing} close={() => edit(undefined)} />}
      <header><h2>{result.source ? 'Near ' + result.source : 'Ideas for your list'}</h2>
        <button className="cr-icon-btn" aria-label="Dismiss suggestions" onClick={dismiss}><i className="ph ph-x" /></button>
      </header>
      {!result.source && <div className="area-picker"><NeighborhoodPicker initial={area} label="Find places by neighborhood"
        placeholder="Choose a neighborhood" onPick={n => pick(n.code)} /></div>}
      {!result.options.length && (result.source || area) && <small>No new places here yet.</small>}
      {result.options.map(({ venue }) => {
        const saved = added.find(p => p.venue_id === venue.id);
        const parent = saved && store.items?.find(c => c.ids.includes(saved._id));
        return <div className="cr-row" key={venue.id}>
          <Link className="cr-row cr-grow" state={{ returnBack: true, tab: 'list', previewName: venue.name }} to={saved ? savedPath(saved._id) : venuePath(venue.id)}>
            <Thumbnail id={venue.id} name={venue.name} />
            <span><b>{venue.name}</b>
              {error?.id === venue.id ? <small role="alert">{error.text}</small> :
                saved ? <small role="status">{parent ? parent.name : 'Saved to Want to try'}</small> : <small>{venue.address}</small>}</span>
          </Link>
          {saved && store.items && <button className="cr-icon-btn" aria-haspopup="dialog"
            aria-label={'Add ' + venue.name + ' to a list'} onClick={() => edit(saved)}>
            <i className="ph ph-list-plus" />
          </button>}
          {parent ? <Link className="cr-icon-btn" aria-label={'Open ' + parent.name} to={customListPath(new URLSearchParams(), parent.id)}>
            <i className="ph-fill ph-bookmark-simple" /></Link> :
          <button className="cr-icon-btn" aria-label={(saved ? 'Undo save of ' : 'Save ') + venue.name} aria-description={venue.address}
            aria-pressed={!!saved} disabled={!!busy} onClick={() => toggle(venue, saved)}>
            <i className={(saved ? 'ph-fill' : 'ph') + ' ph-bookmark-simple'} />
          </button>}
        </div>;
      })}
    </section>}
  </Load>;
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
    <PlaceMap scope={want ? 'want' : 'list'} collection={current} subset={!custom ? withOccasions(store.items ?? []).find(c => c.id === params.get('subset')) : undefined} />
  </Suspense>;
  return <main className="sc__scroll my-lists">
    <header className="sc__top">
      {detail && <Link className="cr-icon-btn" to={customListPath(params)} replace aria-label="Back to custom lists"><i className="ph ph-caret-left cr-ico" /></Link>}
      <h1 className="cr-t-large">Lists</h1>
      {(!custom || current) && <OpenMap fromList />}
      {!custom && <Link className="cr-icon-btn cr-glass cr-glass--tint cr-lens" to="/search" aria-label="Add a place">
        <i className="ph-bold ph-plus cr-ico" />
      </Link>}
    </header>
    {detail && !current ? <p role="status">This list isn’t available on this device.</p> :
      <Lists want={want} query={query.trim()} store={store} custom={custom} />}
  </main>;
}

export function Lists({ want, query = '', store, custom }: {
  want: boolean; query?: string; store?: ReturnType<typeof useCollections>; custom?: string | null;
}) {
  const [params, replace] = useSearchParams();
  const [added, add] = useState<Restaurant[]>([]);
  const [dismissed, dismiss] = useState(false);
  const subset = params.get('subset');
  const subsets = withOccasions(store?.items ?? []);
  const shortlist = subsets.find(c => c.id === subset);
  const cuisine = params.get('cuisine') ?? '';
  const sort = params.get('sort') ?? '';
  const city = params.get('city') ?? '';
  const position = usePosition({ prompt: false, allowPicker: false, autoLocate: sort === 'near' });
  const origin = sort === 'near' && position.where;
  const filters = new URLSearchParams(params);
  filters.delete('custom');
  const suffix = filters.size ? '?' + filters : '';
  function filter(key: string, value = '') {
    if (key === 'sort' && value === 'near') position.locate();
    if (key === 'reset') ['cuisine', 'sort', 'city', 'subset'].forEach(k => filters.delete(k));
    else if (value) filters.set(key, value); else filters.delete(key);
    replace(filters, { replace: true });
  }
  return <>{!want && !custom && <QuizCard />}<Load read={library}>{base => {
    const rows = [...base, ...added.filter(p => !base.some(r => r.place._id === p._id)).map(place => ({ place, rank: undefined }))];
    const all = rows.map(r => r.place);
    const searched = query ? rows.filter(r => matchesPlace(r.place, query)) : rows;
    const wanted = (r: typeof rows[number]) => !r.rank && r.place.status === 'want_to_try';
    const filtered = searched.filter(r => (!shortlist || shortlist.ids.includes(r.place._id)) && (!cuisine || r.place.cuisine === cuisine) && (!city || r.place.city === city));
    const saved = filtered.filter(wanted);
    const visited = filtered.filter(r => !wanted(r));
    const matches = want ? saved : visited;
    if (sort === 'name') matches.sort((a, b) => a.place.name.localeCompare(b.place.name));
    if (origin) {
      const distance = (p: Restaurant) => p.location ? milesBetween(origin, placeLatLon(p)!) : Infinity;
      matches.sort((a, b) => distance(a.place) - distance(b.place));
    }
    const ideas = !!store && !custom && want && !city && !cuisine && !query && !sort && !shortlist && !dismissed;
    // Keep a new bookmark in place until the reader leaves or dismisses suggestions.
    const visible = ideas ? matches.filter(row => !added.includes(row.place)) : matches;
    const scope = rows.filter(r => wanted(r) === want).map(r => r.place);
    return <>
      {(!custom || custom === 'all') && <div className="list-switch" role="tablist" aria-label="Lists">
        <Link role="tab" replace to={'/list' + suffix} aria-selected={!custom && !want}><span>Visited</span><span className="list-count">{visited.length}</span></Link>
        <Link role="tab" replace to={'/want' + suffix} aria-selected={!custom && want}><span>Want to try</span><span className="list-count">{saved.length}</span></Link>
        {store && <Link role="tab" replace to={customListPath(params)} aria-selected={!!custom}>Custom</Link>}
      </div>}
      {store && !custom && <div className="list-tools">
        <PlaceQuery lists />
        <ListFilters lists={subsets} shortlist={shortlist} rows={scope} query={query} value={cuisine} sort={sort} city={city} want={want} change={filter} />
      </div>}
      {!custom && sort === 'near' && <div className="list-distance" role="status">{origin ? 'Straight-line distance' :
        position.status === 'locating' ? 'Finding your location…' :
          <><span>{position.problem === 'denied' ? 'Location blocked' : 'Location unavailable'}</span>
            <button onClick={position.locate}>Try again</button></>}
        <button onClick={() => filter('sort')}>Clear distance</button></div>}
      {custom && store ? <Collections store={store} places={rows.map(r => ({ ...r.place, rank: r.rank }))} current={store.items?.find(c => c.id === custom)} /> : visible.length ? <>
        <div className="place-rows">{visible.map(row => <SavedRow key={row.place._id} {...row} branch={ambiguous(all, row.place)}
          groups={store?.items?.filter(c => c.id !== shortlist?.id && c.ids.includes(row.place._id)).map(c => c.name).join(', ')}
          distance={origin && row.place.location ? milesFrom(origin, placeLatLon(row.place)!) : null} />)}</div>
        {store && <SaveSelection store={store} places={all} rows={matches.map(r => r.place)} />}
      </> : matches.length ? null :
        <div className="empty f5-empty">
          <span className="pa-serif cr-t-title3">{query || cuisine || city || shortlist ? 'No matches' : want ? 'Nothing saved yet' : 'No visits yet'}</span>
          {query && filtered.length ? <Link className="cr-btn cr-btn--primary" replace to={(want ? '/list' : '/want') + suffix}>
            {want ? 'Show in Visited' : 'Show in Want to try'}
          </Link> : shortlist ? <button className="cr-btn cr-btn--primary" onClick={() => filter('subset')}>Clear shortlist</button> :
            city ? <button className="cr-btn cr-btn--primary" onClick={() => filter('city')}>Show all cities</button> :
            cuisine ? <button className="cr-btn cr-btn--primary" onClick={() => filter('cuisine')}>Show all cuisines</button> :
            <Link className="cr-btn cr-btn--primary" to={'/search' + (query ? '?q=' + encodeURIComponent(query) : '')}>
              {query ? 'Search all places' : want ? 'Find a place' : 'Log a visit'}
            </Link>}
        </div>}
      {ideas &&
        <Suggestions store={store} dismiss={() => dismiss(true)} places={base.map(r => r.place)} added={added} add={add} />}
      {store && !custom && <Link className="list-explore" aria-label="Picks for you" to="/search?picks=1" state={{ returnBack: true, tab: 'list' }}>
        <i className="ph ph-compass" aria-hidden="true" />Picks for you
        {!query && !cuisine && !want && !rows.some(r => r.rank) && <small>Rank a place you’d revisit to guide your picks.</small>}
      </Link>}
    </>;
  }}</Load></>;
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
  const [shortcut, slot] = useState<HTMLDivElement | null>(null);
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
      <VenueMenu shortcut={shortcut} menu={menu} restaurant={name} venue={venue} plan={choosing ? undefined : plan} post={rank && !choosing ? post : undefined} />}
    </Load>;
  return <>
    {bar && createPortal(<>
      <span aria-hidden="true" className="cr-ellipsis" data-name={name} />
      <SharePlace name={name} address={place?.address} venue={place?.id} />
      <button className="cr-icon-btn cr-glass cr-lens" disabled={busy} aria-label={row ? 'More options' : 'Save to Want to try'} aria-haspopup={row ? 'dialog' : undefined}
        onClick={() => row ? show('options') : save('bookmark')}>
        <i className={'ph cr-ico ' + (row && row.status === 'want_to_try' ? 'ph-fill ph-bookmark-simple' : row ? 'ph-dots-three' : 'ph-bookmark-simple')} />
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
    <div className="place-location" ref={slot}>
    {destination ? <a className="cr-row venue-address" target="_blank" rel="noreferrer"
      href={'https://maps.apple.com/?daddr=' + encodeURIComponent(destination)} aria-label={'Directions to ' + (place?.address || name)}>
      <i className="ph ph-map-pin" /><span className="cr-grow">{place?.address || row?.city || name}</span>
      <i className="ph ph-navigation-arrow" />
    </a> : row?.city && <span className="cr-t-sub">{row.city}</span>}
    </div>
    {state?.checkRating && place?.neighborhood && <Load pending="" read={() => readCatalog(place.name, place.neighborhood!.code).catch(() => [])}>{rows => {
      const value = rows.find(v => v.id === place.id)?.rating;
      return value && <span className="cr-t-foot">{value.average}/10 from {value.ratings} {value.ratings === 1 ? 'rating' : 'ratings'} in {place.neighborhood?.name}</span>;
    }}</Load>}
    {hidden && <div className="pick-undo cr-row"><span>{hidden.kind === 'hide' ? 'Hidden from Picks' : 'Skipped in Picks today'}</span>
      <button onClick={() => picks.change(hidden, true)}>Restore</button></div>}
    <div className="venue-actions">
      {choosing ? <button className="cr-btn cr-btn--primary" onClick={back}>Back to vote</button> :
        <Link className="cr-btn cr-btn--primary" state={{ returnBack: true, dish: state?.dish }} to={plan}>Plan a meal</Link>}
      {!rank && (row && row.status !== 'want_to_try' ?
        <Link className="cr-btn" state={{ returnBack: true }} to={rankPath(row._id)}>Rank it</Link> :
        <ConfirmVisit name={name} address={place?.address} saved={!!row} busy={busy} commit={() => save('visit')} />)}
      {rank && <Link className="cr-btn" state={{ returnBack: true, dish: state?.dish }} to={post}>Write a post</Link>}
    </div>
    {error && !panel && <p className="error" role="alert">{error}</p>}
    {(state?.dish || state?.menu || choosing) && menuSection}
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
    {!state?.dish && !state?.menu && !choosing && menuSection}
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
