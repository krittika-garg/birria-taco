import { VisitPicker } from './VisitPicker';
import { VisitNote } from './VisitNote';
import { addVisitPhotos } from './visitPhotos';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { getFollowing, getVenue, getVenueMenu, getRankings, listRestaurants } from '../../api/endpoints';
import { useAuth } from '../../auth/useAuth';
import { VenuePicker } from '../../components/VenuePicker';
import type { Session } from '../../api/client';
import { dismissPanel } from './useNavigationMotion';
import { Photo } from './Photo';
import { Load } from './Load';
import { DevicePostCard, PostPhoto } from './DevicePostCard';
import { getPost, savePost, VisitConflict, type DevicePost } from './postStore';
import { PhotoEditor } from './PhotoEditor';
import './post.css';

function today(date = new Date()) {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

async function visited() {
  const [all, ranks] = await Promise.all([listRestaurants(), getRankings().catch(() => [])]);
  const ordered = ranks.map(r => r.restaurant_id);
  return all.filter(row => row.status === 'visited' || ordered.includes(row._id))
    .reverse().sort((a, b) => ordered.indexOf(a._id) - ordered.indexOf(b._id))
    .map(({ _id, name, venue_id, cuisine, city }) => ({ cuisine, city, saved: _id, name, venue: venue_id ?? undefined, ranked: ordered.includes(_id) }));
}

export function PostComposer() {
  const [params] = useSearchParams();
  const owner = useAuth().session!.username;
  const edit = params.get('edit');
  const [attempt, reload] = useState(0);
  const { state } = useLocation();
  const when = new Date(state?.mealWhen);
  const startingDish = params.get('venue') && params.has('rank') && typeof state?.dish === 'string' ? state.dish.trim() : '';
  const fromMeal = typeof state?.fromMeal === 'string' ? state.fromMeal : undefined;
  if (edit) return <Load key={JSON.stringify([owner, edit, attempt])} read={() => getPost(owner, edit)}>{post =>
    post ? <Editor initial={post} owner={owner} reload={() => reload(n => n + 1)} /> :
      <main className="screen"><h1>Post unavailable</h1><Link to="/feed">Back to feed</Link></main>}
  </Load>;
  return <Editor key={params.toString()} owner={owner} initial={{
    id: '', name: params.get('name')?.trim() ?? '', venue: params.get('venue') || undefined,
    saved: params.get('saved') || undefined, ranked: params.has('rank'), fromMeal,
    date: fromMeal && state?.mealWhen && when <= new Date() ? today(when) : today(), caption: '', companions: '',
    photos: [], dishes: startingDish ? [startingDish] : [], comments: [], private: false,
  }} />;
}

// Browser Back can bypass Cancel. Keep one interrupted visit in this signed-in session.
const drafts = new WeakMap<Session, { key: string; post: DevicePost; dish: string }>();

function Editor({ initial, owner, reload }: { reload?: () => void; initial: DevicePost; owner: string }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const session = useAuth().session!;
  const { state } = useLocation();
  const key = JSON.stringify([params.toString(), initial.fromMeal]);
  const members: string[] = Array.isArray(state?.companions) ? state.companions.filter((handle: unknown) =>
    typeof handle === 'string' && /^@[a-z0-9_.-]+$/i.test(handle) && handle !== '@' + owner) : [];
  const [draft] = useState(() => {
    const last = drafts.get(session);
    return last?.key === key ? last : undefined;
  });
  const [post, setPost] = useState(draft?.post ?? initial);
  const [editingPhoto, editPhoto] = useState<number>();
  const [dish, setDish] = useState(draft?.dish ?? '');
  const [friends, setFriends] = useState<string[]>([]);
  useEffect(() => {
    let active = true;
    getFollowing(owner).then(rows => { if (active) setFriends(rows); }).catch(() => {});
    return () => { active = false; };
  }, [owner]);
  const options = [...new Set([...members, ...friends.filter(name => name !== owner).map(name => '@' + name)])];
  const names = post.companions.split(',').map(v => v.trim()).filter(Boolean);
  const [pickingFriends, showFriends] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const dirty = post.labels !== initial.labels || post.privateNote !== initial.privateNote || JSON.stringify(post.photoNotes) !== JSON.stringify(initial.photoNotes)
    || !!dish.trim() || post.caption.trim() !== initial.caption.trim()
    || post.companions.trim() !== initial.companions.trim() || post.date !== initial.date
    || post.private !== initial.private || post.photos.length !== initial.photos.length
    || post.photos.some((photo, i) => photo !== initial.photos[i])
    || post.dishes.length !== initial.dishes.length || post.dishes.some((name, i) => name !== initial.dishes[i])
    || (!!post.id && (post.name !== initial.name || post.venue !== initial.venue || post.saved !== initial.saved));
  useEffect(() => {
    if (dirty) drafts.set(session, { key, post, dish });
    else if (drafts.get(session)?.key === key) drafts.delete(session);
  }, [session, dirty, key, post, dish]);
  function clearDraft() {
    if (drafts.get(session)?.key === key) drafts.delete(session);
  }
  const [review, setReview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [conflict, setConflict] = useState(false);
  const [allVisits, showVisits] = useState(false);
  const [manual, setManual] = useState<string>();
  const [selecting, setSelecting] = useState(!post.name);
  const discard = useRef<HTMLDialogElement>(null);
  const camera = useRef<HTMLInputElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const [removed, setRemoved] = useState<{ photo: ArrayBuffer; index: number; note?: NonNullable<DevicePost["photoNotes"]>[number] }[]>([]);
  const screen = useRef<HTMLElement>(null);
  useEffect(() => {
    const viewport = window.visualViewport;
    const editor = screen.current!.parentElement!;
    function resize() {
      const height = viewport?.height ?? innerHeight;
      editor.style.setProperty('--edit-height', height + 'px');
      editor.style.setProperty('--edit-lift', Math.max(0, innerHeight - height - (viewport?.offsetTop ?? 0)) + 'px');
      editor.toggleAttribute('data-small', height < 470);
      const field = document.activeElement;
      if (field && editor.contains(field) && field.matches('input,textarea')) {
        field.scrollIntoView?.({ block: 'nearest' });
      }
    }
    resize();
    viewport?.addEventListener('resize', resize);
    return () => viewport?.removeEventListener('resize', resize);
  }, []);
  const invalidDate = !post.date || post.date > today();
  const patch = (change: Partial<DevicePost>) => setPost(old => ({ ...old, ...change }));
  function choose(name: string, venue?: string, saved?: string, ranked = false) {
    patch({ name, venue, saved, ranked, dishes: name === post.name && venue === post.venue ? post.dishes : [] });
    setSelecting(false);
    setExpanded(false);
    setManual(undefined);
    if (name !== post.name || venue !== post.venue) setDish('');
  }
  function cancel() {
    if (busy) return;
    if (review) { setReview(false); setError(''); }
    else if (manual !== undefined) setManual(undefined);
    else if (selecting && post.name) setSelecting(false);
    else if (dirty) {
      discard.current?.showModal();
      discard.current?.querySelector<HTMLButtonElement>('button:last-child')?.focus();
    }
    else exit();
  }
  function exit() {
    clearDraft();
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate('/feed', { replace: true });
  }
  useEffect(() => { screen.current?.scrollTo?.(0, 0); }, [review, selecting]);

  async function addPhotos(files: File[]) {
    if (!files.length) return;
    setBusy(true);
    setError('');
    try {
      patch({ photos: await addVisitPhotos(post.photos, files) });
      setRemoved([]);
    }
    catch (error) { setError((error as Error).message); }
    finally { setBusy(false); }
  }
  function undoRemoval() {
    const { photo, index, note } = removed[removed.length - 1];
    const photos = [...post.photos];
    photos.splice(index, 0, photo);
    const photoNotes = post.photos.map((_, i) => post.photoNotes?.[i]);
    photoNotes.splice(index, 0, note);
    patch({ photos, photoNotes });
    setRemoved(removed.slice(0, -1));
    setError('');
  }
  function reorder(index: number, target: number, note = post.photoNotes?.[index], replacement?: ArrayBuffer) {
    const photos = [...post.photos];
    const photoNotes = photos.map((_, i) => post.photoNotes?.[i]);
    photos.splice(target, 0, ...photos.splice(index, 1));
    if (replacement) photos[target] = replacement;
    photoNotes.splice(index, 1);
    photoNotes.splice(target, 0, note);
    patch({ photos, photoNotes });
    editPhoto(undefined);
    requestAnimationFrame(() => {
      const button = screen.current?.querySelectorAll<HTMLButtonElement>('.photo-edit')[target];
      button?.focus({ preventScroll: true });
      button?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
    });
  }
  async function publish() {
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      const id = post.id || String(Date.now());
      const updated = { ...post, id, caption: post.caption.trim(),
        companions: post.companions.trim(), dishes, comments: initial.comments };
      if (post.id) await savePost(owner, updated, true);
      else await savePost(owner, updated);
      clearDraft();
      if (state?.editRecap && post.id) return navigate(-1);
      if (post.fromMeal && !post.id) return navigate('/album/' + id, {
        replace: true, state: { tab: state?.tab ?? 'groups', from: '/groups/' + encodeURIComponent(post.fromMeal), returnBack: true },
      });
      navigate('/feed', { replace: true, state: { postedId: id, posted: post.private ? 'Saved privately' : post.id ? 'Changes saved' : 'Visit saved' } });
    } catch (error) {
      if (error instanceof VisitConflict) setConflict(true);
      else setError('Couldn’t save. Check storage and retry.');
      setBusy(false);
    }
  }
  const dishes = dish.trim() ? [...new Set([...post.dishes, dish.trim()])] : post.dishes;
  const hasContent = post.caption.trim() || post.photos.length || dishes.length;
  const ready = post.name && !invalidDate && hasContent;
  return <main className="post-editor" onKeyDown={e => {
    if (editingPhoto === undefined && e.key === 'Escape' && !discard.current?.open) cancel();
  }}>
    <header className="account-heading">
      <button className="cr-icon-btn" aria-label={review ? 'Edit post' : 'Cancel'} onClick={cancel} disabled={busy}>
        <i className={'ph cr-ico ' + (review || (selecting && post.name) ? 'ph-caret-left' : 'ph-x')} />
      </button>
      <h1>{review ? 'Review post' : selecting && post.name ? 'Change place' : post.id ? 'Edit visit' : selecting ? 'Where did you eat?' : params.has('rank') ? 'Write a post' : 'Log a visit'}</h1>
      {!selecting && !review && <button className="post-preview" disabled={!ready || busy}
        onClick={() => { setError(''); setReview(true); }}>Preview</button>}
    </header>
    <section ref={screen} onFocus={e => {
      const field = e.target;
      if (field.matches('input,textarea')) requestAnimationFrame(() => field.scrollIntoView?.({ block: 'nearest' }));
    }}>
      {selecting ? manual !== undefined ? <form className="stack" onSubmit={e => {
        e.preventDefault();
        if (manual.trim()) choose(manual.trim());
      }}>
        <label className="field">Place name<input autoFocus value={manual} maxLength={120} onChange={e => setManual(e.target.value)} /></label>
        <button className="btn primary" disabled={!manual.trim()}>Use place</button>
        <button className="btn link" type="button" onClick={() => setManual(undefined)}>Search instead</button>
      </form> : <>
        <VenuePicker live onPick={venue => choose(venue.name, venue.id)} onManual={setManual} />
        <Load read={visited} failure="Couldn’t load your visits.">{rows => rows.length > 0 && <div className="post-recent">
          <h2 className="cr-t-headline">From your lists</h2>
          {(allVisits ? rows : rows.slice(0, 6)).map(row => <button key={row.saved} onClick={() => choose(row.name, row.venue, row.saved, row.ranked)}>
            <Photo id={row.venue ?? row.saved} size={48} />
            <span><b>{row.name}</b><small>{[row.cuisine, row.city].filter(Boolean).join(', ')}</small></span>
            <i className="ph ph-caret-right" /></button>)}
          {rows.length > 6 && <button onClick={() => showVisits(!allVisits)} aria-expanded={allVisits}>
            {allVisits ? 'Show less' : 'See all visits'}
          </button>}
        </div>}</Load>
      </> :
      review ? <DevicePostCard preview={owner} post={{ ...post, dishes }} /> :
      <>
        <button className="post-place" onClick={() => setSelecting(true)}>
          <Photo id={post.venue ?? post.saved} size={48} />
          <div><b>{post.name}</b>
            {post.venue && <Load key={post.venue} pending="" read={async () => {
              try { return await getVenue(post.venue!); } catch { return null; }
            }}>{branch => branch?.id === post.venue && branch?.address && <small>{branch.address}</small>}</Load>}
          </div><span>Change</span>
        </button>
        <div className="post-content">
          <div className="post-strip">
            {post.photos.map((photo, i) => <div key={i}>
              <button className="photo-edit" aria-label={'Edit photo ' + (i + 1)} aria-haspopup="dialog" disabled={busy} onClick={() => editPhoto(i)}>
                <PostPhoto photo={photo} alt={'Photo ' + (i + 1)} />
                <i className={'ph ' + (post.photoNotes?.[i]?.favorite ? 'ph-heart' : 'ph-pencil-simple')} />
              </button>
              {post.photos.length > 1 && (i === 0 ? <span>Cover</span> :
                <button className="move-photo" aria-label={'Make photo ' + (i + 1) + ' cover'} onClick={() => {
                  reorder(i, 0);
                }}>Make cover</button>)}
              <button disabled={busy} onClick={() => {
                setRemoved([...removed, { photo, index: i, note: post.photoNotes?.[i] }]);
                patch({ photos: post.photos.filter((_, j) => j !== i),
                  photoNotes: post.photoNotes?.filter((_, j) => j !== i) });
                setError('');
              }}
                aria-label={'Remove photo ' + (i + 1)}><i className="ph-bold ph-x" /></button>
            </div>)}
            {post.photos.length < 6 && <button aria-label={busy ? 'Preparing…' : 'Add photos'} onClick={() => file.current?.click()} disabled={busy}>
              <i className="ph ph-images" />{!post.photos.length && (busy ? 'Preparing…' : 'Add photos')}
            </button>}
            {post.photos.length < 6 && <button className="use-camera" aria-label="Take a photo" disabled={busy} onClick={() => camera.current?.click()}>
              <i className="ph ph-camera" />Camera
            </button>}
            <input hidden ref={camera} type="file" accept="image/*" capture="environment" onChange={e => {
              const photo = e.target.files?.[0];
              e.target.value = '';
              if (photo) void addPhotos([photo]);
            }} />
            <input hidden ref={file} type="file" accept="image/*" multiple onChange={e => {
              const files = Array.from(e.target.files ?? []);
              e.target.value = '';
              if (files.length) void addPhotos(files);
            }} />
          </div>
          {removed.length > 0 && <div className="post-undo">
            <span role="status">{removed.length === 1 ? 'Photo removed' : removed.length + ' photos removed'}</span>
            <button disabled={busy} onClick={undoRemoval}>Undo</button>
          </div>}
          <textarea aria-label="Caption" maxLength={1000} rows={2} placeholder="What would you order again?"
            value={post.caption} onChange={e => patch({ caption: e.target.value })} />
        </div>
        <Load key={post.venue} read={() => post.venue ? getVenueMenu(post.venue).catch(() => null) : Promise.resolve(null)}>{menu => {
          const names = [...new Set([...(menu?.items.map(item => item.name) ?? []), ...post.dishes])];
          return <fieldset className="post-menu">
            <legend>What did you get?</legend>
            {names.length > 2 && <button className="post-expand" aria-label="Choose dishes" aria-haspopup="dialog"
              onClick={() => setExpanded(true)}>Choose dishes</button>}
            {expanded && <VisitPicker title="Dishes" options={names} current={post.dishes}
              save={dishes => patch({ dishes })} close={() => setExpanded(false)} />}
            {names.filter((name, i) => i < 2 || post.dishes.includes(name)).map(name =>
              <label key={name}>{name}<input type="checkbox" checked={post.dishes.includes(name)} onChange={e =>
                patch({ dishes: e.target.checked ? [...post.dishes, name] : post.dishes.filter(d => d !== name) })} /></label>)}
            <form onSubmit={e => {
              e.preventDefault();
              if (dish.trim()) patch({ dishes });
              setDish('');
            }}>
              <i className="ph ph-plus" aria-hidden="true" />
              <input value={dish} onChange={e => setDish(e.target.value)} maxLength={100} aria-label="Dish name" placeholder="Add a dish" />
              <button disabled={!dish.trim()}>Add</button>
            </form>
          </fieldset>;
        }}
        </Load>
        <div className="post-fields">
          <label><i className="ph ph-calendar-blank" />When
            <span className="post-date">
              <time dateTime={post.date}>{post.date ? new Date(post.date + 'T12:00:00').toLocaleDateString(undefined,
                { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) : 'Choose a date'}</time>
              <input type="date" aria-label="Visit date" aria-invalid={invalidDate} max={today()} value={post.date}
                onChange={e => patch({ date: e.target.value })} />
            </span>
          </label>
          <div className="visit-people">
            <label><i className="ph ph-users" />With
              <input aria-label="With whom" placeholder="Add names" maxLength={180} value={post.companions}
                onChange={e => patch({ companions: e.target.value })} />
            </label>
            {options.length > 0 && <>
              <button type="button" aria-label="Choose companions" aria-haspopup="dialog" onClick={() => showFriends(true)}>
                <i aria-hidden="true" className="ph ph-user-plus" />
              </button>
              {pickingFriends && <VisitPicker title="Companions" current={names} options={options}
                save={names => patch({ companions: names.join(', ') })} close={() => showFriends(false)} />}
              {members.length > 0 && <div className="post-company">
                {members.map(handle => {
                  const selected = names.includes(handle);
                  const next = (selected ? names.filter(v => v !== handle) : [...names, handle]).join(', ');
                  return <button key={handle} disabled={next.length > 180} aria-pressed={selected}
                    onClick={() => patch({ companions: next })}>
                    <i className={'ph ' + (selected ? 'ph-check' : 'ph-plus')} />{handle}
                  </button>;
                })}
              </div>}
            </>}
          </div>
          <label><i className="ph ph-list-bullets" />Labels
            <input aria-label="Labels" maxLength={100} placeholder="Brunch, date night" value={post.labels ?? ''} onChange={e => patch({ labels: e.target.value })} />
          </label>
          <VisitNote value={post.privateNote} update={privateNote => patch({ privateNote })} />
          <label><i className="ph ph-lock-simple" />Keep private
            <input type="checkbox" role="switch" aria-describedby="visit-scope" checked={post.private} onChange={e => patch({ private: e.target.checked })} />
          </label>
        </div>
      </>}
    </section>
    {!selecting && (error || invalidDate) && <p role="alert" className="post-error">
      {error || 'Choose today or an earlier date.'}
    </p>}
    {!selecting && <footer>
      {conflict ? <p role="alert">This visit changed or was deleted in another tab. Your edits haven’t been saved.</p> :
      <p className="cr-t-foot" id="visit-scope" aria-live="polite">
        {post.private ? 'Private visits only on this device' : 'Your feed and Activity on this device'}
      </p>}
      {conflict ? <button className="btn primary" onClick={() => { clearDraft(); reload?.(); }}>Discard edits and reload</button> :
      <button className="btn primary" aria-describedby="visit-scope" disabled={busy || !ready} onClick={publish}>
        {!hasContent ? 'Add a dish, photo or caption' : post.id ? 'Save changes' : post.private ? 'Save privately' : 'Save visit'}
      </button>}
    </footer>}
    {editingPhoto !== undefined && <PhotoEditor post={post} index={editingPhoto}
      close={() => editPhoto(undefined)} done={reorder} />}
    <dialog ref={discard} className="post-confirm" aria-label="Discard changes"
      onClick={e => { if (e.target === e.currentTarget) dismissPanel(e.currentTarget); }}
      onCancel={e => { e.preventDefault(); dismissPanel(e.currentTarget); }}>
      <h2 className="cr-t-title2">Discard changes?</h2>
      <button onClick={exit}>Discard</button>
      <button onClick={() => dismissPanel(discard.current)}>Keep editing</button>
    </dialog>
  </main>;
}
