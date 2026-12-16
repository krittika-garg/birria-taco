import { SearchPicker } from './SearchPicker';
import { milesFrom } from './placeActions';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ApiError } from '../../api/client';
import {
  getGroup, getPick, getSuggestions, getVenue, getVenueMenu, getVotes, listNeighborhoods, searchVenues,
  type Group, type Venue, type Votes,
} from '../../api/endpoints';
import { CUISINES } from '../../api/vocab';
import { useAuth } from '../../auth/useAuth';
import { Cover, defaultCover, mealTitle, plans, tableName, whenLabel } from '../../screens/GroupPlan';
import { useGroupPicks, VenueVote } from '../../screens/GroupVote';
import { Dishes, getSelectedDish } from './FoodStream';
import { Load } from './Load';
import { Photo, demoCatalog } from './Photo';
import { dismissPanel } from './useNavigationMotion';
import './groupDiscover.css';

const unavailable = (e: unknown) => e instanceof ApiError && [403, 404].includes(e.status);
const pageSize = 6;
// One counter per recent history entry lets Back reach an item past page one.
// No group content, ballots or credentials are retained.
const shown = new Map<string, number>();

export function GroupDiscover() {
  const { id = '' } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const user = useAuth().session!.username;
  const back = () => state?.returnBack ? navigate(-1) : navigate('/groups/' + encodeURIComponent(id), { replace: true });
  const exit = <button className="cr-btn" onClick={back}>Back to meal</button>;
  return <main className="sc__scroll group-discover">
    <Load key={id + ':' + user} pending="Opening meal…" fallback={exit} failure="Couldn’t check the meal." read={async () => {
      try {
        const group = await getGroup(id);
        if (!group.members.includes(user)) return null;
        const votes = await getVotes(id);
        return { group, votes };
      } catch (e) { if (unavailable(e)) return null; throw e; }
    }}>{result => result ?
      <Discover group={result.group} initial={result.votes} user={user} back={back} /> :
      <section className="discover-stop">
        <h1 role="status">This meal isn’t available.</h1>
        <Link replace className="cr-btn cr-btn--primary" to="/groups">View meals</Link>
      </section>}</Load>
  </main>;
}

function Discover({ group, initial, user, back }: { group: Group; initial: Votes; user: string; back: () => void }) {
  const { id } = group;
  const [votes, setVotes] = useState(initial);
  const [paused, pause] = useState('');
  const [attempt, retry] = useState(0);
  const [now, tick] = useState(Date.now);
  const picks = useGroupPicks(group, votes, setVotes);
  const [params, setParams] = useSearchParams();
  const { state } = useLocation();
  const short = params.has('short');
  const area = params.get('area') || '';
  const food = params.get('food') || '';
  const plan = plans(user).find(p => p.id === id || p.localId === id);
  const pin = plan?.pin.venue ?? state?.venue;
  const expired = now >= Date.parse(group.expiresAt) || (plan && now >= Date.parse(plan.when) + 10800000);
  const ended = expired || plan?.times || plan?.cancelled || plan?.fixed || plan?.winner || votes.decision;
  const [cuisine, setCuisine] = useState(food);
  const [district, setDistrict] = useState(area);
  const panel = useRef<HTMLDialogElement>(null);
  const head = useRef<HTMLElement>(null);
  const resume = useRef(0);
  const title = plan ? mealTitle(plan) : tableName(group, user);

  // Never paint a stale poll over a newer vote or leave a ballot live after a decision.
  useEffect(() => {
    if (picks.busy || ended) return;
    let live = true;
    let pending = false;
    async function refresh() {
      if (document.hidden || pending) return;
      pending = true;
      try {
        const next = await getVotes(id);
        if (live) { setVotes(next); pause(''); }
      } catch (e) {
        if (live) pause(unavailable(e) ? 'This meal isn’t available.' : 'Couldn’t refresh the ballot. Voting paused.');
      } finally { pending = false; if (live) tick(Date.now()); }
    }
    if (attempt && paused) void refresh();
    const timer = setInterval(refresh, 10000);
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      live = false;
      clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [id, picks.busy, ended, votes, paused, attempt]);

  function change(next: URLSearchParams) {
    const scroll = head.current?.parentElement;
    if (scroll && next.has('short')) resume.current = scroll.scrollTop;
    setParams(next, { state, replace: true });
  }
  useLayoutEffect(() => {
    const scroll = head.current?.parentElement;
    if (scroll) scroll.scrollTop = short ? 0 : resume.current;
  }, [short, area, food]);

  function compare(show: boolean) {
    if (show === short) return;
    const next = new URLSearchParams(params);
    if (show) next.set('short', '1'); else next.delete('short');
    change(next);
  }
  function filter(food: string, area: string) {
    setCuisine(food); setDistrict(area);
    resume.current = 0;
    const next = new URLSearchParams();
    if (food) next.set('food', food);
    if (area) next.set('area', area);
    change(next);
    dismissPanel(panel.current);
  }

  if (ended || paused) {
    const winner = votes.decision?.name ?? plan?.winner ?? (plan?.fixed && plan.pin.name);
    return <section className="discover-stop">
      <p>{title}</p>
      {winner && !plan?.times && !plan?.cancelled && <div className="meal-cover">
        <Cover index={plan?.cover ?? defaultCover(id)} venue={votes.decision?.venueId ?? plan?.winningPin?.venue ?? votes.decision?.restaurantId ?? undefined} />
      </div>}
      <h1 role="status">{plan?.cancelled ? 'Meal cancelled.' : plan?.times ? 'Choosing a time.' : winner ? 'Meeting at ' + winner + '.' :
        expired ? 'Voting has closed.' : paused}</h1>
      {plan && winner && !plan.times && !plan.cancelled && <time dateTime={plan.when}>{whenLabel(plan.when)}</time>}
      <button className="cr-btn cr-btn--primary" onClick={back}>Back to meal</button>
      {paused && !ended && <button className="cr-btn" onClick={() => retry(n => n + 1)}>Retry</button>}
    </section>;
  }

  return <>
    <header className="discover-head" ref={head}>
      <div className="cr-row">
        <button aria-label="Back to meal" className="cr-icon-btn" onClick={back}><i className="ph ph-caret-left cr-ico" /></button>
        <h1><span>{title}</span>{plan && <time dateTime={plan.when}>{whenLabel(plan.when)}</time>}</h1>
        <button className="discover-tally" onClick={back} aria-label={'Review votes, ' + votes.voted + ' of ' + votes.members + ' voted'}>
          {votes.voted}/{votes.members} voted <i className="ph ph-caret-right" />
        </button>
      </div>
      <div className="discover-tabs">
        <button aria-pressed={!short} onClick={() => compare(false)}>Explore</button>
        <button aria-pressed={short} onClick={() => compare(true)}>Shortlist{picks.ids.length ? ' ' + picks.ids.length : ''}</button>
        {!short && <button className="cr-icon-btn" aria-label="Filter restaurants" aria-haspopup="dialog"
          onClick={() => panel.current?.showModal()}><i className="ph ph-sliders-horizontal cr-ico" /></button>}
      </div>
    </header>
    {short && <section className="discover-kept">
      <h2>{picks.ids.length > 1 ? 'Compare your picks' : 'Your shortlist'}</h2>

      {!!picks.ids.length && <Load read={() => getSuggestions(id).catch(() => null)}>
        {shared => picks.ids.map(venue => <Load key={venue} read={() => getVenue(venue)} failure="Couldn’t load this restaurant.">
          {place => <Restaurant venue={place} picks={picks} compact midpoint={shared?.midpoint} />}</Load>)}
      </Load>}
      {!picks.ids.length && <button className="cr-btn" onClick={() => compare(false)}>Explore restaurants</button>}
    </section>}
    <div hidden={short}>
      <Load key={id + ':' + pin + ':' + area} read={() => discover(id, pin, area)} pending="Finding restaurants…" failure="Couldn’t load restaurants.">
        {data => <Explore key={food} data={data} food={food} area={area} picks={picks} clear={() => filter('', '')} refine={() => panel.current?.showModal()} review={() => compare(true)} />}
      </Load>
    </div>
    <dialog ref={panel} className="venue-panel discover-filter" aria-labelledby="discover-filter-title" closedby="any" onClose={() => { setCuisine(food); setDistrict(area); }}
      onCancel={e => { e.preventDefault(); dismissPanel(e.currentTarget); }}>
      <h2 id="discover-filter-title">Filter restaurants</h2>
      <form key={food + '/' + area} onSubmit={e => {
        e.preventDefault();
        filter(cuisine, district);
      }}>
        <SearchPicker title="Cuisine" value={cuisine} change={setCuisine} prompt="Any cuisine"
          options={[{ id: '', name: 'Any cuisine' }, ...CUISINES.map(name => ({ id: name, name }))]} />
        <Load read={listNeighborhoods}>{rows => <SearchPicker title="Neighborhood" value={district} change={setDistrict}
          prompt="Anywhere" options={[{ id: '', name: 'Anywhere' }, ...rows.filter(n => n.residential).map(n =>
            ({ id: n.code, name: n.name, detail: n.borough }))]} />}</Load>
        <button className="cr-btn cr-btn--primary">Show restaurants</button>
        <button type="button" className="cr-btn" onClick={() => dismissPanel(panel.current)}>Cancel</button>
      </form>
    </dialog>
  </>;
}

async function discover(id: string, pin: string | undefined, area: string) {
  const [anchor, shared, catalog] = await Promise.all([
    pin ? getVenue(pin).catch(() => null) : null, getSuggestions(id).catch(() => null), demoCatalog(),
  ]);
  // The generic NYC catalog uses a city reference. Never request device GPS.
  const near = shared?.midpoint ?? anchor?.location ?? { lat: 40.7128, lon: -74.006 };
  const [venues, pick] = await Promise.all([
    searchVenues({ limit: 50, ...(area ? { neighborhood: area } : { near }) }),
    shared?.pick ?? getPick(id).catch(() => null),
  ]);
  // An empty result still needs the selected area's name on reload.
  const areaName = area && (venues[0]?.neighborhood?.name ||
    (await listNeighborhoods().catch(() => [])).find(n => n.code === area)?.name || area);
  const branches = new Set(shared?.suggestions.map(s => catalog?.saved[s.restaurantId]));
  const priority = (v: Venue) => branches.has(v.id) ? 0 : pick && v.cuisine === pick.cuisine ? 1 : 2;
  // A stale search index can still list a removed pin. Do not let it
  // reappear as a new candidate while its canonical lookup is failing.
  const rows = venues.filter(v => !pin || anchor || v.id !== pin).sort((a, b) => priority(a) - priority(b));
  if (anchor && !area) rows.unshift(anchor);
  return { areaName, rows: [...new Map(rows.map(v => [v.id, v])).values()], anchor, pick, shared, branches, failed: !!pin && !anchor };
}

type Picks = ReturnType<typeof useGroupPicks>;
type Data = Awaited<ReturnType<typeof discover>>;

function Explore({ data, food, area, picks, clear, refine, review }: { data: Data; food: string; area: string; picks: Picks; clear: () => void; refine: () => void; review: () => void }) {
  const venues = data.rows.filter(v => !food || v.cuisine === food);
  const more = useRef<HTMLButtonElement>(null);
  const { key } = useLocation();
  const [count, show] = useState(() => shown.get(key) ?? pageSize);
  useLayoutEffect(() => {
    if (shown.size >= 32) shown.delete(shown.keys().next().value!);
    shown.set(key, count);
  }, [key, count]);
  useEffect(() => {
    if (!more.current || !window.IntersectionObserver) return;
    const spy = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) show(n => n + pageSize);
    }, { rootMargin: '450px' });
    spy.observe(more.current);
    return () => spy.disconnect();
  }, [count, venues.length]);
  return <>
    {(food || area) && <button className="discover-clear" onClick={clear}>
      {[food, data.areaName].filter(Boolean).join(' in ')} <i className="ph ph-x" /> Clear
    </button>}
    {data.failed && <p role="status">The original restaurant couldn’t be loaded.</p>}
    {venues.slice(0, count).map(v => {
      const own = picks.saved?.find(s => s.venue_id === v.id);
      const shared = data.branches.has(v.id) || data.shared?.suggestions.some(s => s.restaurantId === own?._id);
      const source = data.anchor?.id === v.id ? 'Suggested for this meal' : shared ? 'From the group’s saves' :
        data.pick && v.cuisine === data.pick.cuisine ? 'Group pick for ' + v.cuisine : '';
      return <Restaurant key={v.id} venue={v} source={source} picks={picks} midpoint={data.shared?.midpoint} />;
    })}
    {venues.length <= count && <div className="discover-end">
      {!venues.length && <h2 role="status">No restaurants found</h2>}
      {!!picks.ids.length && <button className="cr-btn cr-btn--primary" onClick={review}>Review shortlist ({picks.ids.length})</button>}
      <button className="cr-btn" onClick={refine}>Change area or cuisine</button>
    </div>}
    {venues.length > count && <button ref={more} className="cr-btn" onClick={() => show(n => n + pageSize)}>More restaurants</button>}
  </>;
}

function Restaurant({ venue, picks, source, compact, midpoint }: {
  venue: Venue; picks: Picks; source?: string; compact?: boolean; midpoint?: Venue['location'];
}) {
  const { pathname, search, state } = useLocation();
  const session = useAuth().session!;
  const [selected, select] = useState(() => getSelectedDish(session, venue.id));
  const from = pathname + search;
  const tab = state?.tab ?? 'groups';
  const to = '/venue/' + encodeURIComponent(venue.id);
  const [items, setItems] = useState<{ name: string; price_cents?: number }[]>([]);
  useEffect(() => {
    let live = true;
    getVenueMenu(venue.id).then(menu => { if (live) setItems(menu?.items ?? []); }).catch(() => {});
    return () => { live = false; };
  }, [venue.id]);
  const dish = selected ? items.find(d => d.name === selected) : items[0];
  const distance = midpoint && milesFrom(midpoint, venue.location);
  return <article data-feed-row={venue.id} className="food-post discover-place">
    {source && <div className="discover-source"><i className="ph ph-fork-knife" />{source}</div>}
    {!compact && <Dishes id={venue.id} to={to} from={from} tab={tab} selectDish={select} captionBelow />}
    <div className="food-info">
      {compact && <Photo id={venue.id} size={56} dish={selected} link={false} food />}
      <Link to={to} state={{ tab, from, returnBack: true, previewName: venue.name, dish: selected ?? dish?.name }}>
        <b>{venue.name}</b>
        <small>{[venue.cuisine, venue.address].filter(Boolean).join(' at ')}</small>
        {distance && <small>{distance} from midpoint, straight line</small>}
        {(dish || selected) && <span className="discover-dish">{selected ?? dish?.name}
          {dish?.price_cents != null && <small>${(dish.price_cents / 100).toFixed(2)}</small>}</span>}
      </Link>
      <i className="ph ph-caret-right" />
    </div>
    <VenueVote venue={venue} picks={picks} />
  </article>;
}
