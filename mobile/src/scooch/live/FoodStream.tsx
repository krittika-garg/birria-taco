import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useAuth } from '../../auth/useAuth';
import type { Session } from '../../api/client';
import { Link } from 'react-router-dom';
import { addRestaurant, getVenue, listNeighborhoods, type Neighborhood, type Venue } from '../../api/endpoints';
import { demoCatalog } from './Photo';
import { blend, discover } from './discovery';
import { placeActions } from './placeActions';
import type { RankingEvent } from './feedStore';
import type { Pick } from './pickModel';
import { Load } from './Load';
import { SharePlace } from './SharePlace';
import './foodStream.css';

const origin = { from: '/feed', tab: 'feed', returnBack: true };
type Catalog = Awaited<ReturnType<typeof demoCatalog>>;

export const areas = new WeakMap<Session, Neighborhood>();

export function Around({ current, choose }: { current?: Neighborhood; choose: (area: Neighborhood) => void }) {
  const [editing, edit] = useState(!current);
  const [query, set] = useState('');
  if (!editing) return <button className="food-source" onClick={() => edit(true)}>
    <i className="ph ph-map-pin" />Around {current?.name}<span>Change</span>
  </button>;
  return <section className="food-area">
    <h2>Where should we eat?</h2>
    <label className="cr-search">
      <i className="ph ph-magnifying-glass" />
      <input aria-label="Find a neighborhood" className="query cr-grow" type="search" placeholder="Neighborhood or borough"
        value={query} onChange={e => set(e.target.value)} />
    </label>
    {query.trim() && <Load read={listNeighborhoods} failure="Couldn’t load neighborhoods.">{all => {
      const matches = all.filter(n => n.residential && (n.name + ' ' + n.borough).toLowerCase().includes(query.trim().toLowerCase()));
      return matches.length ? matches.slice(0, 10).map(n => <button key={n.code} onClick={() => {
        set(''); edit(false); choose(n);
      }}>{n.name}<small>{n.borough}</small></button>) : <p role="status">No matching neighborhoods</p>;
    }}</Load>}
    {current && <button onClick={() => { set(''); edit(false); }}>Cancel</button>}
  </section>;
}

export function FoodStream({ owner, events, render, empty, nearby }: {
  nearby?: boolean;
  owner: string; events: RankingEvent[]; render: (event: RankingEvent) => ReactNode; empty: ReactNode;
}) {
  const session = useAuth().session!;
  const [area, choose] = useState(areas.get(session));
  const [picks, set] = useState<Pick[]>();
  const [failed, fail] = useState(false);
  const [catalog, load] = useState<Catalog>(null);
  useEffect(() => {
    let active = true;
    demoCatalog().then(c => { if (active) load(c); });
    if (nearby && !area) return;
    discover(owner, area).then(rows => { if (active) set(rows); }).catch(() => {
      if (active) { fail(true); set([]); }
    });
    return () => { active = false; };
  }, [owner, area, nearby]);
  const cards = blend(events, picks ?? [], catalog?.saved ?? {});
  const path = '/search?picks=1' + (area ? '&area=' + encodeURIComponent(area.code) : '');
  return <>
    {(area || !events.length && !cards.length) && <Around current={area} choose={n => {
      areas.set(session, n); choose(n); fail(false); set(undefined);
    }} />}
    {area && picks?.some(p => p.venue.distanceKm != null) && <small className="cr-t-foot">
      No matches in {area.name}. Picks within 3 miles of the neighborhood center.
    </small>}
    {cards.length ? cards.map(row => 'venue' in row ?
      <Suggestion key={row.venue.id} pick={row} path={path} /> : render(row)) :
      area ? <div role="status">{failed ? 'Couldn’t load recommendations.' : picks ? 'No new places within 3 miles. Try another neighborhood.' : 'Finding restaurants…'}</div> : empty}
    {(!nearby || area) && <Link className="more-picks" to={path} state={origin}>Picks <i className="ph ph-caret-right" /></Link>}
  </>;
}

export async function feedVenue(savedId: string) {
  const id = (await demoCatalog())?.saved[savedId];
  if (!id) return;
  const branch = await getVenue(id).catch(() => undefined);
  return branch?.id === id ? branch : undefined;
}

export function useFeedVenue(savedId: string) {
  const [venue, set] = useState<Venue>();
  useEffect(() => {
    let active = true;
    feedVenue(savedId).then(branch => { if (active) set(branch); });
    return () => { active = false; };
  }, [savedId]);
  return venue;
}

function Suggestion({ pick, path }: { pick: Pick; path: string }) {
  const { venue, reason } = pick;
  const [dish, select] = useState<string>();
  const [saved, set] = useState(pick.saved);
  const [busy, pending] = useState(false);
  const [error, fail] = useState(false);
  async function save() {
    pending(true);
    fail(false);
    try { set(await addRestaurant({ name: venue.name, city: 'New York', venueId: venue.id, status: 'want_to_try' })); }
    catch { fail(true); }
    finally { pending(false); }
  }
  return <article data-feed-row={venue.id} className="activity-entry food-post">
    <Link className="food-source" to={path} state={origin}>
      <i className="ph ph-compass" /><span>{reason || 'From Picks'}</span>
      <i className="ph ph-caret-right" />
    </Link>
    <FoodTitle venue={venue} name={venue.name} id={venue.id} onDish={select} />
    <div className="post-tools pick-actions">
      <SharePlace name={venue.name} venue={venue.id} address={venue.address} dish={dish} suggest />
      {saved ? <Link state={origin} to={'/saved/' + encodeURIComponent(saved._id)}><i className="ph-fill ph-bookmark-simple" />In your lists</Link> :
        <button onClick={save} disabled={busy} aria-label={(error ? 'Retry saving ' : 'Save ') + venue.name + ' to Want to try'}>
          {error ? <><span role="alert">Couldn’t save</span> Retry</> :
            <><i className="ph ph-bookmark-simple" />{busy ? 'Saving…' : 'Want to try'}</>}
        </button>}
    </div>
  </article>;
}

export function FoodTitle({ id, name, venue, author, taste, from = '/feed', onDish, initialDish, planLabel,
  venueId = venue?.id, address = venue?.address }: {
  id: string; name: string; venue?: Venue; author?: string; from?: string; taste?: ReactNode; onDish?: (dish?: string) => void;
  venueId?: string; address?: string; initialDish?: string; planLabel?: string;
}) {
  const [dish, set] = useState(initialDish);
  const to = venueId ? '/venue/' + encodeURIComponent(venueId) : '/search?q=' + encodeURIComponent(name);
  const area = venue?.neighborhood;
  // The city sometimes returns a whole census district covering multiple neighborhoods.
  const where = area && !area.name.includes('-') ? area.name : address?.split(',')[0] || area?.borough || venue?.cuisine;
  return <>
    <Dishes id={id} to={to} from={from} initialDish={initialDish} selectDish={value => { set(value); onDish?.(value); }} />
    <div className="food-info">
      <Link to={to} aria-label={name} state={{ ...origin, from, dish }}>
        <b>{name}</b>
        {where && <small>{where}</small>}
      </Link>
      <Link className="plan-from-post" to={placeActions(name, venueId).plan}
        state={{ ...origin, from, dish, companions: author ? [author] : [] }} aria-label={'Plan a meal at ' + name}>
        <i className="ph ph-calendar-plus" /><span>{planLabel || 'Plan'}</span>
      </Link>
    </div>
    <div className="food-detail">
      {!venueId && <Link to={to} state={{ ...origin, from }}>Find location <i className="ph ph-caret-right" /></Link>}
      {taste}
    </div>
  </>;
}

const slides = new WeakMap<Session, Map<string, { index: number; dish: string }>>();
export function getSelectedDish(session: Session, id: string) {
  return slides.get(session)?.get(id)?.dish;
}
export function getDishIndex(session: Session, id: string) {
  return slides.get(session)?.get(id)?.index ?? 0;
}

// Photographs belong to the menu, never to the person who ranked this place.
export function Dishes({ id, to, from, tab = 'feed', selectDish, initialDish, captionBelow }: { initialDish?: string; captionBelow?: boolean; id: string; to: string; from: string; tab?: string; selectDish?: (dish?: string) => void }) {
  const [catalog, load] = useState<Catalog>(null);
  const [failed, omit] = useState<string[]>([]);
  const session = useAuth().session!;
  const [page, select] = useState<number>();
  const [start] = useState(initialDish);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let active = true;
    demoCatalog().then(c => { if (active) load(c); });
    return () => { active = false; };
  }, []);
  const images = catalog?.venues[catalog.saved[id] ?? id]?.images;
  const menu = Object.entries(images ?? {}).filter(([dish]) => dish !== 'cover');
  const dishes = menu.filter(([dish]) => !failed.includes(dish));
  // The lead image sets the frame before decode. Paging never moves the actions below.
  const [, , width, height] = menu[0]?.[1] ?? [];
  const aspectRatio = !captionBelow && width && height ? Math.min(1.6, Math.max(.8, width / height)) : 1.34;
  const match = start ? dishes.findIndex(([name]) => name === start) : -1;
  const index = Math.min(page ?? (match < 0 ? getDishIndex(session, id) : match), dishes.length - 1);
  useLayoutEffect(() => {
    const el = track.current;
    if (el) el.scrollLeft = Number(el.dataset.slide) * el.clientWidth;
  }, [session, id, dishes.length]);
  const current = dishes[index]?.[0];
  useEffect(() => {
    if (!current) return;
    const viewed = slides.get(session) ?? new Map();
    viewed.set(id, { index, dish: current });
    slides.set(session, viewed);
    selectDish?.(current);
  }, [id, session, index, selectDish, current]);
  if (!dishes.length) return null;
  return <div className="food-photos activity-photo" role="group" aria-label="Menu photos">
    <div ref={track} className="dish-strip" style={{ aspectRatio }} data-slide={index} onScroll={e => {
      const el = e.currentTarget;
      if (!el.clientWidth) return;
      const next = Math.max(0, Math.min(dishes.length - 1, Math.round(el.scrollLeft / el.clientWidth)));
      select(next);
    }}>
      {dishes.map(([dish, [url, credit]]) => <div key={dish}>
        <Link to={to} state={{ ...origin, from, tab, dish }} tabIndex={-1} aria-hidden="true"><img src={url} loading="lazy" referrerPolicy="no-referrer" alt={dish} onError={() => omit(old => [...old, dish])} /></Link>
        {!captionBelow && <span className="menu-title">{dish}</span>}
        <a href={credit} target="_blank" rel="noreferrer" aria-label={'Photo source for ' + dish}><i className="ph ph-camera" aria-hidden="true" /></a>
      </div>)}
    </div>
    {dishes.length > 1 && <button aria-label={'Next dish, ' + (index + 1) + ' of ' + dishes.length} onClick={() => {
      const el = track.current!;
      el.scrollTo({ left: ((index + 1) % dishes.length) * el.clientWidth,
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }}>{index + 1} / {dishes.length}</button>}
  </div>;
}
