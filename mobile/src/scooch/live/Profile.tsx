import { useHiddenRankings } from './hiddenRankings';
import { preferences, preference, togglePreference, usePreferences } from './preferences';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getFollowers, getFollowing, getNoteCount, getTasteProfile } from '../../api/endpoints';
import { useAuth } from '../../auth/useAuth';
import { MeBadges } from '../../components/MeBadges';
import { QuizCard } from '../../components/QuizCard';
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
  return <Link className="cr-row-item" state={{ from: pathname, tab: 'me', returnBack: to.startsWith('/settings?') || to.startsWith('/feed?') || to === '/post' || to === '/privacy' }} to={to}>
    <i className={'ph ph-' + icon} aria-hidden="true" />{children}
    <i className="ph ph-caret-right" aria-hidden="true" />
  </Link>;
}

function joined(name: string) {
  try {
    const date = Number(localStorage.getItem('scooch.joined.' + name));
    return date > 0 && date <= Date.now() ? new Date(date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : '';
  } catch { return ''; }
}

export function Profile() {
  const name = useAuth().session!.username;
  const [details, update] = useState(() => readDetails(name));
  const since = joined(name);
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
    {(details.name || details.bio || details.website || since) && <div className="account-bio">
      {details.name && <strong>{details.name}</strong>}
      {details.bio && <p>{details.bio}</p>}
      {details.website && <a href={details.website} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">
        <i className="ph ph-link" /> {new URL(details.website).hostname}
      </a>}
      {since && <small className="muted">Joined {since}</small>}
    </div>}
    <QuizCard />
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
          {ranked.length > 0 && <Link className="profile-map" aria-label="Dining map" to="/list?map=1"><i className="ph ph-map-trifold" /></Link>}
          {ranked.length > 0 && <Link to="/list">View all ({ranked.length})</Link>}
        </header>
        {ranked.length ? <div className="account-top">
          {ranked.slice(0, 3).map(({ place, rank }) =>
            <Link key={place._id} state={{ returnBack: true, tab: 'me' }} to={'/saved/' + encodeURIComponent(place._id)}>
              <div><Photo id={place._id} priority food /><span>{rank}</span></div>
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
      <MyVisits />
    </div>
  </main>;
}

function DeviceSettings() {
  const saved = usePreferences();
  const [error, fail] = useState('');
  const [location, setLocation] = useState('Browser settings');
  useEffect(() => {
    let active = true;
    let permission: PermissionStatus | undefined;
    const refresh = () => setLocation(permission?.state === 'granted' ? 'Allowed' : permission?.state === 'denied' ? 'Blocked' : 'Ask first');
    navigator.permissions?.query({ name: 'geolocation' }).then(value => {
      if (active) {
        permission = value;
        refresh();
        value.addEventListener('change', refresh);
      }
    }).catch(() => {});
    return () => { active = false; permission?.removeEventListener('change', refresh); };
  }, []);
  return <main className="screen account-page">
    <Heading title="Display & media" fallback="/settings" />
    <h2 className="display small">Accessibility &amp; photos</h2>
    <div className="cr-list">
      {(Object.keys(preferences) as (keyof typeof preferences)[]).map(key =>
        <button className="cr-row-item" role="switch" aria-label={preferences[key]} key={key}
          aria-checked={preference(key, saved)} onClick={() => {
            try { togglePreference(key); fail(''); }
            catch { fail('Couldn’t save that setting on this device.'); }
          }}>
          <span>{preferences[key]}{key === 'compact' && <small>New photos up to {preference(key, saved) ? 960 : 1600} px</small>}</span>
          <i aria-hidden="true" className="setting-switch" />
        </button>)}
    </div>
    {error && <p role="alert">{error}</p>}
    <h2 className="display small">Browser permissions</h2>
    <div className="cr-list">
      <div className="cr-row-item"><i aria-hidden="true" className="ph ph-navigation-arrow" />Location<span className="account-count">{location}</span></div>
    </div>
  </main>;
}

export function Settings() {
  const { session, logOut, logOutEverywhere } = useAuth();
  const owner = session!.username;
  const { search } = useLocation();
  const page = new URLSearchParams(search).get('page');
  const [details, update] = useState(() => readDetails(owner));
  const { names } = useHiddenRankings();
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
  if (page === 'display') return <DeviceSettings />;
  if (page === 'badges') return <main className="screen account-page">
    <Heading title="Awards" fallback="/settings" />
    <MeBadges username={owner} />
  </main>;
  if (page === 'help') return <main className="screen account-page help-page">
    <Heading title="Help" fallback="/settings" />
    <section><h2>About Scooch</h2><p>Rank restaurants, follow friends and choose your next meal together.</p></section>
    <section><h2>Who sees my profile?</h2><p>Friends find you by @{owner} and can see your rankings. Your picture, display name, bio and website stay in this browser.</p></section>
    <section><h2>Where are my photos?</h2><p>Visits and photos stay in the browser you used. Save a recap card before clearing browser data.</p></section>
    <section><h2>Can’t use nearby search?</h2><p>Allow Location in your browser’s site settings, then reopen Nearby. You can also search by neighborhood.</p></section>
  </main>;
  return <main className="screen account-page settings-page">
    <Heading title="Settings" />
    <div className="settings-owner">
      <Link to="/me" aria-label="View profile" replace>
        <Portrait name={details.name || owner} photo={details.photo} />
        <span><strong className={details.name ? 'local-name' : undefined}>{details.name || '@' + owner}</strong><small>{details.name ? '@' + owner : 'View profile'}</small></span>
      </Link>
      <EditProfile username={owner} details={details} onSave={update} />
    </div>
    <h2>Preferences</h2>
    <div className="cr-list">
      <Row to="/privacy" icon="shield-check">Privacy{names?.length ? <span aria-hidden="true" className="account-count">{names.length} hidden</span> : null}</Row>
      <Row to="/settings?page=display" icon="sliders-horizontal">Display &amp; media</Row>
      <Row to="/me/taste" icon="fork-knife">Taste & diet</Row>
    </div>
    <h2>Dining history</h2>
    <div className="cr-list">
      <Row to="/settings?page=badges" icon="flag-checkered">Badges</Row>
      <Row to="/wrapped" icon="calendar-blank">Your year</Row>
      <Load read={() => getNoteCount(session!.username)}>{n =>
        <Row to="/nearby" icon="map-pin">Nearby notes <span className="muted account-count">{n}</span></Row>}
      </Load>
    </div>
    <div className="cr-list">
      <Row to="/settings?page=help" icon="question">Help &amp; about</Row>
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
