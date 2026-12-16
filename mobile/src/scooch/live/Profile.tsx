import { useRef, useState, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getFollowers, getFollowing, getNoteCount, getTasteProfile } from '../../api/endpoints';
import { useAuth } from '../../auth/useAuth';
import { MeBadges } from '../../components/MeBadges';
import { QuizCard } from '../../components/QuizCard';
import { Friends } from '../../screens/Me';
import { Load } from './Load';
import { library } from './Places';
import { Photo } from './Photo';

function Heading({ title }: { title: string }) {
  return <header className="account-heading">
    <Link to="/me" aria-label="Back"><i className="ph ph-caret-left" /></Link>
    <h1>{title}</h1>
  </header>;
}

function Row({ to, icon, children }: { to: string; icon: string; children: ReactNode }) {
  return <Link className="cr-row-item" to={to}>
    <i className={'ph ph-' + icon} aria-hidden="true" />{children}
    <i className="ph ph-caret-right" aria-hidden="true" />
  </Link>;
}

export function Profile() {
  const name = useAuth().session!.username;
  return <main className="screen account-page">
    <header className="screen-head">
      <h1 className="display">@{name}</h1>
      <Link to="/friends" aria-label="Find friends"><i className="ph ph-user-plus" /></Link>
      <Link to="/settings" aria-label="Settings"><i className="ph ph-gear-six" /></Link>
    </header>
    <div className="connections">
      <span className="avatar" aria-hidden="true">{name[0].toUpperCase()}</span>
      <Load read={() => getFollowers(name)}>{people => <Link to="/friends?tab=followers"><b>{people.length}</b>Followers</Link>}</Load>
      <Load read={() => getFollowing(name)}>{people => <Link to="/friends"><b>{people.length}</b>Following</Link>}</Load>
    </div>
    <QuizCard />
    <div className="cr-list">
      <Row to="/me/taste" icon="fork-knife">Your taste</Row>
    </div>
    <Load read={library}>{places => {
      const ranked = places.filter(r => r.rank);
      const saved = places.filter(r => r.place.status === 'want_to_try');
      return <>
        <header className="screen-head">
          <h2 className="display small">Ranked</h2>
          {ranked.length > 0 && <Link to="/list">View all ({ranked.length})</Link>}
        </header>
        {ranked.length ? <div className="account-top">
          {ranked.slice(0, 3).map(({ place, rank }) =>
            <Link key={place._id} to={'/saved/' + encodeURIComponent(place._id)}>
              <div><Photo id={place._id} food /><span>{rank}</span></div>
              {place.name}
            </Link>)}
        </div> : <Link to="/search" className="btn primary">Rank your first place</Link>}
        <div className="cr-list">
          <Row to="/want" icon="bookmark-simple">Want to try <span className="muted">{saved.length}</span></Row>
          <Row to="/wrapped" icon="calendar-blank">Your year</Row>
        </div>
      </>;
    }}</Load>
  </main>;
}

export function People() {
  const name = useAuth().session!.username;
  const [params] = useSearchParams();
  const followers = params.get('tab') === 'followers';
  return <main className="screen account-page">
    <Heading title="Find friends" />
    <nav className="people-tabs" aria-label="Connections">
      <Link to="/friends" replace aria-current={!followers ? 'page' : undefined}>Following</Link>
      <Link to="/friends?tab=followers" replace aria-current={followers ? 'page' : undefined}>Followers</Link>
    </nav>
    {followers ? <Load key="followers" read={() => getFollowers(name)}>{names =>
      names.length ? <ul className="cards">{names.map(n => <li key={n} className="card">@{n}</li>)}</ul> :
        <p className="muted">No followers yet.</p>}
    </Load> : <Load key="following" read={() => getFollowing(name)}>{names => <Following initial={names} />}</Load>}
  </main>;
}

function Following({ initial }: { initial: string[] }) {
  const [names, update] = useState(initial);
  return <Friends live following={names} onChange={update} />;
}

export function Settings() {
  const { session, logOut, logOutEverywhere } = useAuth();
  const [error, setError] = useState('');
  const confirmation = useRef<HTMLDialogElement>(null);
  const [everywhere, setEverywhere] = useState(false);
  const [busy, setBusy] = useState(false);
  function confirm(all: boolean) {
    setEverywhere(all);
    setError('');
    confirmation.current?.showModal();
  }
  async function signOut() {
    setBusy(true);
    try {
      await (everywhere ? logOutEverywhere() : logOut());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not sign out.');
    } finally {
      setBusy(false);
    }
  }
  return <main className="screen account-page">
    <Heading title="Settings" />
    <div className="cr-list">
      <Row to="/me/taste" icon="fork-knife">Taste & diet</Row>
      <Row to="/wrapped" icon="calendar-blank">Your year</Row>
      <Load read={() => getNoteCount(session!.username)}>{n =>
        <Row to="/nearby" icon="map-pin">Nearby notes <span className="muted">{n}</span></Row>}
      </Load>
    </div>
    <details><summary>Badges</summary><MeBadges username={session!.username} /></details>
    <div className="cr-list">
      <button className="cr-row-item" disabled={busy} onClick={() => confirm(false)}>Sign out</button>
      <button className="cr-row-item" disabled={busy} onClick={() => confirm(true)}>Log out on every device</button>
    </div>
    {error && <p role="alert">{error}</p>}
    <dialog ref={confirmation} aria-label="Sign out">
      <h2 className="display small">Sign out of @{session!.username}{everywhere && ' on every device'}?</h2>
      <form method="dialog" className="row">
        <button className="btn grow">Cancel</button>
        <button className="btn primary grow" onClick={signOut}>Sign out</button>
      </form>
    </dialog>
    <a className="btn link" href="/me">Open Crumb</a>
  </main>;
}

export function Diet() {
  return <Load read={getTasteProfile}>{({ restrictions }) =>
    [...restrictions.diet, ...restrictions.allergies].join(', ') || 'None'}</Load>;
}
