import { useState, type FormEvent } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { returnTo } from '../auth/returnTo';
import { useAuth } from '../auth/useAuth';
import { PartSvg } from '../scooch/Brand';
import { Welcome } from '../scooch/Welcome';
import { CookieDot } from '../components/Cookie';

/**
 * Where a brand-new account goes: the taste quiz, unless they came from an
 * invite link. The guard records any page as `from` (even "/" → "/list"), so
 * only a pending invite may skip the quiz.
 */
function afterSignUp(from: string | null): string {
  return from?.startsWith('/join/') ? from : '/onboarding';
}

export function Login({ live }: { live?: boolean }) {
  const { session, logIn, signUp } = useAuth();
  const [welcome, showWelcome] = useState(live);
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  // Set before signing up: signUp sets the session before it returns.
  const [signedUp, setSignedUp] = useState(false);
  const from = returnTo(useLocation().state);

  if (session) return <Navigate to={signedUp ? afterSignUp(from) : (from ?? (live ? '/feed' : '/list'))} replace />;

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError('');
    setSignedUp(mode === 'signup');
    try {
      await (mode === 'login' ? logIn : signUp)(username.trim(), password);
    } catch (err) {
      setSignedUp(false);
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setBusy(false);
    }
  }

  if (welcome) return <main className="scooch account-ui"><Welcome>
    <button className="cr-btn cr-btn--lg" style={{ background: '#fff', color: '#000' }}
      onClick={() => { setMode('signup'); showWelcome(false); }}>Create account</button>
    <button className="cr-btn cr-btn--lg cr-glass cr-glass--clear" style={{ color: '#fff' }}
      onClick={() => { setMode('login'); showWelcome(false); }}>Sign in with username</button>
    <a className="preview-link" href="/scooch/Main">Explore with sample data</a>
  </Welcome></main>;

  const form = (
    <main className={live ? 'sc screen login pa' : 'screen login'}>
      <div className="logo">
        {live ? <span className="app-icon sco-icon" aria-hidden="true">{PartSvg}</span> : <CookieDot size={56} />}
        <h1 className="display">{live ? (mode === 'login' ? 'Welcome back' : 'Create account') : 'Crumb'}</h1>
      </div>
      {live ? <button className="cr-icon-btn" aria-label="Back" disabled={busy} onClick={() => { setError(''); setPassword(''); showWelcome(true); }}>
        <i className="ph ph-caret-left cr-ico" aria-hidden="true" />
      </button> : <p className="muted">Rank where you eat. Leave crumbs for your friends.</p>}
      <form onSubmit={submit} className="stack">
        <label className="field">
          Username
          <input value={username} onChange={(e) => setUsername(e.target.value)}
            autoCorrect="off" spellCheck={false} autoComplete="username" autoCapitalize="none" required />
        </label>
        <label className="field">
          Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required />
        </label>
        {error && <p role="alert" className="error">{error}</p>}
        <button className="btn primary" disabled={busy}>
          {mode === 'login' ? 'Log in' : 'Sign up'}
        </button>
      </form>
      <button type="button" className="btn link" disabled={busy} onClick={() => { setError(''); setMode(mode === 'login' ? 'signup' : 'login'); }}>
        {mode === 'login' ? 'New here? Sign up' : 'Have an account? Log in'}
      </button>
      {!live && <a className="btn link" href="/scooch/live">Open Scooch with my account</a>}
      {!live && import.meta.env.DEV && <a className="btn link" href="/scooch">Explore Scooch with sample data</a>}
    </main>
  );
  return live ? <div className="scooch account-ui">{form}</div> : form;
}
