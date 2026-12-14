import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { getWrapped, type Wrapped as Year } from '../api/endpoints';
import { useAuth } from '../auth/useAuth';
import { CookieMark } from '../components/Cookie';
import { Icon } from '../components/Icon';
import { rise, spring } from '../motion';
import './Wrapped.css';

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
    <main className="story">
      <div className="story-head row">
        <span className="headline">{year ? `Palate Wrapped · ${year.year}` : 'Palate Wrapped'}</span>
        <Link className="round-btn glass" aria-label="Close" to="/me"><Icon name="close" size={18} /></Link>
      </div>
      {error ? (
        <p role="alert" className="error">{error}</p>
      ) : !year ? (
        <p className="story-note">Loading…</p>
      ) : (
        <YearStory year={year} />
      )}
    </main>
  );
}

/** Each part hides when its field is null, so an empty year never prints "null". */
function YearStory({ year: w }: { year: Year }) {
  return (
    <>
      <motion.section className="story-card tint-tomato" {...rise(0)}>
        <span className="story-cookie" aria-hidden="true">
          <motion.span initial={{ rotate: -90, scale: 0.6 }} animate={{ rotate: -8, scale: 1 }} transition={spring.bouncy}>
            <CookieMark size="100%" mood="liked" />
          </motion.span>
        </span>
        <span className="story-note">This year you ate at</span>
        <strong className="huge">{w.places}</strong>
        <span className="story-line">
          {w.places === 1 ? 'place.' : 'places.'}
          {w.topCuisine !== null && ` ${w.topCuisineCount} of them were ${w.topCuisine}.`}
        </span>
        {w.places === 0 && <p className="story-note">Rank a few places and your year fills in here.</p>}
      </motion.section>
      {w.number1 !== null && (
        <motion.section className="story-card tint-olive" {...rise(1)}>
          <span className="story-note">Your #1</span>
          <span className="story-line">{w.number1}</span>
          <span className="story-note">Beat {w.beat} other places in head-to-heads.</span>
        </motion.section>
      )}
      {(w.homeTurf !== null || w.eatenWith !== null) && (
        <motion.dl className="story-card story-facts tint-sky" {...rise(2)}>
          {w.homeTurf !== null && <div><dt>Home turf</dt><dd>{w.homeTurf}</dd></div>}
          {w.eatenWith !== null && <div><dt>Most eaten with</dt><dd>{w.eatenWith}</dd></div>}
        </motion.dl>
      )}
      <button type="button" className="btn dark">Share my year</button>
    </>
  );
}
