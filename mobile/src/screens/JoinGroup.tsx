import { useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ApiError } from '../api/client';
import { joinGroup } from '../api/endpoints';
import { useAuth } from '../auth/useAuth';
import { Cover, mealTitle, plans, readInvite, remember, whenLabel } from './GroupPlan';
import './Groups.css';

export function JoinGroup() {
  const { token = '' } = useParams();
  const user = useAuth().session!.username;
  const navigate = useNavigate();
  const invite = readInvite(useLocation().hash);
  const [busy, setBusy] = useState(false);
  const [expired, setExpired] = useState(false);
  const [error, setError] = useState('');

  async function join() {
    setBusy(true);
    try {
      const group = await joinGroup(token);
      const save = invite && group.host !== user && !plans(user).some(p => p.id === group.id);
      const storageFailed = save && !remember(user, { ...invite, id: group.id });
      navigate('/groups/' + group.id, { replace: true, state: { storageFailed } });
    } catch (err) {
      if (err instanceof ApiError && err.status === 404) setExpired(true);
      else setError(err instanceof Error ? err.message : 'Could not join this meal.');
      setBusy(false);
    }
  }

  return <main className="screen meal-join" data-cover={invite?.cover}>
    <span className="meal-kicker">Meal invitation</span>
    <div className="meal-cover"><Cover index={invite?.cover ?? 0} venue={!invite?.cover ? invite?.pin.venue : undefined} /></div>
    <h1 className="display">{invite ? mealTitle(invite) : 'You’re invited'}</h1>
    {invite && <time dateTime={invite.when}><i className="ph ph-calendar-blank" />{whenLabel(invite.when)}</time>}
    {invite?.pin.name && <span className="meal-proposal"><i className="ph ph-map-pin" />Suggested · {invite.pin.name}</span>}
    {expired ? <>
      <p role="alert">This invite has expired</p>
      <Link className="btn primary" to="/groups">See your groups</Link>
    </> : <>
      <p className="meal-account">Joining as @{user}</p>
      {error && <p role="alert" className="error">{error}</p>}
      <button type="button" className="btn primary" disabled={busy} onClick={join}>
        {busy ? 'Joining…' : error ? 'Retry' : 'Join meal'}
      </button>
      <Link className="btn link" to="/groups">Not now</Link>
    </>}
  </main>;
}
