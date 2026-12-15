import { activityPortraits } from './activityPortraits';
import { selectCopy } from './CopyText';
import { ProfileVisibility } from './Privacy';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useHref, useLocation, useSearchParams } from 'react-router-dom';
import { ApiError, type Session } from '../../api/client';
import { follow, getFeed, getFollowers, getFollowing, getPrediction, getSimilarity, unfollow } from '../../api/endpoints';
import { useAuth } from '../../auth/useAuth';
import { Load } from './Load';
import { Heading } from './AccountHeading';
import { Photo } from './Photo';
import { getSelectedDish, useFeedVenue } from './FoodStream';
import { placeActions, verdicts } from './placeActions';
import { dismissPanel } from './useNavigationMotion';
import './people.css';

export function InviteFriend({ owner, compact }: { owner: string; compact?: boolean }) {
  const panel = useRef<HTMLDialogElement>(null);
  const path = useHref('/friends?user=' + encodeURIComponent(owner));
  const url = new URL(path, window.location.origin).href;
  const [result, set] = useState<'copied' | 'manual'>();
  useEffect(() => {
    if (result !== 'copied') return;
    const timer = setTimeout(() => set(undefined), 3000);
    return () => clearTimeout(timer);
  }, [result]);
  async function send(share: boolean) {
    set(undefined);
    try {
      if (share && navigator.share) await navigator.share({ text: 'Find me on Scooch @' + owner, url });
      else { await navigator.clipboard.writeText(url); set('copied'); }
    } catch (e) {
      if (!(e instanceof Error && e.name === 'AbortError')) set('manual');
    }
  }
  const manual = result === 'manual' && <label>Copy your link<input readOnly value={url} onFocus={e => e.target.select()} onClick={e => selectCopy(e.currentTarget)} /></label>;
  if (compact) return <>
    <button className="btn edit-profile" aria-haspopup="dialog" onClick={() => {
      set(undefined);
      panel.current?.showModal();
    }}>Share profile</button>
    <dialog className="venue-panel profile-share" ref={panel} aria-labelledby="share-handle" closedby="any"
      onCancel={e => { e.preventDefault(); dismissPanel(e.currentTarget); }}
      onClick={e => { if (e.target === e.currentTarget) dismissPanel(e.currentTarget); }}>
      <header className="share-heading">
        <span className="profile-initial" aria-hidden="true">{owner[0].toUpperCase()}</span>
        <div><h2 id="share-handle">@{owner}</h2><small>Profile link</small></div>
        <button aria-label="Close" onClick={() => dismissPanel(panel.current)}><i className="ph ph-x" /></button>
      </header>
      {manual}
      <div className="share-actions">
        {typeof navigator.share === 'function' && <button className="cr-btn cr-btn--primary" onClick={() => send(true)}><i aria-hidden="true" className="ph ph-export" />Share</button>}
        <button className="cr-btn" aria-live="polite" onClick={() => send(false)}><i aria-hidden="true" className="ph ph-link" />{result === 'copied' ? 'Link copied' : 'Copy link'}</button>
      </div>
    </dialog>
  </>;
  return <section className="friend-invite">
    <div><i className="ph ph-user-plus" /><span><b>Invite to Scooch</b><small aria-live="polite">{result === 'copied' ? 'Friend link copied' : 'Share your profile'}</small></span></div>
    <button aria-label="Copy friend link" onClick={() => send(false)}><i className={result === 'copied' ? 'ph ph-check' : 'ph ph-copy'} /></button>
    {typeof navigator.share === 'function' && <button aria-label="Share friend link" onClick={() => send(true)}><i className="ph ph-export" /></button>}
    {manual}
  </section>;
}

type Match = Awaited<ReturnType<typeof getSimilarity>>;
type Network = { following: string[]; followers: string[]; owner: string };

// Similarity is available only for existing follows. Never attribute their score to their contacts.
async function discover({ owner, following }: Network) {
  const ranked = await Promise.all(following.slice(0, 8).map(async name =>
    ({ name, match: await getSimilarity(name).catch(() => null) })));
  const similar = ranked.filter(r => r.match && r.match.method !== 'none' && r.match.score > 0)
    .sort((a, b) => b.match!.score - a.match!.score);
  const linked = new Map<string, string>();
  const sources = (similar.length ? similar.map(r => r.name) : following).slice(0, 2);
  const lists = await Promise.all(sources.map(name => getFollowing(name).catch(() => [])));
  lists.forEach((names, i) => names.forEach(n => {
    if (n !== owner && !following.includes(n) && !linked.has(n)) linked.set(n, sources[i]);
  }));
  return { similar, linked, following };
}

function taste(match: Match) {
  if (match.method === 'none') return 'Not enough shared rankings yet';
  if (match.method === 'cuisine') return match.score > 0 ? 'Similar cuisine ratings' : 'Different cuisine ratings';
  return (match.score > 0 ? 'Similar rankings' : 'Different rankings') + ' across ' + match.overlap + ' places';
}

function RecentPlace({ id, user, name, verdict }: { id: string; user: string; name: string; verdict: string }) {
  const { state } = useLocation();
  const venue = useFeedVenue(id, true);
  const branch = venue?.name === name ? venue.id : undefined;
  const dish = getSelectedDish(useAuth().session!, id);
  const from = { returnBack: true, tab: state?.tab ?? 'me', dish };
  return <div className="friend-row">
    <Link className="friend-link" state={{ ...from, previewName: name }}
      to={branch ? '/venue/' + encodeURIComponent(branch) : '/search?q=' + encodeURIComponent(name)}>
      <span className="friend-thumb"><i aria-hidden="true" className="ph ph-bowl-food" /><Photo id={id} size={50} food dish={dish} link={false} /></span>
      <span><b>{name}</b><small>{verdict}</small></span>
    </Link>
    <Link className="friend-plan" aria-label={'Plan at ' + name + ' with @' + user}
      to={placeActions(name, branch).plan} state={{ ...from, companions: [user] }}>
      <i aria-hidden="true" className="ph ph-calendar-plus" />Plan
    </Link>
  </div>;
}

function Recent({ user }: { user: string }) {
  return <Load read={getFeed}>{feed => {
    const recent = feed.filter(p => p.user === user).slice(0, 3);
    return recent.length ? <section className="recent-places">
      <h2>Recently ranked</h2>
      {recent.map(event => <Load key={event.restaurantId + event.rankedAt} read={() => getPrediction(event.restaurantId)}>{place =>
        <RecentPlace id={event.restaurantId} user={user} name={place.name} verdict={verdicts[event.bucket]} />}
      </Load>)}
    </section> : <p className="muted">No recent rankings in your feed.</p>;
  }}</Load>;
}

export function People() {
  const owner = useAuth().session!.username;
  const { state } = useLocation();
  const [params] = useSearchParams();
  const user = params.get('user');
  const current = params.get('tab');
  const tab = current === 'following' || current === 'followers' ? current : 'find';
  return <main className="screen account-page people">
    <Heading title={user ? 'Profile' : 'Find friends'} />
    {!user && <nav className="people-tabs" aria-label="Connections">
      {['Find', 'Following', 'Followers'].map(label => {
        const key = label.toLowerCase();
        return <Link key={key} to={key === 'find' ? '/friends' : '/friends?tab=' + key} replace state={state}
          aria-current={tab === key ? 'page' : undefined}>{label}</Link>;
      })}
    </nav>}
    <Connections owner={owner} tab={tab} user={user} />
    {!user && tab === 'find' && <InviteFriend owner={owner} />}
  </main>;
}

type DirectoryProps = { owner: string; tab: string; user: string | null };

function PersonHeader({ name, children }: { name: string; children?: ReactNode }) {
  const session = useAuth().session!;
  const { state } = useLocation();
  const avatar = state?.from === '/activity' ? activityPortraits.get(session)?.[name] : undefined;
  return <header>
    <span className="avatar" aria-hidden="true">{avatar ? <img src={avatar} alt="" style={{ width: '100%', borderRadius: '50%' }} /> : name[0].toUpperCase()}</span>
    <div><h2>@{name}</h2>{children}</div>
  </header>;
}

export function Connections(props: DirectoryProps) {
  const { state } = useLocation();
  const pending = state?.from === '/activity' && props.user
    ? <section className="friend-profile" aria-busy="true"><PersonHeader name={props.user}><small>&nbsp;</small></PersonHeader></section>
    : 'Checking connections…';
  return <Load key={props.owner} pending={pending} failure="Couldn’t load connections." read={async () => {
    const [following, followers] = await Promise.all([getFollowing(props.owner), getFollowers(props.owner)]);
    return { following, followers };
  }}>{data => <Directory {...data} {...props} />}</Load>;
}

// Keep successful profile opens only for the current session. Never store a raw query.
const recents = new WeakMap<Session, string[]>();
function RecentPeople({ recent, forget }: { recent: string[]; forget: (name?: string) => void }) {
  const { state } = useLocation();
  return !recent.length ? null : <section className="recent-people">
    <div className="people-section"><h2>Recent</h2><button aria-label="Clear recent people" onClick={() => forget()}>Clear all</button></div>
    {recent.map(n => <div className="friend-row" key={n}>
      <Link className="friend-link" state={{ ...state, returnBack: true, directory: true }} to={'/friends?user=' + encodeURIComponent(n)}>
        <i className="ph ph-clock-counter-clockwise" aria-hidden="true" /><b>@{n}</b>
      </Link>
      <button className="friend-hide" aria-label={'Remove ' + n + ' from recent people'} onClick={() => forget(n)}>
        <i className="ph ph-x" aria-hidden="true" />
      </button>
    </div>)}
  </section>;
}

function Directory({ owner, following: initial, followers, user, tab }: Network & DirectoryProps) {
  const session = useAuth().session!;
  const [{ recent, profile }, remember] = useState({ recent: recents.get(session) ?? [], profile: user });
  if (profile !== user) remember({ recent: recents.get(session) ?? [], profile: user });
  function forget(name?: string) {
    const next = name ? recent.filter(n => n !== name) : [];
    recents.set(session, next);
    remember({ recent: next, profile });
  }
  const [expanded, seeAll] = useState(false);
  const [following, update] = useState(initial);
  const [busy, pending] = useState('');
  const [added, announce] = useState('');
  const [error, report] = useState('');
  const [removed, undo] = useState('');
  const [friends, show] = useState<Awaited<ReturnType<typeof discover>>>();
  const explore = !user && tab === 'find';
  useEffect(() => {
    if (!explore || friends?.following === following) return;
    let active = true;
    const timer = setTimeout(() => {
      discover({ owner, following, followers }).then(data => active && show(data));
    }, 0);
    return () => { active = false; clearTimeout(timer); };
  }, [explore, owner, following, followers, friends]);
  const [hidden, hide] = useState<string[]>([]);
  const [dismissed, dismiss] = useState('');
  const [params, set] = useSearchParams();
  const { state } = useLocation();
  // Router replacements are transitions and can lag rapid input. Keep the field synchronous.
  const [{ term, scope }, type] = useState({ term: params.get('q') ?? '', scope: tab });
  if (scope !== tab) type({ term: params.get('q') ?? '', scope: tab });
  const q = (user ?? term).trim();
  const exact = handle.test(q) && q !== owner;
  const known = following.includes(q) || followers.includes(q);
  const { status, names, retry } = useLookup(exact && (user || (explore && !known)) ? q : '');
  const connects = names?.filter(n => n !== owner && n !== q);
  const resolved = user && exact && (known || status === 'found');
  useEffect(() => {
    if (!resolved || !state?.directory) return;
    const list = [q, ...(recents.get(session) ?? []).filter(n => n !== q)].slice(0, 5);
    recents.set(session, list);
  }, [session, q, resolved, state?.directory]);
  const [all, expand] = useState('');
  async function change(name: string, add: boolean) {
    pending(name);
    report('');
    try {
      await (add ? follow(name) : unfollow(name));
      update(prev => add ? [...prev, name].sort() : prev.filter(n => n !== name));
      dismiss('');
      announce(add && explore && !term ? name : '');
      undo(add ? '' : name);
    } catch (e) { report(e instanceof ApiError && e.status === 404 ? 'Account unavailable.' : 'Couldn’t update your follows. Try again.'); }
    finally { pending(''); }
  }

  function plan(name: string) {
    return <Link className="friend-plan" aria-label={'Plan a meal with @' + name}
      state={{ returnBack: true }} to={'/groups?plan=1&guest=' + encodeURIComponent(name)}>
      <i aria-hidden="true" className="ph ph-calendar-plus" />{user ? 'Plan a meal' : 'Plan'}
    </Link>;
  }
  function action(name: string) {
    const added = following.includes(name);
    return <button className={added ? 'unfollow' : 'follow'} disabled={!!busy}
      aria-label={added ? 'Unfollow ' + name : undefined} onClick={() => change(name, !added)}>
      {busy === name ? 'Saving…' : added ? 'Unfollow' : followers.includes(name) ? 'Follow back' : 'Follow'}
    </button>;
  }
  function row(name: string, detail?: string, suggested = false) {
    const added = following.includes(name);
    const relation = followers.includes(name) ? added ? 'You follow each other' : 'Follows you' : added ? 'You follow them' : '';
    return <div className="friend-row" key={name}>
      <Link className="friend-link" state={{ ...state, returnBack: true, directory: true }} to={'/friends?user=' + encodeURIComponent(name)}>
        <span className="avatar" aria-hidden="true">{name[0].toUpperCase()}</span>
        <span><b>@{name}</b>{(detail || relation) && <small>{detail || relation}</small>}</span>
      </Link>
      {added && tab !== 'following' ? plan(name) : action(name)}
      {suggested && !added && <button className="friend-hide" aria-label={'Dismiss ' + name} onClick={() => { hide([...hidden, name]); dismiss(name); }}><i className="ph ph-x" /></button>}
    </div>;
  }

  const notices = <>
    {error && <p role="alert" className="error">{error}</p>}
    {added && !q && explore && <div role="status" className="undo-follow">Following @{added}{plan(added)}</div>}
    {dismissed && explore && <div role="status" className="undo-follow">Suggestion hidden
      <button onClick={() => { hide(hidden.filter(n => n !== dismissed)); dismiss(''); }}>Undo</button>
    </div>}
    {removed && !dismissed && <div className="undo-follow" role="status">Unfollowed @{removed}
      <button disabled={!!busy} onClick={() => change(removed, true)}>Undo</button>
    </div>}
  </>;
  const problem = q === owner ? 'This is your account.' : !exact ? 'Enter a full username.' :
    status === 'missing' ? 'No account found for @' + q : status === 'error' ? retry : 'Searching…';
  if (user) return <>
    {notices}
    {exact && (known || status === 'found') ? <>
      <section className="friend-profile" data-following={following.includes(q)}>
        <PersonHeader name={q}>
          {followers.includes(q) && <small>{following.includes(q) ? 'You follow each other' : 'Follows you'}</small>}
          {!followers.includes(q) && friends?.linked.has(q) && <small>Followed by @{friends.linked.get(q)}</small>}
        </PersonHeader>
        {following.includes(q) && <Load key={q} read={() => getSimilarity(q)} failure="Couldn’t compare tastes.">{m =>
          <p className="friend-match">{taste(m)}</p>}
        </Load>}
        <div>{action(q)}{plan(q)}</div>
      </section>
      {following.includes(q) && <>
        <Recent key={'recent-' + q} user={q} />
        <ProfileVisibility name={q} />
      </>}
      {!!connects?.length && <section className="friend-connections">
        <h2>People @{q} follows</h2>
        {connects.slice(0, all === q ? connects.length : 3).map(n => <Link key={n} className="friend-link"
          state={{ ...state, directory: false, from: '/friends?user=' + encodeURIComponent(q), returnBack: true }} to={'/friends?user=' + encodeURIComponent(n)}>
          <span className="avatar" aria-hidden="true">{n[0].toUpperCase()}</span>
          <span><b>@{n}</b>{following.includes(n) && <small>You both follow</small>}</span>
          <i className="ph ph-caret-right" />
        </Link>)}
        {connects.length > 3 && <button className="friend-more" onClick={() => expand(all === q ? '' : q)}>
          {all === q ? 'Show fewer' : 'Show all ' + connects.length}
        </button>}
      </section>}
    </> : <p role="status">{problem}</p>}
    {!state?.directory && <Link className="friend-more" to="/friends" replace state={state}>Find friends</Link>}
  </>;

  const contacts = tab === 'followers' ? followers : tab === 'following' ? following :
    [...new Set([...following, ...followers])];
  const discovered = explore && friends?.following === following ? friends : undefined;
  const fresh = (name: string) => !!q || !recent.includes(name);
  const similar = (discovered?.similar ?? []).filter(r => fresh(r.name) && (q || r.name !== added));
  const others = following.filter(n => n !== added && fresh(n));
  const suggestions = [...(discovered?.linked.keys() ?? [])]
    .filter(n => fresh(n) && !hidden.includes(n) && matches(n, q));
  const back = followers.filter(n => fresh(n) && !following.includes(n) && !suggestions.includes(n) && !hidden.includes(n));
  const recommendations = <>
    {!!suggestions.length && <section><div className="people-section"><h2>Suggested for you</h2>
      {!q && suggestions.length > 3 && <button aria-expanded={expanded} onClick={() => seeAll(!expanded)}>{expanded ? 'Show fewer' : 'See all'}</button>}</div>
      {suggestions.slice(0, expanded || q ? suggestions.length : 3).map(n => row(n, 'Followed by @' + discovered?.linked.get(n), true))}
    </section>}
    {!q && explore && !!back.length && <section><h2>Follow back</h2>{back.slice(0, 3).map(n => row(n))}</section>}
  </>;
  const results = contacts.filter(n => matches(n, q) && !suggestions.includes(n));
  return <>
    <AccountSearch label="Username to follow" value={term} set={value => {
      type({ term: value, scope: tab });
      report('');
      const next = new URLSearchParams(params);
      if (value) next.set('q', value); else next.delete('q');
      set(next, { state, replace: true });
    }} />
    {notices}
    {q || !explore ? <div>
      {explore && q && !results.includes(q) && !suggestions.includes(q) && (known || status === 'found') && row(q)}
      {results.map(n => {
        const match = similar.find(r => r.name === n)?.match;
        return row(n, match ? taste(match) : undefined);
      })}
      {q && !explore && !results.length && <Link className="friend-more"
        to={'/friends?q=' + encodeURIComponent(q)} state={state} replace>Search all people</Link>}
      {!results.length && !suggestions.length && (!q || explore) && !known && status !== 'found' && <p role="status" className="muted">{q ? problem :
        tab === 'followers' ? 'No followers yet.' : 'You aren’t following anyone yet.'}</p>}
    </div> : <>
      <RecentPeople recent={recent} forget={forget} />
      {!!similar.length && <section><h2>Similar tastes</h2>
        {similar.slice(0, 3).map(r => row(r.name, r.match!.overlap ? r.match!.overlap + ' places in common' : taste(r.match!)))}
      </section>}
      {!discovered && !!following.length && <p role="status">Finding matches…</p>}
      {!!discovered && !similar.length && !!others.length && <section><h2>Plan with friends</h2>
        {others.slice(0, 3).map(n => row(n))}
      </section>}
      {!contacts.length && <p className="muted">Enter an exact username or share your link to get started.</p>}
    </>}
    {recommendations}
  </>;
}

const handle = /^[A-Za-z0-9_-]{3,30}$/;
const matches = (name: string, text: string) => name.toLowerCase().includes(text.toLowerCase());

// Use the exact-account endpoint. Do not post a follow to find out whether an account exists.
function useLookup(name: string) {
  const [attempt, check] = useState(0);
  const [result, set] = useState<{ name: string; names?: string[]; status: 'found' | 'missing' | 'error' }>();
  useEffect(() => {
    if (!name) return;
    let active = true;
    const timer = setTimeout(() => {
      getFollowing(name).then(names => active && set({ name, names, status: 'found' }))
        .catch(e => active && set({ name, status: e instanceof ApiError && e.status === 404 ? 'missing' : 'error' }));
    }, 300);
    return () => { clearTimeout(timer); active = false; };
  }, [name, attempt]);
  const status = name && result?.name === name ? result.status : undefined;
  return { status, names: result?.name === name ? result.names : undefined, retry: <>Couldn’t check this username. <button type="button" className="friend-retry"
    onClick={() => { set(undefined); check(attempt + 1); }}>Retry</button></> };
}

function AccountSearch({ label, value, set }: { label: string; value: string; set: (value: string) => void }) {
  const input = useRef<HTMLInputElement>(null);
  return <div className="friend-search"><i className="ph ph-magnifying-glass" aria-hidden="true" />
    <input type="search" aria-label={label} ref={input} placeholder="Search by username" autoCapitalize="none"
      spellCheck={false} autoCorrect="off" autoComplete="off" maxLength={31}
      value={value} onChange={e => set(e.target.value.trimStart().replace(/^@/, ''))}
      onKeyDown={e => {
        if (e.key === 'Enter') { e.preventDefault(); e.currentTarget.blur(); }
        if (e.key === 'Escape' && value) { e.preventDefault(); e.stopPropagation(); set(''); }
      }} />
    {value && <button type="button" aria-label="Clear username" onClick={() => { set(''); input.current?.focus(); }}>
      <i className="ph-fill ph-x-circle" />
    </button>}
  </div>;
}

export function PeoplePicker({ selected, onChange }: { selected: string[]; onChange: (names: string[]) => void }) {
  const owner = useAuth().session!.username;
  const [term, set] = useState('');
  const query = term.trim();
  const [order] = useState(selected);
  const { status, retry } = useLookup(handle.test(query) && query !== owner && !selected.includes(query) ? query : '');
  return <div className="guest-search">
    <AccountSearch label="Find a guest" value={term} set={set} />
    <Load read={() => getFollowing(owner).catch(() => null)}>{names => {
      const choices = [...new Set([...order, ...(names ?? []), ...selected, ...(status === 'found' ? [query] : [])])]
        .filter(n => matches(n, query));
      return <div className="meal-choices">{choices.map(n => <label key={n}>
        <span>@{n}</span>
        <input type="checkbox" aria-label={'@' + n} checked={selected.includes(n)} onChange={e => {
          onChange(e.target.checked ? [...selected, n] : selected.filter(g => g !== n));
          set('');
        }} />
      </label>)}
        {!names && <small role="status">Following list unavailable. Search by exact username.</small>}
        {!choices.length && query && <small role="status">{query === owner ? 'You’re already hosting.' :
          !handle.test(query) ? 'Enter a full username.' : status === 'missing' ? 'No account found. You can still send the link.' :
          status === 'error' ? retry : 'Searching…'}</small>}
      </div>;
    }}</Load>
  </div>;
}
