import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getTasteProfile, type TasteProfile } from '../api/endpoints';
import { TasteEditor } from '../components/TasteEditor';
import './Onboarding.css';

/** Me → Taste & diet: the quiz result, cuisine overrides and restrictions. */
export function TasteDiet() {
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
    <main className="screen">
      <header className="screen-head">
        <h1 className="display">Taste & diet</h1>
        <Link className="btn small" to="/me">Back</Link>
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
              {profile.quiz.words.length > 0 && <p className="quiz-words">{profile.quiz.words.join(' · ')}</p>}
              <Link className="btn link" to="/onboarding">Retake the quiz</Link>
            </section>
          ) : (
            <section className="card stack tight">
              <p className="muted">You haven’t taken the taste quiz yet.</p>
              <Link className="btn primary" to="/onboarding">Take the taste quiz</Link>
            </section>
          )}
          <TasteEditor profile={profile} />
        </>
      )}
    </main>
  );
}
