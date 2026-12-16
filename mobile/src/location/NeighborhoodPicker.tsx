import { useEffect, useState } from 'react';
import { listNeighborhoods, type Neighborhood } from '../api/endpoints';
import { SearchPicker } from '../scooch/live/SearchPicker';

interface Props {
  onPick: (n: Neighborhood) => void;
  /** Shown above the menu. */
  label?: string;
  initial?: string;
  placeholder?: string;
}

type Load =
  | { state: 'loading' }
  | { state: 'error'; message: string }
  | { state: 'ready'; neighborhoods: Neighborhood[] };

/**
 * Pick a neighborhood by hand when GPS isn't available. Only residential
 * neighborhoods are offered, grouped by borough.
 */
export function NeighborhoodPicker({ onPick, initial = '', label = 'Choose your neighborhood', placeholder = label }: Props) {
  const [load, setLoad] = useState<Load>({ state: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let live = true;
    listNeighborhoods()
      .then((all) => live && setLoad({ state: 'ready', neighborhoods: all.filter((n) => n.residential) }))
      .catch((err: unknown) =>
        live && setLoad({ state: 'error', message: err instanceof Error ? err.message : 'Could not load neighborhoods' }),
      );
    return () => {
      live = false;
    };
  }, [attempt]);

  if (load.state === 'loading') return <p className="muted">Loading neighborhoods…</p>;

  if (load.state === 'error') {
    return (
      <div className="stack">
        <p role="alert" className="error">{load.message}</p>
        <button
          type="button"
          className="btn small"
          onClick={() => {
            setLoad({ state: 'loading' });
            setAttempt((n) => n + 1);
          }}
        >
          Try again
        </button>
      </div>
    );
  }

  if (load.neighborhoods.length === 0) return <p className="muted">No neighborhoods to choose from.</p>;

  return <SearchPicker value={initial} title={label} prompt={placeholder}
    options={load.neighborhoods.map(n => ({ id: n.code, name: n.name, detail: n.borough }))}
    change={code => {
      const choice = load.neighborhoods.find(n => n.code === code);
      if (choice) onPick(choice);
    }} />;
}
