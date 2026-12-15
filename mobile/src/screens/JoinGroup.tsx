import { useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ApiError } from '../api/client';
import { joinGroup } from '../api/endpoints';
import { dismissPanel } from '../scooch/live/useNavigationMotion';
import { useAuth } from '../auth/useAuth';
import { Calendar, Cover, mealTitle, plans, readInvite, remember, whenLabel } from './GroupPlan';
import './Groups.css';

export function MealAccount({ joining, busy }: { joining?: boolean; busy?: boolean }) {
  const { session, logOut } = useAuth();
  const user = session?.username;
  const switcher = useRef<HTMLDialogElement>(null);
  const navigate = useNavigate();
  const { pathname, search, hash } = useLocation();
  return <>
      <div className="meal-account">
        <span>{joining ? 'Joining as' : 'Signed in as'} @{user}</span>
        <button aria-haspopup="dialog" disabled={busy} onClick={() => switcher.current?.showModal()}>Switch account</button>
      </div>
      <dialog ref={switcher} className="venue-panel" aria-labelledby="switch-title"
        onCancel={e => { e.preventDefault(); dismissPanel(e.currentTarget); }}>
        <h2 id="switch-title">Sign out of @{user} to switch accounts?</h2>
        <div className="cr-col">
          <button className="cr-btn" onClick={() => dismissPanel(switcher.current)}>Cancel</button>
          <button className="cr-btn cr-btn--danger" onClick={() => {
            switcher.current?.close();
            void logOut();
            navigate('/login', { replace: true, state: { from: pathname + search + hash } });
          }}>Sign out</button>
        </div>
      </dialog>
  </>;
}

export function JoinGroup() {
  const { token = '' } = useParams();
  const { session } = useAuth();
  const user = session?.username;
  const navigate = useNavigate();
  const { pathname, search, hash } = useLocation();
  const invite = readInvite(hash);
  const [busy, setBusy] = useState(false);
  const [localId] = useState(() => 'invite-' + crypto.getRandomValues(new Uint32Array(2)).join('-'));
  const [expired, setExpired] = useState(false);
  const [error, setError] = useState('');

  async function join() {
    if (!user || busy) return;
    setBusy(true);
    try {
      const group = await joinGroup(token);
      const prior = plans(user).find(p => p.id === group.id);
      const storageFailed = invite && group.host !== user && (!prior || (invite.revision ?? 0) > (prior.revision ?? 0)) &&
        !remember(user, { ...invite, id: group.id, winner: prior?.winner, winningPin: prior?.winningPin });
      navigate('/groups/' + group.id, { replace: true, state: { storageFailed } });
    } catch (err) {
      if (err instanceof ApiError && err.status === 404) setExpired(true);
      else setError(err instanceof Error ? err.message : 'Could not join this meal.');
      setBusy(false);
    }
  }

  function saveDetails() {
    if (!invite || !user) return;
    const prior = plans(user).find(p => p.when === invite.when && p.title === invite.title && p.pin.name === invite.pin.name);
    if (prior || remember(user, { ...invite, id: localId })) navigate('/groups', { replace: true });
    else setError('Couldn’t save meal details on this device.');
  }

  return <main className="screen meal-join" data-cover={invite?.cover}>
    <span className="meal-kicker">Meal invitation</span>
    <div className="meal-cover"><Cover index={invite?.cover ?? 0} venue={user && !invite?.cover ? invite?.pin.venue : undefined} /></div>
    <h1 className="display">{invite ? mealTitle(invite) : 'You’re invited'}</h1>
    {invite && <time dateTime={invite.when}><i className="ph ph-calendar-blank" />{whenLabel(invite.when)}</time>}
    {invite?.pin.name && <span className="meal-proposal"><i className="ph ph-map-pin" />{invite.fixed ? 'Meeting at ' : 'Suggested · '}{invite.pin.name}</span>}
    {invite && !expired && <p className="meal-preview-source">From the invitation link. Plans may have changed.</p>}
    {invite?.note && <p className="meal-note">{invite.note}</p>}
    {!user ? <>
      <Link className="btn primary" replace to="/login" state={{ from: pathname + search + hash }}>Sign in to join</Link>
      <Link className="btn link" replace to="/login">Not now</Link>
    </> : expired ? <>
      <p role="alert">This invite has expired</p>
      {invite ? <>
        <p className="meal-note">These are the original details. Check for changes with the host.</p>
        <button className="btn primary" onClick={saveDetails}>Save details on this device</button>
        <Calendar plan={{ ...invite, id: localId }} />
        {error && <p role="alert">{error}</p>}
      </> : <Link className="btn primary" to="/groups">See your groups</Link>}
    </> : <>
      <MealAccount joining busy={busy} />
      {error && <p role="alert" className="error">{error}</p>}
      <button type="button" className="btn primary" disabled={busy} onClick={join}>
        {busy ? 'Joining…' : error ? 'Retry' : 'Join meal'}
      </button>
      <Link className="btn link" to="/groups">Not now</Link>
    </>}
  </main>;
}
