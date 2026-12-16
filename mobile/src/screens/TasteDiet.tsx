import { useEffect, useState } from 'react';
import { returnTo } from '../auth/returnTo';
import { Link, useLocation } from 'react-router-dom';
import { getTasteProfile, type TasteProfile } from '../api/endpoints';
import { TasteEditor } from '../components/TasteEditor';
import './Onboarding.css';

/** Me → Taste & diet: the quiz result, cuisine overrides and restrictions. */
export function TasteDiet() {
  const back = returnTo(useLocation().state) ?? '/me';
  const [profile, setProfile] = useState<TasteProfile | null>(null);
  const [error, setError] = useState('');
  const [reloads, setReloads] = useState(0);

  useEffect(() => {
    let active = true;
    getTasteProfile()
      .then((p) => active && setProfile(p))
      .catch((err) => active && setError(err instanceof Error ? err.message : 'Could not load your taste profile'));
    return () => {
      active = false;
    };
  }, [reloads]);

  function retry() {
    setError('');
    setReloads((n) => n + 1);
  }

  return (
    <main className="screen taste-page">
      <header className="screen-head account-heading">
        <Link className="btn small" to={back} aria-label="Back"><i className="ph ph-caret-left" aria-hidden="true" /><span>Back</span></Link>
        <h1 className="display">Taste & diet</h1>
      </header>
      {error ? (
        <>
          <p role="alert" className="error">{error}</p>
          <button className="btn primary" onClick={retry}>Retry</button>
        </>
      ) : !profile ? (
        <p className="muted">Loading your taste profile…</p>
      ) : (
        <>
          {profile.quiz ? (
            <section className="card stack tight" aria-label="Your taste type">
              <p className="eyebrow">Your taste type</p>
              <p className="display quiz-type">{profile.quiz.type}</p>
              {profile.quiz.words.length > 0 && <p className="quiz-words">{profile.quiz.words.join(', ')}</p>}
              <Link className="btn link" to="/onboarding" state={{ from: '/me/taste' }}>Retake the quiz</Link>
            </section>
          ) : (
            <Link className="btn" to="/onboarding" state={{ from: '/me/taste' }}>Take the taste quiz</Link>
          )}
          <Link aria-label="Explore your picks" className="taste-picks" to="/search?picks=1" state={{ returnBack: true, tab: 'me' }}>
            <span>Explore your picks{profile.ranked > 0 && <small>{profile.ranked} {profile.ranked === 1 ? 'restaurant ranked' : 'restaurants ranked'}</small>}</span> <i className="ph ph-caret-right" aria-hidden="true" />
          </Link>
          <TasteEditor profile={profile} />
        </>
      )}
    </main>
  );
}
