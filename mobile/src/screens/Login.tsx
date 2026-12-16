import { useRef, useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { ApiError } from '../api/client';
import { returnTo } from '../auth/returnTo';
import { useAuth } from '../auth/useAuth';
import { PartSvg } from '../scooch/Brand';
import { Welcome } from '../scooch/Welcome';
import { CookieDot } from '../components/Cookie';
import { readInvite, mealTitle } from './GroupPlan';

const rememberedKey = 'scooch.rememberHandle';
function rememberedHandle() {
  try {
    const handle = localStorage.getItem(rememberedKey) ?? '';
    return /^[a-zA-Z0-9_-]{3,30}$/.test(handle) ? handle : '';
  } catch { return ''; }
}

export function Login({ live }: { live?: boolean }) {
  const { session, logIn, signUp } = useAuth();
  const from = returnTo(useLocation().state);
  const invite = from?.startsWith('/join/') ? from : null;
  const guide = live && from?.startsWith('/list?guide=1#guide=');
  const reply = live && from?.startsWith('/groups/') && from.includes('#reply=');
  const person = live && from?.startsWith('/friends?') && new URLSearchParams(from.split('?')[1]).get('user');
  const referral = person && /^[a-zA-Z0-9_-]{3,30}$/.test(person) ? person : null;
  const meal = live && invite ? readInvite(new URL(invite, 'https://app.invalid').hash) : undefined;
  const [welcome, showWelcome] = useState(live && !invite && !reply && !guide);
  const [remembered, remember] = useState(rememberedHandle);
  const [keep, setKeep] = useState(false);
  const [helpOpen, showHelp] = useState(false);
  const [visible, reveal] = useState(false);
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const handle = useRef<HTMLInputElement>(null);
  const secret = useRef<HTMLInputElement>(null);
  const [issue, setIssue] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  // Set before signing up: signUp sets the session before it returns.
  const [signedUp, setSignedUp] = useState(false);
  // Default entry lands on /feed. A referral or invitation has a more specific next step.
  const intent = invite ?? (live && from && from !== '/feed' && from !== '/' ? from : null);
  if (session && signedUp && !intent) return <Navigate to="/onboarding" state={{ firstRun: live }} replace />;
  if (session) return <Navigate to={from ?? (live ? '/feed' : '/list')} replace />;

  const signup = live && mode === 'signup';
  const help = 'Use 3–30 letters, numbers, underscores or hyphens';
  function validHandle() {
    if (!signup || /^[a-zA-Z0-9_-]{3,30}$/.test(username.trim())) return true;
    setIssue(help);
    handle.current?.focus();
    return false;
  }

  function switchMode() {
    setError('');
    setIssue('');
    showHelp(false);
    reveal(false);
    setMode(mode === 'login' ? 'signup' : 'login');
    if (!live) return;
    setPassword('');
    (username.trim() ? secret : handle).current?.focus();
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (busy || !validHandle()) return;
    reveal(false);
    setBusy(true);
    setError('');
    setSignedUp(mode === 'signup');
    try {
      const name = username.trim();
      await (mode === 'login' ? logIn : signUp)(name, password);
      if (live) {
        try {
          if (signup) localStorage.setItem('scooch.joined.' + name, String(Date.now()));
          if (keep) localStorage.setItem(rememberedKey, name);
          else if (remembered === name) localStorage.removeItem(rememberedKey);
        } catch { /* An optional shortcut must never block sign-in. */ }
      }
    } catch (err) {
      setSignedUp(false);
      if (signup && err instanceof ApiError && err.status === 409) {
        setIssue('That username is taken. Try another or log in.');
        handle.current?.focus();
        handle.current?.select();
      } else {
        setError(live && err instanceof ApiError && err.status === 401 ? 'Check your username and password.' :
          err instanceof Error ? err.message : 'Something went wrong');
        if (live && mode === 'login') secret.current?.focus();
      }
    } finally {
      setBusy(false);
    }
  }

  function begin(create: boolean, name = '') {
    setUsername(name);
    setKeep(!!name);
    showHelp(false);
    setMode(create ? 'signup' : 'login');
    showWelcome(false);
  }
  if (welcome) return <main className="scooch account-ui"><Welcome>
    <button className="cr-btn cr-btn--lg welcome-handle" style={{ background: '#fff', color: '#000' }}
      onClick={() => remembered ? begin(false, remembered) : begin(true)}>
      {remembered ? 'Continue as @' + remembered : 'Create account'}
    </button>
    <button className="cr-btn cr-btn--lg cr-glass cr-glass--clear" style={{ color: '#fff' }}
      onClick={() => begin(false)}>{remembered ? 'Use another account' : 'Sign in with username'}</button>
    {remembered && <>
      <button className="preview-link" onClick={() => begin(true)}>Create account</button>
      <button className="preview-link" onClick={() => {
        try { localStorage.removeItem(rememberedKey); remember(''); }
        catch { setError('Couldn’t forget this username.'); }
      }}>Forget username</button>
      {error && <p role="alert">{error}</p>}
    </>}
    <a className="preview-link" href="/scooch/Main">Explore with sample data</a>
  </Welcome></main>;

  const form = (
    <main className={live ? 'sc screen login pa' : 'screen login'}>
      <div className="logo">
        {live ? <span className="app-icon sco-icon" aria-hidden="true">{PartSvg}</span> : <CookieDot size={56} />}
        <h1 className="display">{live ? (mode === 'login' ? 'Welcome back' : 'Create account') : 'Crumb'}</h1>
      </div>
      {live && invite ? <>
        <Link className="cr-icon-btn" aria-label="Back" aria-disabled={busy} onClick={e => { if (busy) e.preventDefault(); }} to={invite} replace><i className="ph ph-caret-left cr-ico" /></Link>
        <p className="muted">{invite.startsWith('/join/update#') ? 'Sign in to review meal details' :
          meal ? 'Invitation to ' + mealTitle(meal) : 'Continue to your meal invitation'}</p>
      </> : live ? <button className="cr-icon-btn" aria-label="Back" disabled={busy} onClick={() => { setError(''); setIssue(''); setPassword(''); reveal(false); showWelcome(true); }}>
        <i className="ph ph-caret-left cr-ico" aria-hidden="true" />
      </button> : <p className="muted">Rank where you eat. Leave crumbs for your friends.</p>}
      {guide && <p className="muted">Open a shared dining guide. You choose what to save.</p>}
      {reply && <p className="muted">Sign in as the host to review this reply.</p>}
      {referral && <p className="muted">Continue to @{referral}’s profile</p>}
      <form onSubmit={submit} className="stack">
        <label className="field">
          Username
          <input ref={handle} value={username} onChange={e => { setUsername(e.target.value); showHelp(false); setIssue(''); setError(''); }}
            aria-invalid={!!issue}
            aria-describedby={signup ? 'handle-help' : undefined}
            readOnly={busy} enterKeyHint="next" autoCorrect="off" spellCheck={false} onKeyDown={e => {
              if (live && e.key === 'Enter' && !e.nativeEvent.isComposing) {
                e.preventDefault();
                if (validHandle()) secret.current?.focus();
              }
            }} autoComplete="username" autoCapitalize="none" required />
        </label>
        {signup && <small className="muted" id="handle-help" role={issue ? 'alert' : undefined}>{issue || help}</small>}
        <label className="field" htmlFor="account-password">Password</label>
        <div className="field password-field">
          <input ref={secret} id="account-password" type={visible ? 'text' : 'password'} value={password} onChange={e => { setPassword(e.target.value); showHelp(false); setError(''); }}
            readOnly={busy} autoCorrect="off" spellCheck={false} autoCapitalize="none" enterKeyHint="go"
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required />
          {live && <button type="button" aria-controls="account-password" disabled={busy} aria-label={visible ? 'Hide password' : 'Show password'}
            onClick={() => reveal(!visible)}><i aria-hidden="true" className={'ph ph-eye' + (visible ? '-slash' : '')} /></button>}
        </div>
        {live && <label className="keep-handle">
          <input type="checkbox" checked={keep} disabled={busy} onChange={e => setKeep(e.target.checked)} />
          Remember my handle
        </label>}
        {error && <p role="alert" className="error">{error}</p>}
        {live && error && mode === 'login' && <button type="button" className="btn link" onClick={() => showHelp(true)}>Trouble signing in?</button>}
        {helpOpen && <p role="status">Use the username on your profile, without @. Check your browser’s saved passwords. Password reset isn’t available yet.</p>}
        <button className="btn primary" disabled={busy || !!live && (!username.trim() || !password)}>
          {busy ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Sign up'}
        </button>
      </form>
      <button type="button" className="btn link" disabled={busy} onClick={switchMode}>
        {mode === 'login' ? 'New here? Sign up' : 'Have an account? Log in'}
      </button>
      {!live && <a className="btn link" href="/scooch/live">Open Scooch with my account</a>}
      {!live && import.meta.env.DEV && <a className="btn link" href="/scooch">Explore Scooch with sample data</a>}
    </main>
  );
  return live ? <div className="scooch account-ui">{form}</div> : form;
}
