import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigationType } from 'react-router-dom';
import type { Session } from '../../api/client';
import { useAuth } from '../../auth/useAuth';
import { LiveComments } from './Comments';
import { visitDraft, writeVisitDraft } from './discussion';
import { ActivityPost } from '../ActivityPost';
import { Load } from './Load';
import { deletePost, getPosts, changeVisitComment, type DevicePost } from './postStore';
import { dismissPanel } from './useNavigationMotion';
import { placeActions } from './placeActions';
import { NextMeal } from './NextMeal';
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

export function DevicePostCard({ post, owner, remove, preview }: { post: DevicePost; owner?: string; preview?: string; remove?: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [error, setError] = useState('');
  const gallery = useRef<HTMLDivElement>(null);
  const [photoIndex, selectPhoto] = useState(0);
  const [showCaption, setShowCaption] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const { name, saved, venue, date, caption, photos, dishes, companions, id } = post;
  const lengthy = owner && (caption.length > 200 || caption.split('\n').length > 5);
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
      await deletePost(owner, id);
      remove?.();
    } catch { setError('Couldn’t delete this visit. Try again.'); }
    finally { setBusy(false); }
  }
  return <ActivityPost author="You" origin={origin} from={pathname + search} authorTo={owner && origin !== 'me' ? '/me' : undefined} initial={(owner ?? preview)?.[0]?.toUpperCase()}
    detail={companions ? 'with ' + companions : ''} date={date + 'T12:00:00'}
    place={name} to={owner ? path : undefined}
    media={photos.length ? <div className="visit-photos">
      <div ref={gallery} className="post-gallery" tabIndex={0} aria-label="Visit photos" onScroll={e => {
        const el = e.currentTarget;
        const step = (el.scrollWidth - el.clientWidth) / (photos.length - 1);
        if (step > 0) selectPhoto(Math.round(el.scrollLeft / step));
      }}>
        {photos.map((photo, i) => <PostPhoto key={i} photo={photo} alt={name + ' photo ' + (i + 1)} />)}
      </div>
      {photos.length > 1 && <button aria-label={'Next visit photo, ' + (photoIndex + 1) + ' of ' + photos.length} onClick={() => {
        const el = gallery.current!;
        el.scrollTo({ left: ((photoIndex + 1) % photos.length) * (el.scrollWidth - el.clientWidth) / (photos.length - 1),
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      }}><span>{photoIndex + 1} / {photos.length}</span></button>}
    </div> : null}>
    {dishes.length > 0 && <p className="post-dishes">{dishes.join(', ')}</p>}
    {caption && <p className="post-caption">{lengthy && !showCaption ? <>
      {[...caption.split('\n').slice(0, 5).join('\n')].slice(0, 180).join('').replace(/\s+\S*$/, '')}…
      <button onClick={() => setShowCaption(true)}>Read more</button>
    </> : <>{caption}{lengthy && <button onClick={() => setShowCaption(false)}>Show less</button>}</>}</p>}
    {owner && <>
      <div className="post-tools">
        <LiveComments thread={id} owner={owner} initial={post.comments} privateVisit={post.private}
          draft={visitDraft(owner, id)} write={draft => writeVisitDraft(owner, id, draft)}
          save={change => changeVisitComment(owner, id, change)}>
          {photos.length > 0 && <PostPhoto photo={photos[0]} alt="" />}
          <b>{name}</b>{(caption || dishes.length > 0) && <p>{caption || dishes.join(', ')}</p>}
        </LiveComments>
        <Link to={placeActions(name, venue, saved).plan} state={{ returnBack: true, companions: guests }} aria-label="Plan another visit">
          <i className="ph ph-calendar-plus" />Plan again
        </Link>
        <button aria-label="More options" aria-haspopup="dialog" disabled={busy}
          onClick={() => { setConfirm(false); dialog.current?.showModal(); }}><i className="ph ph-dots-three" /></button>
      </div>
      <div className="visit-actions">
        <Link aria-label="View recap" to={'/album/' + id} state={{ returnBack: true, from: pathname + search, tab: origin }}>
          <i aria-hidden="true" className="ph ph-images" />View recap
        </Link>
        {!post.ranked && <Link to={saved ? '/rank?id=' + encodeURIComponent(saved) : path} state={{ returnBack: true, tab: origin }}>
          {saved ? 'Rank it' : 'Open place'}
        </Link>}
      </div>
      <dialog className="post-confirm" ref={dialog} aria-label="Post options"
        onClick={e => { if (e.target === e.currentTarget) dismissPanel(e.currentTarget); }}
        onCancel={e => { e.preventDefault(); dismissPanel(e.currentTarget); }}>
        {confirm ? <>
          <h2 className="cr-t-title2">Delete this post?</h2>
          <button onClick={() => { dialog.current?.close(); void erase(); }}>Delete</button>
        </> : <>
          <Link to={'/post?edit=' + encodeURIComponent(id)} state={{ returnBack: true }} aria-label="Edit post"
            onClick={() => dialog.current?.close()}>Edit post</Link>
          <button aria-label="Delete post" onClick={() => setConfirm(true)}>Delete post</button>
        </>}
        <button onClick={() => dismissPanel(dialog.current)}>Cancel</button>
      </dialog>
      {error && <p role="alert" className="error">{error}</p>}
    </>}
  </ActivityPost>;
}

export function MyVisits({ id, commented, home }: { id?: string; commented?: boolean; home?: boolean } = {}) {
  const owner = useAuth().session!.username;
  if (typeof indexedDB === 'undefined') return home ? <NextMeal owner={owner} /> : null;
  return <Load key={owner} read={() => getPosts(owner)} failure="Couldn’t read visits on this device."
    fallback={home && <NextMeal owner={owner} />}>{posts => {
    const visible = posts.filter(p => (!id || p.id === id) && (!commented || p.comments.length || visitDraft(owner, p.id)));
    return <Visits initial={visible} owner={owner} single={!!id} home={home} />;
  }}</Load>;
}

// Only reopen a deliberately expanded journal on return to the same Feed entry.
const opened = new WeakMap<Session, string>();

function Visits({ initial, owner, single, home }: { home?: boolean; initial: DevicePost[]; owner: string; single: boolean }) {
  const [posts, setPosts] = useState(initial);
  const session = useAuth().session!;
  const { state, key } = useLocation();
  const [expanded, expand] = useState(opened.get(session) === key ||
    initial.some(p => p.id === state?.thread && p.id !== state?.postedId));
  const posted = useNavigationType() === 'REPLACE' && state?.posted;
  const [status, setStatus] = useState(posted);
  useEffect(() => {
    if (!posted) return;
    const timer = setTimeout(() => setStatus(''), 2200);
    return () => clearTimeout(timer);
  }, [posted]);
  const personal = posts.filter(post => post.private);
  const visible = posts.filter(post => !post.private);
  const fresh = home && state?.posted ? visible.find(post => post.id === state.postedId) : undefined;
  const older = visible.filter(post => post !== fresh);
  const fold = home && visible.length > 1;
  function card(post: DevicePost) {
    return <DevicePostCard key={post.id} post={post} owner={owner}
      remove={() => setPosts(rows => rows.filter(item => item.id !== post.id))} />;
  }
  if (!posts.length && single) return <p className="unavailable" role="status">Visit unavailable on this device.</p>;
  return <>
    {home && <NextMeal owner={owner} posts={posts} />}
    {posts.length > 0 && <section className="my-visits">
      <h2 className="cr-t-foot" role="status"><span>Only on this device</span>{status && <b>{status}</b>}</h2>
      {fresh && card(fresh)}
      {fold ? <details open={expanded} onToggle={e => {
        const open = e.currentTarget.open;
        if (open) opened.set(session, key);
        else opened.delete(session);
        expand(open);
      }}>
        <summary>{fresh ? 'Earlier visits' : 'Your visits'} ({older.length})</summary>
        {expanded && older.map(card)}
      </details> : older.map(card)}
      {personal.length > 0 && <details><summary>Private visits</summary>{personal.map(card)}</details>}
    </section>}
  </>;
}
