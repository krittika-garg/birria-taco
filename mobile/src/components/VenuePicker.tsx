import { useEffect, useState, type ReactNode } from 'react';
import { searchVenues, type Venue } from '../api/endpoints';
import { usePosition } from '../location/usePosition';
import './VenuePicker.css';

export const SEARCH_DELAY_MS = 250;
const MIN_QUERY = 2;

type Search =
  | { term: string; kind: 'searching' }
  | { term: string; kind: 'done'; venues: Venue[] }
  | { term: string; kind: 'error'; message: string };

/**
 * Find a place in the shared catalog by name. Nearest first when the device
 * location is already allowed; this never asks for it.
 */
export function VenuePicker({
  onPick,
  onManual, live, result,
}: {
  live?: boolean;
  result?: (venue: Venue) => ReactNode;
  onPick: (venue: Venue) => void;
  /** "Can't find it?": the text typed so far. */
  onManual: (typed: string) => void;
}) {
  const position = usePosition({ prompt: false, allowPicker: false });
  const near = position.status === 'ready' ? position.where : null;
  const [text, setText] = useState('');
  const [search, setSearch] = useState<Search | null>(null);
  const term = text.trim();

  useEffect(() => {
    if (term.length < MIN_QUERY) return;
    // Cleared when the query changes: a late answer for an old query is dropped.
    let active = true;
    const timer = setTimeout(() => {
      setSearch({ term, kind: 'searching' });
      searchVenues({ q: term, near: near ?? undefined, limit: 8 })
        .then((venues) => active && setSearch({ term, kind: 'done', venues }))
        .catch(
          (err) =>
            active &&
            setSearch({ term, kind: 'error', message: err instanceof Error ? err.message : 'Search failed' }),
        );
    }, SEARCH_DELAY_MS);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [term, near]);

  const current = term.length >= MIN_QUERY && search?.term === term ? search : null;
  const pending = term.length >= MIN_QUERY && (!current || current.kind === 'searching');

  return (
    <div className="stack venue-picker">
      <label className={live ? 'cr-search cr-glass pl-field' : 'field'}>
        {live ? <i className="ph ph-magnifying-glass cr-ico" aria-hidden="true" /> : 'Find the place'}
        <input
          className={live ? 'query cr-grow' : undefined}
          aria-label="Find the place"
          type="search"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={live ? 'Places' : 'Start typing a name'}
          autoComplete="off"
        />
      </label>
      {pending && <p className="muted small" role="status">Searching…</p>}
      {current?.kind === 'error' && <p role="alert" className="error">{current.message}</p>}
      {current?.kind === 'done' && current.venues.length === 0 && (
        <p className="muted">No matches.</p>
      )}
      {current?.kind === 'done' && current.venues.length > 0 && (
        <ul className="venue-results" aria-label="Matching places">
          {current.venues.map((v) => (
            <li key={v.id}>
              <button type="button" className={live ? 'cr-row-item' : 'venue-result'} onClick={() => onPick(v)}>
                {result ? result(v) : <>
                {live && <span className="live-plate"><i className="ph ph-fork-knife" /></span>}
                <span className="cr-col"><span className="card-title">{v.name}</span>
                <span className="muted small">
                  {[v.neighborhood?.name ?? (live ? v.cuisine : null), v.distanceKm !== null ? `${v.distanceKm.toFixed(1)} km away` : null]
                    .filter(Boolean)
                    .join(', ')}
                </span></span>
                </>}
              </button>
            </li>
          ))}
        </ul>
      )}
      <button type="button" className="btn link" onClick={() => onManual(term)}>
        Can’t find it? Add manually
      </button>
    </div>
  );
}

/** The picked venue, read-only, with a way back to the search. */
export function PickedVenue({ venue, onChange }: { venue: Venue; onChange: () => void }) {
  return (
    <div className="venue-picked stack tight" role="group" aria-label="Picked place">
      <div className="row tight venue-picked-head">
        <span className="card-title">{venue.name}</span>
        <button type="button" className="btn small" onClick={onChange}>Change</button>
      </div>
      <span className="muted small">{venue.address}</span>
      <span className="small">
        {[venue.cuisine, venue.neighborhood?.name].filter(Boolean).join(' in ')}
      </span>
    </div>
  );
}
