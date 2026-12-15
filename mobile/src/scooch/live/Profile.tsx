import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getFollowers, getFollowing, getNoteCount, getRankings, listRestaurants } from '../../api/endpoints';
import { useAuth } from '../../auth/useAuth';
import { MeBadges } from '../../components/MeBadges';
import { Friends } from '../../screens/Me';
import { NumberBadge } from '../Ranking';
import { Load } from './Load';

export function People() {
  const name = useAuth().session!.username;
  return <main className="sc__scroll">
    <Link to="/me">← You</Link>
    <Load read={() => getFollowing(name)}>{names => <Following initial={names} />}</Load>
  </main>;
}

function Following({ initial }: { initial: string[] }) {
  const [names, update] = useState(initial);
  return <Friends following={names} onChange={update} />;
}

export function Settings() {
  const { session, logOut, logOutEverywhere } = useAuth();
  const [error, setError] = useState('');
  return <main className="sc__scroll">
    <header className="sc__top"><Link to="/me" className="cr-icon-btn" aria-label="Back"><i className="ph ph-caret-left" /></Link>
      <h1 className="cr-t-large">Settings</h1></header>
    <div className="cr-list">
      <Link className="cr-row-item" to="/me/taste">Taste & diet</Link>
      <Link className="cr-row-item" to="/nearby">Nearby notes</Link>
      <a className="cr-row-item" href="/me">Open Crumb</a>
    </div>
    <MeBadges username={session!.username} />
    <div className="cr-list">
      <button className="cr-row-item" onClick={logOut}>Log out</button>
      <button className="cr-row-item" onClick={() => logOutEverywhere().catch(e => setError(e.message))}>Log out on every device</button>
    </div>
    {error && <p role="alert">{error}</p>}
  </main>;
}

export function Profile() {
  const name = useAuth().session!.username;
  const [want, choose] = useState(false);
  return <main className="sc__scroll" style={{ gap: 14 }}>
    <header className="sc__top">
      <span className="cr-t-headline cr-grow">@{name}</span>
      <span className="cr-nav__group cr-glass">
        <Link className="cr-icon-btn" to="/friends" aria-label="Find friends"><i className="ph ph-user-plus cr-ico" /></Link>
        <Link className="cr-icon-btn" to="/settings" aria-label="Settings"><i className="ph ph-gear-six cr-ico" /></Link>
      </span>
    </header>
    <Load read={() => Promise.all([listRestaurants(), getRankings(), getFollowing(name), getFollowers(name)])}>
      {([places, ranks, following, followers]) => {
        const byId = new Map(places.map(r => [r._id, r]));
        const rows = want ? places.filter(r => r.status === 'want_to_try') : ranks.map(r => byId.get(r.restaurant_id));
        return <>
          <div className="cr-row" style={{ gap: 16, marginTop: -6 }}>
            <span className="cr-avatar cr-avatar--lg" style={{ width: 84, height: 84 }}>{name[0]?.toUpperCase()}</span>
            <span className="cr-col cr-grow" style={{ gap: 3 }}>
              <span className="sco-title f2-pname">{name}</span>
              <span className="cr-t-sub-em">{ranks.length} ranked</span>
              <Link to="/friends" className="f2-follow"><span>{following.length} following</span><span>{followers.length} followers</span></Link>
            </span>
          </div>
          <div className="cr-row">
            <Link className="cr-btn cr-btn--sm cr-grow" to="/friends">Friends</Link>
            <Link className="cr-btn cr-btn--sm cr-grow" to="/me/taste">Your taste</Link>
            <Link className="cr-btn cr-btn--sm cr-grow" to="/wrapped">Your year</Link>
          </div>
          <div className="cr-card f2-eatwith">
            <i className="ph ph-map-pin cr-ico" /><Link className="cr-grow" to="/nearby"><b>Nearby notes</b></Link>
            <Load read={() => getNoteCount(name)}>{n => <span>{n}</span>}</Load>
          </div>
          <div className="pa-seg pa-seg--tabs" role="tablist" aria-label="Profile">
            <button role="tab" aria-selected={!want} onClick={() => choose(false)}>Ranked</button>
            <button role="tab" aria-selected={want} onClick={() => choose(true)}>Want to try</button>
          </div>
          {rows.length ? <div className="cr-list">{rows.map((r, i) => r &&
            <Link className="cr-row-item" key={r._id} to={'/saved/' + r._id}>
              {!want && <NumberBadge initial={i + 1} />}<b>{r.name}</b>
            </Link>)}</div> : <Link className="cr-btn" to="/search">Add a place</Link>}
        </>;
      }}
    </Load>
  </main>;
}
