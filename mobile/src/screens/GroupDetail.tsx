import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ApiError } from '../api/client';
import {
  decide, getGroup, getPick, getSuggestions, getVotes, leaveGroup, shareLocation, vote,
  type Group, type GroupPick, type LatLon, type Meal, type PlaceChoice, type Suggestions, type Votes,
} from '../api/endpoints';
import { useAuth } from '../auth/useAuth';
import { NeighborhoodPicker } from '../location/NeighborhoodPicker';
import { enableHint, usePosition } from '../location/usePosition';
import { msLeft, timeLeft } from './groupTime';
import { Invite } from './Groups';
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
  /** Null for a catalog place no member saved. */
  restaurantId: string | null;
  /** The catalog venue, when known; never null along with restaurantId. */
  venueId: string | null;
  name: string;
  /** "Group score X, N min avg trip" or the like, or null for a voted place that isn't a suggestion. */
  meta: string | null;
  votes: number;
}

const isGone = (err: unknown) => err instanceof ApiError && err.status === 404;
const messageOf = (err: unknown, fallback: string) => (err instanceof Error && err.message ? err.message : fallback);

const trip = (minutes: number) => `${Math.round(minutes)} min avg trip`;

/** Suggestions as vote cards, plus a plain card for any voted place that isn't among them. */
function cardsFrom(places: Suggestions | null, votes: Votes): Card[] {
  const rows = new Map(votes.tally.map((t) => [t.restaurantId, t]));
  const suggested = (places?.suggestions ?? []).map(
    (s): Card => ({
      restaurantId: s.restaurantId,
      venueId: rows.get(s.restaurantId)?.venueId ?? null,
      name: s.name,
      meta: `Group score ${s.groupScore.toFixed(1)}, ${trip(s.estTripMin)}`,
      votes: rows.get(s.restaurantId)?.votes ?? 0,
    }),
  );
  const shown = new Set(suggested.map((c) => c.restaurantId));
  const extra = votes.tally
    .filter((t) => !shown.has(t.restaurantId))
    .map((t): Card => ({ ...t, meta: null }));
  return [...suggested, ...extra];
}

/** The same for catalog places. One a member has saved since is in the tally, so it has a card already. */
function catalogCardsFrom(places: Suggestions | null, votes: Votes): Card[] {
  const count = new Map(votes.catalogTally.map((t) => [t.venueId, t.votes]));
  const saved = new Set(votes.tally.map((t) => t.venueId));
  const suggested = (places?.catalog ?? [])
    .filter((s) => !saved.has(s.venueId))
    .map((s): Card => ({
      restaurantId: null,
      venueId: s.venueId,
      name: s.name,
      meta: [s.address, trip(s.estTripMin)].filter(Boolean).join(', '),
      votes: count.get(s.venueId) ?? 0,
    }));
  const shown = new Set(suggested.map((c) => c.venueId));
  const extra = votes.catalogTally
    .filter((t) => !shown.has(t.venueId))
    .map((t): Card => ({ ...t, restaurantId: null, meta: null }));
  return [...suggested, ...extra];
}

const choiceOf = (card: Card): PlaceChoice =>
  card.restaurantId !== null ? { restaurantId: card.restaurantId } : { venueId: card.venueId! };

/** The place with the most votes of either kind, or null for a tie or no votes. */
function leaderOf(votes: Votes) {
  const [first, second] = [...votes.tally, ...votes.catalogTally].sort((a, b) => b.votes - a.votes);
  if (!first || first.votes === 0 || second?.votes === first.votes) return null;
  return {
    name: first.name,
    // The API picks a saved leader itself and settles ties, but it only
    // takes a catalog place by its id.
    choice: 'restaurantId' in first ? undefined : { venueId: first.venueId },
  };
}

/** /groups/:id — members, countdown, location, the pick, and voting on a place. */
export function GroupDetail() {
  const navigate = useNavigate();
  const { id = '' } = useParams();
  const { session } = useAuth();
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
            const next = await getSuggestions(id);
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
  }, [id, open, group?.members.length, places?.suggestions.length]);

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

  async function castVote(choice: PlaceChoice) {
    setBusy(true);
    setActionError('');
    try {
      await vote(id, choice);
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
      if (mounted.current) navigate('/groups', { replace: true });
    } catch (err) {
      fail(err, 'Could not leave this group');
      setBusy(false);
    }
  }

  async function lockIn(choice?: PlaceChoice) {
    setBusy(true);
    setActionError('');
    setNotice('');
    try {
      const meal = await decide(id, choice);
      setVotes((v) => v && { ...v, decision: meal });
      setChoosing(false);
    } catch (err) {
      if (err instanceof ApiError && err.status === 409 && choice === undefined) {
        setChoosing(true);
        setNotice('No clear leader yet. Tap a place to lock it in.');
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
    return (
      <main className="screen">
        <div className="empty">
          <h1 className="display small">This group has ended</h1>
          <Link className="btn" to="/groups">Back to groups</Link>
        </div>
      </main>
    );
  }

  const isHost = group.host === session?.username;
  const cards = cardsFrom(places, votes);
  const catalogCards = catalogCardsFrom(places, votes);
  const hasPlaces = cards.length + catalogCards.length > 0;
  const total = Math.max(1, [...votes.tally, ...votes.catalogTally].reduce((sum, t) => sum + t.votes, 0));
  const leader = leaderOf(votes);
  const sharedHere = share !== null && share.where === where;
  const noMatch =
    pick !== null && places !== null && catalogCards.length === 0 &&
    !places.suggestions.some((s) => s.cuisine === pick.cuisine);
  const pickText = pick && (
    <>
      {pick.why}
      {pick.midpoint !== null && ` Fair midpoint: ${pick.midpoint}.`}
    </>
  );

  const voteCard = (c: Card) => {
    const mine = c.restaurantId !== null ? votes.myVote === c.restaurantId : votes.myVoteVenueId === c.venueId;
    const decided =
      decision !== null &&
      (decision.restaurantId !== null ? decision.restaurantId === c.restaurantId : decision.venueId === c.venueId);
    return (
      <li key={c.restaurantId ?? c.venueId}>
        <button
          type="button"
          className={`card vote${mine ? ' mine' : ''}${decided ? ' decided' : ''}`}
          aria-pressed={mine}
          disabled={busy || decision !== null}
          onClick={() => (choosing && isHost ? lockIn(choiceOf(c)) : castVote(choiceOf(c)))}
        >
          <span className="row">
            <span className="stack tight">
              <span className="card-title">{c.name}</span>
              {c.meta && <span className="muted small">{c.meta}</span>}
            </span>
            {(decision ? decided : mine) && <i className="ph-fill ph-check-circle" aria-hidden="true" />}
            <span className="score" aria-label={`${c.votes} ${c.votes === 1 ? 'vote' : 'votes'}`}>
              {c.votes}
            </span>
          </span>
          <span aria-hidden="true" className="bar"><span style={{ width: `${(c.votes / total) * 100}%` }} /></span>
          {decided && <span className="pill decided">Decided</span>}
          {mine && <span className="muted small">Your vote</span>}
          {choosing && isHost && !decision && <strong>Lock in</strong>}
        </button>
      </li>
    );
  };

  const options = <>
      {!decision && (
        <section className="stack" aria-label="Your location">
          {!hasPlaces && places === null && <>
            <h2 className="display small">Find a meeting point</h2>
            <p className="muted">Share a starting point to find saved places between you.</p>
          </>}
          <button
            type="button"
            className="btn"
            disabled={wantShare && status !== 'needs-pick'}
            onClick={() => {
              setManual(false);
              setWantShare(true);
              setShare(null);
              position.locate();
            }}
          >
            <i className="ph ph-navigation-arrow" aria-hidden="true" />
            {wantShare && status !== 'needs-pick' ? 'Sharing…' : 'Share my location'}
          </button>
          {!manual && !wantShare && !sharedHere &&
            <button className="btn link" onClick={() => setManual(true)}>Choose a neighborhood</button>}
          {manual && !wantShare && <NeighborhoodPicker label="Share a neighborhood" onPick={n => {
            setWantShare(true);
            setManual(false);
            position.pick(n);
          }} />}
          {wantShare && status === 'locating' && position.slow && (
            <p role="status" className="muted small">Still finding you…</p>
          )}
          {wantShare && status === 'needs-pick' && (
            <>
              <p className="muted small">{enableHint(position.problem)}</p>
              <NeighborhoodPicker onPick={position.pick} label="Or choose your neighborhood" />
            </>
          )}
          {sharedHere && share.ok && (
            <p role="status" className="muted small">
              Location shared{position.label ? `: ${position.label}` : ''}
            </p>
          )}
          {sharedHere && !share.ok && <p role="alert" className="error">{share.message}</p>}
        </section>
      )}

      {pick && decision ? (
        <details className="card pick-closed">
          <summary>Best for everyone: {pick.cuisine}</summary>
          <p className="muted small">{pickText}</p>
        </details>
      ) : pick && (
        <div className="meal-pick">
          <strong className="display small">{pick.cuisine}</strong>
          <span>{pickText}</span>
          {noMatch && <span>None of your saved places match.</span>}
        </div>
      )}

  </>;

  return (
    <main className="screen meal-room">
      <header className="row">
        <Link to="/groups" className="meal-back"><i className="ph-bold ph-caret-left" aria-hidden="true" />Meals</Link>
        <span className="muted countdown">Group ends in {timeLeft(left)}</span>
      </header>
      <section className="stack tight" aria-label="Members">
        <h1 className="display">{isHost ? 'Your group' : `${group.host}’s group`}</h1>
        <div className="row start">
          <span className="cr-pile" aria-hidden="true">
            {group.members.slice(0, 4).map(m => <span key={m} className="cr-avatar cr-avatar--md">{m.charAt(0).toUpperCase()}</span>)}
          </span>
          <span className="muted">{group.members.join(', ')}</span>
        </div>
      </section>
      {!decision && isHost && <Invite compact group={group} />}

      {decision && (
        <div className="banner tall" role="status">
          <span className="eyebrow light">Voting is closed</span>
          <strong className="display small">Decided: {decision.name}</strong>
        </div>
      )}

      {!hasPlaces && options}
      {places && !hasPlaces && !decision && <section className="stack">
        <h2 className="display small">No saved places near the midpoint</h2>
        <Link className="btn primary" to="/list">Open my lists</Link>
      </section>}
      {hasPlaces && <div className="row">
        <h2 className="display small">{decision ? 'The places' : 'Vote on a place'}</h2>
        <span className="muted">{votes.voted} of {votes.members} voted</span>
      </div>}

      {choosing && !decision && (
        <p role="status" className="muted">{notice || 'Tap a place to lock it in'}</p>
      )}
      {actionError && <p role="alert" className="error">{actionError}</p>}

      {cards.length > 0 && <ul className="cards">{cards.map(voteCard)}</ul>}

      {catalogCards.length > 0 && (
        <>
          <h2 className="display small">More {places?.catalog[0]?.cuisine ?? 'places'} nearby</h2>
          <p className="muted small">Nobody in the group has saved these yet.</p>
          <ul className="cards">{catalogCards.map(voteCard)}</ul>
        </>
      )}

      {isHost && !decision && !choosing && (
        leader ? (
          <button type="button" className="btn primary" disabled={busy} onClick={() => lockIn(leader.choice)}>
            Lock it in: {leader.name}
          </button>
        ) : (
          hasPlaces && (
            <button type="button" className="btn" disabled={busy} onClick={() => setChoosing(true)}>
              Tap a place to lock it in
            </button>
          )
        )
      )}
      {isHost && !decision && choosing && (
        <button
          type="button"
          className="btn link"
          onClick={() => {
            setChoosing(false);
            setNotice('');
          }}
        >
          Back to voting
        </button>
      )}
      {hasPlaces && options}
      {!isHost && !decision && (
        <button className="btn link" disabled={busy} onClick={leave}>Leave group</button>
      )}
    </main>
  );
}
