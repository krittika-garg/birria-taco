import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getVenue, searchVenues, type Venue } from '../../api/endpoints';
import { getSession } from '../../api/client';
import { useAuth } from '../../auth/useAuth';
import { Heading } from './AccountHeading';
import { Load } from './Load';
import { Photo } from './Photo';
import { placeActions } from './placeActions';
import { photoBlob } from './visitPhotos';
import { day, tonight, useTonight, type Idea } from './tonightStore';
import { dismissPanel } from './useNavigationMotion';
import './share.css';
import './tonight.css';

type Branch = Pick<Venue, 'id' | 'name' | 'address'> & { dish?: string };
const origin = { from: '/tonight', returnBack: true, tab: 'feed' };
const expiry = (time: number) => new Date(time).toLocaleString('en-US', {
  weekday: 'short', hour: 'numeric', minute: '2-digit',
});

function Choose({ select, name }: { select: (venue: Branch) => void; name: string }) {
  const [query, set] = useState(name);
  const [term, search] = useState('');
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const timer = setTimeout(() => search(query.trim()), 220);
    return () => clearTimeout(timer);
  }, [query]);
  return <>
    <h2>Where should we meet?</h2>
    <label className="cr-search">
      <i className="ph ph-magnifying-glass" />
      <input ref={input} className="query cr-grow" aria-label="Find a restaurant" placeholder="Find a restaurant"
        type="search" value={query} onChange={e => set(e.target.value)} />
      {query && <button type="button" aria-label="Clear restaurant" onClick={() => { set(''); input.current?.focus(); }}>
        <i className="ph-fill ph-x-circle" />
      </button>}
    </label>
    {query.trim() ? term === query.trim() && <Load key={term} read={() => searchVenues({ q: term, limit: 10 })}
      pending="Finding places…" failure="Couldn’t check the address.">{venues =>
      venues.length ? venues.map(({ id, name, address }) => <button className="idea-row" key={id}
        onClick={() => select({ id, name, address })}>
        <Photo id={id} size={50} /><span><b>{name}</b><small>{address}</small></span><i className="ph ph-caret-right" />
      </button>) : <p role="status">No matches. Try another restaurant name.</p>}
    </Load> : null}
  </>;
}

function Composer({ place, cancel, keep }: {
  place: Branch; cancel: () => void; keep: (idea: Idea) => boolean;
}) {
  const [photo, setPhoto] = useState<string>();
  const [question, set] = useState('');
  const [error, fail] = useState('');
  const [busy, prepare] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  async function choose(file: File) {
    prepare(true);
    fail('');
    try {
      const blob = await photoBlob(file, 900);
      const reader = new FileReader();
      reader.onload = () => { setPhoto(String(reader.result)); prepare(false); };
      reader.onerror = () => { fail('Choose another photo.'); prepare(false); };
      reader.readAsDataURL(blob);
    } catch { fail('Choose another photo.'); prepare(false); }
  }
  return <>
    <div className="idea-poster">
      {photo ? <img alt="Your photo" src={photo}/> : <Photo id={place.id} dish={place.dish} link={false} priority />}
      <div>{place.dish && <p>{place.dish}</p>}<b>{place.name}</b><small>{place.address}</small></div>
    </div>
    <div className="idea-edit">
      <button onClick={cancel}>Change place</button>
      <input hidden ref={input} type="file" accept="image/*" onChange={e => {
        const file = e.target.files?.[0];
        e.target.value = '';
        if (file) void choose(file);
      }} />
      <button disabled={busy} onClick={() => photo ? setPhoto(undefined) : input.current?.click()}>
        <i className={'ph ph-' + (photo ? 'trash' : 'camera')} />{photo ? 'Remove photo' : 'Add photo'}
      </button>
    </div>
    <textarea aria-label="Question" rows={2} placeholder="Dinner here?" value={question}
      maxLength={140} onChange={e => set(e.target.value)} />
    <button disabled={busy} className="cr-btn cr-btn--primary" onClick={() => {
      if (!keep({ ...place, photo, question: question.trim() || 'Dinner here?', until: Date.now() + day }))
        fail('Couldn’t save this idea. Check storage or try without a photo.');
    }}>Keep for 24 hours</button>
    {error && <p role="alert">{error}</p>}
  </>;
}

function Kept({ idea, remove }: { idea: Idea; remove: () => boolean }) {
  const owner = useAuth().session!.username;
  const confirm = useRef<HTMLDialogElement>(null);
  const review = useRef<HTMLDialogElement>(null);
  const [notice, say] = useState('');
  const body = [idea.question, idea.dish, idea.name, idea.address].filter(Boolean).join('\n');
  function active() {
    const valid = getSession()?.username === owner && tonight(owner)?.until === idea.until;
    if (!valid) say('Idea no longer available.');
    return valid;
  }
  async function share() {
    if (!active()) return;
    try {
      if (navigator.share) {
        const files = idea.photo && [new File([Uint8Array.from(atob(idea.photo.split(',')[1]), c => c.charCodeAt(0))],
          'tonight.jpg', { type: 'image/jpeg' })];
        if (files && !navigator.canShare?.({ files })) return say('Photo sharing is unavailable. Copy the text instead.');
        await navigator.share(files ? { text: body, files } : { text: body });
      } else await copy();
    } catch (e) { if ((e as Error).name !== 'AbortError') say('Sharing unavailable. Select and copy the message.'); }
  }
  async function copy() {
    if (!active()) return;
    try { await navigator.clipboard.writeText(body); say('Text copied'); }
    catch { say('Select and copy the message.'); }
  }
  return <>
    <div className="idea-poster saved">
      {idea.photo ? <img src={idea.photo} alt="Your photo" /> : <Photo id={idea.id} dish={idea.dish} link={false} priority />}
      <div>
        <b>{idea.question}</b>
        <Link to={'/venue/' + encodeURIComponent(idea.id)} state={{ ...origin, dish: idea.dish }}>
          <i className="ph ph-map-pin" /><span>{idea.dish && <strong>{idea.dish} at </strong>}{idea.name}<small>{idea.address}</small></span>
        </Link>
      </div>
    </div>
    <div className="idea-edit">
      <small>Saved here until {expiry(idea.until)}</small>
      <button aria-label="Delete idea" onClick={() => { say(''); confirm.current?.showModal(); }}>
        <i className="ph ph-trash" />
      </button>
    </div>
    <button className="cr-btn cr-btn--primary" onClick={() => { say(''); review.current?.showModal(); }}>
      <i className="ph ph-share-fat" /> Share idea
    </button>
    <Link className="cr-btn" to={placeActions(idea.name, idea.id).plan} state={{ ...origin, dish: idea.dish }}>Plan a meal</Link>
    <dialog aria-label="Share idea" className="venue-panel idea-share" ref={review} closedby="any">
      <div className="share-heading">
        {idea.photo && <span className="share-cover"><img src={idea.photo} alt="Your photo" /></span>}
        <div><h2>{idea.name}</h2><small>{idea.address}</small></div>
        <button aria-label="Close" onClick={() => dismissPanel(review.current)}><i className="ph ph-x" /></button>
      </div>
      <blockquote>{idea.question}</blockquote>
      {idea.dish && <p>{idea.dish}</p>}
      <div className="share-actions">
        {typeof navigator.share === 'function' && <button onClick={share}>Choose recipients</button>}
        <button onClick={copy}><i aria-hidden="true" className="ph ph-copy" />Copy text</button>
        {idea.photo && <a href={idea.photo} download="tonight.jpg">Save photo</a>}
      </div>
      <p role="status">{notice}</p>
    </dialog>
    <dialog aria-label="Delete this idea?" className="venue-panel" ref={confirm} closedby="any">
      <h2>Delete this idea?</h2>
      <p>Shared copies and meal plans won’t change.</p>
      <div className="cr-col">
        <button className="cr-btn" onClick={() => dismissPanel(confirm.current)}>Cancel</button>
        <button className="cr-btn cr-btn--danger" onClick={() => { if (!remove()) say('Couldn’t delete. Check browser storage.'); }}>Delete</button>
      </div>
      <p role="status">{notice}</p>
    </dialog>
  </>;
}

export function Tonight() {
  const owner = useAuth().session!.username;
  const { idea, change } = useTonight(owner);
  const { state } = useLocation();
  const [venue, select] = useState<Branch>();
  const [pick, choose] = useState(false);
  const name = typeof state?.name === 'string' ? state.name : '';
  function compose(branch: Branch) {
    return <Composer key={branch.id} place={branch} cancel={() => { choose(true); select(undefined); }} keep={next => {
      if (!change(next)) return false;
      select(undefined);
      choose(true);
      return true;
    }} />;
  }
  return <main className="screen dinner-idea">
    <Heading title="Tonight" />
    {idea && name && (name !== idea.name || state.venue && state.venue !== idea.id) &&
      <p>Delete your current idea before choosing {name}.</p>}
    {idea ? <Kept key={idea.until} idea={idea} remove={() => change()} /> :
      venue ? compose(venue) : !pick && state?.venue ?
      <Load read={() => getVenue(state.venue)} failure="Couldn’t check this address."
        fallback={<button className="cr-btn" onClick={() => choose(true)}>Choose a place</button>}>
        {branch => branch.id === state.venue && branch.name === name ?
          compose({ id: branch.id, name, address: branch.address,
            dish: typeof state.dish === 'string' ? state.dish : undefined }) : <Choose name={name} select={select} />}
      </Load> : <Choose name={name} select={select} />}
  </main>;
}
