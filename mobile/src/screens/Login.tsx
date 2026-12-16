import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Navigate, useLocation } from 'react-router-dom';
import { returnTo } from '../auth/returnTo';
import { useAuth } from '../auth/useAuth';
import { CookieMark, Crumbs } from '../components/Cookie';
import { ErrorNote } from '../components/Feedback';
import { Sheet } from '../components/Sheet';
import { spring } from '../motion';
import { Welcome } from '../scooch/Welcome';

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
  const [open, setOpen] = useState(false);
  const [bites, setBites] = useState(0);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [shown, setShown] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  // Set before signing up: signUp sets the session before it returns.
  const [signedUp, setSignedUp] = useState(false);
  const from = returnTo(useLocation().state);

  if (session) return <Navigate to={signedUp ? afterSignUp(from) : (from ?? '/list')} replace />;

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
      onClick={() => showWelcome(false)}>Sign in with username</button>
    <a className="preview-link" href="/scooch/Main">Explore with sample data</a>
  </Welcome></main>;

  if (live) return (
    <main className={live ? 'scooch account-ui sc screen login pa' : 'screen login'}>
      <div className="logo">
        <h1 className="display">{live ? (mode === 'login' ? 'Welcome back' : 'Create account') : 'Crumb'}</h1>
      </div>
      <p className="muted">{live ? 'Use a username and password. For You, photos and social plans include examples. Sample actions stay in this session.' : 'Rank where you eat. Leave crumbs for your friends.'}</p>
      <form onSubmit={submit} className="stack">
        <label className="field">
          Username
          <input value={username} onChange={(e) => setUsername(e.target.value)}
            autoComplete="username" autoCapitalize="none" required />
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
      <button type="button" className="btn link" onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}>
        {mode === 'login' ? 'New here? Sign up' : 'Have an account? Log in'}
      </button>
      {!live && <a className="btn link" href="/scooch/live">Open Scooch with my account</a>}
      {import.meta.env.DEV && <a className="btn link" href="/scooch">Explore Scooch with sample data</a>}
    </main>
  );

  function show(next: 'login' | 'signup') {
    setMode(next);
    setError('');
    setOpen(true);
  }

  return (
    <main className="stage welcome">
      <motion.div className="welcome-cookie" aria-hidden="true" initial={{ y: -260, rotate: -120 }} animate={{ y: 0, rotate: -8 }} transition={spring.gentle}>
        {/* A toy: drag it about, or tap to eat it. The fourth tap bakes a new one. */}
        <motion.div drag dragSnapToOrigin dragElastic={0.5} dragTransition={{ bounceStiffness: 320, bounceDamping: 14 }}
          whileTap={{ scale: 0.95 }} onTap={() => setBites((bites + 1) % 4)}>
          <CookieMark size="100%" bites={bites} />
          {bites > 0 && <Crumbs key={bites} />}
        </motion.div>
      </motion.div>
      <div className="welcome-text">
        <h1 className="wordmark">Crumb</h1>
        <p>Rank where you eat. Leave crumbs for your friends.</p>
      </div>
      <div className="welcome-actions">
        <button className="btn light" onClick={() => show('signup')}>Sign up</button>
        <button className="btn clear" onClick={() => show('login')}>Log in</button>
        <a className="welcome-link" href="/scooch/live">Open Scooch with my account</a>
        {import.meta.env.DEV && <a className="welcome-link" href="/scooch">Explore Scooch with sample data</a>}
      </div>

      <AnimatePresence>
        {open && (
          <Sheet key="auth" title={mode === 'login' ? 'Welcome back' : 'Join Crumb'} onClose={() => setOpen(false)}>
            <form onSubmit={submit} className="stack loose">
              <div className="fields">
                <label>
                  <span>Username</span>
                  <input value={username} onChange={(e) => setUsername(e.target.value)}
                    autoComplete="username" autoCapitalize="none" autoCorrect="off" spellCheck={false} required
                    aria-describedby={mode === 'signup' ? 'username-hint' : undefined} />
                </label>
                <div>
                  <label htmlFor="password">Password</label>
                  <input id="password" type={shown ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)}
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required />
                  <button type="button" className="text-btn" aria-label={shown ? 'Hide password' : 'Show password'}
                    onClick={() => setShown(!shown)}>{shown ? 'Hide' : 'Show'}</button>
                </div>
              </div>
              {mode === 'signup' && (
                <p id="username-hint" className="footnote hint">Usernames are 3-30 letters, digits, underscores or hyphens.</p>
              )}
              {error && <ErrorNote message={error} />}
              <button className="btn primary" disabled={busy}>
                {mode === 'login' ? (busy ? 'Logging in…' : 'Log in') : busy ? 'Signing up…' : 'Sign up'}
              </button>
              <button type="button" className="text-btn" onClick={() => show(mode === 'login' ? 'signup' : 'login')}>
                {mode === 'login' ? 'New here? Sign up' : 'Have an account? Log in'}
              </button>
            </form>
          </Sheet>
        )}
      </AnimatePresence>
    </main>
  );
}
