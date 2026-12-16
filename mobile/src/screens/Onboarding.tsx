import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../auth/useAuth';
import { returnTo } from '../auth/returnTo';
import { EditProfile, readDetails } from '../scooch/live/EditProfile';
import { Around, areas } from '../scooch/live/FoodStream';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  getTasteQuiz,
  submitTasteQuiz,
  type QuizResult,
  type TasteProfile,
  type TasteQuiz,
} from '../api/endpoints';
import { TasteEditor } from '../components/TasteEditor';
import { clearProgress, loadProgress, saveProgress } from './quizProgress';
import './Onboarding.css';

/**
 * The taste quiz: one question per screen, then the result. Skipping stores
 * nothing; a profile whose quiz is null simply hasn't taken it. Leaving any
 * other way keeps the answers so far (see quizProgress).
 */
export function Onboarding() {
  const { state } = useLocation();
  return state?.firstRun ? <FirstRun /> : <Quiz />;
}

function FirstRun() {
  const session = useAuth().session!;
  const navigate = useNavigate();
  const [details, update] = useState(() => readDetails(session.username));
  return <main className="screen onboarding first-run">
    <header className="first-account"><h1 className="muted">Welcome, @{session.username}</h1>
      <EditProfile setup username={session.username} details={details} onSave={update} />
    </header>
    <Around choose={n => {
      areas.set(session, n);
      navigate('/feed', { replace: true });
    }} />
    <div className="cr-list">
      {[
        ['Plan a meal', '/groups?plan=1', 'fork-knife'],
        ['Find a place', '/search', 'magnifying-glass'],
        ['Find friends', '/friends', 'user-plus'],
        ['Take the taste quiz', '/onboarding', 'heart'],
      ].map(([action, to, icon]) =>
        <Link key={to} replace to={to} className="cr-row-item">
          <i className={'ph ph-' + icon} aria-hidden="true" />{action}
          <i className="ph ph-caret-right" aria-hidden="true" />
        </Link>)}
    </div>
    <Link className="btn primary" to="/feed" replace>Go to Feed</Link>
  </main>;
}

function Quiz() {
  const back = returnTo(useLocation().state) ?? '/list';
  const [quiz, setQuiz] = useState<TasteQuiz | null>(null);
  const [loadError, setLoadError] = useState('');
  const [reloads, setReloads] = useState(0);
  const [step, setStep] = useState(0);
  const fieldset = useRef<HTMLFieldSetElement>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [done, setDone] = useState<{ result: QuizResult; profile: TasteProfile } | null>(null);

  useEffect(() => {
    let active = true;
    getTasteQuiz()
      .then((q) => {
        if (!active) return;
        const saved = loadProgress(q);
        if (saved) {
          setStep(saved.step);
          setAnswers(saved.answers);
        }
        setQuiz(q);
      })
      .catch((err) => active && setLoadError(err instanceof Error ? err.message : 'Could not load the quiz'));
    return () => {
      active = false;
    };
  }, [reloads]);

  useEffect(() => {
    const choices = fieldset.current;
    const previous = choices?.querySelector<HTMLButtonElement>('[aria-pressed=true]');
    (previous ?? choices?.querySelector('button'))?.focus({ preventScroll: true });
    choices?.closest('.screen')?.scrollTo?.(0, 0);
  }, [step]);

  function retry() {
    setLoadError('');
    setReloads((n) => n + 1);
  }

  if (done) return <Result back={back} result={done.result} profile={done.profile} />;

  if (loadError) {
    return (
      <main className="screen">
        <h1 className="display">Taste quiz</h1>
        <p role="alert" className="error">{loadError}</p>
        <button className="btn primary" onClick={retry}>Retry</button>
        <Link className="btn link" to={back} replace onClick={() => clearProgress()}>Skip</Link>
      </main>
    );
  }

  if (!quiz) {
    return (
      <main className="screen">
        <h1 className="display">Taste quiz</h1>
        <p className="muted">Loading the quiz…</p>
        <Link className="btn link" to={back} replace onClick={() => clearProgress()}>Skip</Link>
      </main>
    );
  }

  const { questions } = quiz;
  if (questions.length === 0) {
    return (
      <main className="screen">
        <h1 className="display">Taste quiz</h1>
        <div className="empty">
          <p className="display small">No quiz available</p>
          <p className="muted">There are no questions right now. You can take it later from your profile.</p>
          <Link className="btn primary" to={back} replace>Continue</Link>
        </div>
      </main>
    );
  }

  const question = questions[step];
  const last = step === questions.length - 1;
  const allAnswered = questions.every((q) => answers[q.id] !== undefined);

  function move(nextStep: number, nextAnswers: Record<string, string>) {
    setStep(nextStep);
    setAnswers(nextAnswers);
    saveProgress(quiz!, { step: nextStep, answers: nextAnswers });
  }

  function choose(optionId: string) {
    setSubmitError('');
    move(last ? step : step + 1, { ...answers, [question.id]: optionId });
  }

  async function submit() {
    setSubmitting(true);
    setSubmitError('');
    try {
      const saved = await submitTasteQuiz(answers);
      clearProgress();
      setDone(saved);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Could not save your answers');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="screen onboarding">
      <header className="screen-head">
        <h1 className="display">Taste quiz</h1>
        {!submitting && <Link className="btn link" to={back} replace onClick={() => clearProgress()}>Skip</Link>}
      </header>
      <div className="stack tight">
        <p className="small muted" id="quiz-progress" aria-live="polite">Question {step + 1} of {questions.length}</p>
        <progress
          className="quiz-progress"
          max={questions.length}
          value={step + 1}
          aria-labelledby="quiz-progress"
        />
      </div>
      <fieldset ref={fieldset} className="quiz-question" key={question.id} disabled={submitting}>
        <legend className="display small">{question.text}</legend>
        <div className="quiz-options">
          {question.options.map((o) => (
            <button
              key={o.id}
              type="button"
              className="quiz-option"
              aria-pressed={answers[question.id] === o.id}
              onClick={() => choose(o.id)}
            >
              {o.text}
            </button>
          ))}
        </div>
      </fieldset>
      {submitError && <p role="alert" className="error">{submitError}</p>}
      <div className="quiz-nav">
        {step > 0 && (
          <button type="button" className="btn" disabled={submitting} onClick={() => move(step - 1, answers)}>Back</button>
        )}
        {last && (
          <button
            type="button"
            className="btn primary"
            disabled={!allAnswered || submitting}
            onClick={submit}
          >
            {submitting ? 'Saving…' : submitError ? 'Try again' : 'See my result'}
          </button>
        )}
      </div>
    </main>
  );
}

function Result({ back, result, profile }: { back: string; result: QuizResult; profile: TasteProfile }) {
  const top = profile.cuisines.slice(0, 3);
  return (
    <main className="screen onboarding">
      <p className="eyebrow">Your taste type</p>
      <h1 className="display quiz-type">{result.type}</h1>
      {result.words.length > 0 && <p className="quiz-words">{result.words.join(', ')}</p>}
      <section className="stack tight" aria-labelledby="top-cuisines">
        <h2 id="top-cuisines" className="display small">Top cuisines</h2>
        {top.length === 0 ? (
          <p className="muted">No cuisine leanings yet</p>
        ) : (
          <ol className="quiz-top">
            {top.map((c) => <li key={c.cuisine}>{c.cuisine}</li>)}
          </ol>
        )}
      </section>
      <Link className="btn primary" to={back} replace>Done</Link>
      <TasteEditor profile={profile} />
    </main>
  );
}
