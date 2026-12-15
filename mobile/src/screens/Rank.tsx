import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { RankSheet } from '../scooch/live/RankSheet';
import { ApiError } from '../api/client';
import {
  answerRanking, getRankings, listRestaurants, startRanking,
  type Answer, type Bucket, type RankStep, type Restaurant,
} from '../api/endpoints';
import { Cookie, CookieDot } from '../components/Cookie';

export type Phase =
  | { kind: 'loading' }
  | { kind: 'pick' }
  | { kind: 'bucket'; place: Restaurant }
  | { kind: 'compare'; place: Restaurant; sessionId: string; other: Restaurant; asked: number; bitten?: 'new' | 'old' }
  | { kind: 'done'; place: Restaurant; position: number; score?: number };

const BUCKETS: { bucket: Bucket; label: string }[] = [
  { bucket: 'liked', label: 'Loved it' },
  { bucket: 'fine', label: 'It was fine' },
  { bucket: 'disliked', label: "Didn't like it" },
];

const place = (r: Restaurant) => [r.cuisine, r.city].filter(Boolean).join(' in ');

export function Rank({ live }: { live?: boolean }) {
  const [busy, setBusy] = useState(false);
  const [params, setParams] = useSearchParams();
  const [phase, setPhase] = useState<Phase>({ kind: 'loading' });
  const [unranked, setUnranked] = useState<Restaurant[]>([]);
  const [error, setError] = useState('');
  const [reloads, setReloads] = useState(0);
  const [verdict, retain] = useState<{ id: string; bucket: Bucket }>();
  const chosenId = params.get('id');

  useEffect(() => {
    let active = true;
    Promise.all([listRestaurants(), getRankings()])
      .then(([restaurants, rankings]) => {
        if (!active) return;
        const ranked = new Set(rankings.map((r) => r.restaurant_id));
        const todo = restaurants.filter((r) => r.status !== 'want_to_try' && !ranked.has(r._id));
        setUnranked(todo);
        const chosen = todo.find((r) => r._id === chosenId);
        setPhase(chosen ? { kind: 'bucket', place: chosen } : { kind: 'pick' });
      })
      .catch((err) => active && setError(err instanceof Error ? err.message : 'Could not load'));
    return () => {
      active = false;
    };
  }, [chosenId, reloads]);

  function restart(message = '') {
    setError(message);
    if (!live) setParams({});
    setPhase({ kind: 'loading' });
    setReloads((n) => n + 1);
  }

  async function handle(step: RankStep, current: Restaurant, asked: number) {
    if (!step.done) {
      setPhase({ kind: 'compare', place: current, sessionId: step.session_id, other: step.compare, asked: asked + 1 });
      return;
    }
    setPhase({ kind: 'done', place: current, position: step.position });
    if (live) return;
    const rankings = await getRankings().catch(() => []);
    const score = rankings.find((r) => r.restaurant_id === current._id)?.score;
    setPhase({ kind: 'done', place: current, position: step.position, score });
  }

  async function begin(current: Restaurant, bucket: Bucket) {
    if (live) retain({ id: current._id, bucket });
    setBusy(true);
    setError('');
    try {
      await handle(await startRanking(current._id, bucket), current, 0);
    } catch (err) {
      restart(err instanceof Error ? err.message : 'Could not start ranking');
    } finally { setBusy(false); }
  }

  async function answer(answer: Answer) {
    if (phase.kind !== 'compare') return;
    const bitten = answer === 'better' ? 'new' : answer === 'worse' ? 'old' : undefined;
    setPhase({ ...phase, bitten });
    setBusy(true);
    try {
      await handle(await answerRanking(phase.sessionId, answer), phase.place, phase.asked);
    } catch (err) {
      const expired = err instanceof ApiError && (err.status === 404 || err.status === 409);
      restart(expired ? `${err instanceof Error ? err.message : ''}. Let's start that one again.` : 'Could not save that answer');
    } finally { setBusy(false); }
  }

  if (live && phase.kind !== 'pick' && phase.kind !== 'loading') {
    return <RankSheet key={phase.place._id} phase={phase} busy={busy} begin={begin} answer={answer} error={error}
      initial={verdict?.id === phase.place._id ? verdict.bucket : undefined}
      another={unranked.find(r => r._id !== phase.place._id)} />;
  }

  return (
    <main className={live ? 'screen rank-picker' : 'screen'}>
      {error && <p role="alert" className="error">{error}</p>}

      {phase.kind === 'loading' && (live ? error ?
        <><button className="btn primary" onClick={() => restart()}>Try again</button><Link className="btn" to="/list">Back to my list</Link></> :
        <p role="status">Loading…</p> : <p className="muted">Warming up the oven…</p>)}

      {phase.kind === 'pick' && (
        <>
          {live && <Link className="cr-row cr-t-headline" to="/list"><i className="ph ph-caret-left" /> Lists</Link>}
          <h1 className="display">{live ? 'Rank a visit' : 'What did you eat?'}</h1>
          {unranked.length === 0 ? (
            <div className="empty">
              <p className="muted">Everything you've been to is ranked.</p>
              <Link className="btn primary" to={live ? '/search' : '/list'}>Add a place</Link>
            </div>
          ) : (
            <ul className="cards">
              {unranked.map((r) => (
                <li key={r._id}>
                  <button className="card row full" onClick={() => setPhase({ kind: 'bucket', place: r })}>
                    <span className="stack tight">
                      <span className="card-title">{r.name}</span>
                      <span className="muted small">{place(r)}</span>
                    </span>
                    {live ? <i className="ph ph-caret-right" /> : <span className="pill">Rank</span>}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      {phase.kind === 'bucket' && (
        <>
          <span className="eyebrow">Ranking {phase.place.name}</span>
          <h1 className="display">How was it?</h1>
          <div className="stack">
            {BUCKETS.map(({ bucket, label }) => (
              <button key={bucket} disabled={busy} className="btn big" onClick={() => begin(phase.place, bucket)}>
                {label}
              </button>
            ))}
          </div>
        </>
      )}

      {phase.kind === 'compare' && (
        <>
          <div className="row">
            <span className="eyebrow">Ranking round {phase.asked}</span>
            <span className="row tight">
              {[1, 2, 3].map((n) => <CookieDot key={n} filled={n <= phase.asked} />)}
            </span>
          </div>
          <h1 className="display">Which cookie crumbles?</h1>
          <p className="muted">Take a bite of the one you'd go back to.</p>
          <div className="cookie-duel">
            <Cookie name={phase.place.name} meta={place(phase.place)} tag="Just went"
              label={`${phase.place.name} was better`} bitten={phase.bitten === 'new'}
              disabled={busy} onPick={() => answer('better')}
              style={{ alignSelf: 'flex-start' }} />
            <span className="or">or</span>
            <Cookie name={phase.other.name} meta={place(phase.other)} tag="On your list"
              label={`${phase.other.name} was better`} bitten={phase.bitten === 'old'}
              disabled={busy} onPick={() => answer('worse')}
              style={{ alignSelf: 'flex-end' }} />
          </div>
          <button className="btn link" onClick={() => answer('same')} disabled={busy}>
            Same crumb, honestly
          </button>
        </>
      )}

      {phase.kind === 'done' && (
        <>
          <h1 className="display">Baked in.</h1>
          <div className="banner">
            <CookieDot size={34} />
            <span className="stack tight">
              <strong>{phase.place.name} lands at #{phase.position + 1}</strong>
              {phase.score !== undefined && <><span>Score {phase.score.toFixed(1)}</span><span>+1 crumb</span></>}
            </span>
          </div>
          <div className="stack">
            <button className="btn primary" onClick={() => restart()}>Rank another</button>
            <Link className="btn" to="/list">Back to my list</Link>
          </div>
        </>
      )}
    </main>
  );
}
