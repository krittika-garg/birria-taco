import { useEffect, useRef, useState } from 'react';
import { getVenue, type Restaurant } from '../../api/endpoints';
import './listStarters.css';

type Props = { places: Restaurant[]; edit: (ids: string[]) => void };
const normalize = (name: string) => name.trim().normalize().toLowerCase();

// Only exact, unique names can preselect a saved branch. Never upload the pasted list.
function PasteList({ places, edit, text, write }: Props & { text: string; write: (text: string) => void }) {
  const matches: string[] = [], ambiguous: string[] = [], missing: string[] = [];
  const names = new Map(text.split('\n').map(s => [normalize(s), s.trim()]));
  names.forEach((name, key) => {
    if (!key) return;
    const rows = places.filter(p => normalize(p.name) === key);
    if (rows.length === 1) matches.push(rows[0]._id);
    else (rows.length ? ambiguous : missing).push(name);
  });
  return <>
    <label>One saved place per line
      <textarea rows={4} value={text} maxLength={5000} onChange={e => write(e.target.value)} autoCapitalize="words" />
    </label>
    {!!missing.length && <small>Not in your lists: {missing.join(', ')}</small>}
    {!!ambiguous.length && <small>Choose a branch during review for {ambiguous.join(', ')}.</small>}
    <button className="review-matches" disabled={!matches.length && !ambiguous.length}
      aria-haspopup="dialog" onClick={() => edit(matches)}>Review list{matches.length > 0 && ' (' + matches.length + ' matched)'}</button>
  </>;
}

function Neighborhoods({ places, edit }: Props) {
  const [groups, set] = useState<Map<string, Restaurant[]>>();
  const [failed, fail] = useState(false);
  const [retry, reload] = useState(0);
  useEffect(() => {
    let closed = false;
    const rows = places.filter(p => p.venue_id);
    const grouped = new Map<string, Restaurant[]>();
    async function read() {
      let error = false;
      // Resolve linked branches only on demand. Closing stops subsequent batches.
      for (let i = 0; !closed && i < rows.length; i += 4) {
        await Promise.all(rows.slice(i, i + 4).map(async p => {
          try {
            const venue = await getVenue(p.venue_id!);
            if (venue.id !== p.venue_id || !venue.neighborhood) return;
            const area = venue.neighborhood.name + ', ' + venue.neighborhood.borough;
            grouped.set(area, [...(grouped.get(area) ?? []), p]);
          } catch { error = true; }
        }));
      }
      if (!closed) { set(grouped); fail(error); }
    }
    void read();
    return () => { closed = true; };
  }, [places, retry]);
  if (!groups) return <small role="status">Finding neighborhoods…</small>;
  return <>
    {failed && <button onClick={() => { set(undefined); reload(retry + 1); }}>Some places didn’t load. Try again</button>}
    {!groups.size && !failed && <small>No saved places with a known neighborhood.</small>}
    {Array.from(groups).sort(([a], [b]) => a.localeCompare(b)).map(([area, rows]) =>
      <button className="cr-row list-starter" key={area} aria-haspopup="dialog" onClick={() => edit(rows.map(p => p._id))}>
        <span className="cr-grow"><b>{area}</b><small>{rows.map(p => p.name).sort().join(', ')}</small></span>
        <i className="ph ph-list-plus" aria-hidden="true" />
      </button>)}
  </>;
}

export function ListStarters(props: Props) {
  const [open, show] = useState<string>();
  const [text, write] = useState('');
  const sheet = useRef<HTMLDialogElement>(null);
  const actions = ['By neighborhood', 'Paste a list'];
  const close = () => sheet.current?.close();
  const proceed = (ids: string[]) => { close(); props.edit(ids); };
  return <div className="list-starters">
    {actions.map((label, index) =>
      <button key={label} type="button" className="starter-toggle" aria-haspopup="dialog"
        onClick={e => { e.currentTarget.focus({ preventScroll: true }); show(label); sheet.current?.showModal(); }}>
        <i className={'ph ph-' + (index ? 'list-plus' : 'map-pin')} aria-hidden="true" />{label}
      </button>)}
    <dialog ref={sheet} className="venue-panel cuisine-picker" aria-label={open} closedby="any" onClose={() => show(undefined)}>
      <header><h2>{open}</h2><button className="cr-icon-btn" aria-label="Close" onClick={close}><i className="ph ph-x" /></button></header>
      <div className="list-source">{open && (open === actions[1] ? <PasteList {...props} edit={proceed} text={text} write={write} /> :
        <Neighborhoods {...props} edit={proceed} />)}</div>
    </dialog>
  </div>;
}
