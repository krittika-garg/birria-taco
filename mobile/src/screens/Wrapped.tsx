import { useEffect, useState } from 'react';
import { returnTo } from '../auth/returnTo';
import { Link, useLocation } from 'react-router-dom';
import { getWrapped, type Wrapped as Year } from '../api/endpoints';
import { useAuth } from '../auth/useAuth';
import './Wrapped.css';

export function Wrapped({ live }: { live?: boolean }) {
  const back = returnTo(useLocation().state) ?? '/me';
  const { session } = useAuth();
  const username = session?.username;
  const [year, setYear] = useState<Year | null>(null);
  const [attempt, retry] = useState(0);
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
  }, [username, attempt]);

  return (
    <main className="screen wrapped">
      {error ? (
        <p role="alert" className="error">{error}</p>
      ) : !year ? (
        <p>Loading…</p>
      ) : (
        <YearStory year={year} live={live} />
      )}
      {error && <button className="btn" onClick={() => { setError(''); retry(n => n + 1); }}>Retry</button>}
      <Link className="btn link light" to={back}>Close</Link>
    </main>
  );
}

/** Each line hides when its field is null, so an empty year never prints "null". */
function YearStory({ year: w, live }: { year: Year; live?: boolean }) {
  return (
    <>
      <span className="eyebrow light">Palate Wrapped · {w.year}</span>
      <div className="stack tight big-stat">
        <span>{live ? 'This year you added' : 'This year you ate at'}</span>
        <strong className="huge">{w.places}</strong>
        <span className="display">
          {w.places === 1 ? 'place.' : 'places.'}
          {w.topCuisine !== null && ` ${w.topCuisineCount} of them were ${w.topCuisine}.`}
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
      {!live && <button type="button" className="btn cookie-btn">Share my year</button>}
    </>
  );
}
