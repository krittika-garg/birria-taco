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
import { demoCatalog, Photo } from './Photo';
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
  const ended = expired || plan?.cancelled || plan?.fixed || plan?.winner || votes.decision;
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
      {winner && !plan?.cancelled && <div className="meal-cover">
        <Cover index={plan?.cover ?? defaultCover(id)} venue={plan?.winningPin?.venue ?? votes.decision?.restaurantId} />
      </div>}
      <h1 role="status">{plan?.cancelled ? 'Meal cancelled.' : winner ? 'The table picked ' + winner + '.' :
        expired ? 'Voting has closed.' : paused}</h1>
      {plan && winner && !plan.cancelled && <time dateTime={plan.when}>{whenLabel(plan.when)}</time>}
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
      <p>Only in this tab. Vote to suggest a place to the group.</p>
      {picks.ids.map(venue => <Load key={venue} read={() => getVenue(venue)} failure="Couldn’t load this restaurant.">
        {place => <Restaurant venue={place} picks={picks} compact />}</Load>)}
      {!picks.ids.length && <button className="cr-btn" onClick={() => compare(false)}>Explore restaurants</button>}
    </section>}
    <div hidden={short}>
      <Load key={id + ':' + pin + ':' + area} read={() => discover(id, pin, area)} pending="Finding restaurants…" failure="Couldn’t load restaurants.">
        {data => <Explore key={food} data={data} food={food} area={area} picks={picks} clear={() => filter('', '')} />}
      </Load>
    </div>
    <dialog ref={panel} className="venue-panel discover-filter" aria-labelledby="discover-filter-title" closedby="any" onClose={e => e.currentTarget.querySelector('form')?.reset()}
      onCancel={e => { e.preventDefault(); dismissPanel(e.currentTarget); }}>
      <h2 id="discover-filter-title">Filter restaurants</h2>
      <form key={food + '/' + area} onSubmit={e => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        filter(String(data.get('food') || ''), String(data.get('area') ?? area));
      }}>
        <label>Cuisine<select aria-label="Cuisine" name="food" defaultValue={food}>
          <option value="">Any cuisine</option>{CUISINES.map(c => <option key={c}>{c}</option>)}
        </select></label>
        <Load read={listNeighborhoods}>{rows => <label>Neighborhood<select aria-label="Neighborhood" name="area" defaultValue={area}>
          <option value="">Anywhere</option>{rows.filter(n => n.residential).map(n =>
            <option key={n.code} value={n.code}>{n.name}, {n.borough}</option>)}
        </select></label>}</Load>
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
  const branches = new Set(shared?.suggestions.map(s => catalog?.saved[s.restaurantId]));
  const priority = (v: Venue) => branches.has(v.id) ? 0 : pick && v.cuisine === pick.cuisine ? 1 : 2;
  // A stale search index can still list a removed pin. Do not let it
  // reappear as a new candidate while its canonical lookup is failing.
  const rows = venues.filter(v => !pin || anchor || v.id !== pin).sort((a, b) => priority(a) - priority(b));
  if (anchor && !area) rows.unshift(anchor);
  return { rows: [...new Map(rows.map(v => [v.id, v])).values()], anchor, pick, shared, branches, failed: !!pin && !anchor };
}

type Picks = ReturnType<typeof useGroupPicks>;
type Data = Awaited<ReturnType<typeof discover>>;

function Explore({ data, food, area, picks, clear }: { data: Data; food: string; area: string; picks: Picks; clear: () => void }) {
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
      {[food, area && (data.rows[0]?.neighborhood?.name || 'Neighborhood')].filter(Boolean).join(' · ')} <i className="ph ph-x" /> Clear
    </button>}
    {data.failed && <p role="status">The original restaurant couldn’t be loaded.</p>}
    {venues.slice(0, count).map(v => {
      const own = picks.saved?.find(s => s.venue_id === v.id);
      const shared = data.branches.has(v.id) || data.shared?.suggestions.some(s => s.restaurantId === own?._id);
      const source = data.anchor?.id === v.id ? 'Suggested for this meal' : shared ? 'From the group’s saves' :
        data.pick && v.cuisine === data.pick.cuisine ? 'Group pick · ' + v.cuisine : '';
      return <Restaurant key={v.id} venue={v} source={source} picks={picks} />;
    })}
    {!venues.length && <p role="status">No restaurants found. Try another area or cuisine.</p>}
    {venues.length > count && <button ref={more} className="cr-btn" onClick={() => show(n => n + pageSize)}>More restaurants</button>}
  </>;
}

function Restaurant({ venue, picks, source, compact }: {
  venue: Venue; picks: Picks; source?: string; compact?: boolean;
}) {
  const { pathname, search, state } = useLocation();
  const session = useAuth().session!;
  const selected = compact ? getSelectedDish(session, venue.id) : undefined;
  const from = pathname + search;
  const tab = state?.tab ?? 'groups';
  const to = '/venue/' + encodeURIComponent(venue.id);
  const [unavailable, fallback] = useState(false);
  const [dish, setDish] = useState<{ name: string; price_cents?: number }>();
  useEffect(() => {
    if (compact) return;
    let live = true;
    demoCatalog().then(c => {
      if (!live || (!unavailable && Object.keys(c?.venues[venue.id]?.images ?? {}).some(k => k !== 'cover'))) return;
      getVenueMenu(venue.id).then(menu => { if (live) setDish(menu?.items[0]); }).catch(() => {});
    });
    return () => { live = false; };
  }, [venue.id, compact, unavailable]);
  return <article data-feed-row={venue.id} className="food-post discover-place" onErrorCapture={() => fallback(true)}>
    {source && <div className="discover-source"><i className="ph ph-fork-knife" />{source}</div>}
    {!compact && <Dishes id={venue.id} to={to} from={from} tab={tab} />}
    <div className="food-info">
      {compact && <Photo id={venue.id} size={56} dish={selected} link={false} food />}
      <Link to={to} state={{ tab, from, returnBack: true, previewName: venue.name, dish: selected ?? dish?.name }}>
        <b>{venue.name}</b><small>{[venue.cuisine, venue.address].filter(Boolean).join(' · ')}</small>
        {selected && <span>{selected}</span>}
        {dish && <span className="discover-dish"><i aria-label="On the menu" className="ph ph-fork-knife" />{dish.name}
          {dish.price_cents != null && <small>${(dish.price_cents / 100).toFixed(2)}</small>}</span>}
      </Link>
      <i className="ph ph-caret-right" />
    </div>
    <VenueVote venue={venue} picks={picks} />
  </article>;
}
