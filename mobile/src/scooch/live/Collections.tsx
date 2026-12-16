import { ListStarters } from './ListStarters';
import { useLayoutEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import type { Restaurant } from '../../api/endpoints';
import { useAuth } from '../../auth/useAuth';
import { dismissPanel } from './useNavigationMotion';
import { Branch, ambiguous } from './Branch';
import { parseGuide, SendGuide } from './Guide';
import { Photo } from './Photo';
import { placeActions } from './placeActions';

export type Collection = { id: string; name: string; note?: string; occasion?: string; guide?: string; ids: string[] };
const occasions = ['Date night', 'With friends', 'Celebrations', 'Work meals'];

// Group only explicitly tagged, private lists. Never infer intent from a venue or a shared title.
export function withOccasions(items: Collection[]): Collection[] {
  const owned = items.filter(c => !c.guide);
  const groups = occasions.flatMap(value => {
    const ids = new Set(owned.filter(c => c.occasion === value).flatMap(c => c.ids));
    return ids.size ? [{ id: 'occasion-' + value, name: 'For ' + (value === 'With friends' ? 'friends' : value.toLowerCase()), ids: [...ids] }] : [];
  });
  return [...groups, ...owned];
}

export function customListPath(params: URLSearchParams, id = 'all') {
  const next = new URLSearchParams(params);
  next.set('custom', id);
  return '/list?' + next;
}

function read(key: string): Collection[] | null {
  try {
    const data = JSON.parse(localStorage.getItem(key) ?? '[]');
    if (Array.isArray(data) && data.every(c => typeof c?.id === 'string' && typeof c.name === 'string' && (c.guide == null || (typeof c.guide === 'string' && parseGuide(c.guide))) &&
      (c.occasion == null || occasions.includes(c.occasion)) && (c.note == null || typeof c.note === 'string') && Array.isArray(c.ids) && c.ids.every((x: unknown) => typeof x === 'string'))) return data;
  } catch { /* A denied or invalid store must never be overwritten. */ }
  return null;
}

export function useCollections() {
  const key = 'scooch.collections.' + useAuth().session!.username;
  const [{ items, ownerKey }, set] = useState(() => ({ items: read(key), ownerKey: key }));
  if (ownerKey !== key) set({ items: read(key), ownerKey: key });
  function save(next: Collection[]) {
    if (!items || JSON.stringify(items) !== JSON.stringify(read(key))) return 'Lists changed. Reload to get the latest version.';
    try {
      localStorage.setItem(key, JSON.stringify(next));
      set({ items: next, ownerKey: key });
    } catch { return 'Couldn’t save. Check storage on this device and try again.'; }
  }
  return { items, save };
}

type Store = ReturnType<typeof useCollections>;
const unavailable = 'Custom lists are unavailable. Check storage on this device.';

export function ListEditor({ store, current, places, place, close, start }: {
  start?: string[]; store: Store; current?: Collection; places?: Restaurant[]; place?: Restaurant; close: () => void;
}) {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const dialog = useRef<HTMLDialogElement>(null);
  const items = store.items!.filter(c => !c.guide);
  const [name, type] = useState(current?.name ?? '');
  const [occasion, tag] = useState(current?.occasion ?? '');
  const [note, annotate] = useState(current?.note ?? '');
  const [term, search] = useState('');
  const initial = place ? items.filter(c => c.ids.includes(place._id)).map(c => c.id) :
    current?.ids.filter(id => places?.some(p => p._id === id)) ?? [];
  const [selected, select] = useState(start ?? initial);
  const [error, fail] = useState('');
  const confirm = useRef<HTMLDialogElement>(null);
  const [question, ask] = useState<'discard' | 'delete'>();
  const deleting = question === 'delete';
  const title = place ? 'Add to a list' : current ? 'Edit list' : 'New list';
  const clean = name.trim();
  const duplicate = items.some(c => c.id !== current?.id && c.name.toLowerCase() === clean.toLowerCase());
  const changed = occasion !== (current?.occasion ?? '') || clean !== (current?.name ?? '') || note.trim() !== (current?.note ?? '') ||
    selected.length !== initial.length || selected.some(id => !initial.includes(id));
  const disabled = !changed || (!clean && !place) || duplicate;
  useLayoutEffect(() => { dialog.current!.showModal(); }, []);
  useLayoutEffect(() => { if (question) confirm.current!.showModal(); }, [question]);
  const cancel = () => changed ? ask('discard') : dismissPanel(dialog.current);
  // Handle backdrop taps on iOS versions without dialog light dismissal.
  function outside(e: React.MouseEvent<HTMLDialogElement>) {
    if (e.target !== e.currentTarget) return;
    const { top, bottom, left, right } = e.currentTarget.getBoundingClientRect();
    if (e.clientX < left || e.clientX > right || e.clientY < top || e.clientY > bottom) {
      if (e.currentTarget === confirm.current) dismissPanel(confirm.current);
      else cancel();
    }
  }
  const choices: { id: string; name: string; detail?: React.ReactNode }[] = (place ? items.map(c => ({ id: c.id, name: c.name })) :
    places!.map(p => ({ id: p._id, name: p.name, detail: ambiguous(places!, p) ? <Branch place={p} /> : p.cuisine || p.city })))
    .filter(c => c.name.toLowerCase().includes(term.trim().toLowerCase()));
  function submit() {
    if (!deleting && disabled) return;
    let next = items.filter(c => c.id !== current?.id);
    let path = customListPath(params);
    if (!deleting) {
      if (place) next = next.map(c => ({ ...c, ids: selected.includes(c.id) ?
        [...new Set([...c.ids, place._id])] : c.ids.filter(id => id !== place._id) }));
      if (clean) {
        const id = current?.id ?? crypto.getRandomValues(new Uint32Array(2)).join('-');
        next.unshift({ id, name: clean, note: note.trim(), occasion: occasion || undefined, ids: place ? [place._id] : selected });
        path = customListPath(params, id);
      }
    }
    const issue = store.save([...next, ...store.items!.filter(c => c.guide)]);
    confirm.current?.close();
    if (issue) return fail(issue);
    dialog.current?.close();
    if (!place && (deleting || !current)) navigate(path, { replace: deleting });
  }
  return <>
    <dialog className="venue-panel list-editor" aria-label={title} ref={dialog} onClose={close}
      onClick={outside} onCancel={e => { e.preventDefault(); cancel(); }}>
      <form onSubmit={e => { e.preventDefault(); submit(); }}>
        <header><button type="button" onClick={cancel}>Cancel</button>
          <h2>{title}</h2><button disabled={disabled}>Save</button></header>
        {place && <b>{place.name}</b>}
        <input aria-label="List name" placeholder={place ? 'New list name' : 'Name your list'} maxLength={50}
          value={name} autoFocus={!current && !place} onChange={e => type(e.target.value)} />
        {duplicate && <small role="alert">You already have a list with this name.</small>}
        {!place && <input aria-label="List note" placeholder="Add a note (optional)" maxLength={120}
          value={note} onChange={e => annotate(e.target.value)} />}
        {!!places && places.length > 5 && <input type="search" aria-label="Filter saved places" placeholder="Filter saved places"
          value={term} onChange={e => search(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') e.preventDefault(); }} />}
        <div className="list-choices">
          {!place && <div className="list-occasion" role="group" aria-label="Occasion">
            {occasions.map(value => <button type="button" key={value} aria-pressed={occasion === value}
              onClick={() => tag(occasion === value ? '' : value)}>{value}</button>)}
          </div>}
          {choices.map(c => <label key={c.id}><span>{c.name}{c.detail && <small>{c.detail}</small>}</span>
            <input type="checkbox" checked={selected.includes(c.id)} onChange={e => select(e.target.checked ?
              [...selected, c.id] : selected.filter(id => id !== c.id))} /></label>)}
          {term && !choices.length && <p role="status">No matching places</p>}
        </div>
        {places && <small>{selected.length} selected</small>}
        {current && <button type="button" className="cr-btn cr-btn--danger" onClick={() => ask('delete')}>Delete list</button>}
      </form>
      {error && <p role="alert">{error}</p>}
    </dialog>
    {question && <dialog className="venue-panel" ref={confirm} aria-labelledby="list-question" onClose={() => ask(undefined)}
      onClick={outside} onCancel={e => { e.preventDefault(); dismissPanel(e.currentTarget); }}>
      <h2 id="list-question">{deleting ? 'Delete “' + current?.name + '”?' : 'Discard list changes?'}</h2>
      {deleting && <p>Your places and rankings stay in Lists.</p>}
      <div className="cr-col">
        <button className="cr-btn" onClick={() => dismissPanel(confirm.current)}>{deleting ? 'Cancel' : 'Keep editing'}</button>
        <button className="cr-btn cr-btn--danger" onClick={() => {
          if (deleting) submit();
          else { confirm.current?.close(); dismissPanel(dialog.current); }
        }}>{deleting ? 'Confirm deletion' : 'Discard'}</button>
      </div>
    </dialog>}
  </>;
}

export function Membership({ place }: { place: Restaurant }) {
  const store = useCollections();
  const [open, edit] = useState(false);
  if (!store.items) return null;
  const lists = store.items.filter(c => c.ids.includes(place._id));
  return <>
    <button className="cr-row" aria-haspopup="dialog" onClick={() => edit(true)}>
      <i className="ph ph-list-plus" /><span className="cr-grow">{lists.length ? lists.map(c => c.name).join(', ') : 'Add to a list'}</span>
      <i className="ph ph-caret-right" />
    </button>
    {open && <ListEditor store={store} place={place} close={() => edit(false)} />}
  </>;
}

export function SaveSelection({ store, places, rows }: { store: Store; places: Restaurant[]; rows: Restaurant[] }) {
  const [open, show] = useState(false);
  return <div className="save-selection">
    {store.items && <button aria-haspopup="dialog" onClick={() => show(true)}>
      <i aria-hidden="true" className="ph ph-list-plus" />Save as list</button>}
    <SendGuide rows={rows} />
    {open && <ListEditor store={store} places={places} start={rows.map(r => r._id)} close={() => show(false)} />}
  </div>;
}

function Cover({ places }: { places: Restaurant[] }) {
  return <span className="list-cover" aria-hidden="true">{places.slice(0, 2).map(r =>
    <span key={r._id} className="spot-thumb" data-letter={r.name[0]}><Photo id={r.venue_id} size={50} /></span>)}
    {!places.length && <i className="ph ph-stack" />}</span>;
}

export function Collections({ store, places, current }: { store: Store; places: (Restaurant & { rank?: number })[]; current?: Collection }) {
  const [params] = useSearchParams();
  const [editing, edit] = useState<string[]>();
  const [target, manage] = useState<Collection>();
  if (!store.items) return <p role="status">{unavailable}</p>;
  const kept = store.items.filter(c => !!c.guide);
  const owned = store.items.filter(c => !c.guide);
  const members = (c: Collection) => places.filter(p => c.ids.includes(p._id));
  const rows = current && members(current);
  const ranked = places.filter(p => p.rank).slice(0, 3);
  const wants = places.filter(p => !p.rank && p.status === 'want_to_try');
  const starters = [
    { name: 'Your top ' + ranked.length, group: ranked },
    { name: 'Want to try', group: wants },
  ].filter(s => s.group.length > 1);
  return <section className="collections">
    <header className="cr-row">
      {current ? <h2>{current.name}</h2> : <small>Only on this device</small>}
      <button onClick={() => edit([])} aria-haspopup="dialog">{current ? 'Edit list' : 'New list'}</button>
    </header>
    {current?.note && <p className="collection-note">{current.note}</p>}
    {current && rows && <SendGuide rows={rows} />}
    {rows ? <>
      {!rows.length && <p>No places yet. Edit this list to add saved places.</p>}
      {rows.map(r => <div className="cr-row" key={r._id}>
        <Link className="cr-row cr-grow" to={'/saved/' + encodeURIComponent(r._id)} state={{ tab: 'list', returnBack: true, previewName: r.name }}>
          <span className="spot-thumb" data-letter={r.name[0]}><Photo id={r.venue_id} size={50} /></span>
          <span><b>{r.name}</b><small>{r.rank ? 'Your #' + r.rank : r.status === 'want_to_try' ? 'Want to try' : 'Visited'}<br />{ambiguous(places, r) ? <Branch place={r} /> : r.cuisine || r.city}</small></span>
        </Link>
        <Link className="collection-plan" aria-label={'Plan a meal at ' + r.name} state={{ returnBack: true }}
          to={placeActions(r.name, r.venue_id, r._id).plan}>Plan</Link>
      </div>)}
    </> : <>
      {!owned.length && (starters.length ? <>
        <h2>Start with saved places</h2>
        {starters.map(({ name, group }) => <button className="cr-row list-starter" key={name}
          aria-haspopup="dialog" onClick={() => edit(group.map(p => p._id))}>
          <Cover places={group} />
          <span className="cr-grow"><b>{name}</b><small>{group.slice(0, 2).map(p => p.name).join(', ')}{group.length > 2 && '…'}</small></span>
          <i className="ph ph-list-plus" />
        </button>)}
      </> : null)}
      {owned.map(c => {
        const list = members(c);
        return <div className="cr-row" key={c.id}>
          <Link className="cr-row cr-grow" to={customListPath(params, c.id)}>
            <Cover places={list} />
            <span className="cr-grow"><b>{c.name}</b><small>{c.occasion ? c.occasion + ', private' : 'Private'}, {list.length} {list.length === 1 ? 'place' : 'places'}</small></span>
          </Link>
          <button className="cr-icon-btn" aria-label={'Edit ' + c.name} aria-haspopup="dialog" onClick={() => manage(c)}>
            <i className="ph ph-pencil-simple" /></button>
        </div>;
      })}
      {!!kept.length && <h2>Kept guides</h2>}
      {kept.map(c => {
        const picks = parseGuide(c.guide!)!.items;
        const overlap = picks.filter(([id]) => wants.some(r => r.venue_id === id)).length;
        return <Link key={c.id} className="cr-row guide-link" to={'/list?guide=1' + c.guide}>
          <span className="list-cover" aria-hidden="true">{picks.slice(0, 2).map(([id, dish]) =>
            <span key={id} className="spot-thumb" data-letter={c.name[0]}><Photo id={id} dish={dish} link={false} food size={50} /></span>)}</span>
          <span className="cr-grow"><b>{c.name}</b><small>Shared guide with {picks.length} {picks.length === 1 ? 'place' : 'places'}</small>
            {!!overlap && <small>{overlap} in Want to try</small>}</span>
          <i className="ph ph-caret-right" /></Link>;
      })}
    </>}
    {!current && !!places.length && <ListStarters places={places} edit={edit} />}
    {!places.length && <Link className="collection-plan" to="/search">Find a place</Link>}
    {target && <ListEditor store={store} current={target} places={places} close={() => manage(undefined)} />}
    {editing && <ListEditor store={store} current={current} start={current ? undefined : editing} places={places} close={() => edit(undefined)} />}
  </section>;
}
