import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getSession } from '../api/client';
import { getTasteProfile } from '../api/endpoints';

/** A dismissal is remembered on this device, per user. */
const keyFor = (username: string) => `crumb.quizcard.${username}`;

function dismissed(username: string): boolean {
  try {
    return localStorage.getItem(keyFor(username)) !== null;
  } catch {
    return false;
  }
}

/**
 * A reminder for users who haven't taken the taste quiz. It stays hidden when
 * the profile can't be loaded: the quiz is always under Taste & diet.
 */
export function QuizCard() {
  const username = getSession()?.username;
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (username === undefined || dismissed(username)) return;
    let active = true;
    getTasteProfile()
      .then((profile) => active && setShow(profile.quiz === null))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [username]);

  if (!show || username === undefined) return null;

  function dismiss() {
    try {
      localStorage.setItem(keyFor(username!), '1');
    } catch {
      // Private mode or storage full: it comes back next time.
    }
    setShow(false);
  }

  // On Scooch boards, account-ui brings the form styles and data-account
  // keeps the board's own click handling away from these controls.
  return (
    <section className="account-ui" data-account="" aria-labelledby="quiz-card-title">
      <div className="card">
        <span id="quiz-card-title" className="card-title">Finish your taste quiz</span>
        <span className="muted small">A few quick questions, for better picks and suggestions.</span>
        <div className="row start">
          <Link className="btn small primary" to="/onboarding">Take the quiz</Link>
          <button type="button" className="btn small" onClick={dismiss}>Dismiss</button>
        </div>
      </div>
    </section>
  );
}
