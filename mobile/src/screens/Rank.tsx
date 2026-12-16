import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ApiError } from '../api/client';
import {
  answerRanking, getRankings, listRestaurants, startRanking,
  type Answer, type Bucket, type RankStep, type Restaurant,
} from '../api/endpoints';
import { Cookie, CookieDot } from '../components/Cookie';

type Phase =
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

const place = (r: Restaurant) => [r.cuisine, r.city].filter(Boolean).join(' · ');

export function Rank() {
  const [params, setParams] = useSearchParams();
  const [phase, setPhase] = useState<Phase>({ kind: 'loading' });
  const [unranked, setUnranked] = useState<Restaurant[]>([]);
  const [error, setError] = useState('');
  const [reloads, setReloads] = useState(0);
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
    setParams({});
    setPhase({ kind: 'loading' });
    setReloads((n) => n + 1);
  }

  async function handle(step: RankStep, current: Restaurant, asked: number) {
    if (!step.done) {
      setPhase({ kind: 'compare', place: current, sessionId: step.session_id, other: step.compare, asked: asked + 1 });
      return;
    }
    setPhase({ kind: 'done', place: current, position: step.position });
    const rankings = await getRankings().catch(() => []);
    const score = rankings.find((r) => r.restaurant_id === current._id)?.score;
    setPhase({ kind: 'done', place: current, position: step.position, score });
  }

  async function begin(current: Restaurant, bucket: Bucket) {
    try {
      await handle(await startRanking(current._id, bucket), current, 0);
    } catch (err) {
      restart(err instanceof Error ? err.message : 'Could not start ranking');
    }
  }

  async function answer(answer: Answer) {
    if (phase.kind !== 'compare') return;
    const bitten = answer === 'better' ? 'new' : answer === 'worse' ? 'old' : undefined;
    setPhase({ ...phase, bitten });
    try {
      await handle(await answerRanking(phase.sessionId, answer), phase.place, phase.asked);
    } catch (err) {
      const expired = err instanceof ApiError && (err.status === 404 || err.status === 409);
      restart(expired ? `${err instanceof Error ? err.message : ''}. Let's start that one again.` : 'Could not save that answer');
    }
  }

  return (
    <main className="screen">
      {error && <p role="alert" className="error">{error}</p>}

      {phase.kind === 'loading' && <p className="muted">Warming up the oven…</p>}

      {phase.kind === 'pick' && (
        <>
          <h1 className="display">What did you eat?</h1>
          {unranked.length === 0 ? (
            <div className="empty">
              <p className="muted">Everything you've been to is ranked.</p>
              <Link className="btn primary" to="/list">Add a place</Link>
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
                    <span className="pill">Rank</span>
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
              <button key={bucket} className="btn big" onClick={() => begin(phase.place, bucket)}>
                {label}
              </button>
            ))}
          </div>
        </>
      )}

      {phase.kind === 'compare' && (
        <>
          <div className="row">
            <span className="eyebrow">Ranking · round {phase.asked}</span>
            <span className="row tight">
              {[1, 2, 3].map((n) => <CookieDot key={n} filled={n <= phase.asked} />)}
            </span>
          </div>
          <h1 className="display">Which cookie crumbles?</h1>
          <p className="muted">Take a bite of the one you'd go back to.</p>
          <div className="cookie-duel">
            <Cookie name={phase.place.name} meta={place(phase.place)} tag="Just went"
              label={`${phase.place.name} was better`} bitten={phase.bitten === 'new'}
              disabled={phase.bitten !== undefined} onPick={() => answer('better')}
              style={{ alignSelf: 'flex-start' }} />
            <span className="or">or</span>
            <Cookie name={phase.other.name} meta={place(phase.other)} tag="On your list"
              label={`${phase.other.name} was better`} bitten={phase.bitten === 'old'}
              disabled={phase.bitten !== undefined} onPick={() => answer('worse')}
              style={{ alignSelf: 'flex-end' }} />
          </div>
          <button className="btn link" onClick={() => answer('same')} disabled={phase.bitten !== undefined}>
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
              {phase.score !== undefined && <span>Score {phase.score.toFixed(1)} · +1 crumb</span>}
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
