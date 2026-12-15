import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ApiError } from '../api/client';
import {
  decide, listRestaurants, getGroup, getPick, getSuggestions, getVotes, leaveGroup, shareLocation, vote,
  type Group, type GroupPick, type LatLon, type Meal, type Suggestions, type Votes,
} from '../api/endpoints';
import { useAuth } from '../auth/useAuth';
import { NeighborhoodPicker } from '../location/NeighborhoodPicker';
import { enableHint, usePosition } from '../location/usePosition';
import { msLeft, timeLeft } from './groupTime';
import { Invite } from './Groups';
import { Arrival, Calendar, Cover, Faces, defaultCover, forget, mealTitle, plans, remember, whenLabel } from './GroupPlan';
import { Load } from '../scooch/live/Load';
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
  restaurantId: string;
  name: string;
  cuisine?: string | null;
  minutes?: number;
  votes: number;
}

const isGone = (err: unknown) => err instanceof ApiError && err.status === 404;
const messageOf = (err: unknown, fallback: string) => (err instanceof Error && err.message ? err.message : fallback);

/** Suggestions as vote cards, plus a plain card for any voted place that isn't among them. */
function cardsFrom(places: Suggestions | null, votes: Votes): Card[] {
  const count = new Map(votes.tally.map((t) => [t.restaurantId, t.votes]));
  const suggested = (places?.suggestions ?? []).map(
    (s): Card => ({
      restaurantId: s.restaurantId,
      name: s.name,
      cuisine: s.cuisine, minutes: Math.round(s.estTripMin),
      votes: count.get(s.restaurantId) ?? 0,
    }),
  );
  const shown = new Set(suggested.map((c) => c.restaurantId));
  const extra = votes.tally
    .filter((t) => !shown.has(t.restaurantId))
    .map((t): Card => ({ restaurantId: t.restaurantId, name: t.name, votes: t.votes }));
  return [...suggested, ...extra];
}

/** /groups/:id — members, countdown, location, the pick, and voting on a place. */
export function GroupDetail() {
  const navigate = useNavigate();
  const { id = '' } = useParams();
  const { session } = useAuth();
  const { state } = useLocation();
  const user = session!.username;
  const plan = useMemo(() => plans(user).find(p => p.id === id), [user, id]);
  const [manualVote, showSaved] = useState(false);
  const room = useRef<HTMLElement>(null);
  const [load, setLoad] = useState<Load>({ state: 'loading' });
  const [attempt, setAttempt] = useState(0);
  const [group, setGroup] = useState<Group | null>(null);
  const [places, setPlaces] = useState<Suggestions | null>(null);
  const [pick, setPick] = useState<GroupPick | null>(null);
  const [votes, setVotes] = useState<Votes | null>(null);
  const [now, setNow] = useState(0);
  const [busy, setBusy] = useState(false);
  const [choosing, setChoosing] = useState(false);
  const [notice, setNotice] = useState('');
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

  // Everything at once on open (and on Retry).
  useEffect(() => {
    let live = true;
    Promise.all([getGroup(id), getSuggestions(id), getPick(id), getVotes(id)])
      .then(([g, s, p, v]) => {
        if (!live) return;
        setGroup(g);
        setPlaces(s);
        setPick(p);
        setVotes(v);
        setNow(Date.now());
        setLoad({ state: 'ready' });
      })
      .catch((err: unknown) => {
        if (!live) return;
        setLoad(isGone(err) ? { state: 'gone' } : { state: 'error', message: messageOf(err, 'Could not load the group') });
      });
    return () => {
      live = false;
    };
  }, [id, attempt]);

  const ready = load.state === 'ready' && group !== null && votes !== null;
  const left = ready ? msLeft(group.expiresAt, now) : 1;
  const ended = ready && left <= 0;
  const decision: Meal | null = votes?.decision ?? null;
  const open = ready && !ended && decision === null;

  useEffect(() => {
    if (!decision) return;
    room.current?.scrollTo?.(0, 0);
    if (plan) remember(user, { ...plan, winner: decision.name });
  }, [decision, plan, user]);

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
    if (!open) return;
    let live = true;
    const timer = setInterval(() => {
      getVotes(id)
        .then(async v => {
          if (!live) return;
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
        .catch((err: unknown) => live && isGone(err) && setLoad({ state: 'gone' }));
    }, POLL_MS);
    return () => {
      live = false;
      clearInterval(timer);
    };
  }, [id, open, group?.members.length, places?.suggestions.length, places?.radiusKm]);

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

  async function castVote(restaurantId: string) {
    setBusy(true);
    setActionError('');
    try {
      await vote(id, restaurantId);
      showSaved(false);
    } catch (err) {
      // 409: decided meanwhile; the refresh below shows the decision.
      if (!(err instanceof ApiError && err.status === 409)) fail(err, 'Could not save your vote');
    }
    await refreshVotes();
    setBusy(false);
  }

  async function leave() {
    setBusy(true);
    try {
      await leaveGroup(id);
      forget(user, id);
      if (mounted.current) navigate('/groups', { replace: true });
    } catch (err) {
      fail(err, 'Could not leave this group');
      setBusy(false);
    }
  }

  async function lockIn(restaurantId?: string) {
    setBusy(true);
    setActionError('');
    setNotice('');
    try {
      const meal = await decide(id, restaurantId);
      setVotes((v) => v && { ...v, decision: meal });
      setChoosing(false);
    } catch (err) {
      if (err instanceof ApiError && err.status === 409 && restaurantId === undefined) {
        setChoosing(true);
        setNotice('It’s a tie. You pick.');
      } else {
        fail(err, 'Could not lock it in');
        await refreshVotes();
      }
    } finally {
      setBusy(false);
    }
  }

  if (load.state === 'loading') {
    return <main className="screen"><p className="muted">Loading the group…</p></main>;
  }

  if (load.state === 'error') {
    return (
      <main className="screen">
        <p role="alert" className="error">{load.message}</p>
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
      </main>
    );
  }

  if (load.state === 'gone' || ended || !ready) {
    const saved = plan && decision ? { ...plan, winner: decision.name } : plan;
    return <main className="screen meal-room" data-cover={saved?.cover}>
      {saved ? <>
        <div className="meal-cover"><Cover index={saved.cover} /></div>
        <h1 className="display">{mealTitle(saved)}</h1>
        <time dateTime={saved.when}>{whenLabel(saved.when)}</time>
        {saved.winner && <strong>{saved.winner}</strong>}
        <Arrival name={saved.winner || saved.pin.name} plan={saved} />
        <p className="muted">Voting has ended</p>
      </> : <h1 className="display small">This group has ended</h1>}
      <Link className="btn" to="/groups">Back to groups</Link>
    </main>;
  }

  const isHost = group.host === session?.username;
  const cards = cardsFrom(places, votes);
  const title = plan ? mealTitle(plan, decision?.name) : (isHost ? 'Your group' : group.host + '’s group');
  const leader = votes.tally[0] && votes.tally[0].votes > (votes.tally[1]?.votes ?? 0) ? votes.tally[0] : null;
  const sharedHere = share !== null && share.where === where;
  const pending = plan?.guests.filter(name => !group.members.includes(name));
  const pin = plan?.pin;
  const readyToPick = choosing && isHost;
  const embeddedPin = pin && title === 'Meal at ' + pin.name;
  const canVotePin = !decision && pin?.saved && !cards.some(c => c.restaurantId === pin.saved);
  const venuePath = pin?.venue ? '/venue/' + encodeURIComponent(pin.venue) : undefined;
  return (
    <main className="screen meal-room" ref={room} data-cover={plan?.cover ?? defaultCover(id)}>
      <header className="row">
        <Link to="/groups" className="meal-back"><i className="ph-bold ph-caret-left" aria-hidden="true" />Meals</Link>
        {!decision && <span className="muted countdown"><i className="ph ph-clock" aria-hidden="true" /> Vote ends in {timeLeft(left)}</span>}
      </header>

      <div className="meal-cover" key={decision?.mealId ?? 'active'}>
        <Cover index={plan?.cover ?? defaultCover(id)} venue={decision?.restaurantId ?? (!plan?.cover ? pin?.venue : undefined)} />
        {decision && <div role="status"><span>The group picked</span><strong>{decision.name}</strong></div>}
      </div>
      <section className="meal-heading stack tight">
        <h1 className="display">{!decision && embeddedPin && venuePath ?
          <Link to={venuePath}>{title} <i className="ph ph-caret-right" aria-hidden="true" /></Link> : title}</h1>
        {plan && !decision && !isHost && <Calendar plan={plan} />}
        {!plan && <span className="muted small">Table {id.slice(-5).toUpperCase()}</span>}
        {plan && <time dateTime={plan.when}>{whenLabel(plan.when)}</time>}
        {state?.storageFailed && <p role="alert">Couldn’t save meal details on this device.</p>}
      </section>

      {decision ? <Arrival name={decision.name} plan={plan && { ...plan, winner: decision.name }} /> : <>
        {isHost && <div className="meal-actions">
          <Invite compact plan={plan} group={group} />
          {plan && <Calendar plan={plan} />}
        </div>}
        {pin?.name && !embeddedPin && <div className="meal-pin">
          <i className="ph ph-map-pin" aria-hidden="true" />
          {venuePath ? <Link to={venuePath}>{pin.name}</Link> : <strong>{pin.name}</strong>}
        </div>}
        {canVotePin && <button className="btn" disabled={busy} onClick={() => castVote(pin.saved!)}>Vote for {pin.name}</button>}
      </>}

      <details className="meal-people">
        <summary><Faces names={group.members} /><span>{isHost ? 'You’re hosting' : 'Hosted by @' + group.host}</span>
          <i className="ph ph-caret-down" aria-hidden="true" /></summary>
        <strong>Joined</strong><p>{group.members.join(', ')}</p>
      </details>
      {!!pending?.length && !decision && <p className="meal-pending">To invite · {pending.map(n => '@' + n).join(', ')}</p>}

      {actionError && <p role="alert" className="error">{actionError}</p>}
      {!decision && <>
        {cards.length > 0 && <>
          <div className="row">
            <h2 className="display small">{readyToPick ? 'Pick the winner' : 'Vote on a place'}</h2>
            <details className="meal-rules">
              <summary aria-label="How voting works"><i className="ph ph-info" aria-hidden="true" /></summary>
              <div><strong>How voting works</strong>
                <p>Tap a place to vote. Tap another to switch. The host picks the winner.</p>
                {pick && <><strong>{pick.cuisine}</strong><p>{pick.why}{pick.midpoint && ' Fair midpoint: ' + pick.midpoint + '.'}</p></>}
              </div>
            </details>
          </div>
          {notice && <p role="status">{notice}</p>}
          <ul className="cards">
            {cards.map(c => {
              const mine = votes.myVote === c.restaurantId;
              return <li key={c.restaurantId}>
                <button className={mine ? 'vote chosen' : 'vote'} aria-pressed={mine} disabled={busy}
                  onClick={() => readyToPick ? lockIn(c.restaurantId) : castVote(c.restaurantId)}>
                  <Photo id={c.restaurantId} size={52} food />
                  <span className="stack tight">
                    <strong>{c.name}</strong>
                    <span className="muted small">
                      {c.cuisine}
                      {c.minutes !== undefined && <span aria-label={c.minutes + ' min average trip'}>{c.cuisine && ' · '}{c.minutes} min</span>}
                      {(votes.myVote || isHost) && <span aria-label={c.votes + (c.votes === 1 ? ' vote' : ' votes')}>
                        {(c.cuisine || c.minutes !== undefined) && ' · '}{c.votes} {c.votes === 1 ? 'vote' : 'votes'}
                      </span>}
                    </span>
                  </span>
                  {readyToPick ? <b>Lock in</b> : <i aria-hidden="true" className={mine ? 'ph-fill ph-check-circle' : 'meal-unselected'} />}
                </button>
              </li>;
            })}
          </ul>
          {isHost && (readyToPick ?
            <button className="btn link" onClick={() => { setChoosing(false); setNotice(''); }}>Back to voting</button>
            : leader ? <button className="btn primary" disabled={busy} onClick={() => lockIn()}>
              <span>Lock it in</span><span className="cr-ellipsis">{leader.name}</span>
            </button> : <button className="btn" disabled={busy} onClick={() => setChoosing(true)}>Pick the winner</button>)}
        </>}

        {!cards.length && places && <>
          <h2 className="display small">No saved places near the midpoint</h2>
          {places.radiusKm < 10 && <button className="btn primary" disabled={busy} onClick={widen}>Search within 10 km</button>}
        </>}
        {!readyToPick && <>
          <section className="stack" aria-label="Your location">
            {!cards.length && !places && <h2 className="display small">Find a meeting point</h2>}
            <button className="btn" disabled={wantShare && status !== 'needs-pick'} onClick={() => {
              setManual(false);
              setWantShare(true);
              setShare(null);
              position.locate();
            }}>
              <i className="ph ph-navigation-arrow" aria-hidden="true" />
              {wantShare && status !== 'needs-pick' ? 'Sharing…' : 'Share my location'}
            </button>
            {!manual && !wantShare && <button className="btn link" onClick={() => setManual(true)}>Choose a neighborhood</button>}
            {manual && !wantShare && <NeighborhoodPicker label="Share a neighborhood" onPick={n => {
              setWantShare(true);
              setManual(false);
              position.pick(n);
            }} />}
            {wantShare && status === 'needs-pick' && <>
              <p className="muted small">{enableHint(position.problem)}</p>
              <NeighborhoodPicker onPick={position.pick} label="Or choose your neighborhood" />
            </>}
            {sharedHere && share.ok && <p role="status" className="muted small">Location shared{position.label ? ': ' + position.label : ''}</p>}
            {sharedHere && !share.ok && <p role="alert" className="error">{share.message}</p>}
          </section>
          <button className="btn" aria-expanded={manualVote} onClick={() => showSaved(!manualVote)}>Vote from Lists</button>
          {manualVote && <Load read={listRestaurants}>{rows => rows.length ? rows.map(r =>
            <button className="btn" disabled={busy} key={r._id} onClick={() => castVote(r._id)}>{r.name}</button>) :
            <Link className="btn primary" to="/search">Find a place</Link>}</Load>}
        </>}
        {!isHost && <button className="btn link" disabled={busy} onClick={leave}>Leave group</button>}
      </>}
    </main>
  );
}
