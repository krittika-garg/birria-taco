import { VisitNote } from './VisitNote';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { Cover, mealTitle, plans } from '../../screens/GroupPlan';
import { getRankings, getVenue, listRestaurants } from '../../api/endpoints';
import { useAuth } from '../../auth/useAuth';
import { watchVisits, getPost, savePost, VisitConflict, type DevicePost } from './postStore';
import { Load } from './Load';
import { PostPhoto } from './DevicePostCard';
import { addVisitPhotos } from './visitPhotos';
import { placeActions } from './placeActions';
import { SharePlace } from './SharePlace';
import { MealLink } from './MealAlbumLink';
import { RecapCard } from './RecapCard';
import './album.css';

export function Album() {
  const owner = useAuth().session!.username;
  const { id } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [attempt, retry] = useState(0);
  const [changed, notice] = useState(false);
  function reload() {
    notice(true);
    retry(n => n + 1);
  }
  useEffect(() => watchVisits(owner, reload, id), [owner, id]);
  const heading = (edit: boolean) => <header className="account-heading">
      <button aria-label="Back" onClick={() => state?.returnBack ? navigate(-1) : navigate('/feed', { replace: true })}>
        <i className="ph ph-caret-left" />
      </button>
      <h1>Meal recap</h1>
      {edit && <Link to={'/post?edit=' + encodeURIComponent(id!)} state={{ ...state, editRecap: true, returnBack: true }} aria-label="Edit visit">
        <i className="ph ph-pencil-simple" />
      </Link>}
    </header>;
  return <main className="sc__scroll meal-recap">
    <Load key={JSON.stringify([owner, id, attempt])} read={() => getPost(owner, id!).catch(() => null)}>{post => <>
      {heading(!!post)}
      {changed && post && <p role="status">Updated in another tab. Showing the latest visit.</p>}
      {post ? <Recap initial={post} owner={owner} reload={reload} /> : post === null ? <>
        <p role="alert">Couldn’t load this recap.</p>
        <button className="cr-btn" onClick={() => retry(attempt + 1)}>Retry</button>
      </> : <p>Visit unavailable on this device.</p>}
    </>}</Load>
  </main>;
}

function Recap({ initial, owner, reload }: { reload: () => void; initial: DevicePost; owner: string }) {
  const [post, setPost] = useState(initial);
  const { name, venue, saved, fromMeal, date, caption, companions, dishes, photos } = post;
  const { pathname, state } = useLocation();
  const back = { from: pathname, returnBack: true, tab: state?.tab || 'feed' };
  const meal = fromMeal ? plans(owner).find(p => p.id === fromMeal || p.localId === fromMeal) : undefined;
  const guests = companions.split(',').map(v => v.trim()).filter(v => /^@[a-z0-9_.-]+$/i.test(v));
  const place = venue ? '/venue/' + encodeURIComponent(venue) :
    saved ? '/saved/' + encodeURIComponent(saved) : '/search?q=' + encodeURIComponent(name);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [viewing, view] = useState<number>();
  const [picks, select] = useState<ArrayBuffer[]>();
  const [composing, compose] = useState(false);
  const file = useRef<HTMLInputElement>(null);

  const [removed, undo] = useState<DevicePost>();
  const [pending, preview] = useState<ArrayBuffer[]>();
  async function change(next: ArrayBuffer[], files?: File[]) {
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      if (files) return preview(await addVisitPhotos(next, files));
      const updated = { ...post, photos: next, photoNotes: removed?.photos === next ? removed.photoNotes :
        post.photoNotes && next.map(photo => post.photoNotes?.[photos.indexOf(photo)]) };
      const savedPost = await savePost(owner, updated, true);
      undo(next.length < photos.length ? post : undefined);
      setPost(savedPost);
      select(picks?.filter(photo => next.includes(photo)));
      preview(undefined);
      view(undefined);
    } catch (e) {
      if (e instanceof VisitConflict) return reload();
      setError(e instanceof DOMException ? 'Couldn’t save photos. Check storage and retry.' : (e as Error).message); }
    finally { setBusy(false); }
  }
  const when = new Date(date + 'T12:00').toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  return <div className="recap-page">
    <time dateTime={date}>{when}</time>
    <h2><Link to={place} state={back}>{name} <i className="ph ph-caret-right" /></Link></h2>
    {venue && <Load pending="" read={() => getVenue(venue).catch(() => null)}>
      {branch => branch?.address && <small>{branch.address}</small>}
    </Load>}
    {companions && <p>With {companions}</p>}
    {photos.length > 0 && <div className="album-tiles" data-count={photos.length}>
      {photos.map((photo, i) => <button key={i} aria-label={'Open photo ' + (i + 1)} aria-haspopup="dialog" disabled={busy} onClick={() => view(i)}>
        <PostPhoto photo={photo} alt="" />
      </button>)}
    </div>}
    {removed && <div className="album-undo"><span role="status">Photo removed</span>
      <button disabled={busy} onClick={() => change(removed.photos)}>Undo</button>
    </div>}
    {!photos.length && meal && <MealLink className="recap-meal" to={'/groups/' + encodeURIComponent(meal.id)}>
      <span><Cover index={meal.cover} venue={meal.winner ? meal.winningPin?.venue : !meal.cover ? meal.pin.venue : undefined} /></span>
      <b>{mealTitle(meal)}<small>View meal</small></b>
      <i className="ph ph-caret-right" />
    </MealLink>}
    {dishes.length > 0 && <h3>{dishes.join(', ')}</h3>}
    {caption && <p className="album-note">{caption}</p>}
    {post.privateNote && <VisitNote value={post.privateNote} />}
    {photos.length < 6 || !post.private ? <div className="album-buttons">
      <input ref={file} hidden type="file" accept="image/*" multiple onChange={e => {
        const files = Array.from(e.target.files || []);
        e.target.value = '';
        if (files.length) void change(photos, files);
      }} />
      {photos.length < 6 && <button aria-label="Add photos" disabled={busy} onClick={() => file.current?.click()}>
        <i aria-hidden="true" className="ph ph-camera" />{busy ? 'Saving…' : 'Add photos'}
      </button>}
      {!post.private && <button aria-label="Make a card" aria-haspopup="dialog" disabled={busy} onClick={() => compose(true)}>
        <i className="ph ph-images" />Make a card
      </button>}
    </div> : null}
    {pending && <PhotoSelection added={pending.slice(photos.length)} busy={busy} error={error} cancel={() => { preview(undefined); setError(''); }}
      save={picked => change([...photos, ...picked])} />}
    {error && !pending && viewing === undefined && <p role="alert">{error}</p>}
    {post.private && <small>Private visit on this device</small>}
    <section className="album-next">
      <div className="album-redo">
        <Link aria-label="Plan again" className="cr-btn cr-btn--primary" to={placeActions(name, venue, saved).plan} state={{ ...back, companions: guests }}>
          <i className="ph ph-calendar-plus" />Plan again
        </Link>
        {!post.private && <SharePlace name={name} venue={venue} labeled />}
      </div>
      {fromMeal && (!meal || !!photos.length) && <MealLink to={'/groups/' + encodeURIComponent(meal?.id ?? fromMeal)}>View meal</MealLink>}
      {!post.ranked && saved && <Load pending="" read={async () => {
        try {
          const [list, ranks] = await Promise.all([listRestaurants(), getRankings()]);
          return list.some(row => row._id === saved && row.status !== 'want_to_try') &&
            !ranks.some(row => row.restaurant_id === saved);
        } catch { return false; }
      }}>{canRank => canRank && <Link to={'/rank?id=' + encodeURIComponent(saved)} state={back}>Rank it</Link>}</Load>}
    </section>
    {viewing !== undefined && <Viewer name={name} date={when} notes={post.photoNotes} photos={photos} start={viewing} close={() => { view(undefined); setError(''); }}
      change={change} busy={busy} error={error} keepLast={!caption && !dishes.length} />}
    {composing && <RecapCard dishes={dishes} picks={picks ?? photos.slice(0, 1)} set={select} name={name} photos={photos} date={when} close={() => compose(false)} />}
  </div>;
}

function PhotoSelection({ added, busy, error, cancel, save }: {
  added: ArrayBuffer[]; busy: boolean; error: string; cancel: () => void; save: (picked: ArrayBuffer[]) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [picked, select] = useState(added);
  useEffect(() => { ref.current?.showModal(); }, []);
  return <dialog ref={ref} className="venue-panel album-select" aria-label="Add to visit" onClose={cancel}>
    <h2>Add to visit</h2>
    <div>{added.map((photo, i) =>
      <button key={i} aria-label={'Add photo ' + (i + 1)} aria-pressed={picked.includes(photo)} disabled={busy}
        onClick={() => select(picked.includes(photo) ? picked.filter(p => p !== photo) : [...picked, photo])}>
        <PostPhoto photo={photo} alt="" />
      </button>)}</div>
    {error && <p role="alert">{error}</p>}
    <button className="cr-btn cr-btn--primary" disabled={!picked.length || busy} onClick={() => save(picked)}>Add {picked.length}</button>
    <button className="cr-btn" disabled={busy} onClick={cancel}>Cancel</button>
  </dialog>;
}

function Viewer({ name, date, notes, photos, start, close, change, busy, error, keepLast }: {
  name: string; date: string; notes?: DevicePost['photoNotes']; photos: ArrayBuffer[]; start: number; close: () => void; change: (photos: ArrayBuffer[]) => void;
  busy: boolean; error: string; keepLast: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(start);
  const [remove, ask] = useState(false);
  function go(n: number) {
    const el = strip.current!;
    el.scrollLeft = el.clientWidth * n;
    setIndex(n);
    ask(false);
  }
  useEffect(() => { ref.current?.showModal(); strip.current!.scrollLeft = start * strip.current!.clientWidth; }, [start]);
  const rest = photos.filter((_, i) => i !== index);
  return <dialog className="album-viewer" aria-label="Visit photo" onClose={close} ref={ref}
    onKeyDown={e => {
      if (e.key === 'ArrowLeft' && index > 0) go(index - 1);
      if (e.key === 'ArrowRight' && index < photos.length - 1) go(index + 1);
    }}>
    <header>
      <button aria-label="Close photo" onClick={close}><i className="ph ph-x" /></button>
      <span aria-live="polite">{index + 1} of {photos.length}</span>
      <button aria-label="Remove photo" disabled={busy || (keepLast && !rest.length)} onClick={() => ask(true)}><i className="ph ph-trash" /></button>
    </header>
    <div className="album-subject"><strong>{name}</strong><small>You, {date}</small></div>
    <div ref={strip} className="album-strip" onScroll={e => {
      const el = e.currentTarget;
      const active = Math.round(el.scrollLeft / el.clientWidth);
      if (active !== index && photos[active]) { setIndex(active); ask(false); }
    }}>
      {photos.map((photo,i) => <PostPhoto key={i} photo={photo} alt={'Visit photo ' + (i + 1)} />)}
    </div>
    {error && <p role="alert">{error}</p>}
    {notes?.[index] && <p className="viewer-note">{notes[index]?.favorite && <b>Favorite dish </b>}{notes[index]?.caption}</p>}
    {remove ? <footer><button disabled={busy} onClick={() => ask(false)}>Cancel</button>
      <button disabled={busy} onClick={() => change(rest)}>Remove from visit</button></footer> :
      <footer>
        <button aria-label="Previous photo" disabled={!index} onClick={() => go(index - 1)}><i className="ph ph-caret-left" /></button>
        <button disabled={busy || !index} onClick={() => change([photos[index], ...rest])}>{index ? 'Make cover' : 'Cover photo'}</button>
        <button aria-label="Next photo" disabled={index === photos.length - 1} onClick={() => go(index + 1)}><i className="ph ph-caret-right" /></button>
      </footer>}
  </dialog>;
}
