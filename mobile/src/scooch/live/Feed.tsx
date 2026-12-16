import { threadPreview } from './Activity';
import { activityPortraits } from './activityPortraits';
import { BookmarkFolder } from './BookmarkFolder';
import { feedArchive } from './routes';
import { useAuth } from '../../auth/useAuth';
import { FoodStream, FoodTitle, getSelectedDish, useFeedVenue } from './FoodStream';
import { Photo } from './Photo';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Heading } from './AccountHeading';
import { Link, useLocation, useNavigate, useOutletContext, useSearchParams } from 'react-router-dom';
import { getFeed, getPrediction, getSimilarity, listRestaurants, type Restaurant } from '../../api/endpoints';
import { LiveComments } from './Comments';
import { ActivityPost, FeedHeader } from '../ActivityPost';
import { PlanMeal } from '../../screens/Groups';
import { PartSvg } from '../Brand';
import { MyVisits } from './DevicePostCard';
import { placeActions } from './placeActions';
import { pulse } from '../motion';
import { changeRankingComment, conversation, eventKey, readReactions, updateReaction, useReactionReset, type RankingEvent, type Reaction } from './feedStore';
import { KeepPlace } from './KeepPlace';
import { SharePlace } from './SharePlace';
import { RankingOptions, HiddenNotice } from './Privacy';
import { useHiddenRankings } from './hiddenRankings';
import { Load } from './Load';

export function Prediction({ id }: { id: string }) {
  return <Load read={() => getPrediction(id)} failure="Couldn’t load your score.">{({ score, method }) =>
    score !== null && <span className="cr-t-sub">
      {method === 'ranked' ? 'Your score' : 'Predicted score'} {score.toFixed(1)}/10
    </span>}
  </Load>;
}

const reactions = { liked: 'would go back', fine: 'would try somewhere else', disliked: 'would skip it' };

type Change = Partial<Pick<Reaction, 'saved' | 'liked' | 'comments' | 'bookmark' | 'favorite' | 'folder'>>;

function Ranking({ compare, records, event, record, update, archive, options, refresh, library }: {
  compare: typeof getSimilarity; records: Reaction[]; library?: Restaurant[]; options?: ReactNode; refresh: () => void;
  event: RankingEvent; record?: Reaction; archive: boolean;
  update: (name: string, change: Change) => void;
}) {
  const { restaurantId, user, bucket, rankedAt } = event;
  const session = useAuth().session!;
  const { search, state } = useLocation();
  const inSaved = feedArchive(new URLSearchParams(search)) === 'Saved posts';
  const key = eventKey(event);
  const [error, setError] = useState(false);
  const receipt = useRef<HTMLAnchorElement>(null);
  const [notice, setNotice] = useState<'saved' | 'liked'>();
  useEffect(() => {
    if (!notice) return;
    const link = receipt.current;
    if (link && link.getBoundingClientRect().bottom > innerHeight - 96) {
      link.scrollIntoView?.({ block: 'nearest', behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
    const timer = setTimeout(() => setNotice(undefined), 3200);
    return () => clearTimeout(timer);
  }, [notice]);
  const [visible, show] = useState(typeof IntersectionObserver === 'undefined');
  const [currentDish, selectDish] = useState(() => getSelectedDish(session, restaurantId));
  const venue = useFeedVenue(restaurantId, visible);
  const row = useRef<HTMLDivElement>(null);
  // /feed omits public names. Resolve only approaching rows, never private restaurant records.
  useEffect(() => {
    if (visible) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) show(true);
    }, { rootMargin: '180px' });
    observer.observe(row.current!);
    return () => observer.disconnect();
  }, [visible]);
  // History still opens after a post rolls off the server feed.
  const read = async () => {
    const [ranking, others] = await Promise.all([
      archive && record ? { name: record.name, score: null, method: 'none' as const } : getPrediction(restaurantId),
      threadPreview(session, key),
    ]);
    return { ...ranking, others };
  };
  return <div ref={row} data-feed-row={key} className="activity-entry">
    {visible && <Load read={read} failure="Couldn’t load this restaurant.">{({ name, score, method, others }) => {
      const chosen = archive && record ? new URLSearchParams(search).has('liked')
        ? record.favorite : new URLSearchParams(search).has('saved') ? record.bookmark :
          record.discussion ?? record.bookmark ?? record.favorite : undefined;
      const branch = venue?.name === name && (!chosen || chosen.venue === venue.id) ? venue : undefined;
      const venueId = chosen ? chosen.venue : branch?.id;
      const dish = chosen ? chosen.dish : currentDish;
      const photo = chosen ? chosen.venue : restaurantId;
      const path = venueId ? '/venue/' + encodeURIComponent(venueId) : '/search?q=' + encodeURIComponent(name);
      function react(field: 'liked' | 'saved', button: HTMLElement) {
        const active = !record?.[field];
        try {
          const choice = field === 'saved' ? 'bookmark' : 'favorite';
          update(name, { [field]: active, [choice]: active ? { dish, venue: venueId, address: branch?.address ?? chosen?.address } : undefined });
          setError(false);
          setNotice(active ? field : undefined);
          if (active) pulse(button, field === 'liked');
        } catch { setError(true); }
      }
      const self = user === session.username;
      const planState = { returnBack: true, dish, companions: self ? [] : [user] };
      const planLabel = self ? 'Plan here' : 'Plan with @' + user;
      const taste = self ? null : <div className="activity-detail cr-t-sub">
        {score !== null && <b>{method === 'ranked' ? 'Your score' : 'Predicted score'} {score.toFixed(1)}/10</b>}
        <Load read={() => compare(user)} failure="Couldn’t compare tastes.">{match =>
          match?.method && match.method !== 'none' && match.overlap > 0 &&
            <span>{match.overlap} shared {match.overlap === 1 ? 'place' : 'places'}</span>}
        </Load>
      </div>;
      const avatar = activityPortraits.get(session)?.[user];
      const media = <Photo id={photo} food dish={dish} priority={!!state?.comments} link={false} />;
      return <ActivityPost avatar={avatar} origin={inSaved ? 'me' : 'feed'} food={!archive && <FoodTitle taste={taste} onDish={selectDish} id={restaurantId} author={user} name={name} venue={branch} from={'/feed' + search} />} options={options} from={'/feed' + search} author={'@' + user} authorTo={self ? '/me' : '/friends?user=' + encodeURIComponent(user)}
        place={name} to={path} dish={dish} date={rankedAt} detail={reactions[bucket]}
        media={<>{state?.comments && <span aria-hidden="true" className="thread-underlay">{media}</span>}{media}</>}>
        {archive && (dish || chosen?.address) && <Link className="archive-dish" to={path}
          state={{ tab: inSaved ? 'me' : 'feed', from: '/feed' + search, returnBack: true, dish }}>
          {dish && <strong>{dish}</strong>}{chosen?.address && <span>{chosen.address}</span>}
        </Link>}
        <div className="post-tools post-responses">
          <LiveComments thread={'ranking:' + key} owner={session.username} subject={name} postAuthor={user} portraits={activityPortraits.get(session)}
            initial={conversation(record, others)} draft={record?.draft}
            plan={<Link to={placeActions(name, venueId).plan} state={planState}>{planLabel}</Link>}
            write={draft => updateReaction(session.username, event, name, { draft,
              ...(draft ? { discussion: { dish, venue: venueId, address: branch?.address ?? chosen?.address } } : {}) })}
            save={async change => changeRankingComment(session.username, event, name, change, others)} onDismiss={refresh}>
            <Photo id={photo} food dish={dish} link={false} size={46} /><b>{name}</b><p>{dish && <>{dish}<br /></>}@{user} {reactions[bucket]}</p>
          </LiveComments>
          <button aria-label={'Like ' + name + ' on this device'} aria-pressed={!!record?.liked}
            onClick={e => react('liked', e.currentTarget)}>
            <i className={(record?.liked ? 'ph-fill' : 'ph') + ' ph-heart'} />{record?.liked && <small>1</small>}
          </button>
          <SharePlace name={name} venue={venueId} address={branch?.address ?? chosen?.address} dish={dish} suggest />
          <button aria-label={record?.saved ? 'Remove saved post for ' + name : 'Save post for ' + name}
            aria-pressed={!!record?.saved} onClick={e => react('saved', e.currentTarget)}>
            <i className={(record?.saved ? 'ph-fill' : 'ph') + ' ph-bookmark-simple'} />
          </button>
        </div>
        {error && <p role="alert">Couldn’t save. Check browser storage.</p>}
        {notice && !inSaved && <Link ref={receipt} className="post-receipt" state={{ from: '/feed' + search, returnBack: true }} to={'/feed?' + notice + '=1'}>
          <Photo id={photo} food dish={(notice === 'saved' ? record?.bookmark : record?.favorite)?.dish} link={false} size={44} />
          <span role="status"><b>{(notice === 'saved' ? record?.bookmark : record?.favorite)?.dish ?? name}</b>
            {notice === 'saved' ? 'Saved' : 'Liked'} on this device</span> View
        </Link>}
        {inSaved && record?.saved && <BookmarkFolder post={record} records={records} save={folder => update(name, { folder })} />}
        {inSaved && (venueId ?
          <KeepPlace name={name} venue={venueId} dish={dish} existing={library?.find(r => r.venue_id === venueId)} /> :
          <div className="keep-place"><Link to={path} state={{ tab: 'me', returnBack: true, from: '/feed' + search }}>
            <i className="ph ph-map-pin" />Find a location
          </Link></div>)}
        {archive && <div className="post-tools">
          {taste}
          <Link className="plan-from-post" to={placeActions(name, venueId).plan} state={planState} aria-label={'Plan a meal at ' + name}>
            <i aria-hidden="true" className="ph ph-calendar-plus" /><span>{planLabel}</span>
          </Link>
        </div>}
      </ActivityPost>;
    }}</Load>}
  </div>;
}

const filters = ['following', 'nearby', 'saved', 'liked', 'comments', 'home'] as const;
type Filter = typeof filters[number];

export function Feed() {
  const owner = useAuth().session!.username;
  return <AccountFeed owner={owner} key={owner} />;
}

function AccountFeed({ owner }: { owner: string }) {
  const [params] = useSearchParams();
  // Visible posts by the same diner share a single comparison for this feed.
  const [comparisons] = useState(() => new Map<string, ReturnType<typeof getSimilarity>>());
  function compare(user: string) {
    const known = comparisons.get(user);
    if (known) return known;
    const request = getSimilarity(user).catch(error => { comparisons.delete(user); throw error; });
    comparisons.set(user, request);
    return request;
  }
  const friendsOrigin = { from: '/feed' + useLocation().search, tab: 'feed', returnBack: true };
  const filter = filters.find(key => params.has(key)) ?? 'home';
  const post = params.get('post');
  const { state } = useLocation();
  const navigate = useNavigate();
  const item = params.get('item');
  const [records, setRecords] = useState(() => readReactions(owner));
  const { names, change } = useHiddenRankings();
  const [undo, setUndo] = useState('');
  const local = useState({ view: '', text: '' });
  const [draft, setDraft] = useOutletContext<typeof local>() ?? local;
  const [reset, setReset] = useState(0);
  useReactionReset(owner, () => {
    if (state?.thread?.startsWith('ranking:') && state.owner === owner) navigate(-1);
    setRecords(readReactions(owner));
    setDraft({ view: '', text: '' });
    setReset(n => n + 1);
  });
  const query = !item && draft.view === filter ? draft.text : '';
  function setQuery(text: string) { setDraft({ view: filter, text }); }
  const page = feedArchive(params);
  const archive = !!page || !!item;
  const rows = records.filter(r => item ? eventKey(r) === item :
    filter === 'comments' ? r.comments.length || r.draft : filter === 'saved' ? r.saved : r.liked);
  if (item && !rows.length && !reset && state?.rankingOwner === owner && state.ranking &&
      eventKey(state.ranking) === item && !names?.includes(state.ranking.user)) {
    rows.push({ ...state.ranking, liked: false, saved: false, comments: [], updatedAt: 0 });
  }
  // One account read per archive, never one per card. Recheck before writing.
  const checkLibrary = page === 'Saved posts' && rows.some(r => r.bookmark?.venue || r.favorite?.venue);
  const [library, setLibrary] = useState<Restaurant[]>();
  useEffect(() => {
    if (!checkLibrary) return;
    let active = true;
    listRestaurants().then(list => { if (active) setLibrary(list); }).catch(() => {});
    return () => { active = false; };
  }, [checkLibrary]);
  const term = query.trim().toLowerCase();
  const matches = rows.filter(r => !term || [
    r.name, r.folder, '@' + r.user, ...(filter === 'liked' ? [r.favorite?.dish, r.favorite?.address] :
      [r.bookmark?.dish, r.bookmark?.address]), r.draft?.text, r.draft?.edit?.text,
    ...r.comments.map(m => typeof m === 'string' ? m : m.text),
  ].some(text => text?.toLowerCase().includes(term)));

  function card(event: RankingEvent) {
    const key = eventKey(event);
    if (!archive && names?.includes(event.user)) {
      return key === undo ? <HiddenNotice key={key} name={event.user} undo={() => change(event.user, false)} /> : null;
    }
    return <Ranking compare={compare} records={records} library={library} key={key} event={event} record={(archive ? rows : records).find(r => eventKey(r) === key)} archive={archive}
      refresh={() => setRecords(readReactions(owner))}
      options={archive ? undefined : <RankingOptions name={event.user} change={hide => {
        if (!change(event.user, hide)) return false;
        setUndo(key);
        return true;
      }} />}
      update={(name, change) => setRecords(updateReaction(owner, event, name, change))} />;
  }

  function tab(key: Filter, text: string) {
    const switching = key === 'saved' || key === 'liked';
    return <Link replace={switching} data-return={switching ? '' : undefined} state={switching ? state : undefined} to={key === 'home' ? '/feed' : '/feed?' + key + '=1'} onClick={() => setQuery('')}
      aria-current={key === filter && !item && !post ? 'page' : undefined}>{text}</Link>;
  }
  if (params.has('visits')) return <MyVisits history={params.get('visits') === 'private' ? 'private' : 'public'} />;

  return <main className="sc__scroll activity-feed" data-discussing={!!item && state?.comments || undefined} key={reset + params.toString()}>
    {item || post ? <Heading title="Post" /> : page ?
      <Heading title={page} fallback={filter === 'comments' ? '/activity' : '/me'} /> : <>
      <FeedHeader>
        <Link to="/activity" state={friendsOrigin} aria-label="Activity"><i className="ph ph-bell cr-ico" /></Link>
        <Link to="/post" state={{ returnBack: true }} aria-label="Log a visit"><i className="ph ph-pencil-simple cr-ico" /></Link>
        <PlanMeal className="activity-plan" />
      </FeedHeader>
      <nav className="feed-sections" aria-label="Feed views">
      {tab('home', 'For you')}
      {tab('following', 'Following')}
      {tab('nearby', 'Nearby')}
      <Link to="/friends" state={friendsOrigin} aria-label="Find friends"><i className="ph ph-user-plus cr-ico" /></Link>
    </nav>
    </>}
    {post ? <MyVisits id={post} /> : archive ? <section className={item ? 'activity-following' : 'activity-following feed-history'}>
      <div className="feed-toggle">
        {!item && filter !== 'comments' && <>{tab('saved', 'Bookmarks')}{tab('liked', 'Likes')}</>}
        <span className="cr-t-foot">On this device</span>
      </div>
      {filter === 'comments' && <MyVisits commented />}
      {!item && (rows.length > 2 || query || rows.some(r => r.folder)) && <label className="cr-search">
        <i className="ph ph-magnifying-glass" />
        <input className="query cr-grow" type="search" aria-label="Search saved activity" placeholder="Place, dish, folder or person"
          value={query} onChange={e => setQuery(e.target.value)} />
        {query && <button aria-label="Clear search" onClick={e => {
          setQuery('');
          e.currentTarget.parentElement?.querySelector('input')?.focus();
        }}><i className="ph-fill ph-x-circle" /></button>}
      </label>}
      {matches.length ? matches.map(card) : <div className="feed-blank">
        <h2>{item ? 'Post unavailable' : query ? 'No matches' :
          filter === 'comments' ? 'No comments on rankings' : filter === 'saved' ? 'No saved posts yet' : 'No likes yet'}</h2>
        {!query && !item && <p>{filter === 'saved' ? 'Tap a bookmark to keep a recommendation.' :
          filter === 'liked' ? 'Tap a heart to revisit a favorite.' : 'Comment on a friend’s ranking to find it here.'}</p>}
        {query ? <button onClick={() => setQuery('')}>Clear search</button> : tab('following', 'See what friends ranked')}
      </div>}
    </section> : filter === 'nearby' ? <section className="activity-following">
      <FoodStream nearby owner={owner} events={[]} render={card} empty={null} />
    </section> : <>
      <MyVisits home />
      <section className="activity-following">
        {names === null ? <div role="alert">Can’t check hidden rankings. Check browser storage and reload.</div> :
        <Load read={getFeed} failure="Couldn’t load friends’ rankings.">{events => {
          const visible = events.filter(e => !names.includes(e.user) || eventKey(e) === undo);
          const hiddenLast = visible.length === 1 && names.includes(visible[0].user);
          const empty = events.length ? <div className="feed-blank">
            <h2>All recent rankings are hidden</h2>
            <Link to="/privacy" state={friendsOrigin}>Manage hidden rankings</Link>
          </div> : filter === 'home' ? <div className="food-friends">
            <span>No rankings yet</span>
            <Link to="/friends" state={friendsOrigin}>Find friends</Link>
          </div> : <div className="activity-empty">
            <span className="pc-seat">{PartSvg}</span>
            <h1 className="cr-t-title2">No rankings yet</h1>
            <p className="cr-t-sub">Follow friends to see where they eat.</p>
            <Link className="cr-btn cr-press cr-btn--primary" to="/friends" state={friendsOrigin}>Find friends</Link>
            <Link className="feed-search" to="/search">Explore restaurants</Link>
          </div>;
          return filter === 'home' ? <FoodStream owner={owner} events={visible} render={card} empty={empty} /> :
            visible.length ? <>{visible.map(card)}{hiddenLast && empty}</> : empty;
        }}</Load>}
      </section>
    </>}
  </main>;
}
