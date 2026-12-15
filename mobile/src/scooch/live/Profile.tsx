import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getFollowers, getFollowing, getNoteCount, getRankings, getTasteProfile } from '../../api/endpoints';
import { useAuth } from '../../auth/useAuth';
import { MeBadges } from '../../components/MeBadges';
import { Friends } from '../../screens/Me';
import { Load } from './Load';

export function People() {
  const name = useAuth().session!.username;
  return <div data-account="" className="account-ui">
    <Load read={() => getFollowing(name)}>{names => <Following initial={names} />}</Load>
  </div>;
}

function Following({ initial }: { initial: string[] }) {
  const [names, update] = useState(initial);
  return <Friends live following={names} onChange={update} />;
}

export function Settings() {
  const { session, logOutEverywhere } = useAuth();
  const [error, setError] = useState('');
  return <div data-account="" className="account-ui stack">
    <div className="cr-list">
      <Link className="cr-row-item" to="/me/taste">Taste & diet</Link>
      <Link className="cr-row-item" to="/wrapped">Your year</Link>
      <Link className="cr-row-item" to="/nearby">Nearby notes
        <Load read={() => getNoteCount(session!.username)}>{n => <span>{n}</span>}</Load>
      </Link>
      <a className="cr-row-item" href="/me">Open Crumb</a>
      <button className="cr-row-item" onClick={() => logOutEverywhere().catch(e => setError(e.message))}>Log out on every device</button>
    </div>
    {error && <p role="alert">{error}</p>}
    <MeBadges username={session!.username} />
  </div>;
}

export function Diet() {
  return <Load read={getTasteProfile}>{({ restrictions }) =>
    [...restrictions.diet, ...restrictions.allergies].join(', ') || 'None'}</Load>;
}

export function Stats() {
  const name = useAuth().session!.username;
  return <Load read={() => Promise.all([getRankings(), getFollowing(name), getFollowers(name)])}>
    {([ranks, following, followers]) => <>
      <Link to="/list" className="cr-t-sub-em">{ranks.length} ranked</Link>
      <Link to="/friends" className="f2-follow"><span>{following.length} following</span><span>{followers.length} followers</span></Link>
    </>}
  </Load>;
}
