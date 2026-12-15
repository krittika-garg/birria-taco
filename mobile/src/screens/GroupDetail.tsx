import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ApiError } from '../api/client';
import {
  decide, getGroup, getPick, getSuggestions, getVotes, leaveGroup, shareLocation, vote,
  type Group, type GroupPick, type LatLon, type Meal, type Suggestions, type Votes,
} from '../api/endpoints';
import { useAuth } from '../auth/useAuth';
import { NeighborhoodPicker } from '../location/NeighborhoodPicker';
import { enableHint, usePosition } from '../location/usePosition';
import { msLeft, timeLeft } from './groupTime';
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
  /** "Group score X · N min avg trip", or null for a voted place that isn't a suggestion. */
  meta: string | null;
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
      meta: `Group score ${s.groupScore.toFixed(1)} · ${Math.round(s.estTripMin)} min avg trip`,
      votes: count.get(s.restaurantId) ?? 0,
    }),
  );
  const shown = new Set(suggested.map((c) => c.restaurantId));
  const extra = votes.tally
    .filter((t) => !shown.has(t.restaurantId))
    .map((t): Card => ({ restaurantId: t.restaurantId, name: t.name, meta: null, votes: t.votes }));
  return [...suggested, ...extra];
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

  // Only the tally refreshes, while voting is open.
  useEffect(() => {
    if (!open) return;
    let live = true;
    const timer = setInterval(() => {
      getVotes(id)
        .then((v) => live && setVotes(v))
        .catch((err: unknown) => live && isGone(err) && setLoad({ state: 'gone' }));
    }, POLL_MS);
    return () => {
      live = false;
      clearInterval(timer);
    };
  }, [id, open]);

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

  async function castVote(restaurantId: string) {
    setBusy(true);
    setActionError('');
    try {
      await vote(id, restaurantId);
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
  const total = Math.max(1, votes.tally.reduce((sum, t) => sum + t.votes, 0));
  const leader = votes.tally[0] && votes.tally[0].votes > 0 ? votes.tally[0] : null;
  const sharedHere = share !== null && share.where === where;

  return (
    <main className="screen">
      <span className="eyebrow countdown" aria-live="polite">Group · ends in {timeLeft(left)}</span>
      <h1 className="display">{isHost ? 'Your group' : `${group.host}’s group`}</h1>

      <section className="stack tight" aria-label="Members">
        <span className="row start">
          <span className="avatars" aria-hidden="true">
            {group.members.map((m, i) => (
              <span key={m} className={`avatar c${i % 4}`}>{m.charAt(0).toUpperCase()}</span>
            ))}
          </span>
          <span className="muted">
            {group.members.length} {group.members.length === 1 ? 'member' : 'members'} · {votes.voted} voted
          </span>
        </span>
        <span className="muted small">{group.members.join(', ')}</span>
      </section>

      {decision && (
        <div className="banner tall" role="status">
          <span className="eyebrow light">Voting is closed</span>
          <strong className="display small">Decided: {decision.name}</strong>
        </div>
      )}

      {!decision && (
        <section className="stack" aria-label="Your location">
          <button
            type="button"
            className="btn"
            disabled={wantShare && status !== 'needs-pick'}
            onClick={() => {
              setWantShare(true);
              setShare(null);
              position.locate();
            }}
          >
            {wantShare && status !== 'needs-pick' ? 'Sharing…' : 'Share my location'}
          </button>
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

      {pick ? (
        <div className="banner tall">
          <span className="eyebrow light">Best for everyone</span>
          <strong className="display small">{pick.cuisine}</strong>
          <span>
            {pick.why}
            {pick.midpoint !== null && ` Fair midpoint: ${pick.midpoint}.`}
          </span>
        </div>
      ) : (
        <p className="muted">Not enough taste info for a pick yet</p>
      )}

      <h2 className="display small">{decision ? 'The places' : 'Vote on a place'}</h2>
      {places === null && <p className="muted">No one has shared a location yet</p>}
      {places !== null && places.suggestions.length === 0 && (
        <p className="muted">No saved places near the midpoint</p>
      )}

      {choosing && !decision && (
        <p role="status" className="muted">{notice || 'Tap a place to lock it in'}</p>
      )}
      {actionError && <p role="alert" className="error">{actionError}</p>}

      {cards.length > 0 && (
        <ul className="cards">
          {cards.map((c) => {
            const mine = votes.myVote === c.restaurantId;
            const chosen = decision?.restaurantId === c.restaurantId;
            return (
              <li key={c.restaurantId}>
                <button
                  type="button"
                  className={mine || chosen ? 'card vote chosen' : 'card vote'}
                  aria-pressed={mine}
                  disabled={busy || decision !== null}
                  onClick={() => (choosing && isHost ? lockIn(c.restaurantId) : castVote(c.restaurantId))}
                >
                  <span className="row">
                    <span className="stack tight">
                      <span className="card-title">{c.name}</span>
                      {c.meta && <span className="muted small">{c.meta}</span>}
                    </span>
                    <span className="score" aria-label={`${c.votes} ${c.votes === 1 ? 'vote' : 'votes'}`}>
                      {c.votes}
                    </span>
                  </span>
                  <span className="bar"><span style={{ width: `${(c.votes / total) * 100}%` }} /></span>
                  {choosing && isHost && !decision && <span className="pill">Lock in</span>}
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {isHost && !decision && !choosing && (
        leader ? (
          <button type="button" className="btn primary" disabled={busy} onClick={() => lockIn()}>
            Lock it in: {leader.name}
          </button>
        ) : (
          cards.length > 0 && (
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
      {!isHost && !decision && (
        <button className="btn link" disabled={busy} onClick={leave}>Leave group</button>
      )}
    </main>
  );
}
