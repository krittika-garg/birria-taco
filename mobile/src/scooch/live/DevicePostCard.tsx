import type { Session } from '../../api/client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigationType } from 'react-router-dom';
import { getRankings } from '../../api/endpoints';
import { activityPortraits, preview as loadPortraits } from './activityPortraits';
import { readDetails } from './EditProfile';
import { Heading } from './AccountHeading';
import { useAuth } from '../../auth/useAuth';
import { LiveComments } from './Comments';
import { visitDraft, writeVisitDraft } from './discussion';
import { ActivityPost } from '../ActivityPost';
import { Load } from './Load';
import { watchVisits, deletePost, getPosts, changeVisitComment, VisitConflict, type DevicePost } from './postStore';
import { dismissPanel } from './useNavigationMotion';
import { placeActions } from './placeActions';
import './post.css';

export function PostPhoto({ photo, alt }: { photo: ArrayBuffer; alt: string }) {
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const url = URL.createObjectURL(new Blob([photo], { type: 'image/jpeg' }));
    ref.current!.src = url;
    return () => URL.revokeObjectURL(url);
  }, [photo]);
  return <img ref={ref} alt={alt} loading="lazy" />;
}

// A planning round trip can remount Home. Retain only the last public frame,
// never a photo, and discard the position when the visit is edited.
const lastFrame = new WeakMap<Session, { id: string; revision?: number; index: number; ratio: number }>();

export function DevicePostCard({ post, owner, remove, preview, count, score, inline, status }: { status?: string; inline?: boolean; count?: number; score?: number; post: DevicePost; owner?: string; preview?: string; remove?: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [error, setError] = useState('');
  const gallery = useRef<HTMLDivElement>(null);
  const session = useAuth().session;
  const [avatar, setAvatar] = useState(() => inline && owner && session
    ? readDetails(owner).photo || activityPortraits.get(session)?.[owner] : undefined);
  useEffect(() => {
    if (inline && owner && session && !avatar) {
      loadPortraits(session).then(demo => setAvatar(demo?.portraits[owner]));
    }
  }, [session, owner, inline, avatar]);
  const frame = inline && session && !post.private ? lastFrame.get(session) : undefined;
  const [initial] = useState(frame?.id === post.id && frame.revision === post.revision ? frame : undefined);
  const [photoIndex, selectPhoto] = useState(initial?.index ?? 0);
  const [ratio, setRatio] = useState(initial?.ratio ?? 1);
  useLayoutEffect(() => {
    const el = gallery.current;
    if (el && initial) el.scrollLeft = initial.index * el.clientWidth;
  }, [initial]);
  useEffect(() => {
    if (inline && session && !post.private && post.photos.length) {
      lastFrame.set(session, { id: post.id, revision: post.revision, index: photoIndex, ratio });
    }
  }, [inline, session, post, photoIndex, ratio]);
  const [showCaption, setShowCaption] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const { name, saved, venue, date, caption, photos, dishes, companions, id } = post;
  const lengthy = owner && (caption.length > (inline ? 130 : 200) || caption.split('\n').length > (inline ? 3 : 5));
  const { pathname, search } = useLocation();
  const origin = pathname === '/me' ? 'me' : 'feed';
  const guests = companions.split(',').map(v => v.trim()).filter(v => /^@[a-z0-9_.-]+$/i.test(v));
  const path = venue ? '/venue/' + encodeURIComponent(venue) :
    saved ? '/saved/' + encodeURIComponent(saved) : '/search?q=' + encodeURIComponent(name);

  async function erase() {
    if (!owner) return;
    setBusy(true);
    setError('');
    try {
      await deletePost(owner, id, post.revision);
      remove?.();
    } catch (e) { setError(e instanceof VisitConflict ? e.message : 'Couldn’t delete this visit. Try again.'); }
    finally { setBusy(false); }
  }
  const plan = <Link className={inline ? 'plan-from-post' : undefined} to={placeActions(name, venue, saved).plan} state={{ returnBack: true, companions: guests }} aria-label="Plan another visit">
    <i className="ph ph-calendar-plus" /><span>{inline ? 'Plan' : 'Plan again'}</span>
  </Link>;
  const more = <button className={inline ? 'ranking-more' : undefined} aria-label="More options" aria-haspopup="dialog" disabled={busy}
    onClick={() => { setConfirm(false); dialog.current?.showModal(); }}><i className="ph ph-dots-three" /></button>;
  const media = photos.length ? <div className="visit-photos">
      <div ref={gallery} data-slide={inline ? photoIndex : undefined} className="post-gallery" tabIndex={0} aria-label="Visit photos"
        style={inline ? { aspectRatio: ratio } : undefined}
        onLoad={e => {
          const img = e.target;
          if (inline && img instanceof HTMLImageElement && img === e.currentTarget.firstElementChild && img.naturalHeight) {
            setRatio(Math.max(.75, Math.min(16 / 9, img.naturalWidth / img.naturalHeight)));
          }
        }} onScroll={e => {
        const el = e.currentTarget;
        const step = (el.scrollWidth - el.clientWidth) / (photos.length - 1);
        if (step > 0) selectPhoto(Math.max(0, Math.min(photos.length - 1, Math.round(el.scrollLeft / step))));
      }}>
        {photos.map((photo, i) => <PostPhoto key={i} photo={photo} alt={name + ' photo ' + (i + 1)} />)}
      </div>
      {photos.length > 1 && <button aria-label={'Next visit photo, ' + (photoIndex + 1) + ' of ' + photos.length} onClick={() => {
        const el = gallery.current!;
        el.scrollTo({ left: ((photoIndex + 1) % photos.length) * (el.scrollWidth - el.clientWidth) / (photos.length - 1),
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      }}><span>{photoIndex + 1} / {photos.length}</span></button>}
    </div> : null;
  const stats = !!count && <small className="visit-stats">
    {count === 1 ? '1 visit' : count + ' visits'}{score != null && <b>Your score {score.toFixed(1)}</b>}
  </small>;
  return <ActivityPost author="You" origin={origin} from={pathname + search} authorTo={owner && origin !== 'me' ? '/me' : undefined}
    initial={(owner ?? preview)?.[0]?.toUpperCase()} avatar={avatar} status={status}
    detail={companions ? 'with ' + companions : ''} date={date + 'T12:00:00'}
    place={<>{name}{stats}</>} to={owner ? path : undefined} options={inline && more} media={media}
    food={inline && <>
      {media}
      <div className="food-info">
        <Link to={path} state={{ returnBack: true, from: pathname + search, tab: origin }}><b>{name}</b>{stats}</Link>
        {plan}
      </div>
    </>}>
    {post.photoNotes?.[photoIndex] && <p className="photo-note" aria-live="polite">
      {post.photoNotes[photoIndex]?.favorite && <strong>Favorite dish </strong>}{post.photoNotes[photoIndex]?.caption}
    </p>}
    {dishes.length > 0 && <p className="post-dishes">{dishes.join(', ')}</p>}
    {caption && <p className="post-caption">{lengthy && !showCaption ? <>
      {[...caption.split('\n').slice(0, inline ? 3 : 5).join('\n')].slice(0, inline ? 120 : 180).join('').replace(/\s+\S*$/, '')}…
      <button aria-expanded={false} onClick={() => setShowCaption(true)}>Read more</button>
    </> : <>{caption}{lengthy && <button aria-expanded onClick={() => setShowCaption(false)}>Show less</button>}</>}</p>}
    {post.labels?.trim() && <small className="visit-labels">{post.labels}</small>}
    {owner && <>
      <div className="post-tools">
        <LiveComments compact={inline} thread={id} owner={owner} initial={post.comments} privateVisit={post.private}
          draft={visitDraft(owner, id)} write={draft => writeVisitDraft(owner, id, draft)}
          save={change => changeVisitComment(owner, id, change)}>
          {photos.length > 0 && <PostPhoto photo={photos[photoIndex] ?? photos[0]} alt="" />}
          <b>{name}</b>{(caption || dishes.length > 0) && <p>{caption || dishes.join(', ')}</p>}
        </LiveComments>
        {!inline && <>{plan}{more}</>}
        <div className="visit-actions">
        <Link aria-label="View recap" to={'/album/' + id} state={{ returnBack: true, from: pathname + search, tab: origin }}>
          <i aria-hidden="true" className="ph ph-images" />View recap
        </Link>
        {!post.ranked && (!inline || saved) && <Link to={saved ? '/rank?id=' + encodeURIComponent(saved) : path} state={{ returnBack: true, tab: origin }}>
          {saved ? 'Rank it' : 'Open place'}
        </Link>}
        </div>
      </div>
      <dialog className="post-confirm" ref={dialog} aria-label="Post options"
        onClick={e => { if (e.target === e.currentTarget) dismissPanel(e.currentTarget); }}
        onCancel={e => { e.preventDefault(); dismissPanel(e.currentTarget); }}>
        {confirm ? <>
          <h2 className="cr-t-title2">Delete this post?</h2>
          <button onClick={() => { dialog.current?.close(); void erase(); }}>Delete</button>
        </> : <>
          <Link to={'/post?edit=' + encodeURIComponent(id)} state={{ returnBack: true, editRecap: search.includes('visits=') }} aria-label="Edit post"
            onClick={() => dialog.current?.close()}>Edit post</Link>
          <button aria-label="Delete post" onClick={() => setConfirm(true)}>Delete post</button>
        </>}
        <button onClick={() => dismissPanel(dialog.current)}>Cancel</button>
      </dialog>
      {error && <p role="alert" className="error">{error}</p>}
    </>}
  </ActivityPost>;
}

type VisitScope = 'public' | 'private';

export function MyVisits({ id, commented, home, history }: {
  id?: string; commented?: boolean; home?: boolean; history?: VisitScope;
} = {}) {
  const owner = useAuth().session!.username;
  const [revision, refresh] = useState(0);
  useEffect(() => watchVisits(owner, () => refresh(n => n + 1), id), [owner, id]);
  const list = typeof indexedDB === 'undefined' ? null :
    <Load key={JSON.stringify([owner, history, id, revision])} read={() => getPosts(owner)} failure="Couldn’t read visits on this device.">{posts => {
      const visible = posts.filter(p => (!id || p.id === id) && (!commented || p.comments.length || visitDraft(owner, p.id))
        && (history ? p.private === (history === 'private') : !p.private || (!id && !commented)));
      return <Visits initial={visible} owner={owner} single={!!id} filtered={!!commented} home={home} history={history} />;
    }}</Load>;
  return history ? <main className="sc__scroll activity-feed">
    <Heading title={history === 'private' ? 'Private visits' : 'Your visits'} />
    {list ?? <p>Visit storage unavailable.</p>}
  </main> : list;
}

function Visits({ initial, owner, single, home, filtered, history }: {
  filtered: boolean; home?: boolean; initial: DevicePost[]; owner: string; single: boolean; history?: VisitScope;
}) {
  const [posts, setPosts] = useState(initial);
  const [scores, setScores] = useState<Map<string, number>>();
  useEffect(() => {
    if (!initial.some(p => p.saved)) return;
    let active = true;
    getRankings().then(rows => {
      if (active) setScores(new Map(rows.map(r => [r.restaurant_id, r.score])));
    }).catch(() => {});
    return () => { active = false; };
  }, [initial]);
  const { state, pathname, search } = useLocation();
  const posted = useNavigationType() === 'REPLACE' && state?.posted;
  const [status, setStatus] = useState(posted);
  useEffect(() => {
    if (!posted) return;
    const timer = setTimeout(() => setStatus(''), 2200);
    return () => clearTimeout(timer);
  }, [posted]);
  const personal = posts.filter(post => post.private);
  const visible = posts.filter(post => !post.private);
  const profile = pathname === '/me';
  const photos = profile && visible.some(p => p.photos.length > 0);
  const grid = photos && new URLSearchParams(search).has('photos');
  const primary = home ? visible.find(post => post.id === state?.postedId) ?? visible[0] : undefined;
  const from = { from: pathname + search, tab: home ? 'feed' : 'me', returnBack: true };
  // Never expose private visits in a feed count or merge unrelated branches by name.
  const placeKey = (p: DevicePost) => JSON.stringify([p.private, p.venue || p.saved || p.id]);
  const counts = new Map<string, number>();
  for (const p of posts) counts.set(placeKey(p), (counts.get(placeKey(p)) ?? 0) + 1);
  function card(post: DevicePost) {
    return <DevicePostCard key={post.id} post={post} owner={owner} inline={home} status={state?.postedId === post.id ? status : undefined}
      count={single || filtered || !(post.venue || post.saved) ? undefined : counts.get(placeKey(post))}
      score={post.saved ? scores?.get(post.saved) : undefined}
      remove={() => setPosts(rows => rows.filter(item => item.id !== post.id))} />;
  }
  if (!posts.length && single) return <p className="unavailable" role="status">Visit unavailable on this device.</p>;
  if (history) return posts.length ? <section className="my-visits">{posts.map(card)}</section> :
    <div className="feed-blank"><h2>No visits here yet</h2>
      <Link to="/post" state={{ returnBack: true }}>Log a visit</Link>
    </div>;
  if (!posts.length) return null;
  return <section className="my-visits">
    {status && primary?.id !== state?.postedId && <p className="cr-t-foot" role="status">{status}</p>}
    {profile && <header className="visit-switch">
      <h2 className="display small">Your visits <span>{visible.length}</span></h2>
      {photos && <nav aria-label="Visit view">
        <Link replace to="/me" aria-label="Visits" aria-current={!grid && 'page'}><i className="ph ph-list" /></Link>
        <Link replace to="/me?photos=1" aria-label="Photos" aria-current={grid && 'page'}><i className="ph ph-images" /></Link>
      </nav>}
    </header>}
    {grid ? <div className="visit-grid">
      {visible.filter(p => p.photos.length > 0).map(p =>
        <Link key={p.id} state={from} to={'/album/' + p.id} aria-label={'View ' + p.name}>
          <PostPhoto photo={p.photos[0]} alt="" />
        </Link>)}
    </div> : primary ? card(primary) : visible.map(card)}
    {(home && visible.length > 1 || personal.length > 0) && <nav className="visit-library" aria-label="Visit history">
      {home && visible.length > 1 && <Link to="/feed?visits=1" state={from}>
        <i aria-hidden="true" className="ph ph-images" />Your visits ({visible.length})
      </Link>}
      {personal.length > 0 && <Link to="/feed?visits=private" state={from}>
        <i aria-hidden="true" className="ph ph-lock-simple" />Private visits
      </Link>}
    </nav>}
  </section>;
}
