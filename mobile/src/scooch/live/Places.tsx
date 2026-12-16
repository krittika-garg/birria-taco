import { Photo } from './Photo';
import { createPortal } from 'react-dom';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams, useLocation } from 'react-router-dom';
import {
  addRestaurant, getRankings, getRestaurant, getVenue, getVenueMenu, listRestaurants, removeRestaurant,
  searchVenues, updateRestaurant, type Restaurant, type Status, type Venue,
} from '../../api/endpoints';
import './places.css';
import { QuizCard } from '../../components/QuizCard';
import { NeighborhoodPicker } from '../../location/NeighborhoodPicker';
import { AddForm } from '../../screens/List';
import { NumberBadge } from '../Ranking';
import { Prediction } from './Feed';
import { Load } from './Load';

const venuePath = (id: string) => '/venue/' + encodeURIComponent(id);
const savedPath = (id: string) => '/saved/' + encodeURIComponent(id);
const rankPath = (id: string) => '/rank?id=' + encodeURIComponent(id);

export function ManualPlace() {
  const navigate = useNavigate();
  return <div data-account="" className="account-ui">
    <AddForm live initial="" onAdded={() => navigate('/list')} />
  </div>;
}

function Result({ place, saved, onSave }: { place: Venue; saved?: Restaurant; onSave: (row: Restaurant) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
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
    <div className="cr-row-item spot-row">
      <Link className="cr-grow cr-row" to={venuePath(place.id)} state={{ returnBack: true }}>
        <Photo id={place.id} size={50} />
        <span className="cr-col cr-grow">
          <b>{place.name}</b>
          <span className="cr-t-foot">{place.address}</span>
        </span>
      </Link>
      {saved ? <Link className="cr-icon-btn" state={{ returnBack: true }} to={savedPath(saved._id)} aria-label={'View ' + place.name + ' in Lists'}>
        <i className={'cr-ico ph-fill ph-' + (saved.status === 'want_to_try' ? 'bookmark-simple' : 'check-circle')} />
      </Link> : <button className="cr-icon-btn cr-press" disabled={busy} onClick={save} aria-label={'Save ' + place.name + ' to Want to try'}>
        <i className="ph ph-bookmark-simple cr-ico" />
      </button>}
    </div>
    {error && <p role="alert" className="error">{error}</p>}
  </div>;
}

export function Search() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [manual, setManual] = useState(false);
  const [area, setArea] = useState('');
  const [added, setAdded] = useState<Restaurant[]>([]);
  const [term, search] = useState('');
  const query = params.get('q') ?? '';
  useEffect(() => {
    const timer = setTimeout(() => search(query.trim()), 180);
    return () => clearTimeout(timer);
  }, [query]);
  return <main className="sc__scroll places-search">
    <header className="sc__top"><h1 className="cr-t-large">Search</h1>
      <Link to="/nearby" className="cr-row cr-t-sub-em"><i className="ph ph-map-pin" />Nearby notes</Link>
    </header>
    {manual ? <>
      <AddForm initial={query} onAdded={() => navigate('/list')} />
      <button className="btn link" onClick={() => setManual(false)}>Search instead</button>
    </> : <>
      <label className="cr-search qp-search ql-search ql-search--on">
        <i className="ph ph-magnifying-glass cr-ico" aria-hidden="true" />
        <input type="search" className="cr-grow query" aria-label="Find the place" autoComplete="off"
          placeholder="Restaurant name" value={query} onChange={e => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })} />
      </label>
      {!query && <NeighborhoodPicker onPick={n => setArea(n.code)} label="Browse by neighborhood" />}
      {added.length > 0 && <span className="sr-only" role="status">{added[0].name} saved to Want to try</span>}
      <Load read={listRestaurants}>{rows => {
        const saved = [...added, ...rows];
        const wants = saved.filter(r => r.status === 'want_to_try');
        if (!query && !area) return wants.length > 0 && <>
          <Link className="cr-row cr-t-headline" to="/want">Want to try <i className="ph ph-caret-right" /></Link>
          <div className="cr-list">{wants.slice(0, 4).map(place => <SavedRow key={place._id} place={place} />)}</div>
        </>;
        if (query && (!term || query.trim() !== term)) return null;
        return <Load key={query || area} read={() => searchVenues(query ? { q: term } : { neighborhood: area })}>
          {places => places.length ? <div className="cr-list">{places.map(place =>
            <Result key={place.id} place={place} onSave={row => setAdded(prev => [row, ...prev])} saved={saved.find(r => r.venue_id === place.id)} />
          )}</div> : <p role="status">No places found</p>}
        </Load>;
      }}</Load>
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
    ? (await library()).filter(({ place }) => place.name.toLowerCase().includes(term.toLowerCase()))
        .map(({ place, rank }) => ({ path: savedPath(place._id), name: place.name, rank }))
    : (await searchVenues({ q: term })).map(p => ({ path: venuePath(p.id), name: p.name, rank: undefined }));
  return <>
    <input type="search" className="cr-grow query" ref={mount} value={query} onChange={e => type(e.target.value)}
      aria-label={lists ? 'Search your lists' : 'Find the place'} placeholder={lists ? 'Search your lists' : 'Places, people, lists'} />
    {parent && term && term === query.trim() && createPortal(
      <div className={lists ? 'matches in-lists' : 'matches'} aria-live="polite">
        <Load key={term} read={read}>{results => results.length ? results.map(({ name, path, rank }) =>
          <Link key={path} className="cr-row-item" to={path}>{rank && <NumberBadge initial={rank} />}{name}</Link>
        ) : 'No matches'}</Load>
      </div>, parent)}
  </>;
}

function SavedRow({ place, rank }: { place: Restaurant; rank?: number }) {
  return <div className="cr-row-item spot-row">
    <Link className="cr-row cr-grow" to={savedPath(place._id)} state={{ returnBack: true }}>
      {rank && <NumberBadge initial={rank} />}
      <Photo id={place.venue_id} size={50} />
      <span className="cr-col cr-grow">
        <b>{place.name}</b>
        <span className="cr-t-foot">{[place.cuisine, place.city].filter(Boolean).join(' · ')}</span>
      </span>
    </Link>
    {!rank && place.status !== 'want_to_try' ? <Link className="cr-btn cr-btn--sm" to={rankPath(place._id)}>Rank it</Link> :
      <i className="ph ph-caret-right cr-row-item__chev" aria-hidden="true" />}
  </div>;
}

export function MyLists({ want = false }: { want?: boolean }) {
  const [query, set] = useState('');
  return <main className="sc__scroll my-lists">
    <header className="sc__top">
      <h1 className="cr-t-large">Lists</h1>
      <Link className="cr-icon-btn cr-glass cr-glass--tint cr-lens" to="/search" aria-label="Add a place">
        <i className="ph-bold ph-plus cr-ico" />
      </Link>
    </header>
    <label className="cr-search qp-search ql-search ql-search--on">
      <i className="ph ph-magnifying-glass cr-ico" aria-hidden="true" />
      <span className="sr-only">Search your lists</span>
      <input type="search" className="query cr-grow" placeholder="Search your lists" value={query} onChange={e => set(e.target.value)} />
    </label>
    <Lists want={want} query={query.trim()} />
  </main>;
}

export function Lists({ want, query = '' }: { want: boolean; query?: string }) {
  return <>{!want && <QuizCard />}<Load read={library}>{rows => {
    const saved = rows.filter(r => !r.rank && r.place.status === 'want_to_try');
    const visited = rows.filter(r => r.rank || r.place.status !== 'want_to_try');
    const matches = query ? rows.filter(({ place }) => place.name.toLowerCase().includes(query.toLowerCase())) : want ? saved : visited;
    return <>
      {!query && <div className="pa-seg pa-seg--tabs" role="tablist" aria-label="Lists">
        <Link role="tab" replace to="/list" aria-selected={!want}><span>Visited</span><span className="pa-seg__n">{visited.length}</span></Link>
        <Link role="tab" replace to="/want" aria-selected={want}><span>Want to try</span><span className="pa-seg__n">{saved.length}</span></Link>
      </div>}
      {matches.length ? <div className="cr-list">{matches.map(row => <SavedRow key={row.place._id} {...row} />)}</div> :
        <div className="empty f5-empty">
          <span className="pa-serif cr-t-title3">{query ? 'No matches' : want ? 'Nothing saved yet' : 'No visits yet'}</span>
          <Link className="cr-btn cr-btn--primary" to={'/search' + (query ? '?q=' + encodeURIComponent(query) : '')}>
            {query ? 'Search all places' : want ? 'Find a place' : 'Log a visit'}
          </Link>
        </div>}
    </>;
  }}</Load></>;
}

export function Place() {
  const { venue, saved } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const read = async () => {
    if (saved) {
      const [row, ranks] = await Promise.all([getRestaurant(saved), getRankings()]);
      const rank = ranks.findIndex(r => r.restaurant_id === saved) + 1;
      return <Details row={row} rank={rank} />;
    }
    const [place, rows] = await Promise.all([getVenue(venue!), listRestaurants()]);
    const match = rows.find(r => r.venue_id === place.id);
    return <Details place={place} existing={match} />;
  };
  return <main className="sc__scroll place-details">
    <button onClick={() => state?.returnBack ? navigate(-1) : navigate(saved ? '/list' : '/search')} className="cr-icon-btn cr-glass cr-lens" aria-label="Back">
      <i className="ph ph-caret-left cr-ico" />
    </button>
    <Load key={saved ? 'row-' + saved : venue} read={read}>{content => content}</Load>
  </main>;
}

type Detail = { row: Restaurant; rank: number; place?: never; existing?: never }
  | { place: Venue; existing?: Restaurant; row?: never; rank?: never };

function Details({ place, row, rank, existing }: Detail) {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notes, edit] = useState(row?.notes ?? '');
  const [confirm, ask] = useState(false);
  async function save(status: Status | 'remove') {
    setBusy(true);
    setError('');
    try {
      if (status === 'remove') {
        if (!row) return;
        await removeRestaurant(row._id);
        navigate('/list', { replace: true });
        return;
      }
      const result = row ? await updateRestaurant({ ...row, notes, status }) :
        await addRestaurant({ name: place.name, city: 'New York', venueId: place.id, status });
      navigate(status === 'visited' && (!row || row.status === 'want_to_try') ? rankPath(result._id) :
        row ? '/list' : savedPath(result._id), { replace: true });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not save changes.');
      setBusy(false);
    }
  }
  return <>
    <div className="place-cover cr-photo">
      <Photo id={place?.id ?? row?.venue_id} />
      <div className="cr-scrim cr-scrim--top" />
      <div className="hero-over">
        <span className="cr-wordmark" style={{ fontSize: 32 }}>{place?.name ?? row?.name}</span>
        <span className="cr-t-sub-em">{[place?.cuisine ?? row?.cuisine, place?.address ?? row?.city].filter(Boolean).join(' · ')}</span>
      </div>
    </div>
    {existing ? <Link className="btn primary" to={savedPath(existing._id)}>View in Lists</Link> :
      row ? <>
        {row.venue_id && <Link to={venuePath(row.venue_id)}>Venue details</Link>}
        {rank ? <strong>#{rank} on your list</strong> : row.status === 'want_to_try' ?
          <><strong>Want to try</strong><Prediction id={row._id} /></> :
          <Link className="btn primary" to={rankPath(row._id)}>Rank it</Link>}
        <label className="field">Private notes<textarea value={notes} onChange={e => edit(e.target.value)} /></label>
        {notes !== (row.notes ?? '') && <button className="btn" disabled={busy} onClick={() => save(row.status ?? 'visited')}>Save notes</button>}
        {row.status === 'want_to_try' &&
          <button className="btn primary" disabled={busy} onClick={() => save('visited')}>Mark visited & rank</button>}
        {confirm ? <>
          <p>Remove this place, its notes and ranking from your list?</p>
          <button className="btn" disabled={busy} onClick={() => save('remove')}>Confirm removal</button>
          <button className="btn link" onClick={() => ask(false)}>Cancel</button>
        </> : <button className="btn link" disabled={busy} onClick={() => ask(true)}>Remove from Lists</button>}
      </> : <>
        <button className="btn primary" disabled={busy} onClick={() => save('want_to_try')}>Save to Want to try</button>
        <button className="btn" disabled={busy} onClick={() => save('visited')}>Been there</button>
      </>}
    {place && <Load key={place.id} read={() => getVenueMenu(place.id)}>{menu => menu &&
      <section className="cr-list">
        <div className="menu-heading"><h2>Menu highlights</h2>
          <a href={menu.source_url} target="_blank" rel="noreferrer">View menu <i className="ph ph-caret-right" aria-hidden="true" /></a>
        </div>
        {menu.items.map(({ section, name, price_cents }) =>
          <div className="cr-row-item" key={section + '/' + name}>
            <Photo id={place.id} dish={name} size={64} />
            <span className="cr-col cr-grow"><b>{name}</b><small>{section}</small></span>
            {price_cents != null && <span>${(price_cents / 100).toFixed(2)}</span>}
          </div>)}
      </section>}
    </Load>}
    {error && <p className="error" role="alert">{error}</p>}
  </>;
}
