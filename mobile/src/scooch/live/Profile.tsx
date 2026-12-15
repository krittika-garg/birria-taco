import { useRef, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getFollowers, getFollowing, getNoteCount, getTasteProfile } from '../../api/endpoints';
import { useAuth } from '../../auth/useAuth';
import { MeBadges } from '../../components/MeBadges';
import { readReactions, useReactionReset } from './feedStore';
import { Heading } from './AccountHeading';
import { Load } from './Load';
import { library } from './Places';
import { dismissPanel } from './useNavigationMotion';
import { InviteFriend } from './People';
import { MyVisits } from './DevicePostCard';
import { EditProfile, Portrait, readDetails } from './EditProfile';
import { Photo } from './Photo';

function Row({ to, icon, children }: { to: string; icon: string; children: ReactNode }) {
  const { pathname } = useLocation();
  return <Link className="cr-row-item" state={{ from: pathname, tab: 'me', returnBack: to.startsWith('/feed?') || to === '/post' || to === '/privacy' }} to={to}>
    <i className={'ph ph-' + icon} aria-hidden="true" />{children}
    <i className="ph ph-caret-right" aria-hidden="true" />
  </Link>;
}

export function Profile() {
  const name = useAuth().session!.username;
  const [details, update] = useState(() => readDetails(name));
  const [bookmarks, setBookmarks] = useState(() => readReactions(name).filter(r => r.saved).length);
  useReactionReset(name, () => setBookmarks(0));
  const [savedCount, setSavedCount] = useState<number>();
  return <main className="screen account-page">
    <header className="screen-head sc__top">
      <h1 className="cr-t-large">@{name}</h1>
      <Link state={{ returnBack: true }} to="/friends" aria-label="Find friends"><i className="ph ph-user-plus" /></Link>
      <Link state={{ returnBack: true }} to="/settings" aria-label="Settings"><i className="ph ph-gear-six" /></Link>
    </header>
    <div className="connections">
      <Portrait name={details.name || name} photo={details.photo} />
      <Load read={() => getFollowers(name)}>{people => <Link state={{ returnBack: true }} to="/friends?tab=followers"><b>{people.length}</b>Followers</Link>}</Load>
      <Load read={() => getFollowing(name)}>{people => <Link state={{ returnBack: true }} to="/friends?tab=following"><b>{people.length}</b>Following</Link>}</Load>
    </div>
    {(details.name || details.bio) && <div className="account-bio">
      {details.name && <strong>{details.name}</strong>}
      {details.bio && <p>{details.bio}</p>}
    </div>}
    <div className="profile-actions">
      <EditProfile username={name} details={details} onSave={update} />
      <InviteFriend owner={name} compact />
    </div>
    <Load read={async () => {
      const places = await library();
      setSavedCount(places.filter(r => r.place.status === 'want_to_try').length);
      return places.filter(r => r.rank);
    }}>{ranked => {
      return <>
        <header className="screen-head">
          <h2 className="display small">Ranked</h2>
          {ranked.length > 0 && <Link to="/list">View all ({ranked.length})</Link>}
        </header>
        {ranked.length ? <div className="account-top">
          {ranked.slice(0, 3).map(({ place, rank }) =>
            <Link key={place._id} state={{ returnBack: true, tab: 'me' }} to={'/saved/' + encodeURIComponent(place._id)}>
              <div><Photo id={place._id} food /><span>{rank}</span></div>
              <span>{place.name}{place.cuisine && <small>{place.cuisine}</small>}</span>
            </Link>)}
        </div> : <Link to="/search" className="btn primary">Rank your first place</Link>}
      </>;
    }}</Load>
    <div className="cr-list">
      <Row to="/post" icon="pencil-simple">Log a visit</Row>
      <Row to="/feed?saved=1" icon="bookmark-simple">Saved posts <span className="muted account-count">{bookmarks}</span></Row>
      <Row to="/want" icon="map-pin">Want to try <span className="muted account-count">{savedCount}</span></Row>
      <Row to="/me/taste" icon="fork-knife">Your taste</Row>
      <Row to="/wrapped" icon="calendar-blank">Your year</Row>
    </div>
    <div className="profile-visits">
      <h2 className="display small">Your visits</h2>
      <MyVisits />
    </div>
  </main>;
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
      confirmation.current?.close();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not sign out.');
    } finally {
      setBusy(false);
    }
  }
  return <main className="screen account-page">
    <Heading title="Settings" />
    <div className="cr-list">
      <Row to="/privacy" icon="shield-check">Privacy</Row>
      <Row to="/me/taste" icon="fork-knife">Taste & diet</Row>
      <Row to="/wrapped" icon="calendar-blank">Your year</Row>
      <Load read={() => getNoteCount(session!.username)}>{n =>
        <Row to="/nearby" icon="map-pin">Nearby notes <span className="muted account-count">{n}</span></Row>}
      </Load>
      <details>
        <summary className="cr-row-item"><i className="ph ph-flag-checkered" aria-hidden="true" />Badges<i className="ph ph-caret-right" aria-hidden="true" /></summary>
        <MeBadges username={session!.username} />
      </details>
    </div>
    <div className="cr-list">
      <button className="cr-row-item" aria-haspopup="dialog" disabled={busy} onClick={() => confirm(false)}><i className="ph ph-sign-out" aria-hidden="true" />Sign out</button>
      <button className="cr-row-item" aria-haspopup="dialog" disabled={busy} onClick={() => confirm(true)}><i className="ph ph-lock-simple" aria-hidden="true" />Sign out on every device</button>
    </div>
    <dialog ref={confirmation} className="venue-panel" aria-labelledby="signout-title"
      closedby={busy ? 'none' : 'any'} onCancel={e => { e.preventDefault(); if (!busy) dismissPanel(e.currentTarget); }}
      onClick={e => { if (e.target === e.currentTarget && !busy) dismissPanel(e.currentTarget); }}>
      <h2 id="signout-title" className="cr-t-headline">Sign out of @{session!.username}{everywhere && ' on every device'}?</h2>
      <p className="signout-scope">Your visits, comments and drafts stay on this device.</p>
      <Link className="review-privacy" to="/privacy" state={{ from: '/settings', returnBack: true, tab: 'me' }}
        aria-disabled={busy} onClick={e => { if (busy) e.preventDefault(); }}>Review privacy</Link>
      {error && <p role="alert" className="error">{error}</p>}
      <div className="cr-col">
        <button className="cr-btn" disabled={busy} onClick={() => dismissPanel(confirmation.current)}>Cancel</button>
        <button className="cr-btn cr-btn--danger" disabled={busy} onClick={signOut}>{busy ? 'Signing out…' : 'Sign out'}</button>
      </div>
    </dialog>
  </main>;
}

export function Diet() {
  return <Load read={getTasteProfile}>{({ restrictions }) =>
    [...restrictions.diet, ...restrictions.allergies].join(', ') || 'None'}</Load>;
}
