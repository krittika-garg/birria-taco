import { GuestTimes } from './GuestTimes';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ApiError } from '../api/client';
import { joinGroup } from '../api/endpoints';
import { dismissPanel } from '../scooch/live/useNavigationMotion';
import { useAuth } from '../auth/useAuth';
import { Calendar, Cover, mealTitle, plans, readInvite, remember, useBranch, slotLabel, whenLabel } from './GroupPlan';
import { GuestReply } from './GroupGuest';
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
  const change = token === 'update';
  const address = useBranch(user ? invite?.pin : undefined);
  const [now, setNow] = useState(Date.now);
  const end = invite && Date.parse(invite.when) + 10800000;
  const past = end !== undefined && end <= now;
  useEffect(() => {
    if (user || !end || past) return;
    const timer = setTimeout(() => setNow(Date.now()), Math.min(86400000, end - now));
    return () => clearTimeout(timer);
  }, [end, now, past, user]);
  const guest = !user && !invite?.times && invite?.handoff && invite.reference && !invite.cancelled && !past;
  const previous = user && invite?.reference ? plans(user).find(p => p.reference === invite.reference) : undefined;
  const priorAddress = useBranch(previous?.winner ? previous.winningPin : previous?.pin);
  const stale = previous && (previous.hosting || (previous.revision ?? 0) >= (invite?.revision ?? 0));
  const [busy, setBusy] = useState(false);
  const [localId] = useState(() => 'invite-' + crypto.getRandomValues(new Uint32Array(2)).join('-'));
  const [expired, setExpired] = useState(false);
  const [error, setError] = useState('');

  async function join() {
    if (!user || busy || change) return;
    setBusy(true);
    try {
      const group = await joinGroup(token);
      const prior = plans(user).find(p => p.id === group.id);
      const storageFailed = invite && group.host !== user && !prior?.cancelled && (!prior || (invite.revision ?? 0) > (prior.revision ?? 0)) &&
        !remember(user, { ...invite, id: group.id, hostName: group.host, localId: prior?.localId, cancelled: undefined,
          winner: invite.moved ? undefined : prior?.winner, winningPin: invite.moved ? undefined : prior?.winningPin });
      navigate('/groups/' + group.id, { replace: true, state: { storageFailed } });
    } catch (err) {
      if (err instanceof ApiError && err.status === 404) setExpired(true);
      else setError(err instanceof Error ? err.message : 'Could not join this meal.');
      setBusy(false);
    }
  }

  function saveDetails() {
    if (!invite || !user) return;
    const current = invite.reference && plans(user).find(p => p.reference === invite.reference);
    if (current && (current.revision !== previous?.revision || current.id !== previous?.id)) {
      setError('The saved plan changed. Review it before continuing.');
      return;
    }
    const id = previous?.id ?? localId;
    if (!stale && !remember(user, { ...invite, id, localId: previous?.localId, hostName: previous?.hostName })) return setError('Couldn’t save meal details on this device.');
    navigate('/groups/' + id, { replace: true });
  }

  if (change && !invite?.reference) return <main className="screen meal-join">
    <h1 className="display">Incomplete update</h1>
    <p>Ask the host for the latest details.</p>
    <Link className="btn" replace to={user ? '/groups' : '/login'}>Back</Link>
  </main>;

  // A stale restaurant above a cancellation warning is still a wrong turn.
  if (previous && (previous.cancelled && (!change || stale) || (previous.revision ?? 0) > (invite?.revision ?? 0))) {
    return <main className="screen meal-join" data-cover={previous.cover}>
      <span className="meal-kicker">{previous.cancelled ? 'Cancelled on this device' : 'Newer details saved here'}</span>
      <div className="meal-cover"><Cover index={previous.cover} venue={previous.winningPin?.venue ?? previous.pin.venue} /></div>
      <h1 className="display">{mealTitle(previous)}</h1>
      <p className="meal-note">This link won’t replace the plan on this device.</p>
      <MealAccount />
      <button className="btn primary" onClick={saveDetails}>View saved plan</button>
    </main>;
  }

  return <main className="screen meal-join" data-update={change} data-cover={invite?.cover}>
    <span className="meal-kicker">{change ? invite?.cancelled ? 'Cancellation notice' : invite?.times ? 'When works for you?' : 'Meal update' : 'Meal invitation'}</span>
    <div className="meal-cover"><Cover index={invite?.cover ?? 0} dish={invite?.pin.dish} venue={user && !invite?.cover ? invite?.pin.venue : undefined} /></div>
    <h1 className="display">{invite ? mealTitle(invite) : 'You’re invited'}</h1>
    {!user && invite?.handoff && <span className="meal-sender">From @{invite.handoff.host}</span>}
    {invite?.times ? <div className="meal-slot-list">{invite.times.map(t => <time key={t} dateTime={t}>{slotLabel(t)}</time>)}</div> : invite && <time dateTime={invite.when}><i className="ph ph-calendar-blank" />{whenLabel(invite.when)}</time>}
    {invite?.pin.dish && <strong>{invite.pin.dish}</strong>}
    {invite?.pin.name && <span className="meal-proposal"><i className="ph ph-map-pin" />{invite.cancelled ? 'Was at ' : invite.moved ? 'Moved to ' : invite.fixed && !invite.times ? 'Meeting at ' : 'Suggested place: '}{invite.pin.name}</span>}
    {(user ? address : invite?.handoff?.address) && <p className="meal-note">{user ? address : invite?.handoff?.address}</p>}
    {change && <p className="meal-preview-source">{invite?.times ? 'Check the sender. Availability isn’t an RSVP.' : 'Check the sender. Saving won’t join a group.'}</p>}
    {invite && !change && !expired && (user || !past) && <p className="meal-preview-source">From the invitation link. Plans may have changed.</p>}
    {invite?.replyBy && !invite.cancelled && <p className="meal-note">{Date.parse(invite.replyBy) < now ?
      'Requested reply date passed. Check with the host.' : 'Reply by ' + slotLabel(invite.replyBy)}</p>}
    {invite?.note && <p className="meal-note">{invite.note}</p>}
    {invite?.times && !previous?.hosting && <GuestTimes invite={invite} />}
    {!user ? <>
      {past && !invite?.times && !invite?.cancelled && <p className="meal-note">This dinner date has passed. Check for updates with the host.</p>}
      {guest && <GuestReply key={hash} invite={invite} />}
      <Link className={guest || invite?.times ? 'btn' : 'btn primary'} replace to="/login" state={{ from: pathname + search + hash }}>{change || past ? 'Sign in to review' : 'Sign in to join'}</Link>
      <Link className="btn link" replace to="/login">Not now</Link>
    </> : change && invite ? <>
      <MealAccount />
      {previous && <div className="meal-previous">
        <strong>{stale ? 'Your saved plan is current or newer' : 'Saved on this device'}</strong>
        <span>{previous.cancelled ? 'Cancelled on ' : ''}{previous.times ? 'Choosing a time' : whenLabel(previous.when)}</span>
        <span>{previous.winner || previous.pin.name}</span>
        {priorAddress && <span>{priorAddress}</span>}
      </div>}
      {error && <p role="alert">{error}</p>}
      <button className={invite.times ? 'btn' : 'btn primary'} onClick={saveDetails}>{stale ? 'View saved plan' :
        invite.cancelled ? 'Save cancellation here' : previous ? 'Replace saved details' : 'Save details here'}</button>
      <Link className="btn link" replace to="/groups">Not now</Link>
    </> : expired ? <>
      <p role="alert">This invite has expired</p>
      {stale ? <button className="btn primary" onClick={saveDetails}>View saved plan</button> : invite ? <>
        <p className="meal-note">These are the original details. Check for changes with the host.</p>
        <button className="btn primary" onClick={saveDetails}>Save details on this device</button>
        {!invite.times && <Calendar plan={{ ...invite, id: localId }} />}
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
