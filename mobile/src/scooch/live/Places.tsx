import { useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  addRestaurant, getRankings, getRestaurant, getVenue, listRestaurants, removeRestaurant,
  searchVenues, updateRestaurant, type Restaurant, type Status, type Venue,
} from '../../api/endpoints';
import { VenuePicker } from '../../components/VenuePicker';
import { NeighborhoodPicker } from '../../location/NeighborhoodPicker';
import { AddForm } from '../../screens/List';
import { NumberBadge } from '../Ranking';
import { Prediction } from './Feed';
import { Load } from './Load';

const venuePath = (id: string) => '/venue/' + encodeURIComponent(id);
const savedPath = (id: string) => '/saved/' + encodeURIComponent(id);
const rankPath = (id: string) => '/rank?id=' + encodeURIComponent(id);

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

export function Lists() {
  const [params, setParams] = useSearchParams();
  const [q, search] = useState('');
  const [sort, setSort] = useState(false);
  return <main className="sc__scroll">
    <header className="sc__top">
      <h1 className="cr-t-large">Lists</h1>
      <Link className="cr-icon-btn cr-glass cr-glass--tint cr-lens" to="/search" aria-label="Add a place">
        <i className="ph-bold ph-plus cr-ico" aria-hidden="true" />
      </Link>
    </header>
    <div className="cr-search qp-search ql-search" role="search">
      <label className="ql-search__go"><i className="ph ph-magnifying-glass cr-ico" aria-hidden="true" />
        <input type="search" className="query cr-grow" aria-label="Search your lists" placeholder="Search your lists"
          value={q} onChange={e => search(e.target.value)} />
      </label>
      <button className="ql-filter" aria-label="Sort by name" aria-pressed={sort} onClick={() => setSort(!sort)}>
        <i className="ph ph-sliders-horizontal cr-ico" aria-hidden="true" />
      </button>
    </div>
    <Load read={library}>{rows => {
      const groups = [
        ['Ranked', rows.filter(r => r.rank)],
        ['Want to try', rows.filter(r => !r.rank && r.place.status === 'want_to_try')],
        ['To rank', rows.filter(r => !r.rank && r.place.status !== 'want_to_try')],
      ] as const;
      const tab = groups.find(([title]) => title === params.get('tab')) ??
        groups.find(([, items]) => items.length) ?? groups[0];
      const matches = tab[1].filter(({ place }) => place.name.toLowerCase().includes(q.trim().toLowerCase()));
      if (sort) matches.sort((a, b) => a.place.name.localeCompare(b.place.name));
      return <>
        <div className="pa-seg pa-seg--tabs" role="tablist" aria-label="Lists">
          {groups.map(([title, items]) =>
            <button role="tab" key={title} aria-selected={tab[0] === title} onClick={() => setParams({ tab: title }, { replace: true })}>
              <span>{title}</span>{items.length > 0 && <span className="pa-seg__n">{items.length}</span>}
            </button>)}
        </div>
        {matches.length ? <div className="cr-list">{matches.map(({ place, rank }) =>
          <div key={place._id} className="cr-row-item f5-rrow">
            {rank && <NumberBadge initial={rank} />}
            <Link className="cr-row cr-grow" to={savedPath(place._id)}>
              <span className="live-plate" aria-hidden="true"><i className="ph ph-fork-knife" /></span>
              <span className="cr-col cr-grow">
                <span className="cr-t-headline cr-ellipsis">{place.name}</span>
                <span className="cr-t-foot cr-ellipsis">{place.cuisine || place.city}</span>
              </span>
            </Link>
            {!rank && place.status !== 'want_to_try' && <Link className="cr-btn cr-btn--sm" to={rankPath(place._id)}>Rank it</Link>}
          </div>)}</div> :
          <div className="empty f2-empty f5-empty"><span className="pa-serif cr-t-title3">{q ? 'No matches' : 'No places here yet'}</span>
            <Link className="cr-btn cr-btn--primary" to="/search">Add a place</Link>
          </div>}
      </>;
    }}</Load>
  </main>;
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
    <div className="place-cover">
      <i className="ph ph-fork-knife" aria-hidden="true" />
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
    {error && <p className="error" role="alert">{error}</p>}
  </>;
}
