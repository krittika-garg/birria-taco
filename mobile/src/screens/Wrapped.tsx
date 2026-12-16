import { useEffect, useState } from 'react';
import { returnTo } from '../auth/returnTo';
import { Link, useLocation } from 'react-router-dom';
import { Photo } from '../scooch/live/Photo';
import { getWrapped, listRestaurants, type Wrapped as Year } from '../api/endpoints';
import { useAuth } from '../auth/useAuth';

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
    <main className={live ? 'screen year-page' : 'screen wrapped'}>
      {live && <header className="account-heading">
        <Link to={back} aria-label="Close"><i className="ph ph-x" /></Link>
        <h1>Your year</h1>
      </header>}
      {error ? (
        <p role="alert" className="error">{error}</p>
      ) : !year ? (
        <p>Loading…</p>
      ) : (
        <YearStory year={year} live={live} />
      )}
      {error && <button className="btn" onClick={() => { setError(''); retry(n => n + 1); }}>Retry</button>}
      {!live && <Link className="btn link light" to={back}>Close</Link>}
    </main>
  );
}

/** Each line hides when its field is null, so an empty year never prints "null". */
function YearStory({ year: w, live }: { year: Year; live?: boolean }) {
  const [photo, setPhoto] = useState<string>();
  useEffect(() => {
    if (!live || !w.number1 || !import.meta.env.DEV) return;
    let active = true;
    // The year endpoint gives a name only. Never guess between namesakes.
    listRestaurants().then(rows => {
      const matches = rows.filter(r => r.name === w.number1);
      if (active && matches.length === 1) setPhoto(matches[0]._id);
    }).catch(() => {});
    return () => { active = false; };
  }, [live, w.number1]);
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

  if (live) return <>
    <section className="year-total">
      <span>{w.year}</span>
      <h2>{w.places} {w.places === 1 ? 'place' : 'places'}</h2>
      <span>{w.places ? 'Added to your lists' : 'Save a place to start your year.'}</span>
    </section>
    {w.number1 && <section className="year-best">
      <Photo id={photo} food />
      <div><span>Your #1</span><h2>{w.number1}</h2></div>
    </section>}
    <dl className="year-details">
      {w.number1 && w.beat > 0 && <div><dt>Places it outranked</dt><dd>{w.beat}</dd></div>}
      {w.topCuisine && <div><dt>Top cuisine</dt><dd>{w.topCuisine} ({w.topCuisineCount})</dd></div>}
      {w.homeTurf && <div><dt>Home turf</dt><dd>{w.homeTurf}</dd></div>}
      {w.eatenWith && <div><dt>Most meals with</dt><dd>{w.eatenWith}</dd></div>}
    </dl>
    {!w.places && <Link className="btn primary" to="/search">Find a place</Link>}
  </>;
  return (
    <>
      <span className="eyebrow light">Palate Wrapped {w.year}</span>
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
