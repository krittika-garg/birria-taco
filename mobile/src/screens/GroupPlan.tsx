import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { createGroup, getFollowing, listRestaurants, type Group } from '../api/endpoints';
import { useAuth } from '../auth/useAuth';
import { Load } from '../scooch/live/Load';
import { placeActions } from '../scooch/live/placeActions';
import { Photo } from '../scooch/live/Photo';

// Colorways for our illustrated place setting when no venue image exists.
const covers = ['#b33323', '#2854a0', '#ce6b1a', '#235f43', '#883646'];

type Pin = { name: string; venue?: string; saved?: string };
export type Plan = {
  id: string; title: string; when: string; cover: number; guests: string[]; pin: Pin;
  winner?: string;
};

// The group API has no event metadata. Never cache invite tokens, member
// locations or ballots. Each account keeps its own recent plans on this device.
const key = (user: string) => 'scooch.plans.v1.' + user;
export function plans(user: string): Plan[] {
  try {
    const data = JSON.parse(localStorage.getItem(key(user)) ?? '[]');
    return Array.isArray(data) ? data.filter(p => p?.id && p.pin && Array.isArray(p.guests) && covers[p.cover]) : [];
  } catch { return []; }
}

export function remember(user: string, plan: Plan) {
  try {
    localStorage.setItem(key(user), JSON.stringify([plan, ...plans(user).filter(p => p.id !== plan.id)].slice(0, 20)));
    return true;
  } catch { return false; }
}

export function forget(user: string, id: string) {
  try {
    localStorage.setItem(key(user), JSON.stringify(plans(user).filter(p => p.id !== id)));
    const rows = tableLabels(user);
    delete rows[id];
    localStorage.setItem('scooch.tables.' + user, JSON.stringify(rows));
  } catch { /* Leaving the server group still succeeded. */ }
}

export function whenLabel(when: string) {
  const date = new Date(when);
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) + ' at ' +
    date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

function localDate(date: Date) {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}

function tonight() {
  const date = new Date();
  date.setHours(19, 0, 0, 0);
  if (date.getTime() <= Date.now()) date.setDate(date.getDate() + 1);
  return localDate(date);
}

function mealAt(when: string) {
  const hour = new Date(when).getHours();
  return hour < 11 ? 'Breakfast' : hour < 16 ? 'Lunch' : 'Dinner';
}

// Older invitations generated a title from a proposed venue before the vote.
export function mealTitle(plan: Pick<Plan, 'title' | 'pin' | 'when'>) {
  return plan.title === 'Meal at ' + plan.pin.name ? mealAt(plan.when) : plan.title;
}

export function tableName(group: Group, user: string) {
  const others = group.members.filter(m => m !== user);
  return others.length ? 'With ' + others.join(', ') : 'Your table';
}

// A room opened without an invitation has no schedule or shared name.
// Keep an optional label private, separate from shareable meal metadata.
type TableLabels = Record<string, { title: string; closes: string }>;
export function tableLabels(user: string): TableLabels {
  try {
    const rows: TableLabels = JSON.parse(localStorage.getItem('scooch.tables.' + user) ?? '{}');
    return Object.fromEntries(Object.entries(rows).filter(([, row]) =>
      typeof row?.title === 'string' && Date.parse(row.closes) > Date.now()));
  } catch { return {}; }
}

export function TableHeading({ group, user }: { group: Group; user: string }) {
  const [name, setName] = useState(() => tableLabels(user)[group.id]?.title ?? '');
  const [editing, edit] = useState(false);
  const [error, fail] = useState(false);
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = String(new FormData(event.currentTarget).get('title') ?? '').trim();
    try {
      const rows = tableLabels(user);
      if (title) rows[group.id] = { title, closes: group.expiresAt };
      else delete rows[group.id];
      localStorage.setItem('scooch.tables.' + user, JSON.stringify(rows));
      setName(title);
      edit(false);
    } catch { fail(true); }
  }
  return editing ? <form className="meal-rename" onSubmit={save}>
    <label>Table name on this device
      <input autoFocus name="title" defaultValue={name} placeholder={tableName(group, user)} maxLength={60} />
    </label>
    {error && <p role="alert">Couldn’t save this name.</p>}
    <div className="meal-actions">
      <button type="button" className="btn" onClick={() => edit(false)}>Cancel</button>
      <button className="btn primary">Save</button>
    </div>
  </form> : <>
    <h1 className="display">{name || tableName(group, user)}</h1>
    <button className="meal-edit" onClick={() => { fail(false); edit(true); }}>
      {group.id.slice(-5).toUpperCase()} <i className="ph ph-pencil-simple" />{name ? 'Edit name' : 'Add name'}
    </button>
  </>;
}

export function Calendar({ plan }: { plan: Plan }) {
  const date = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const escape = (s: string) => s.replace(/[\r\n]+/g, ' ').replace(/[\\,;]/g, '\\$&');
  const file = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Scooch//Meals//EN', 'BEGIN:VEVENT',
    'UID:' + escape(plan.id) + '@scooch', 'DTSTAMP:' + date(new Date()), 'DTSTART:' + date(new Date(plan.when)),
    'SUMMARY:' + escape(mealTitle(plan)), plan.winner ? 'LOCATION:' + escape(plan.winner) :
      'DESCRIPTION:' + (plan.pin.name ? 'Suggested place: ' + escape(plan.pin.name) : ''), 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
  return <a className="btn" download="meal.ics" href={'data:text/calendar;charset=utf-8,' + encodeURIComponent(file)}>
    <i className="ph ph-calendar-plus" aria-hidden="true" /><span>Calendar</span>
  </a>;
}

export function defaultCover(id = '') {
  return Array.from(id).reduce((n, letter) => n + letter.charCodeAt(0), 0) % covers.length;
}

export function Cover({ index, venue }: { index: number; venue?: string }) {
  return <span className="meal-art" data-venue={!!venue && import.meta.env.DEV} style={{ color: covers[index] }} aria-hidden="true">
    <svg key={index} viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <g transform="rotate(-12 100 100)">
        <circle cx="101" cy="106" r="62" fill="#4a291928" stroke="none" />
        <circle cx="100" cy="100" r="62" fill="#fff7dc" stroke="#fff7dc" />
        <circle cx="100" cy="100" r="57" strokeDasharray="1 4" strokeWidth="3" />
        <circle cx="100" cy="100" r="48" strokeWidth="1.5" />
        {index === 0 && <g>
          <path fill="#ea4f31" stroke="#712b20" strokeWidth="2" d="M100 80c27-14 41 18 24 37-10 13-38 16-48-1-12-21 3-45 24-36Z" />
        <path fill="#286045" stroke="#286045" d="M100 80q-5-9 1-16l4 1q-5 7-1 14l15-2-12 6 8 5-14-3-6 8 1-9-14-3Z" />
        <path d="M80 100q0-8 6-11" stroke="#ffb686" strokeWidth="4" />
        </g>}
        {index === 1 && <g stroke="#9a5417" strokeWidth="2">
          <path fill="#ffbe24" d="M72 117C63 91 100 61 122 78L129 77Q136 77 132 85C139 110 104 140 80 126Q65 133 72 117Z" />
          <path d="M82 98Q88 87 99 86" stroke="#fff2a3" strokeWidth="5" />
          <path d="M118 75Q99 53 85 66Q101 80 118 75Z" fill="#286045" stroke="#286045" />
        </g>}
        {index === 2 && <g stroke="#8b4719" strokeWidth="2">
          <path fill="#fffaf1" d="M67 101C64 73 98 75 105 69S143 87 132 112S103 129 89 132Q68 136 67 101Z" />
          <circle cx="101" cy="100" r="19" fill="#ffa71a" />
          <path d="M91 96Q93 91 98 90" stroke="white" strokeWidth="4" />
        </g>}
        {index === 3 && <g stroke="#264e32" strokeWidth="3">
          <path d="M70 126L131 70" stroke="#9c6227" />
          <ellipse cx="89" cy="110" rx="19" ry="13" fill="#80a936" transform="rotate(-30 89 110)" />
          <ellipse cx="112" cy="88" rx="19" ry="13" fill="#bbc834" transform="rotate(-30 112 88)" />
          <circle cx="123" cy="82" r="5" fill="#dc341c" />
        </g>}
        {index === 4 && <g strokeWidth="3">
          <path d="M77 100Q110 81 112 65Q112 88 121 109M111 69Q89 55 82 68Q92 79 111 69" fill="none" stroke="#26603a" />
          <circle cx="81" cy="109" r="17" fill="#db3d4a" />
          <circle cx="119" cy="116" r="16" fill="#bd1d27" />
          <path d="M72 109L76 104M110 115L114 110" stroke="#ffc7ab" />
        </g>}
        <path d="M17 53v24q6 14 12 0V53m-6 0v95m152 0V53q-12 7-10 51h10" stroke="#fff7dc" strokeWidth="5" />
      </g>
    </svg>
    {venue && <Photo id={venue} />}
  </span>;
}

export function Faces({ names }: { names: string[] }) {
  return <span className="cr-pile" aria-hidden="true">
    {names.slice(0, 4).map(m => <span key={m} className="cr-avatar cr-avatar--md">{m.charAt(0).toUpperCase()}</span>)}
  </span>;
}

export function MealCard({ group, plan, user, label, featured, privatePlan }: { privatePlan?: boolean; label?: string; group?: Group; plan?: Plan; user: string; featured?: boolean }) {
  const name = plan ? mealTitle(plan) : label;
  const title = name || (group && tableName(group, user));
  const place = plan?.winner || plan?.pin.name;
  const content = <>
    <div className="meal-cover">
      <Cover index={plan?.cover ?? defaultCover(group?.id)}
        venue={!plan?.cover && (!plan?.winner || plan.winner === plan.pin.name) ? plan?.pin.venue : undefined} />
    </div>
    <div className="meal-foot">
      {plan && <time dateTime={plan.when}>{whenLabel(plan.when)}</time>}
      <strong>{title}</strong>
      {place && <span>{!plan?.winner && 'Suggested · '}{place}</span>}
      {privatePlan && <span>On this device</span>}
      {group && <span className="meal-host">
        {group.members.length > 1 && <Faces names={group.members} />}
        {group.host === user ? 'Hosting' : 'Hosted by @' + group.host}
        {!name && group.members.length === 1 && <small>{group.id.slice(-5).toUpperCase()}</small>}
      </span>}
      {group && !plan?.winner && <span>Open until {new Date(group.expiresAt).toLocaleTimeString('en-US', { weekday: 'short', hour: 'numeric', minute: '2-digit' })}</span>}
    </div>
  </>;
  const style = featured ? 'meal-tile meal-next' : 'meal-tile';
  return group ? <Link className={style + ' cr-press'} to={'/groups/' + group.id}>{content}</Link> :
    <article className={style}>{content}{plan && <Arrival plan={plan} name={place ?? ''} />}</article>;
}

export function PlanMeal({ className }: { className?: string }) {
  const [params, setParams] = useSearchParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const [fromPlace] = useState(!!state?.returnBack && params.get('plan') === '1');
  const [open, setOpen] = useState(params.get('plan') === '1');
  const close = useCallback(() => {
    setOpen(false);
    if (fromPlace) navigate(-1);
  }, [fromPlace, navigate]);
  const [initial] = useState(() => ({
    name: (params.get('name') ?? '').slice(0, 100), venue: params.get('venue') || undefined, saved: params.get('saved') || undefined,
  }));
  useEffect(() => {
    if (params.get('plan') === '1') setParams({}, { replace: true });
  }, [params, setParams]);
  return <>
    <button type="button" className={className ?? 'cr-btn cr-btn--primary'} onClick={() => setOpen(true)} aria-haspopup="dialog">
      <i className="ph-bold ph-plus" aria-hidden="true" />Plan a meal
    </button>
    {open && params.get('plan') !== '1' && <Composer initial={initial} close={close} />}
  </>;
}

function Composer({ initial, close }: { initial: Pin; close: () => void }) {
  const user = useAuth().session!.username;
  const navigate = useNavigate();
  const ref = useRef<HTMLDialogElement>(null);
  const start = useRef<number | null>(null);
  const [customTitle, setTitle] = useState<string>();
  const [pin, setPin] = useState(initial);
  const [when, setWhen] = useState(tonight);
  const [shuffle, setShuffle] = useState(0);
  const cover = shuffle % covers.length;
  const title = customTitle ?? (pin.name.trim() && when ? mealAt(when) : '');
  const [guests, setGuests] = useState<string[]>([]);
  const [picker, pick] = useState<'guests' | 'saved'>();

  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [discard, ask] = useState(false);
  const edited = useRef(false);
  const submitting = useRef(false);

  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    const mark = () => history.pushState({ ...history.state, mealSheet: true }, '');
    if (!history.state?.mealSheet) mark();
    function back() {
      if (submitting.current || edited.current) {
        mark();
        if (!submitting.current) ask(true);
      } else if (dialog.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        dialog.inert = true;
        dialog.animate({ translate: [dialog.style.translate || '0 0', '0 100%'] },
          { duration: 220, easing: 'ease-in', fill: 'forwards' }).onfinish = () => { if (dialog.isConnected) close(); };
      } else close();
    }
    window.addEventListener('popstate', back);
    return () => { window.removeEventListener('popstate', back); dialog.close(); };
  }, [close]);

  function dismiss() {
    if (busy) return;
    if (edited.current) ask(true);
    else history.back();
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!(e.nativeEvent as SubmitEvent).submitter?.closest('footer') || !title.trim() || submitting.current) return;
    if (new Date(when).getTime() <= Date.now()) return setError('Choose a future time.');
    submitting.current = true;
    setBusy(true);
    try {
      const group = await createGroup();
      const stored = remember(user, { id: group.id, title: title.trim(), when: new Date(when).toISOString(),
        pin: { ...pin, name: pin.name.trim() }, cover, guests });
      navigate('/groups/' + group.id, { replace: true, state: { storageFailed: !stored } });
    } catch (err) {
      submitting.current = false;
      setBusy(false);
      setError(err instanceof Error ? err.message : 'Could not create meal.');
    }
  }

  return <dialog className="meal-sheet" data-cover={cover} aria-label="New meal" ref={ref}
    onCancel={e => { e.preventDefault(); dismiss(); }}
    onClick={e => { if (e.target === ref.current) dismiss(); }}>
    <form onSubmit={submit} onChange={() => { edited.current = true; setError(''); }}>
      <header onPointerDown={e => {
        if (!e.isPrimary || e.button || (e.target as Element).closest('button')) return;
        e.preventDefault();
        e.currentTarget.setPointerCapture(e.pointerId);
        start.current = e.clientY;
      }} onPointerMove={e => {
        if (start.current !== null && !matchMedia('(prefers-reduced-motion: reduce)').matches)
          ref.current!.style.translate = '0 ' + Math.max(0, e.clientY - start.current) + 'px';
      }} onPointerUp={e => {
        const pulled = start.current !== null && e.clientY - start.current > 86;
        start.current = null;
        if (!pulled || edited.current || busy) ref.current!.style.translate = '';
        if (pulled) dismiss();
      }} onPointerCancel={() => { start.current = null; ref.current!.style.translate = ''; }}>
        <button type="button" aria-label="Close" disabled={busy} onClick={dismiss}><i className="ph ph-x" /></button>
        <strong>New meal</strong>
      </header>
      <div className="meal-scroll" inert={busy || discard}>
        <div className="meal-cover" inert={!!picker}>
          <Cover index={cover} venue={cover ? undefined : pin.venue} />
          <button type="button" aria-label="Shuffle cover" onClick={() => { edited.current = true; setShuffle(n => n + 1); }}>
            <i key={shuffle} className="ph ph-shuffle" data-shuffled={shuffle > 0} />
          </button>
        </div>
        <div className="meal-write meal-name" data-text={title}>
          <textarea rows={1} aria-label="Meal name" placeholder="Name your meal" maxLength={60} required
            value={title} onChange={e => setTitle(e.target.value.replace(/[\r\n]+/g, ' '))} />
        </div>
        <div className="meal-fields">
          <button type="button" aria-expanded={picker === 'guests'} onClick={() => pick(picker === 'guests' ? undefined : 'guests')}>
            <i className="ph ph-users" />Who to invite
            {guests.length > 0 && <strong className="meal-selected">{guests.length}</strong>}<i className="ph ph-caret-down" />
          </button>
          {picker === 'guests' && <Load read={() => getFollowing(user)}>{names => names.length ?
            <div className="meal-choices"><small>Only you see this list. Share the link to invite people.</small>{names.map(n => <label key={n}>
              <Faces names={[n]} />@{n}
              <input type="checkbox" checked={guests.includes(n)} onChange={e =>
                setGuests(e.target.checked ? [...guests, n] : guests.filter(g => g !== n))} />
            </label>)}</div> : <p>Share the link after creating your meal.</p>}</Load>}
          <label className="meal-time">
            <i className="ph ph-calendar-blank" />
            <time dateTime={when}>{when ? whenLabel(when) : 'Choose a time'}</time>
            <input type="datetime-local" aria-label="When" required value={when} onChange={e => setWhen(e.target.value)} />
          </label>
          <div className="meal-location">
            <i className="ph ph-map-pin" />
            <div className="meal-write" data-text={pin.name}>
              <textarea rows={1} aria-label="Where" value={pin.name} maxLength={100} placeholder="Decide together"
                onChange={e => setPin({ name: e.target.value.replace(/[\r\n]+/g, ' ') })} />
            </div>
            <button type="button" aria-label="Pick from Lists" aria-expanded={picker === 'saved'} onClick={() => pick(picker === 'saved' ? undefined : 'saved')}>
              <i className="ph ph-bookmark-simple" />Lists
            </button>
          </div>
          {picker === 'saved' && <Load read={listRestaurants}>{rows => rows.length ?
            <div className="meal-choices">{rows.map(r => <button key={r._id} type="button" onClick={() => {
              edited.current = true;
              setPin({ name: r.name, venue: r.venue_id ?? undefined, saved: r._id });
              pick(undefined);
            }}><Photo id={r.venue_id} size={44} />{r.name}</button>)}</div> : <p>No saved places yet.</p>}</Load>}
        </div>
        <small>Voting lasts 2 hours from creation.</small>
        {error && <p role="alert">{error}</p>}
      </div>
      {discard ? <footer role="alert">
        <strong>Discard this meal?</strong>
        <button type="button" className="btn primary" onClick={() => ask(false)}>Keep editing</button>
        <button type="button" className="btn" onClick={() => { edited.current = false; history.back(); }}>Discard</button>
      </footer> : <footer><button className="btn primary" disabled={busy || !title.trim() || !when}>{busy ? 'Creating…' : 'Create meal'}</button></footer>}
    </form>
  </dialog>;
}

// Supply the share preview without sending draft names to the server. The
// fragment is user-controlled, never a source of permissions or a decision.
export function invitePreview(plan: Plan) {
  const bytes = new TextEncoder().encode(JSON.stringify([plan.title, plan.when, plan.cover, plan.pin.name, plan.pin.venue]));
  return '#meal=' + btoa(String.fromCharCode(...bytes));
}

export function readInvite(hash: string): Omit<Plan, 'id'> | undefined {
  if (!hash.startsWith('#meal=') || hash.length > 2048) return;
  try {
    const bytes = Uint8Array.from(atob(hash.slice(6)), c => c.charCodeAt(0));
    const [title, when, cover, name, venue] = JSON.parse(new TextDecoder().decode(bytes));
    if (typeof title !== 'string' || !title.trim() || title.length > 60 || typeof name !== 'string' ||
        name.length > 100 || !Number.isInteger(cover) || !covers[cover] ||
        typeof when !== 'string' || new Date(when).toISOString() !== when) return;
    return { title, when, cover, pin: { name, venue: typeof venue === 'string' && /^[a-zA-Z0-9_-]{1,80}$/.test(venue) ? venue : undefined }, guests: [] };
  } catch { return; }
}

export function Arrival({ plan, name }: { plan?: Plan; name: string }) {
  const [confirm, setConfirm] = useState(false);
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    if (!plan) return;
    const remaining = new Date(plan.when).getTime() - now;
    if (remaining <= 0) return;
    const id = setTimeout(() => setNow(Date.now()), Math.min(remaining, 86400000));
    return () => clearTimeout(id);
  }, [now, plan]);
  const pin = name === plan?.pin.name ? plan.pin : undefined;
  return <>
    <div className="meal-actions">
      {name && <a className="btn primary" href={'https://maps.apple.com/?daddr=' + encodeURIComponent(name)} target="_blank" rel="noreferrer">
        <i className="ph ph-navigation-arrow" aria-hidden="true" />Directions
      </a>}
      {plan && <Calendar plan={plan} />}
    </div>
    {name && (!plan || new Date(plan.when).getTime() <= now) && (confirm ?
      <div className="meal-actions">
        <Link className="btn primary" to={placeActions(name, pin?.venue, pin?.saved).post}>I ate here</Link>
        <button className="btn" onClick={() => setConfirm(false)}>Cancel</button>
      </div> : <button className="btn link" onClick={() => setConfirm(true)}>Log this meal</button>)}
  </>;
}
