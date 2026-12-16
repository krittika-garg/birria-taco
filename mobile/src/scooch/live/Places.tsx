import { Photo } from './Photo';
import { createPortal } from 'react-dom';
import { useEffect, useState, type ReactNode } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  addRestaurant, getRankings, getRestaurant, getVenue, getVenueMenu, listRestaurants, removeRestaurant,
  searchVenues, updateRestaurant, type Restaurant, type Status, type Venue,
} from '../../api/endpoints';
import { QuizCard } from '../../components/QuizCard';
import { VenuePicker } from '../../components/VenuePicker';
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

export function Search() {
  const navigate = useNavigate();
  const [manual, setManual] = useState<string>();
  const [area, setArea] = useState('');
  return <main className="sc__scroll live-search">
    <header className="sc__top"><h1 className="cr-t-large">Search</h1>
      <Link to="/nearby" className="cr-chip"><i className="ph ph-map-pin" />Nearby notes</Link>
    </header>
    {manual !== undefined ? <>
      <AddForm initial={manual} onAdded={() => navigate('/list')} />
      <button className="btn link" onClick={() => setManual(undefined)}>Search instead</button>
    </> : <>
      <VenuePicker live onPick={place => navigate(venuePath(place.id))} onManual={setManual} />
      <NeighborhoodPicker onPick={n => setArea(n.code)} label="Browse by neighborhood" />
      {area && <Load key={area} read={() => searchVenues({ neighborhood: area })}>{places =>
        places.length ? places.map(place =>
          <Link className="cr-row-item" key={place.id} to={venuePath(place.id)}>
            <span className="cr-col"><b>{place.name}</b><small>{place.address}</small></span>
          </Link>) : <p>No places here yet.</p>}
      </Load>}
    </>}
  </main>;
}

async function library() {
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

export function Lists({ want, empty, children }: { want: boolean; empty?: ReactNode; children?: ReactNode }) {
  return <>{!want && <QuizCard />}<Load read={library}>{rows => {
    const saved = rows.filter(r => !r.rank && r.place.status === 'want_to_try');
    const ranked = rows.filter(r => r.rank || r.place.status !== 'want_to_try');
    const matches = want ? saved : ranked;
    return <>
      <div className="pa-seg pa-seg--tabs" role="tablist" aria-label="Lists">
        <Link role="tab" replace to="/list" aria-selected={!want}><span>Ranked</span><span className="pa-seg__n">{ranked.filter(r => r.rank).length}</span></Link>
        <Link role="tab" replace to="/want" aria-selected={want}><span>Want to try</span><span className="pa-seg__n">{saved.length}</span></Link>
        <Link role="tab" to="/ForYou" aria-selected={false}><span>Picks</span></Link>
      </div>
      {matches.length > 0 && children}
      {matches.length ? <div className="cr-list">{matches.map(({ place, rank }) =>
          <div key={place._id} className="cr-row-item f5-rrow">
            {rank && <NumberBadge initial={rank} />}
            <Link className="cr-row cr-grow" to={savedPath(place._id)}>
              <span className="f5-thumb f5-thumb--plate"><Photo id={place.venue_id} size={54}><img width="54" height="54" style={{ borderRadius: '50%' }} src="/scooch/r-tacombi.jpg" alt="Illustrative photo" /></Photo></span>
              <span className="cr-col cr-grow">
                <span className="cr-t-headline cr-ellipsis">{place.name}</span>
                <span className="cr-t-foot cr-ellipsis">{place.cuisine || place.city}</span>
              </span>
            </Link>
            {!rank && place.status !== 'want_to_try' && <Link className="cr-btn cr-btn--sm" to={rankPath(place._id)}>Rank it</Link>}
          </div>)}</div> : empty ??
          <div className="empty f2-empty f5-empty"><span className="pa-serif cr-t-title3">No places here yet</span>
            <Link className="cr-btn cr-btn--primary" to="/search">Add a place</Link>
          </div>}
    </>;
  }}</Load></>;
}

export function Place() {
  const { venue, saved } = useParams();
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
    <Link to={saved ? '/list' : '/search'} className="cr-icon-btn cr-glass cr-lens" aria-label="Back">
      <i className="ph ph-caret-left cr-ico" />
    </Link>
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
      navigate(status === 'visited' && row?.status === 'want_to_try' ? rankPath(result._id) :
        row ? '/list' : savedPath(result._id), { replace: true });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not save changes.');
      setBusy(false);
    }
  }
  return <>
    <div className="place-cover cr-photo">
      <Photo id={place?.id ?? row?.venue_id}><img src="/scooch/r-birria-landia.jpg" alt="Illustrative photo" /></Photo>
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
        <button className="btn" disabled={busy || notes === row.notes} onClick={() => save(row.status ?? 'visited')}>Save notes</button>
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
