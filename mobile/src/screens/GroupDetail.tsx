import { GroupSheet } from './GroupSheet';
import { PollRoom } from './GroupTimes';
import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ApiError } from '../api/client';
import {
  decide, listRestaurants, getGroup, getPick, getSuggestions, getVotes, leaveGroup, shareLocation,
  type Group, type GroupPick, type LatLon, type Meal, type PlaceChoice, type Suggestions, type Votes,
} from '../api/endpoints';
import { useAuth } from '../auth/useAuth';
import { NeighborhoodPicker } from '../location/NeighborhoodPicker';
import { enableHint, usePosition } from '../location/usePosition';
import { msLeft, timeLeft } from './groupTime';
import { CancelMeal, ShareChange } from './GroupDinner';
import { Guestbook, SavedReplies, forgetReplies } from './GroupLogistics';
import { GuestReview } from './GroupGuest';
import { MealAccount } from './JoinGroup';
import { Invite } from './Groups';
import { Arrival, Calendar, Composer, type Plan, type Pin, Cover, Faces, defaultCover, forget, mealReference, mealTitle, plans, remember, TableHeading, slotLabel, whenLabel } from './GroupPlan';
import { dismissPanel } from '../scooch/live/useNavigationMotion';
import { Shortlist, UndoVote, useGroupPicks } from './GroupVote';
import { ambiguous, Branch } from '../scooch/live/Branch';
import { Photo } from '../scooch/live/Photo';
import './Groups.css';

const POLL_MS = 10_000;

type Load =
  | { state: 'loading' }
  | { state: 'error'; message: string }
  /** 404 from any call: expired, gone, or you aren't in it. */
  | { state: 'gone' }
  | { state: 'ready' };

/** The last location share: which position it was for, and how it went. */
type Share = { where: LatLon; ok: true } | { where: LatLon; ok: false; message: string };

interface Card {
  restaurantId?: string;
  venueId?: string | null;
  address?: string | null;
  name: string;
  cuisine?: string | null;
  minutes?: number;
  rating?: number | null; savedBy?: number;
  votes: number;
}

const isGone = (err: unknown) => err instanceof ApiError && err.status === 404;
const messageOf = (err: unknown, fallback: string) => (err instanceof Error && err.message ? err.message : fallback);

/** Suggestions as vote cards, plus a plain card for any voted place that isn't among them. */
function cardsFrom(places: Suggestions | null, votes: Votes): Card[] {
  const rows = new Map(votes.tally.map(t => [t.restaurantId, t]));
  const cards: Card[] = (places?.suggestions ?? []).map(s => {
    const row = rows.get(s.restaurantId);
    rows.delete(s.restaurantId);
    return { ...s, venueId: row?.venueId, minutes: Math.round(s.estTripMin), votes: row?.votes ?? 0 };
  });
  cards.push(...rows.values());

  // A member may have saved a catalog suggestion since it was fetched.
  const linked = new Set(votes.tally.map(t => t.venueId));
  const catalog = new Map(votes.catalogTally.map(t => [t.venueId, t]));
  for (const s of places?.catalog ?? []) {
    if (linked.has(s.venueId)) continue;
    cards.push({ ...s, minutes: Math.round(s.estTripMin), votes: catalog.get(s.venueId)?.votes ?? 0 });
    catalog.delete(s.venueId);
  }
  return [...cards, ...catalog.values()];
}

const cardKey = (c: Card) => c.restaurantId ? 'saved:' + c.restaurantId : 'venue:' + c.venueId;
const choiceOf = (c: Card): PlaceChoice => c.restaurantId ? { restaurantId: c.restaurantId } : { venueId: c.venueId! };

function Itinerary({ plan, destination, venue, past }: { plan: Plan; destination: string; venue?: string; past?: boolean }) {
  return <section className="meal-result">
    <div className="meal-heading">
      <h1 className="display">{mealTitle(plan)}</h1>
      {plan.times ? <span>Time poll</span> : <time dateTime={plan.when}>{whenLabel(plan.when)}</time>}
    </div>
    <div className="meal-cover">
      <Cover index={plan.cover} venue={venue} dish={!plan.winner || plan.winner === plan.pin.name ? plan.pin.dish : undefined} priority />
      <div className="meal-choice" role="status">
        <span>{plan.cancelled ? 'Cancelled' : past ? 'Planned for' : plan.moved ? 'Moved to' : plan.winner || plan.fixed ? 'Meeting at' : 'Suggested'}</span>
        <strong>{destination}</strong>
      </div>
    </div>
  </section>;
}

/** /groups/:id — members, countdown, location, the pick, and voting on a place. */
export function GroupDetail() {
  const { id } = useParams();
  const user = useAuth().session?.username;
  return <MealRoom key={JSON.stringify([user, id])} />;
}

function MealRoom() {
  const navigate = useNavigate();
  const { id = '' } = useParams();
  const { session } = useAuth();
  const { state, hash } = useLocation();
  const reply = hash.startsWith('#reply=');
  const user = session?.username ?? '';
  const [updated, update] = useState<Plan>();
  const [editing, edit] = useState(false);
  const closeEditor = useCallback(() => edit(false), []);
  const initial = useMemo(() => plans(user).find(p => p.id === id || p.localId === id), [user, id]);
  const plan = updated?.id === id || updated?.localId === id ? updated : initial;
  useEffect(() => {
    function refresh() {
      const latest = plans(user).find(p => p.id === id || p.localId === id);
      if (latest && JSON.stringify(latest) !== JSON.stringify(plan)) update(latest);
    }
    window.addEventListener('storage', refresh);
    return () => window.removeEventListener('storage', refresh);
  }, [user, id, plan]);
  const [results, showResults] = useState(false);
  const closeResults = useCallback(() => showResults(false), []);
  const [manualVote, showSaved] = useState(false);
  const closeSaved = useCallback(() => showSaved(false), []);
  const [rules, showRules] = useState(false);
  const closeRules = useCallback(() => showRules(false), []);
  const room = useRef<HTMLElement>(null);
  const localOnly = id.startsWith('invite-') && !!initial;
  const [load, setLoad] = useState<Load>({ state: localOnly ? 'gone' : 'loading' });
  const [attempt, setAttempt] = useState(0);
  const [group, setGroup] = useState<Group | null>(null);
  const [places, setPlaces] = useState<Suggestions | null>(null);
  const [pick, setPick] = useState<GroupPick | null>(null);
  const [votes, setVotes] = useState<Votes | null>(null);
  const [now, setNow] = useState(Date.now);
  const end = plan && Date.parse(plan.when) + 10800000;
  const past = !!end && now >= end;
  useEffect(() => {
    if (!end || past) return;
    const timer = setTimeout(() => setNow(Date.now()), Math.min(86400000, end - now));
    return () => clearTimeout(timer);
  }, [end, now, past]);
  const [stale, setStale] = useState(false);
  const [working, setBusy] = useState(false);
  const picks = useGroupPicks(!past && !plan?.times && !plan?.cancelled && !plan?.fixed && !votes?.decision ? group : null, votes, setVotes);
  const busy = working || picks.busy;
  const [choosing, setChoosing] = useState(false);
  const [finalist, choose] = useState<string>();
  const leavePrompt = useRef<HTMLDialogElement>(null);
  const leaveTrigger = useRef<HTMLButtonElement>(null);
  const [actionError, setActionError] = useState('');

  const position = usePosition({ prompt: false });
  const [manual, setManual] = useState(false);
  const [wantShare, setWantShare] = useState(false);
  const [share, setShare] = useState<Share | null>(null);
  const sending = useRef<LatLon | null>(null);
  const mounted = useRef(true);

  const fail = (err: unknown, fallback: string) => {
    if (isGone(err)) setLoad({ state: 'gone' });
    else setActionError(messageOf(err, fallback));
  };

  // A link opened in the same tab changes only the hash. Refresh membership
  // before reviewing it, even if the next ten-second poll hasn't run yet.
  const [reviewedHash, setReviewedHash] = useState(hash);
  if (hash !== reviewedHash) {
    setReviewedHash(hash);
    if (reply) {
      setLoad({ state: 'loading' });
      setAttempt(attempt + 1);
    }
  }

  // Everything at once on open (and on Retry).
  useEffect(() => {
    if (localOnly) return;
    let live = true;
    Promise.all([getGroup(id), getSuggestions(id), getPick(id), getVotes(id)])
      .then(([g, s, p, v]) => {
        if (!live) return;
        setGroup(g);
        setPlaces(s);
        setPick(p);
        setVotes(v);
        setNow(Date.now());
        setStale(false);
        setLoad({ state: 'ready' });
      })
      .catch((err: unknown) => {
        if (!live) return;
        setLoad(isGone(err) || (err instanceof ApiError && err.status === 403) ? { state: 'gone' } : { state: 'error', message: messageOf(err, 'Could not load the group') });
      });
    return () => {
      live = false;
    };
  }, [id, attempt, localOnly]);

  const ready = load.state === 'ready' && group !== null && votes !== null;
  const left = ready ? msLeft(group.expiresAt, now) : 1;
  const ended = ready && left <= 0;
  const [match, setMatch] = useState<Pin>();
  const decision: Meal | null = plan?.moved || plan?.times ? null : votes?.decision ?? null;
  const winningPin = useMemo(() => decision && (decision.venueId ? { name: decision.name, venue: decision.venueId } :
    plan?.winner === decision.name && plan.winningPin ||
    plan?.fixed && plan.pin.name === decision.name && plan.pin ||
    [plan?.pin, match].find(pin => pin?.saved === decision.restaurantId)) || undefined, [decision, plan, match]);
  const details = useMemo(() => decision && plan ? {
    ...plan, winner: decision.name, winningPin,
    revision: (plan.revision ?? 0) + Number(!!plan.hosting && plan.winner !== decision.name),
  } : plan, [decision, plan, winningPin]);
  const open = ready && !ended && !past && !plan?.times && !plan?.cancelled && decision === null && (!reply || group.host === user);

  useEffect(() => {
    if (!decision || details?.cancelled) return;
    room.current?.scrollTo?.(0, 0);
    if (details) remember(user, details);
  }, [decision, details, user]);

  useEffect(() => {
    if (!decision || !plan || winningPin) return;
    let active = true;
    // Match only the signed-in member's saved ID, never a friend's private row.
    listRestaurants().then(rows => {
      const saved = rows.find(row => row._id === decision.restaurantId);
      if (active && saved) setMatch({ name: decision.name, venue: saved.venue_id ?? undefined, saved: saved._id });
    }).catch(() => {});
    return () => { active = false; };
  }, [decision, plan, winningPin]);

  // Countdown: every 30 s, every second in the last minute; stops at 0.
  useEffect(() => {
    if (!ready || ended) return;
    const delay = left > 60_000 ? Math.min(30_000, left - 60_000) : Math.min(1000, left);
    const timer = setTimeout(() => setNow(Date.now()), Math.max(1, delay));
    return () => clearTimeout(timer);
  }, [ready, ended, left]);

  // Refresh membership when someone joins or leaves. An empty ballot can
  // become usable when a friend shares their location from another device.
  useEffect(() => {
    if (!open || busy) return;
    let live = true;
    let pending = false;
    function poll() {
      if (pending || document.hidden) return;
      pending = true;
      getVotes(id)
        .then(async v => {
          if (!live) return;
          setStale(false);
          setVotes(v);
          const changed = v.members !== group?.members.length;
          if (changed) {
            const latest = await getGroup(id);
            if (live) setGroup(latest);
          }
          if (live && !v.decision && (changed || !places?.suggestions.length)) {
            const next = await getSuggestions(id, { radiusKm: places?.radiusKm });
            if (live) {
              setPlaces(next);
              setPick(next?.pick ?? null);
            }
          }
        })
        .catch((err: unknown) => {
          if (!live) return;
          if (isGone(err) || (err instanceof ApiError && err.status === 403)) setLoad({ state: 'gone' });
          else setStale(true);
        }).finally(() => { pending = false; });
    }
    const timer = setInterval(poll, POLL_MS);
    document.addEventListener('visibilitychange', poll);
    return () => {
      document.removeEventListener('visibilitychange', poll);
      live = false;
      clearInterval(timer);
    };
  }, [id, open, busy, group?.members.length, places?.suggestions.length, places?.radiusKm]);

  // Once the user asked to share and a position is ready, send it, then reload what depends on it.
  // (One send per position, even when StrictMode runs the effect twice; `mounted` drops late answers.)
  const { status, where } = position;
  useEffect(() => {
    if (!wantShare || status !== 'ready' || !where || sending.current === where) return;
    sending.current = where;
    shareLocation(id, where)
      .then(() => Promise.all([getSuggestions(id), getPick(id)]))
      .then(([s, p]) => {
        if (!mounted.current) return;
        setPlaces(s);
        setPick(p);
        setShare({ where, ok: true });
        setWantShare(false);
      })
      .catch((err: unknown) => {
        if (!mounted.current) return;
        if (isGone(err)) setLoad({ state: 'gone' });
        else setShare({ where, ok: false, message: messageOf(err, 'Could not share your location') });
        setWantShare(false);
      })
      .finally(() => {
        if (sending.current === where) sending.current = null;
      });
  }, [id, wantShare, status, where]);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  async function refreshVotes() {
    try {
      setVotes(await getVotes(id));
    } catch (err) {
      fail(err, 'Could not refresh the votes');
    }
  }

  async function widen() {
    setBusy(true);
    setActionError('');
    try {
      setPlaces(await getSuggestions(id, { radiusKm: 10 }));
    } catch (err) {
      fail(err, 'Could not widen search.');
    } finally {
      setBusy(false);
    }
  }

  async function castVote(choice: PlaceChoice) {
    setActionError('');
    if (await picks.cast(choice)) showSaved(false);
  }

  async function leave() {
    setBusy(true);
    try {
      await leaveGroup(id);
      forget(user, id);
      forgetReplies(user, id);
      if (mounted.current) navigate('/groups', { replace: true });
    } catch (err) {
      leavePrompt.current?.close();
      fail(err, 'Could not leave this group');
      setBusy(false);
    }
  }

  async function lockIn(choice: PlaceChoice) {
    setBusy(true);
    setActionError('');
    try {
      const meal = await decide(id, choice);
      setVotes((v) => v && { ...v, decision: meal });
      setChoosing(false);
    } catch (err) {
      // Sending the displayed id keeps a late vote from changing the host's choice.
      setActionError(messageOf(err, 'Could not lock it in'));
      await refreshVotes();
    } finally {
      setBusy(false);
    }
  }

  const [, refreshParty] = useReducer(n => n + 1, 0);
  const [saveError, setSaveError] = useState(false);
  function save(next: Plan) {
    if (plan?.times && JSON.stringify(plans(user).find(p => p.id === plan.id)) !== JSON.stringify(plan)) return false;
    // A private booking note doesn't supersede the invitation.
    const changed = next.schedule !== plan?.schedule || next.cancelled !== plan?.cancelled ||
      next.pin.venue !== plan?.pin.venue || next.winningPin?.venue !== winningPin?.venue;
    const value = { ...next, reference: next.reference ?? mealReference(),
      revision: (next.revision ?? 0) + Number(!!next.hosting && changed) };
    const ok = remember(user, value);
    setSaveError(!ok);
    if (ok) update(value);
    return ok;
  }
  if (!session) return null;
  const parent = state?.from === '/tonight' ? 'Tonight' : state?.from === '/activity' ? 'Activity' : state?.from === '/feed' ? 'Feed' :
    /^\/album\/[^/]+$/.test(state?.from) ? 'Recap' : null;
  const back = state?.returnBack && parent ?
    <button className="meal-back" onClick={() => navigate(-1)}><i className="ph-bold ph-caret-left" aria-hidden="true" />{parent}</button> :
    <Link to="/groups" className="meal-back"><i className="ph-bold ph-caret-left" aria-hidden="true" />Meals</Link>;
  if (load.state === 'loading') {
    return <main className="screen meal-room">{back}<p className="meal-loading" aria-live="polite">Loading the group…</p></main>;
  }

  const timeReply = hash.startsWith('#reply=~times');
  const localHost = plan?.hosting && (!ready || group.host === user);
  if (plan?.times && !plan.cancelled && (!reply || localHost)) {
    return <main className="screen meal-room" data-cover={plan.cover}>
      <header className="row meal-room-head">{back}
        {localHost && !reply && <button className="meal-more" onClick={() => edit(true)}>Edit</button>}
      </header>
      {editing && <Composer edit={plan} existing={id} initial={plan.pin} close={closeEditor} saved={update} />}
      <PollRoom key={[plan.id, hash, plan.revision ?? 0].join('/')} plan={plan} save={save} />
    </main>;
  }
  if (timeReply && (localHost || (ready && group.host === user))) return <main className="screen meal-room">
    {back}
    <h1 className="display">Time poll</h1>
    <p>{localHost ? 'This poll is closed.' : 'Open this reply on the device where you created the poll.'}</p>
    <Link replace className="btn" to={'/groups/' + id}>Dismiss</Link>
  </main>;

  if (hash.startsWith('#reply=~guest&') && (ready || load.state === 'gone') && (ready ? group.host === user : plan?.hosting)) {
    return <main className="screen meal-room">
      {back}
      {details?.hosting ? <>
        <Itinerary plan={details} destination={details.winner || details.pin.name}
          venue={details.winningPin?.venue ?? details.pin.venue} />
        <GuestReview key={hash} plan={details} owner={user} />
      </> : <>
        <h1 className="display">Guest reply</h1>
        <p>Open this link on the device where you created the meal to check the details.</p>
        <MealAccount />
      </>}
    </main>;
  }

  if (reply && (load.state === 'gone' || ended || (ready && group.host !== user))) {
    return <main className="screen meal-room meal-restricted">
      <i className="ph ph-envelope-simple" aria-hidden="true" />
      <h1 className="display">This reply is for the host</h1>
      <p>{ready && !ended ? 'Switch to the account that created the meal.' :
        'Use the host account to check this reply. The group may have expired.'}</p>
      <MealAccount />
      <Link className="btn" to="/groups" replace>Dismiss</Link>
    </main>;
  }
  if (plan?.cancelled) return <main className="screen meal-room" data-cover={plan.cover}>
    {back}
    <Itinerary plan={plan} destination={plan.winner || plan.pin.name} venue={plan.winningPin?.venue ?? plan.pin.venue} />
    {plan.hosting ? <>
      <p className="meal-note">Cancelled on this device. Share with your guests and cancel any booking separately.</p>
      <ShareChange plan={plan} />
      <button className="btn" onClick={() => save({ ...plan, cancelled: false, table: undefined, reservation: undefined, schedule: (plan.schedule ?? 0) + 1 })}>Restore my plan</button>
    </> : <p className="meal-note">Saved from a cancellation link. Check with the host before going.</p>}
    {saveError && <p role="alert">Couldn’t restore the plan.</p>}
  </main>;
  if (load.state === 'error' && (!plan || reply)) {
    return (
      <main className="screen meal-room">
        {back}
        <div className="meal-retry">
        <p role="alert">{load.message}</p>
        <button
          type="button"
          className="btn small"
          onClick={() => {
            setLoad({ state: 'loading' });
            setAttempt((n) => n + 1);
          }}
        >
          Retry
        </button>
        </div>
      </main>
    );
  }

  if (load.state === 'gone' || ended || !ready || (past && !reply)) {
    const saved = details;
    return <main className="screen meal-room" data-cover={saved?.cover}>
      {saved ? <>
        {back}
        <Itinerary plan={saved} past={past} destination={saved.winner || saved.pin.name}
          venue={saved.winner ? saved.winningPin?.venue : !saved.cover ? saved.pin.venue : undefined} />
        {!past && <p className="meal-note">{load.state === 'error' ? 'Couldn’t refresh. ' : ''}Saved on this device.{!saved.hosting && ' Check for changes with ' + (saved.hostName ? '@' + saved.hostName : 'the host') + '.'}</p>}
        {!past && load.state === 'error' && <button className="btn" onClick={() => setAttempt(attempt + 1)}>Retry</button>}
        {saved.hosting && !past && <>
          <ShareChange plan={saved} />
          <button className="meal-more" aria-haspopup="dialog" onClick={() => edit(true)}>Edit meal</button>
          {editing && <Composer edit={saved} existing={id} initial={saved.pin} close={closeEditor} saved={update} />}
        </>}
        <Arrival name={saved.winner || saved.pin.name} plan={saved} save={save} />
        {!past && <SavedReplies user={user} id={saved.id} schedule={saved.schedule} onChange={saved.hosting ? refreshParty : undefined} />}
        {saved.hosting && Date.parse(saved.when) > now && <CancelMeal plan={saved} save={save} />}
      </> : <h1 className="display small">This group has ended</h1>}
      {!saved && <Link className="btn" to="/groups">Back to groups</Link>}
    </main>;
  }

  const isHost = group.host === session?.username;
  const direct = !decision && !!plan?.fixed && !!plan.pin.name;
  const destination = decision?.name || (direct && plan?.pin.name);
  const cards = cardsFrom(places, votes);
  const [first, second] = [...cards].sort((a, b) => b.votes - a.votes);
  const leader = first && first.votes > (second?.votes ?? 0) ? first : null;
  const catalogStart = cards.findIndex(c => !c.restaurantId);
  const myVote = cards.find(c => c.restaurantId ? c.restaurantId === votes.myVote : c.venueId === votes.myVoteVenueId);
  const showCounts = !!myVote || isHost;
  const sharedHere = share !== null && share.where === where;
  const pending = plan?.guests.filter(name => !group.members.includes(name));
  const pin = plan?.pin;
  const readyToPick = choosing && isHost;
  const chosen = readyToPick ? cards.find(c => cardKey(c) === finalist) : leader;
  const tied = !leader && first?.votes > 0;
  const savedPin = pin?.venue ? picks.saved?.find(r => r.venue_id === pin.venue)?._id : pin?.saved;
  const pinnedVote = (savedPin && picks.selectedRow === savedPin) || cards.some(c =>
    (savedPin && c.restaurantId === savedPin) || (pin?.venue && c.venueId === pin.venue));
  const votePin = !readyToPick && !pinnedVote && savedPin;
  const participated = votes.voted > 0 && votes.members > 1;
  const discover = '/groups/' + group.id + '/discover';
  const origin = { tab: state?.tab === 'feed' ? 'feed' : 'groups', returnBack: true, venue: pin?.venue };
  const invitation = isHost && <div className="meal-actions">
    <Invite compact key={plan?.revision} updated={!!updated} plan={plan} group={group} />
    {plan && <Calendar plan={plan} />}
  </div>;
  const venuePath = pin?.venue ? '/venue/' + encodeURIComponent(pin.venue) : undefined;
  const coverVenue = decision ? winningPin?.venue ?? decision.restaurantId ?? undefined : !plan?.cover ? pin?.venue : undefined;
  const roster = <div className="meal-guests">
    <Guestbook onChange={refreshParty} key={JSON.stringify([group.id, user, plan?.schedule, plan?.table])} group={group} user={user} seats={plan?.seats} solo={plan?.solo} schedule={plan?.schedule} pending={pending}
      title={plan && mealTitle(plan)} when={plan && whenLabel(plan.when)}
      cover={plan?.cover ?? defaultCover(id)} faces={<Faces names={group.members} />}>
      <Cover index={plan?.cover ?? defaultCover(id)} venue={coverVenue} dish={!decision ? pin?.dish : undefined} />
    </Guestbook>
    {!isHost && plan && !destination && <Calendar plan={plan} />}
  </div>;
  if (!plan && !decision && isHost && (reply || state?.reviewOnly)) {
    return <main className="screen meal-room" ref={room}>
      {back}
      <h1 className="display small">Guest replies</h1>
      <p className="meal-note">Meal details aren’t on this device. Check the time and place with your guest before recording a reply here.</p>
      {roster}
    </main>;
  }
  return (
    <main className="screen meal-room" ref={room} data-cover={plan?.cover ?? defaultCover(id)}>
      <header className="row">
        {back}
        {!decision && <span className="muted countdown"><i className="ph ph-clock" aria-hidden="true" /> {direct ? 'Link ends in' : 'Vote ends in'} {timeLeft(left)}</span>}
        {isHost && (!details || Date.parse(details.when) > now) &&
          <button className="meal-edit" aria-label={details ? 'Edit meal' : 'Set meal time'} aria-haspopup="dialog" onClick={() => edit(true)}>
            <i className="ph ph-pencil-simple" />{details ? 'Edit' : 'Set time'}</button>}
      </header>

      {editing && <Composer edit={details} existing={group.id} initial={details?.pin ?? { name: '' }} close={closeEditor} saved={update} />}
      {destination && details ? <Itinerary plan={details} destination={destination} venue={coverVenue} /> :
      <section className="meal-summary">
        <div className="meal-cover" key={decision?.mealId ?? 'active'}>
          <Cover index={plan?.cover ?? defaultCover(id)} venue={coverVenue} dish={decision ? undefined : pin?.dish} priority />
        </div>
        <div className="meal-heading">
          {destination && <div role="status" className="meal-choice"><span>{plan?.moved ? 'Moved to' : 'Meeting at'}</span><strong>{destination}</strong></div>}
          {plan ? <>
            <h1 className="display">{mealTitle(plan)}</h1>
            <time dateTime={plan.when}>{whenLabel(plan.when)}</time>
          </> : <TableHeading group={group} user={user} />}
        </div>
      </section>}
      {isHost && !destination && plan && Date.parse(plan.when) < Date.parse(group.expiresAt) &&
        <p className="meal-vote-deadline"><i className="ph ph-clock" aria-hidden="true" />{Date.parse(plan.when) <= now ?
          'Dinner has started. Choose a place now.' : 'Voting stays open past dinner. Pick a place before you meet.'}</p>}
      {state?.storageFailed && <p role="alert">Couldn’t save meal details on this device.</p>}
      {plan?.replyBy && <p className="meal-note">Replies requested by {slotLabel(plan.replyBy)}</p>}
      {plan?.note && <p className="meal-note">{plan.note}</p>}
      {plan?.moved && votes.decision && <p className="meal-note">Originally meeting at {votes.decision.name}. You saved a change of plan here.</p>}
      {destination && roster}
      {destination ? <>
        {isHost && !reply && <div className="meal-actions meal-send">
          {details && (!!details.revision || !!decision) && <ShareChange plan={details} />}
          {direct && <Invite compact key={plan?.revision} plan={plan} group={group} />}
        </div>}
        <Arrival name={destination} winningPin={winningPin} plan={details} save={save}
          alternatives={[...new Set(cards.map(c => c.name))]} companions={group.members.filter(n => n !== user)} />
        {decision && <>
          <button className="meal-more" aria-haspopup="dialog" onClick={() => showResults(true)}>Voting results</button>
          {results && <GroupSheet heading="Voting results" close={closeResults}>
            <div className="meal-scroll meal-tools">
              <h2>Decided</h2><p>{decision.name}</p>
              {myVote && <><h2>Your vote</h2><p>{myVote.name}</p></>}
              {cards.filter(c => c.votes).map(c => <p className="row" key={cardKey(c)}>
                <span>{c.name}</span><span>{c.votes} {c.votes === 1 ? 'vote' : 'votes'}</span>
              </p>)}
              {pick && <><h2>Group taste</h2><strong>{pick.cuisine}</strong>
                <p>{pick.why}{pick.midpoint && ' Fair midpoint: ' + pick.midpoint + '.'}</p></>}
            </div>
          </GroupSheet>}
        </>}
      </> : <>
        {pin?.name && !(participated && pinnedVote) && <div className="meal-pin">
          <i className="ph ph-map-pin" aria-hidden="true" />
          {venuePath ? <Link to={venuePath} state={{ returnBack: true, tab: state?.tab === 'feed' ? 'feed' : 'groups' }}>Suggested place: {pin.name} <i className="ph ph-caret-right" /></Link> :
            <span>Suggested place: {pin.name}</span>}
          {votePin && <button className="btn" disabled={busy || stale} aria-label={'Vote for ' + pin.name} onClick={() => castVote({ restaurantId: votePin })}>Vote</button>}
        </div>}
        {!participated && invitation}
      </>}

      {!destination && roster}
      {!destination && !readyToPick && <>
        <div className="meal-discovery" data-active={participated}>
          <Link className="meal-browse cr-press" to={discover} state={origin}>
            {participated ? <i className="ph ph-fork-knife" /> :
              <span className="meal-cover" aria-hidden="true"><Cover index={1} /><Photo id={pin?.venue || cards[0]?.venueId || cards[0]?.restaurantId} food /></span>}
            <span>Explore restaurants</span>
            <i className="ph ph-caret-right" aria-hidden="true" />
          </Link>
          <Shortlist picks={picks} to={discover + '?short=1'} state={origin} />
        </div>
      </>}

      {saveError && <p role="alert">Couldn’t save changes on this device.</p>}
      {stale && !destination && <div className="meal-retry"><p role="alert">Voting paused. Can’t refresh the group.</p>
        <button className="cr-btn" onClick={() => { setLoad({ state: 'loading' }); setAttempt(n => n + 1); }}>Retry</button></div>}
      {picks.error && !manualVote && !decision && <p role="alert" className="error">{picks.error.message}</p>}
      {actionError && !decision && <p role="alert" className="error">{actionError}</p>}
      {!destination && <>
        {cards.length > 0 && <>
          <div className="row meal-ballot">
            <h2 className="display small">{readyToPick ? 'Pick the winner' : 'Vote on a place'}</h2>
            {!readyToPick && <span className="meal-progress">{votes.voted} of {votes.members} voted</span>}
            {readyToPick ? <button className="btn link" disabled={busy} onClick={() => { setChoosing(false); choose(undefined); }}>
              Back to voting
            </button> : <button className="meal-rules" aria-label="How voting works" aria-haspopup="dialog" onClick={() => showRules(true)}>
              <i className="ph ph-info" aria-hidden="true" />
            </button>}
          </div>
          {rules && <GroupSheet heading="How voting works" close={closeRules}>
            <div className="meal-scroll meal-tools">
              <h2>One vote each</h2>
              <p>Tap another place to switch. Everyone sees the count. Only you see your vote.</p>
              <p>Branches with the same name in one area may share a vote.</p>
              <h2>Who decides?</h2>
              <p>The host chooses the restaurant. RSVP separately.</p>
            </div>
          </GroupSheet>}
          <ul className="cards">
            {cards.map((c, index) => {
              const mine = readyToPick ? finalist === cardKey(c) : myVote === c;
              const row = picks.saved?.find(r => r._id === (mine && !readyToPick && picks.selectedRow || c.restaurantId));
              const merged = mine && !readyToPick && picks.selectedRow && picks.selectedRow !== c.restaurantId;
              return <li key={cardKey(c)}>
                {index === catalogStart && <h3 className="display small">More {places?.catalog[0]?.cuisine ?? 'places'} nearby</h3>}
                <button className={mine ? 'vote chosen' : 'vote'} aria-pressed={mine} disabled={busy || stale}
                  onClick={() => readyToPick ? choose(cardKey(c)) : !mine && castVote(choiceOf(c))}>
                  <Photo id={c.venueId ?? c.restaurantId} size={48} food />
                  <span className="stack tight">
                    <strong>{c.name}</strong>
                    <span className="muted small">
                      {merged ? 'By name and area' : row && ambiguous(picks.saved!, row) ? <Branch place={row} /> : c.address || c.cuisine}
                      {c.minutes !== undefined && <span aria-label={c.minutes + ' min average trip'}><br />{c.minutes} min avg.</span>}
                    </span>
                  </span>
                  <span className="meal-vote-state">
                    {showCounts && <span className="meal-count" aria-label={c.votes + (c.votes === 1 ? ' vote' : ' votes')}>
                      {c.votes} {c.votes === 1 ? 'vote' : 'votes'}
                    </span>}
                    <i aria-hidden="true" className={mine ? 'ph-fill ph-check-circle' : 'meal-unselected'} />
                  </span>
                  {(c.rating != null || (c.savedBy ?? 0) > 1) && <span className="meal-history">
                    {c.rating != null && <span>Group rating {Number(c.rating.toFixed(1))}/10</span>}
                    {(c.savedBy ?? 0) > 1 && <span>Saved by {c.savedBy}</span>}
                  </span>}
                  {showCounts && c.votes > 0 && <span className="meal-tally" aria-hidden="true"
                    style={{ transform: 'scaleX(' + c.votes / Math.max(1, votes.members) + ')' }} />}
                </button>
              </li>;
            })}
          </ul>
          {!readyToPick && !stale && <UndoVote picks={picks} />}
          {isHost && <>
            {chosen && <button className="btn primary meal-lock" disabled={busy || stale} onClick={() => lockIn(choiceOf(chosen))}>
              <span>Lock it in</span><span>{chosen.name}</span>
            </button>}
            {!readyToPick && <button className={leader ? 'btn link meal-another' : 'btn'} disabled={busy} onClick={() => setChoosing(true)}>
              {leader ? 'Choose another winner' : tied ? 'Break the tie' : 'Pick the winner'}
            </button>}
          </>}
        </>}

        {!cards.length && places && <>
          <h2 className="display small">No saved places near the midpoint</h2>
          {places.radiusKm < 10 && <button className="btn primary" disabled={busy} onClick={widen}>Search within 10 km</button>}
        </>}
        {!readyToPick && <>
          {participated && invitation}
          <button className="meal-more" disabled={stale} aria-haspopup="dialog" onClick={() => showSaved(true)}>
            <i className="ph ph-bookmark-simple" />Vote from Lists
          </button>
          {manualVote && <GroupSheet heading="Vote from Lists" close={closeSaved} busy={busy}>
            <div className="meal-scroll meal-tools">
            {picks.error && <p role="alert">{picks.error.message}</p>}
            {stale ? <p role="status">Voting paused</p> : picks.failed ? <button className="btn" onClick={picks.retry}>Retry Lists</button> :
            !picks.saved ? <p role="status">Loading places…</p> : picks.saved.length ? <div className="meal-choices">
            {picks.saved.map(r => <button key={r._id} disabled={busy} onClick={async () => { if (await picks.cast({ restaurantId: r._id })) history.back(); }}>
              <Photo id={r.venue_id} size={44} /><span>{r.name}{ambiguous(picks.saved!, r) && <small><Branch place={r} /></small>}</span>
            </button>)}</div> :
            <Link className="btn primary" to={'/groups/' + id + '/discover'} state={{ returnBack: true }}>Find a place</Link>}
            </div>
          </GroupSheet>}
          {pick && <section className="meal-preference">
            <h2>Group taste</h2>
            <strong>{pick.cuisine}</strong>
            <p>{pick.why}{pick.midpoint && ' Fair midpoint: ' + pick.midpoint + '.'}</p>
            {places && catalogStart === -1 && !places.suggestions.some(s => s.cuisine === pick.cuisine) &&
              <p>None of your saved places match.</p>}
          </section>}
          <section className="meal-location-tools" aria-label="Your location">
            {!cards.length && !places && <h2 className="display small">Find a meeting point</h2>}
            <button className="meal-more" disabled={wantShare && status !== 'needs-pick'} onClick={() => {
              setManual(false);
              setWantShare(true);
              setShare(null);
              position.locate();
            }}>
              <i className="ph ph-navigation-arrow" aria-hidden="true" />
              {wantShare && status !== 'needs-pick' ? 'Sharing…' : 'Share my location'}
            </button>
            {!manual && !wantShare && <button className="meal-more" onClick={() => setManual(true)}><i className="ph ph-map-pin" />Choose a neighborhood</button>}
            {manual && !wantShare && <NeighborhoodPicker label="Share a neighborhood" onPick={n => {
              setWantShare(true);
              setManual(false);
              position.pick(n);
            }} />}
            {wantShare && status === 'locating' && position.slow && <p role="status">Still finding you…</p>}
            {wantShare && status === 'needs-pick' && <>
              <p className="muted small">{enableHint(position.problem)}</p>
              <NeighborhoodPicker onPick={position.pick} label="Or choose your neighborhood" />
            </>}
            {sharedHere && share.ok && <p role="status" className="muted small">Location shared{position.label ? ': ' + position.label : ''}</p>}
            {sharedHere && !share.ok && <p role="alert" className="error">{share.message}</p>}
          </section>
        </>}
      </>}
      {isHost && details && Date.parse(details.when) > now && <CancelMeal plan={details} save={save} />}

      {!decision && !isHost && <>
          <button className="btn link" ref={leaveTrigger} aria-haspopup="dialog" disabled={busy} onClick={() => leavePrompt.current?.showModal()}>Leave group</button>
          <dialog ref={leavePrompt} className="venue-panel" aria-labelledby="leave-title" closedby={busy ? 'none' : 'any'}
            onCancel={event => { event.preventDefault(); if (!busy) dismissPanel(event.currentTarget); }}
            onClick={event => { if (!busy && event.target === event.currentTarget) dismissPanel(event.currentTarget); }}
            onClose={() => leaveTrigger.current?.focus({ preventScroll: true })}>
            <h2 className="cr-t-headline" id="leave-title">Leave this meal?</h2>
            <div className="cr-col">
              <button className="cr-btn" disabled={busy} onClick={() => dismissPanel(leavePrompt.current)}>Stay</button>
              <button className="cr-btn cr-btn--danger" disabled={busy} onClick={leave}>{busy ? 'Leaving…' : 'Leave'}</button>
            </div>
          </dialog>
      </>}
    </main>
  );
}
