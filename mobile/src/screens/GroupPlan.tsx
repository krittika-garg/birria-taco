import { PreviewTimes } from './GuestTimes';
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { createGroup, getVenue, listRestaurants, type Group } from '../api/endpoints';
import { useAuth } from '../auth/useAuth';
import { Load } from '../scooch/live/Load';
import { placeActions } from '../scooch/live/placeActions';
import { GroupSheet } from './GroupSheet';
import { ambiguous, Branch } from '../scooch/live/Branch';
import { PeoplePicker } from '../scooch/live/People';
import { books, SavedReplies, ShareText } from './GroupLogistics';
import { MealAlbumLink } from '../scooch/live/MealAlbumLink';
import { DinnerTools, ArrivalMessage, OtherBranches } from './GroupDinner';
import { useDraft, type Draft } from './GroupDrafts';
import { Photo } from '../scooch/live/Photo';

// Colorways for our illustrated place setting when no venue image exists.
const covers = ['#b33323', '#2854a0', '#ce6b1a', '#235f43', '#883646'];

export type Pin = { name: string; venue?: string; saved?: string; dish?: string };
export type Availability = { guest: string; source: string; revision: number; times: string[]; removed?: boolean };
export type Plan = {
  times?: string[]; seats?: number; solo?: boolean; replyBy?: string; availability?: Availability[];
  handoff?: { room: string; host: string; address?: string };
  id: string; title: string; when: string; cover: number; guests: string[]; pin: Pin;
  winner?: string; winningPin?: Pin; fixed?: boolean; note?: string;
  localId?: string; reference?: string; moved?: boolean; cancelled?: boolean; table?: number | 'walk-in';
  reservation?: { occasion: string; request: string };
  hostName?: string; hosting?: boolean; revision?: number; schedule?: number;
};

// The group API has no event metadata. Never cache invite tokens, member
// locations or ballots. Each account keeps its own recent plans on this device.
export const mealReference = () => Array.from(crypto.getRandomValues(new Uint8Array(12)),
  byte => byte.toString(16).padStart(2, '0')).join('');
const key = (user: string) => 'scooch.plans.v1.' + user;
// An itinerary saved before joining uses a temporary ID. Keep the real group
// identity when it arrives and retain the old ID for local visits. A reference
// is transport metadata, never a reason to combine different server groups.
function reconcile(rows: Plan[]) {
  const kept = rows.filter(p => !p.id.startsWith('invite-'));
  for (const local of rows.filter(p => p.id.startsWith('invite-'))) {
    const matches = local.reference ? kept.filter(p => p.reference === local.reference) : [];
    if (matches.length !== 1) { kept.push(local); continue; }
    const real = matches[0];
    const delta = (local.revision ?? 0) - (real.revision ?? 0);
    const preferLocal = !real.hosting && (delta > 0 || (delta === 0 && local.cancelled));
    kept[kept.indexOf(real)] = { ...(preferLocal ? local : real), id: real.id, localId: local.id, hostName: real.hostName };
  }
  const position = (p: Plan) => rows.findIndex(r => r.id === p.id || r.id === p.localId);
  return kept.sort((a, b) => position(a) - position(b));
}

export function plans(user: string): Plan[] {
  try {
    const data = JSON.parse(localStorage.getItem(key(user)) ?? '[]');
    return Array.isArray(data) ? reconcile(data.filter(p => typeof p?.id === 'string' && p.pin && Array.isArray(p.guests) && covers[p.cover])) : [];
  } catch { return []; }
}

export function remember(user: string, plan: Plan) {
  try {
    localStorage.setItem(key(user), JSON.stringify(reconcile([plan, ...plans(user).filter(p => p.id !== plan.id)]).slice(0, 20)));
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

export function slotLabel(iso: string) {
  return new Date(iso).toLocaleString('en-US', { weekday: 'short', month: 'short', day: 'numeric',
    hour: 'numeric', minute: '2-digit', timeZoneName: 'short' });
}

export function localDate(date: Date) {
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

export function Calendar({ plan, address }: { plan: Plan; address?: string }) {
  const date = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const escape = (s: string) => s.replace(/[\r\n]+/g, ' ').replace(/[\\,;]/g, '\\$&');
  const file = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Scooch//Meals//EN', 'BEGIN:VEVENT',
    'UID:' + escape(plan.id) + '@scooch', 'DTSTAMP:' + date(new Date()), 'DTSTART:' + date(new Date(plan.when)),
    'SUMMARY:' + escape(mealTitle(plan)), 'SEQUENCE:' + (plan.revision ?? 0),
    plan.winner || plan.fixed ? 'LOCATION:' + escape([plan.winner || plan.pin.name, address].filter(Boolean).join(', ')) :
      'DESCRIPTION:' + (plan.pin.name ? 'Suggested place: ' + escape(plan.pin.name) : ''), 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
  return <a className="btn" download="meal.ics" href={'data:text/calendar;charset=utf-8,' + encodeURIComponent(file)}>
    <i className="ph ph-calendar-plus" aria-hidden="true" /><span>Calendar</span>
  </a>;
}

export function defaultCover(id = '') {
  return Array.from(id).reduce((n, letter) => n + letter.charCodeAt(0), 0) % covers.length;
}

export function Cover({ index, venue, priority, dish }: { index: number; venue?: string; priority?: boolean; dish?: string }) {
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
    {venue && <Photo id={venue} dish={dish} link={false} priority={priority} />}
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
        dish={plan?.winner ? undefined : plan?.pin.dish} venue={plan?.winner ? plan.winningPin?.venue : !plan?.cover ? plan?.pin.venue : undefined} />
    </div>
    <div className="meal-foot">
      {plan?.times ? <span>Choosing from {plan.times.length} times</span> : plan && <time dateTime={plan.when}>{whenLabel(plan.when)}</time>}
      <strong>{title}</strong>
      {plan?.cancelled ? <span>Cancelled</span> : place && <span>{!plan?.winner && !plan?.fixed && 'Suggested place: '}{place}</span>}
      {privatePlan && <span>On this device</span>}
      {group && !plan?.cancelled && <span className="meal-host">
        {group.members.length > 1 && <Faces names={group.members} />}
        {group.host === user ? 'Hosting' : 'Hosted by @' + group.host}
        {!name && group.members.length === 1 && <small>{group.id.slice(-5).toUpperCase()}</small>}
      </span>}
      {group && !plan?.cancelled && !plan?.times && !plan?.winner && <span>{plan?.fixed ? 'Join by ' : 'Vote by '}{new Date(group.expiresAt).toLocaleTimeString('en-US', { weekday: 'short', hour: 'numeric', minute: '2-digit' })}</span>}
    </div>
  </>;
  const style = featured ? 'meal-tile meal-next' : 'meal-tile';
  const id = group?.id ?? plan?.id;
  return id && (group || plan?.times || plan?.cancelled || plan?.fixed || plan?.winner || plan?.hosting) ?
    <Link className={style + ' cr-press'} to={'/groups/' + id}>{content}</Link> :
    <article className={style}>{content}{plan && <>
      {plan.note && <p className="meal-note">{plan.note}</p>}
      <SavedReplies user={user} id={plan.id} schedule={plan.schedule} />
      <Arrival plan={plan} name={place ?? ''} />
    </>}</article>;
}

export function PlanMeal({ className }: { className?: string }) {
  const [params, setParams] = useSearchParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const [fromPlace] = useState(!!state?.returnBack && params.get('plan') === '1');
  const [open, setOpen] = useState(params.get('plan') === '1');
  const [initialGuests] = useState(() => {
    const handles: unknown[] = [...params.getAll('guest'), ...(Array.isArray(state?.companions) ? state.companions : [])];
    return [...new Set(handles.flatMap(n => typeof n === 'string' && /^@?[A-Za-z0-9_-]{3,30}$/.test(n) ? [n.replace(/^@/, '')] : []))];
  });
  const close = useCallback(() => {
    setOpen(false);
    if (fromPlace) navigate(-1);
  }, [fromPlace, navigate]);
  const [initial] = useState(() => ({
    dish: params.has('venue') && typeof state?.dish === 'string' ? state.dish : undefined,
    name: (params.get('name') ?? '').slice(0, 100), venue: params.get('venue') || undefined, saved: params.get('saved') || undefined,
  }));
  useEffect(() => {
    if (params.get('plan') === '1') setParams({}, { replace: true });
  }, [params, setParams]);
  return <>
    <button type="button" className={className ?? 'cr-btn cr-btn--primary'} onClick={() => setOpen(true)} aria-haspopup="dialog">
      <i className="ph-bold ph-plus" aria-hidden="true" />Plan a meal
    </button>
    {open && params.get('plan') !== '1' && <Composer initial={initial} initialGuests={initialGuests} close={close} />}
  </>;
}

export function Composer({ initial, initialGuests, close, edit, repeat, saved, existing, resume }: {
  resume?: Draft; initial: Pin; initialGuests?: string[]; close: () => void; edit?: Plan; repeat?: Plan; existing?: string; saved?: (plan: Plan) => void;
}) {
  const user = useAuth().session!.username;
  const navigate = useNavigate();
  const [baseline] = useState(() => existing && JSON.stringify(plans(user).find(p => p.id === existing)));
  const draft = edit ?? repeat;
  const [customTitle, setTitle] = useState(resume?.title ?? (draft && mealTitle(draft)));
  const [fixed, setFixed] = useState(resume?.fixed ?? (draft ? !!(draft.winner || draft.fixed) : !!initial.venue));
  const [note, setNote] = useState(resume?.note ?? edit?.note ?? '');
  const [pin, setPin] = useState(initial);
  const address = useBranch(pin);
  const [when, setWhen] = useState(() => resume?.when ?? (edit ? localDate(new Date(edit.times?.[0] ?? edit.when)) : tonight()));
  const [options, setOptions] = useState(() => resume?.options ?? edit?.times?.slice(1).map(t => localDate(new Date(t))) ?? []);
  const [replyBy, setDeadline] = useState(() => resume?.replyBy ?? (edit?.replyBy ? localDate(new Date(edit.replyBy)) : ''));
  const [solo, setSolo] = useState(resume?.solo ?? draft?.solo ?? false);
  const [crews] = useState(() => plans(user).filter(p => p.hosting && p.guests.length && p.id !== existing).slice(0, 4));
  const [seats, setSeats] = useState(resume?.seats ?? draft?.seats);
  function anotherTime() {
    const next = new Date(options.at(-1) || when || tonight());
    next.setDate(next.getDate() + 1);
    setOptions([...options, localDate(next)]);
    change();
  }
  const [shuffle, setShuffle] = useState(0);
  const cover = (shuffle + (resume?.cover ?? draft?.cover ?? 0)) % covers.length;
  const title = customTitle ?? (pin.name.trim() && when ? mealAt(when) : '');
  const [guests, setGuests] = useState(resume?.guests ?? draft?.guests ?? initialGuests?.filter(n => n !== user) ?? []);
  const [picker, pick] = useState<'guests' | 'saved' | 'branch' | 'preview'>();

  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [discard, ask] = useState(false);
  const [reset, confirmReset] = useState(false);
  const [dirty, mark] = useState(false);
  const edited = useRef(!!resume);
  function change() { confirmReset(false); mark(true); edited.current = true; setError(''); }
  const backup = useDraft(user, resume, !existing && dirty ?
    { title: customTitle, when, options, seats, solo, replyBy, guests, pin, note, cover, fixed } : undefined);
  function dismiss() { edited.current = false; history.back(); }
  const submitting = useRef(false);
  const created = useRef<string | undefined>(undefined);

  const shouldClose = useCallback(() => {
    if (submitting.current) return false;
    if (edited.current) ask(wasOpen => !wasOpen);
    return !edited.current;
  }, [ask]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!(e.nativeEvent as SubmitEvent).submitter?.closest('footer') || !title.trim() || submitting.current) return;
    if (!(Date.parse(when) > Date.now())) return setError('Choose a future time.');
    if (seats !== undefined && (!Number.isInteger(seats) || seats < 1 || seats > 99)) {
      pick('guests');
      return setError('Choose a seat limit from 1 to 99 or leave it blank.');
    }
    const choices = [when, ...options];
    const skipped = choices.find(t => t && localDate(new Date(t)) !== t);
    if (skipped) return setError(skipped.slice(-5) + ' doesn’t exist when the clock changes. Choose another time.');
    if (choices.some(t => !(Date.parse(t) > Date.now())))
      return setError('Check each time and choose future dates.');
    if (new Set(choices).size !== choices.length) return setError('Choose different times.');
    const sorted = choices.map(t => new Date(t).toISOString()).sort();
    if (replyBy && (localDate(new Date(replyBy)) !== replyBy || Date.parse(replyBy) >= Date.parse(sorted[0]) ||
        (Date.parse(replyBy) <= Date.now() && edit?.replyBy !== new Date(replyBy).toISOString()))) {
      pick('guests');
      return setError('Choose a reply deadline before the first meal time and after now.');
    }
    const details = { replyBy: replyBy ? new Date(replyBy).toISOString() : undefined, title: title.trim(), when: sorted[sorted.length - 1], times: options.length ? sorted : undefined, seats, solo: solo || undefined, cover, guests,
      note: note.trim(), fixed: fixed && !!pin.name.trim(), pin: { ...pin, name: pin.name.trim() } };
    if (existing && baseline !== JSON.stringify(plans(user).find(p => p.id === existing)))
      return setError('This meal changed elsewhere. Close and reopen it before editing.');
    if (existing && !edit && saved) {
      const added = { ...details, id: existing, hosting: true, reference: mealReference() };
      if (!remember(user, added)) return setError('Couldn’t save changes on this device.');
      saved(added);
      edited.current = false;
      history.back();
      return;
    }
    if (edit && saved) {
      if (!dirty) return dismiss();
      if (edit.winner) details.fixed = !!edit.fixed;
      const moved = JSON.stringify(details.times) !== JSON.stringify(edit.times) || details.when !== edit.when || details.pin.name !== edit.pin.name ||
        edit.pin.venue !== details.pin.venue || !!edit.fixed !== details.fixed;
      if (moved && edit.availability?.some(a => !a.removed) && !reset) {
        confirmReset(true);
        return setError('Changing the plan clears all availability. Ask everyone again.');
      }
      const shared = moved || details.replyBy !== edit.replyBy || details.solo !== edit.solo || details.title !== edit.title || cover !== edit.cover || details.note !== (edit.note ?? '');
      const changed = { ...edit, ...details, reference: edit.reference ?? mealReference(),
        reservation: moved ? undefined : edit.reservation, availability: moved ? undefined : edit.availability, table: moved ? undefined : edit.table, revision: (edit.revision ?? 0) + Number(shared),
        schedule: (edit.schedule ?? 0) + Number(moved) };
      if (!remember(user, changed)) return setError('Couldn’t save changes on this device.');
      saved(changed);
      edited.current = false;
      history.back();
      return;
    }
    submitting.current = true;
    setBusy(true);
    try {
      // Retry a failed local write against the same group. Without a local
      // plan a poll would look like a restaurant ballot.
      const id = created.current ?? (await createGroup()).id;
      created.current = id;
      if (!remember(user, { ...details, id, hosting: true, reference: mealReference() }))
        throw new Error('Group opened. Couldn’t save the plan on this device. Free space and try again.');
      backup.discard();
      navigate('/groups/' + id, { replace: true });
    } catch (err) {
      submitting.current = false;
      setBusy(false);
      setError(err instanceof Error ? err.message : 'Could not create meal.');
    }
  }

  const heading = existing ? 'Edit meal' : resume ? 'Resume meal' : 'New meal';
  const page = { guests: 'Who to invite', saved: 'Your lists', branch: 'Choose a branch', preview: 'Guest preview' };
  const done = () => pick(undefined);
  const guestSettings = [seats && seats + (seats === 1 ? ' seat' : ' seats'), solo && 'No plus ones',
    replyBy && 'Reply by ' + whenLabel(replyBy)].filter(Boolean).join(', ');
  return <GroupSheet heading={picker ? page[picker] : heading} back={picker ? done : undefined} cover={cover} close={close} busy={busy} shouldClose={shouldClose}>
    <form onSubmit={submit} onChange={e => { if (e.target.type !== 'search') change(); }}>
      {picker && <>
        <div className="meal-scroll meal-page">
          <div className="meal-fields">
          {picker === 'guests' && <>
            <PeoplePicker selected={guests} onChange={setGuests} />
            {!!crews.length && <section className="meal-crew">
              <h2>Recent meals</h2>
              {crews.map(p => <button key={p.id} type="button" disabled={p.guests.every(n => guests.includes(n))} onClick={() => {
                change(); setGuests([...new Set([...guests, ...p.guests])]);
              }}><strong>{mealTitle(p)}</strong><i aria-hidden="true" className={p.guests.every(n => guests.includes(n)) ? "ph ph-check" : "ph ph-plus"} /><span>{p.guests.map(n => '@' + n).join(', ')}</span></button>)}
            </section>}
            <label className="meal-seats">Seat limit, including you
              <input aria-label="Seat limit, including you" type="number" min="1" max="99" placeholder="None"
                value={seats ?? ''} onChange={e => setSeats(e.target.value ? Number(e.target.value) : undefined)} />
            </label>
            <div className="meal-slot">
              <label className="meal-time">
                <i className="ph ph-clock" /><span>{replyBy ? 'Reply by ' + whenLabel(replyBy) : 'Set a reply deadline'}</span>
                <input type="datetime-local" aria-label="Reply by" value={replyBy} onChange={e => setDeadline(e.target.value)} />
              </label>
              {replyBy && <button type="button" onClick={() => { setDeadline(''); change(); }}>Clear</button>}
            </div>
            <label>Allow plus-one requests<input type="checkbox" checked={!solo} onChange={e => setSolo(!e.target.checked)} /></label>
          </>}
          {picker === 'branch' && <OtherBranches key={pin.name} query={pin.name.trim()} current={address ? pin.venue : undefined}
            select={v => { change(); setPin({ name: v.name, venue: v.id }); pick(undefined); }} />}
          {picker === 'saved' && <Load read={listRestaurants}>{rows => rows.length ?
            <div className="meal-choices">{rows.map(r => <button key={r._id} type="button" onClick={() => {
              change();
              setPin({ name: r.name, venue: r.venue_id ?? undefined, saved: r._id });
              pick(undefined);
            }}><Photo id={r.venue_id} size={44} /><span>{r.name}
                {ambiguous(rows, r) && <small><Branch place={r} /></small>}</span></button>)}</div> : <p>No saved places yet.</p>}</Load>}
          {picker === 'preview' && <section className="meal-crew">
                <strong>{title || 'Your meal'}</strong>
                <p>Hosted by @{user}</p>
                <PreviewTimes key={[when, ...options].join()} options={[when, ...options]} />
                </section>}
          </div>
        </div>
        <footer>{error && <small role="alert">{error}</small>}<button type="button" className="btn primary" onClick={done}>Done</button></footer>
      </>}
      <div className="meal-scroll" hidden={!!picker} inert={busy || discard || !!picker}>
        <div className="meal-cover" inert={!!picker}>
          <Cover priority index={cover} venue={cover ? undefined : pin.venue} dish={pin.dish} />
          <button type="button" aria-label="Shuffle cover" onClick={() => { change(); setShuffle(n => n + 1); }}>
            <i key={shuffle} className="ph ph-shuffle" data-shuffled={shuffle > 0} />
          </button>
        </div>
        <div className="meal-write meal-name" data-text={title}>
          <textarea rows={1} aria-label="Meal name" placeholder="Name your meal" maxLength={60} required
            value={title} onChange={e => setTitle(e.target.value.replace(/[\r\n]+/g, ' '))} />
        </div>
        <div className="meal-fields">
          <button type="button" onClick={() => pick('guests')}>
            <i className="ph ph-users" />Who to invite
            {guests.length > 0 && <><Faces names={guests} /><strong className="meal-selected">{guests.length}</strong></>}<i className="ph ph-caret-right" />
          </button>
          {picker !== 'guests' && guests.length > 0 ?
            <p className="meal-intended">Private list for {guests.map(n => '@' + n).join(', ')}</p> : null}
          {guestSettings && <p className="meal-intended">{guestSettings}</p>}
          <div className="meal-slots">
            {[when, ...options].map((value, i) => <div key={i} className="meal-slot">
              <label className="meal-time">
                {options.length ? <strong aria-hidden="true" className="meal-index">{i + 1}</strong> : <i className="ph ph-calendar-blank" />}
                <time dateTime={value}>{!value ? 'Choose a time' : localDate(new Date(value)) !== value ?
                  value.slice(-5) + ' unavailable' : whenLabel(value).replace(' PM', ' PM').replace(' AM', ' AM')}</time>
                <input type="datetime-local" aria-label={i ? 'Option ' + (i + 1) : 'When'} required value={value}
                  onChange={e => i ? setOptions(options.map((t, j) => i === j + 1 ? e.target.value : t)) : setWhen(e.target.value)} />
              </label>
              {!options.length ? <button type="button" onClick={anotherTime}>Poll friends</button> :
                <button type="button" aria-label={'Remove option ' + (i + 1)} onClick={() => {
                  const [first, ...rest] = [when, ...options].filter((_, j) => i !== j);
                  setWhen(first); setOptions(rest); change();
                }}><i className="ph ph-minus" /></button>}
            </div>)}
            {options.length > 0 && <>
              {options.length < 2 && <button type="button" onClick={anotherTime}>Add another time</button>}
              <p className="meal-intended">{Intl.DateTimeFormat().resolvedOptions().timeZone.split('/').pop()?.replaceAll('_', ' ')} time. Remove all but one date to skip the poll.</p>
              <button type="button" onClick={() => pick('preview')}>Preview guest choices</button>
            </>}
          </div>
          {!edit?.winner && <><div className="meal-location">
            <i className="ph ph-map-pin" />
            <div className="meal-write" data-text={pin.name}>
              <textarea rows={1} aria-label="Where" value={pin.name} maxLength={100} placeholder="Decide together"
                onChange={e => { setPin({ name: e.target.value.replace(/[\r\n]+/g, ' ') }); pick(undefined); }} />
            </div>
            <button type="button" aria-label="Pick from Lists" onClick={() => pick('saved')}>
              <i className="ph ph-bookmark-simple" />Lists
            </button>
          </div>
          {pin.dish && <p className="meal-intended">{pin.dish}</p>}
          {pin.name.trim() && <button type="button" className="meal-branch" onClick={() => pick('branch')}>
            <span>{address || 'Choose a street address'}</span><i className="ph ph-caret-right" />
          </button>}
          {pin.name.trim() && <div className="meal-mode" role="group" aria-label="How to decide">
            <button type="button" aria-pressed={!fixed} onClick={() => { change(); setFixed(false); }}>Vote together</button>
            <button type="button" aria-pressed={fixed} onClick={() => { change(); setFixed(true); }}>Meet here</button>
          </div>}</>}
          <div className="meal-location">
            <i className="ph ph-note" aria-hidden="true" />
            <div className="meal-write" data-text={note}>
              <textarea rows={1} aria-label="Note for guests" placeholder="Note for guests" maxLength={180} value={note}
                onChange={e => setNote(e.target.value.replace(/[\r\n]+/g, ' '))} />
            </div>
          </div>
        </div>

      </div>
      {picker ? null : discard ? <footer key="discard" role="alert">
        <strong>{edit ? 'Discard changes?' : 'Keep this meal?'}</strong>
        {!existing && !backup.issue && <small>Drafts stay on this device. No one is invited.</small>}
        {backup.issue && <small role="alert">{backup.issue}</small>}
        {!existing && <button type="button" className="btn primary" onClick={() => {
          if (!dirty || backup.keep()) dismiss();
        }}>{backup.issue ? 'Save a copy' : 'Save as draft'}</button>}
        <button autoFocus type="button" className="btn" onClick={() => ask(false)}>Keep editing</button>
        <button type="button" className="btn link" onClick={() => { backup.discard(); dismiss(); }}>Discard</button>
      </footer> : <footer>
        {error || backup.issue ? <small role="alert">{error || backup.issue}</small> : <small>{options.length ? 'Friends choose available times. You set the date.' : edit?.times ? 'Ends the poll and clears availability.' : existing ? 'Saved here. Share the new details with your guests.' :
          fixed && pin.name.trim() ? 'Join link lasts 2 hours.' : 'Voting lasts 2 hours.'}</small>}
        <button className="btn primary" disabled={busy || !title.trim() || !when}>
          {busy ? 'Creating…' : reset ? 'Clear replies and save' : existing ? 'Save changes' : options.length ? 'Create poll' : 'Create meal'}
        </button>
      </footer>}
    </form>
  </GroupSheet>;
}

// Supply the share preview without sending draft names to the server. The
// fragment is user-controlled, never a source of permissions or a decision.
export function invitePreview(plan: Plan, handoff?: { room: string; host: string; address?: string }) {
  const bytes = new TextEncoder().encode(JSON.stringify([plan.title, plan.when, plan.cover, plan.pin.name, plan.pin.venue,
    plan.fixed, plan.note, plan.revision, plan.schedule, plan.reference, plan.moved, plan.cancelled, handoff, plan.times, plan.solo, !plan.winner && plan.pin.venue ? plan.pin.dish : undefined, plan.replyBy]));
  return '#meal=' + btoa(String.fromCharCode(...bytes));
}

export type Invitation = Omit<Plan, 'id'>;
export function readInvite(hash: string): Invitation | undefined {
  if (!hash.startsWith('#meal=') || hash.length > 4096) return;
  try {
    const bytes = Uint8Array.from(atob(hash.slice(6)), c => c.charCodeAt(0));
    const [title, when, cover, name, venue, fixed, note, revision, schedule, reference, moved, cancelled, transfer, times, solo, dish, replyBy] = JSON.parse(new TextDecoder().decode(bytes));
    if (typeof title !== 'string' || !title.trim() || title.length > 60 || typeof name !== 'string' ||
        name.length > 100 || !Number.isInteger(cover) || !covers[cover] ||
        typeof when !== 'string' || new Date(when).toISOString() !== when) return;
    const handoff = typeof transfer?.room === 'string' && /^[a-zA-Z0-9_-]{1,64}$/.test(transfer.room) &&
      typeof transfer.host === 'string' && /^[a-zA-Z0-9_-]{3,30}$/.test(transfer.host) ?
      { room: transfer.room, host: transfer.host, address: typeof transfer.address === 'string' ? transfer.address.slice(0, 160) : undefined } : undefined;
    if (times != null && (!handoff || !/^[0-9a-f]{24}$/.test(reference) ||
        !Array.isArray(times) || times.length < 2 || times.length > 3 || when !== times.at(-1) ||
        times.some((t, i) => typeof t !== 'string' || new Date(t).toISOString() !== t || (i && t <= times[i - 1])))) return;
    if (replyBy != null && (typeof replyBy !== 'string' || new Date(replyBy).toISOString() !== replyBy ||
        replyBy >= (times?.[0] ?? when))) return;
    return { title, when, cover, handoff, replyBy: replyBy ?? undefined, solo: solo === true || undefined, times: times ?? undefined, fixed: fixed === true && !!name.trim() || undefined,
      reference: typeof reference === 'string' && /^[0-9a-f]{24}$/.test(reference) ? reference : undefined,
      moved: moved === true && fixed === true && !!name.trim() || undefined, cancelled: cancelled === true || undefined,
      schedule: Number.isSafeInteger(schedule) && schedule > 0 ? schedule : undefined,
      revision: Number.isSafeInteger(revision) && revision > 0 ? revision : undefined,
      note: typeof note === 'string' ? note.slice(0, 180) : undefined, pin: { name, dish: typeof dish === 'string' ? dish.slice(0, 120) : undefined, venue: typeof venue === 'string' && /^[a-zA-Z0-9_-]{1,80}$/.test(venue) ? venue : undefined }, guests: [] };
  } catch { return; }
}

// Only an exact venue can put a street address on the calendar. Names alone
// do not distinguish branches.
export function useBranch(pin?: Pin) {
  const [branch, setBranch] = useState<{ id: string; name: string; address: string }>();
  const venue = pin?.venue;
  useEffect(() => {
    let active = true;
    if (venue) getVenue(venue)?.then(place => {
      if (active) setBranch(place);
    }).catch(() => {});
    return () => { active = false; };
  }, [venue]);
  return branch && branch.id === venue && branch.name.toLowerCase() === pin?.name.toLowerCase() ? branch.address : undefined;
}

export function Arrival({ plan, name, winningPin, companions, save, alternatives }: {
  plan?: Plan; name: string; winningPin?: Pin; companions?: string[]; save?: (next: Plan) => boolean; alternatives?: string[];
}) {
  const owner = useAuth().session?.username;
  const tab = useLocation().state?.tab === 'feed' ? 'feed' : 'groups';
  const rsvp = owner && plan && !plan.hosting ? books(owner)[plan.id]?.[owner] : undefined;
  const declined = rsvp?.choice === 'Can’t go' && rsvp.schedule === (plan?.schedule ?? 0);
  const [confirm, setConfirm] = useState(false);
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    if (!plan) return;
    const remaining = new Date(plan.when).getTime() - now;
    const delay = [remaining - 3600000, remaining, remaining + 3 * 3600000].find(ms => ms > 0);
    if (!delay) return;
    const id = setTimeout(() => setNow(Date.now()), Math.min(delay, 86400000));
    return () => clearTimeout(id);
  }, [now, plan]);
  // Guests can receive the exact winning venue without having a local plan.
  const pin = winningPin ?? (plan?.winner ? plan.winningPin : name === plan?.pin.name ? plan.pin : undefined);
  const [again, setAgain] = useState(false);
  const closeAgain = useCallback(() => setAgain(false), []);
  const address = useBranch(pin);
  const venue = address ? pin?.venue : undefined;
  const directions = 'https://maps.apple.com/?daddr=' + encodeURIComponent(address || name);
  const until = plan ? Date.parse(plan.when) - now : 0;
  const chosen = plan?.winner || plan?.fixed || !plan;
  const needsBranch = !!plan?.winner && !address && !!save;
  const imminent = until <= 3600000 && until > -10800000;
  const message = [plan && mealTitle(plan), plan && whenLabel(plan.when) + ' ' + Intl.DateTimeFormat().resolvedOptions().timeZone, name && (chosen ? name : 'Suggested: ' + name), address, !needsBranch && name && directions].filter(Boolean).join('\n');
  return <>
    {until > -10800000 && <>
    {venue && <Link className="meal-pin" to={'/venue/' + encodeURIComponent(venue)} state={{ returnBack: true, tab }}>
      <i className="ph ph-map-pin" />{address || 'View restaurant'}<i className="ph ph-caret-right" /></Link>}
    {!address && name && <p className="meal-note">{needsBranch ?
      'The vote groups places by name and area. Confirm the street with your group.' :
      'Check the branch before leaving. Maps will search by name.'}</p>}
    {!needsBranch && <div className="meal-actions meal-route">
      {name && <a className="btn primary" href={directions} target="_blank" rel="noreferrer">
        <i className="ph ph-navigation-arrow" aria-hidden="true" />Directions
      </a>}
      {plan && <Calendar plan={plan} address={address} />}
    </div>}
    {plan && !declined && imminent && chosen && <ArrivalMessage name={name} />}
    {chosen && plan && save &&
      <DinnerTools plan={plan} name={name} address={address} save={save} members={companions} alternatives={alternatives} />}
    {needsBranch && <Calendar plan={plan} />}
    </>}
    {name && !declined && until <= 0 && <MealAlbumLink meal={plan?.id} alias={plan?.localId}>{confirm ?
      <div className="meal-actions">
        <Link className="btn primary" state={{ tab, mealWhen: plan?.when, fromMeal: plan?.id, companions: companions?.map(n => '@' + n) }} to={placeActions(name, venue, pin?.saved).post}>I ate here</Link>
        <button className="btn" onClick={() => setConfirm(false)}>Cancel</button>
      </div> : <button className={imminent ? "btn link" : "btn primary"} onClick={() => setConfirm(true)}>Log this meal</button>}</MealAlbumLink>}
    <div className="meal-followup">
      {until > -10800000 && (!plan?.hosting || !plan.revision) && <ShareText key={message} label="Share details" text={message} />}
      {plan && <button className="meal-more" aria-haspopup="dialog" onClick={() => setAgain(true)}><i className="ph ph-arrows-clockwise" />Plan again</button>}
    </div>
    {again && plan && <Composer initial={pin ?? { name }} repeat={{ ...plan, guests: companions?.length ? companions : plan.guests }} close={closeAgain} />}
  </>;
}
