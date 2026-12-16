import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getWrapped, type Wrapped as Year } from '../api/endpoints';
import { useAuth } from '../auth/useAuth';

export function Wrapped() {
  const { session } = useAuth();
  const username = session?.username;
  const [year, setYear] = useState<Year | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!username) return;
    let active = true;
    // No year: the backend uses this one.
    getWrapped(username)
      .then((w) => active && setYear(w))
      .catch((err) => active && setError(err instanceof Error ? err.message : 'Could not load your year'));
    return () => {
      active = false;
    };
  }, [username]);

  return (
    <main className="screen wrapped">
      <div className="story-bars" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => <span key={n} className={n <= 3 ? 'on' : ''} />)}
      </div>
      {error ? (
        <p role="alert" className="error">{error}</p>
      ) : !year ? (
        <p>Loading…</p>
      ) : (
        <YearStory year={year} />
      )}
      <Link className="btn link light" to="/me">Close</Link>
    </main>
  );
}

/** Each line hides when its field is null, so an empty year never prints "null". */
function YearStory({ year: w }: { year: Year }) {
  const [fallback, setFallback] = useState<'copied' | 'manual'>();
  const text = `I logged ${w.places} ${w.places === 1 ? 'place' : 'places'} on Crumb in ${w.year}.`;

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ text });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      setFallback('copied');
    } catch {
      setFallback('manual');
    }
  }

  return (
    <>
      <span className="eyebrow light">Palate Wrapped · {w.year}</span>
      <div className="stack tight big-stat">
        <span>This year you ate at</span>
        <strong className="huge">{w.places}</strong>
        <span className="display">
          {w.places === 1 ? 'place.' : 'places.'}
          {w.topCuisine !== null && ` ${w.topCuisineCount} of them ${w.topCuisineCount === 1 ? 'was' : 'were'} ${w.topCuisine}.`}
        </span>
      </div>
      {w.places === 0 && <p>Rank a few places and your year fills in here.</p>}
      {w.number1 !== null && (
        <div className="card">
          <span className="eyebrow">Your #1</span>
          <span className="display small">{w.number1}</span>
          <span className="muted small">Beat {w.beat} other places in head-to-heads.</span>
        </div>
      )}
      {(w.homeTurf !== null || w.eatenWith !== null) && (
        <div className="stats two">
          {w.homeTurf !== null && (
            <div className="stat outline"><span>Home turf</span><strong>{w.homeTurf}</strong></div>
          )}
          {w.eatenWith !== null && (
            <div className="stat outline"><span>Most eaten with</span><strong>{w.eatenWith}</strong></div>
          )}
        </div>
      )}
      <button type="button" className="btn cookie-btn" onClick={share}>Share my year</button>
      {fallback && (
        <div role="status" ref={el => el?.scrollIntoView?.({ block: 'center' })}>
          {fallback === 'copied' ? <div className="small center">Copied</div> : (
            <div className="card">
              <span className="muted small">Press and hold to copy</span>
              <span style={{ WebkitUserSelect: 'all', userSelect: 'all' }}>{text}</span>
            </div>
          )}
        </div>
      )}
    </>
  );
}
