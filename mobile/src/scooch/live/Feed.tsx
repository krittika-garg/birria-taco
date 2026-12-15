import type { Session } from '../../api/client';
import { useAuth } from '../../auth/useAuth';
import { Photo } from './Photo';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Heading } from './AccountHeading';
import { Link, useLocation, useOutletContext, useSearchParams } from 'react-router-dom';
import { getFeed, getPrediction, getSimilarity } from '../../api/endpoints';
import { ActivityPost, Comments, FeedHeader } from '../ActivityPost';
import { PlanMeal } from '../../screens/Groups';
import { PartSvg } from '../Brand';
import { MyVisits } from './DevicePostCard';
import { placeActions } from './placeActions';
import { pulse } from '../motion';
import { eventKey, readReactions, updateReaction, useReactionReset, type RankingEvent, type Reaction } from './feedStore';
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

// Returning from a plan should reopen the specific comparisons the diner was making.
const comparisons = new WeakMap<Session, Set<string>>();

type Change = Partial<Pick<Reaction, 'saved' | 'liked' | 'comments'>>;

function Ranking({ event, record, update, archive, options }: {
  options?: ReactNode;
  event: RankingEvent; record?: Reaction; archive: boolean;
  update: (name: string, change: Change) => void;
}) {
  const { restaurantId, user, bucket, rankedAt } = event;
  const session = useAuth().session!;
  const { search } = useLocation();
  const key = eventKey(event);
  const [open, setOpen] = useState<boolean | undefined>(() => comparisons.get(session)?.has(key) || undefined);
  const [error, setError] = useState(false);
  const [notice, setNotice] = useState<'saved' | 'liked'>();
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(undefined), 3200);
    return () => clearTimeout(timer);
  }, [notice]);
  function toggle() {
    const expanded = comparisons.get(session) ?? new Set();
    if (open) expanded.delete(key);
    else expanded.add(key);
    comparisons.set(session, expanded);
    setOpen(!open);
  }
  const [visible, show] = useState(typeof IntersectionObserver === 'undefined');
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
  const read = () => archive && record ? Promise.resolve({ name: record.name, score: null, method: 'none' as const }) :
    getPrediction(restaurantId);
  return <div ref={row} className="activity-entry">
    {visible && <Load read={read} failure="Couldn’t load this restaurant.">{({ name, score, method }) => {
      function react(field: 'liked' | 'saved', button: HTMLElement) {
        const active = !record?.[field];
        try {
          update(name, { [field]: active });
          setError(false);
          setNotice(active ? field : undefined);
          if (active) pulse(button, field === 'liked');
        } catch { setError(true); }
      }
      return <ActivityPost options={options} from={'/feed' + search} author={'@' + user} authorTo={'/friends?user=' + encodeURIComponent(user)}
        place={name} to={'/search?q=' + encodeURIComponent(name)} date={rankedAt} detail={reactions[bucket]}
        media={<Photo id={restaurantId} food />}>
        <div className="post-tools post-responses">
          <Comments initial={record?.comments} thread={key} subject={name}
            save={async comments => update(name, { comments })}>
            <b>{name}</b><p>@{user} {reactions[bucket]}</p>
          </Comments>
          <button aria-label={'Like ' + name + ' on this device'} aria-pressed={!!record?.liked}
            onClick={e => react('liked', e.currentTarget)}>
            <i className={(record?.liked ? 'ph-fill' : 'ph') + ' ph-heart'} />
          </button>
          <SharePlace name={name} />
          <button aria-label={record?.saved ? 'Remove saved post for ' + name : 'Save post for ' + name}
            aria-pressed={!!record?.saved} onClick={e => react('saved', e.currentTarget)}>
            <i className={(record?.saved ? 'ph-fill' : 'ph') + ' ph-bookmark-simple'} />
          </button>
        </div>
        {error && <p role="alert">Couldn’t save. Check browser storage.</p>}
        {notice && <Link className="post-receipt" to={'/feed?' + notice + '=1'}>
          <span role="status">{notice === 'saved' ? 'Saved' : 'Liked'} on this device</span> View
        </Link>}
        <div className="post-tools">
          <button className="activity-match" aria-expanded={!!open} onClick={toggle}>
            Taste match <i aria-hidden="true" className="ph ph-caret-down" />
          </button>
          <Link className="plan-from-post" to={placeActions(name).plan} state={{ returnBack: true, companions: [user] }} aria-label={'Plan a meal at ' + name}>
            <i aria-hidden="true" className="ph ph-calendar-plus" /><span>Plan with @{user}</span>
          </Link>
        </div>
        <div className="activity-reveal" inert={!open}>
          <div className="activity-detail cr-t-sub">
            {open !== undefined && <>
              {score !== null && <b>{method === 'ranked' ? 'Your score' : 'Predicted score'} {score.toFixed(1)}/10</b>}
              <Load read={() => getSimilarity(user)} failure="Couldn’t compare your tastes.">{match =>
                <span>{match.method === 'none' ? 'Not enough shared tastes yet.' :
                  `${match.overlap} shared ${match.overlap === 1 ? 'place' : 'places'}`}</span>}
              </Load>
            </>}
          </div>
        </div>
      </ActivityPost>;
    }}</Load>}
  </div>;
}

const filters = ['following', 'saved', 'liked', 'comments'] as const;
type Filter = typeof filters[number];

export function Feed() {
  const owner = useAuth().session!.username;
  return <AccountFeed owner={owner} key={owner} />;
}

function AccountFeed({ owner }: { owner: string }) {
  const [params] = useSearchParams();
  const friendsOrigin = { from: '/feed' + useLocation().search, tab: 'feed', returnBack: true };
  const filter = filters.find(key => params.has(key)) ?? 'following';
  const post = params.get('post');
  const item = params.get('item');
  const [records, setRecords] = useState(() => readReactions(owner));
  const { names, change } = useHiddenRankings();
  const [undo, setUndo] = useState('');
  const local = useState({ view: '', text: '' });
  const [draft, setDraft] = useOutletContext<typeof local>() ?? local;
  const [reset, setReset] = useState(0);
  useReactionReset(owner, () => {
    setRecords(readReactions(owner));
    setDraft({ view: '', text: '' });
    setReset(n => n + 1);
  });
  const query = !item && draft.view === filter ? draft.text : '';
  function setQuery(text: string) { setDraft({ view: filter, text }); }
  const archive = filter !== 'following' || !!item;
  const rows = records.filter(r => item ? eventKey(r) === item :
    filter === 'comments' ? r.comments.length : filter === 'saved' ? r.saved : r.liked);
  const matches = rows.filter(r => !query || [r.name, '@' + r.user, ...r.comments].some(text =>
    text.toLowerCase().includes(query.trim().toLowerCase())));

  function card(event: RankingEvent) {
    const key = eventKey(event);
    if (!archive && names?.includes(event.user)) {
      return key === undo ? <HiddenNotice key={key} name={event.user} undo={() => change(event.user, false)} /> : null;
    }
    return <Ranking key={key} event={event} record={records.find(r => eventKey(r) === key)} archive={archive}
      options={archive ? undefined : <RankingOptions name={event.user} change={hide => {
        if (!change(event.user, hide)) return false;
        setUndo(key);
        return true;
      }} />}
      update={(name, change) => setRecords(updateReaction(owner, event, name, change))} />;
  }

  function tab(key: Filter, text: string) {
    return <Link to={key === 'following' ? '/feed' : '/feed?' + key + '=1'} onClick={() => setQuery('')}
      aria-current={key === filter && !item && !post ? 'page' : undefined}>{text}</Link>;
  }
  return <main className="sc__scroll activity-feed" key={reset + params.toString()}>
    {item || post ? <Heading title="Post" /> : <>
      <FeedHeader>
        <Link to="/activity" state={friendsOrigin} aria-label="Activity"><i className="ph ph-bell cr-ico" /></Link>
        <Link to="/post" state={{ returnBack: true }} aria-label="Log a visit"><i className="ph ph-pencil-simple cr-ico" /></Link>
        <PlanMeal className="activity-plan" />
      </FeedHeader>
      <nav className="feed-sections" aria-label="Feed views">
      {tab('following', 'Following')}
      <Link to="/search?picks=1" state={friendsOrigin}>Picks</Link>
      <Link to="/feed?saved=1" aria-current={!item && !post && (filter === 'saved' || filter === 'liked') ? 'page' : undefined}
        onClick={() => setQuery('')}>Saved</Link>
      {tab('comments', 'Comments')}
      <Link to="/friends" state={friendsOrigin} aria-label="Find friends"><i className="ph ph-user-plus cr-ico" /></Link>
    </nav>
    </>}
    {post ? <MyVisits id={post} /> : archive ? <section className={item ? 'activity-following' : 'activity-following feed-history'}>
      <div className="feed-toggle">
        {!item && filter !== 'comments' && <>{tab('saved', 'Bookmarks')}{tab('liked', 'Likes')}</>}
        <span className="cr-t-foot">On this device</span>
      </div>
      {filter === 'comments' && <MyVisits commented />}
      {!item && (rows.length > 2 || query) && <label className="cr-search">
        <i className="ph ph-magnifying-glass" />
        <input className="query cr-grow" type="search" aria-label="Search saved activity" placeholder="Place, person or comment"
          value={query} onChange={e => setQuery(e.target.value)} />
      </label>}
      {matches.length ? matches.map(card) : <div className="feed-blank">
        <h2>{item ? 'Post unavailable' : query ? 'No matches' :
          filter === 'comments' ? 'No comments on rankings' : filter === 'saved' ? 'No saved posts yet' : 'No likes yet'}</h2>
        {!query && !item && <p>{filter === 'saved' ? 'Tap a bookmark to keep a recommendation.' :
          filter === 'liked' ? 'Tap a heart to revisit a favorite.' : 'Comment on a friend’s ranking to find it here.'}</p>}
        {query ? <button onClick={() => setQuery('')}>Clear search</button> : tab('following', 'See what friends ranked')}
      </div>}
    </section> : <>
      <MyVisits home />
      <section className="activity-following">
        {names === null ? <div role="alert">Can’t check hidden rankings. Check browser storage and reload.</div> :
        <Load read={getFeed} failure="Couldn’t load friends’ rankings.">{events => {
          const cards = events.map(card).filter(Boolean);
          if (cards.length) return cards;
          if (events.length) return <div className="feed-blank">
            <h2>All recent rankings are hidden</h2>
            <Link to="/privacy" state={friendsOrigin}>Manage hidden rankings</Link>
          </div>;
          return <div className="activity-empty">
            <span className="pc-seat">{PartSvg}</span>
            <h1 className="cr-t-title2">No rankings yet</h1>
            <p className="cr-t-sub">Follow friends to see where they eat.</p>
            <Link className="cr-btn cr-press cr-btn--primary" to="/friends" state={friendsOrigin}>Find friends</Link>
            <Link className="feed-search" to="/search">Explore restaurants</Link>
          </div>;
        }}</Load>}
      </section>
    </>}
  </main>;
}
