import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, useSearchParams } from 'react-router-dom';
import { RankSheet } from '../scooch/live/RankSheet';
import { ApiError } from '../api/client';
import {
  answerRanking, getRankings, listRestaurants, startRanking,
  type Answer, type Bucket, type RankStep, type Restaurant,
} from '../api/endpoints';
import { Cookie, CookieDot, CookieMark, Crumbs } from '../components/Cookie';
import { Empty, ErrorNote, LoadingRows } from '../components/Feedback';
import { Icon } from '../components/Icon';
import { PlaceText, PlaceTile } from '../components/PlaceText';
import { RollingNumber } from '../components/RollingNumber';
import { push, rise, spring, t } from '../motion';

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

/** Long enough to see the bite before the next cookie slides in. */
const biteShown = () => new Promise((resolve) => setTimeout(resolve, 520));

const place = (r: Restaurant) => [r.cuisine, r.city].filter(Boolean).join(' · ');

export function Rank({ live }: { live?: boolean }) {
  const [busy, setBusy] = useState(false);
  const [params, setParams] = useSearchParams();
  const [phase, setPhase] = useState<Phase>({ kind: 'loading' });
  const [unranked, setUnranked] = useState<Restaurant[]>([]);
  const [error, setError] = useState('');
  const [reloads, setReloads] = useState(0);
  const [direction, setDirection] = useState(1);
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
    setDirection(-1);
    setParams({});
    setPhase({ kind: 'loading' });
    setReloads((n) => n + 1);
  }

  async function handle(step: RankStep, current: Restaurant, asked: number) {
    setDirection(1);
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
    setBusy(true);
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
      const [step] = await Promise.all([answerRanking(phase.sessionId, answer), bitten && biteShown()]);
      await handle(step, phase.place, phase.asked);
    } catch (err) {
      const expired = err instanceof ApiError && (err.status === 404 || err.status === 409);
      restart(expired ? `${err instanceof Error ? err.message : ''}. Let's start that one again.` : 'Could not save that answer');
    } finally { setBusy(false); }
  }

  if (live && phase.kind !== 'pick' && phase.kind !== 'loading') {
    return <RankSheet phase={phase} busy={busy} begin={begin} answer={answer} />;
  }

  // Scooch's pick step, as on main; the rest of its flow is RankSheet.
  if (live) return (
    <main className="screen">
      {error && <p role="alert" className="error">{error}</p>}

      {phase.kind === 'loading' && <p className="muted">Warming up the oven…</p>}

      {phase.kind === 'pick' && (
        <>
          {live && <Link to="/list">← Lists</Link>}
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

    </main>
  );

  const back = (
    <button className="round-btn" aria-label="Pick another place" onClick={() => restart()}><Icon name="back" size={20} /></button>
  );
  const step = { className: 'step', custom: direction, variants: push, initial: 'enter', animate: 'center', exit: 'exit', transition: t.slide };

  return (
    <main className="steps">
      {error && <div className="step-error"><ErrorNote message={error} onRetry={phase.kind === 'loading' ? () => restart() : undefined} /></div>}

      <AnimatePresence mode="popLayout" initial={false} custom={direction}>
        {(phase.kind === 'loading' || phase.kind === 'pick') && (
          <motion.div key="pick" {...step}>
            <h1 className="display">What did you eat?</h1>
            {phase.kind === 'loading' ? !error && <LoadingRows /> : unranked.length === 0 ? (
              <Empty title="All caught up" text="Everything you've been to is ranked.">
                <Link className="btn primary" to="/list">Add a place</Link>
              </Empty>
            ) : (
              <ul className="rows">
                {unranked.map((r, i) => (
                  <motion.li key={r._id} {...rise(i)}>
                    <button className="place" onClick={() => { setDirection(1); setPhase({ kind: 'bucket', place: r }); }}>
                      <PlaceTile place={r} />
                      <PlaceText place={r} />
                      <Icon name="next" size={18} />
                    </button>
                  </motion.li>
                ))}
              </ul>
            )}
          </motion.div>
        )}

        {phase.kind === 'bucket' && (
          <motion.div key="bucket" {...step}>
            <div className="step-bar">{back}</div>
            <h1 className="display">How was {phase.place.name}?</h1>
            <div className="moods">
              {BUCKETS.map(({ bucket, label }) => (
                <button key={bucket} className={`mood ${bucket}`} disabled={busy} onClick={() => begin(phase.place, bucket)}>
                  {label}<CookieMark size={132} mood={bucket} />
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {phase.kind === 'compare' && (
          <motion.div key={`compare-${phase.asked}`} {...step}>
            <div className="step-bar">
              {back}
              <span className="dots">
                <span className="sr-only">Round {phase.asked}</span>
                {Array.from({ length: Math.max(3, phase.asked) }, (_, n) => <CookieDot key={n} filled={n < phase.asked} />)}
              </span>
            </div>
            <div className="stack tight">
              <h1 className="display">Which cookie crumbles?</h1>
              <p className="muted">Take a bite of the one you'd go back to.</p>
            </div>
            <div className="duel">
              <Cookie place={phase.place} tag="Just went"
                label={`${phase.place.name} was better`} bitten={phase.bitten === 'new'}
                disabled={busy || phase.bitten !== undefined} onPick={() => answer('better')} />
              <span className="or" aria-hidden="true">or</span>
              <Cookie place={phase.other} tag="On your list"
                label={`${phase.other.name} was better`} bitten={phase.bitten === 'old'}
                disabled={busy || phase.bitten !== undefined} onPick={() => answer('worse')} />
            </div>
            <button className="btn" onClick={() => answer('same')} disabled={busy || phase.bitten !== undefined}>
              Same crumb, honestly
            </button>
          </motion.div>
        )}

        {phase.kind === 'done' && (
          <motion.div key="done" {...step} className="step done">
            <div className="done-cookie">
              <motion.div initial={{ scale: 0.4, rotate: -160 }} animate={{ scale: 1, rotate: -6 }} transition={{ ...spring.bouncy, delay: 0.2 }}>
                <CookieMark size={200} mood="liked" />
              </motion.div>
              <Crumbs />
            </div>
            <div className="stack tight">
              <h1 className="display">Baked in.</h1>
              <p className="result">{phase.place.name} lands at #{phase.position + 1}</p>
            </div>
            <div className="done-score">
              {phase.score !== undefined && (
                <motion.div className="stack tight" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={spring.gentle}>
                  <span className="figure"><RollingNumber value={phase.score.toFixed(1)} label={`Score ${phase.score.toFixed(1)}`} /></span>
                  <span className="footnote">+1 crumb</span>
                </motion.div>
              )}
            </div>
            <div className="stack">
              <button className="btn primary" onClick={() => restart()}>Rank another</button>
              <Link className="btn" to="/list">Back to my list</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
