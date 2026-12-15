import { useEffect, useState } from 'react';
import { listNeighborhoods, type Neighborhood } from '../api/endpoints';
import { BOROUGHS } from '../api/vocab';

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
export function NeighborhoodPicker({ onPick, initial = '', placeholder = 'Select…', label = 'Choose your neighborhood' }: Props) {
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

  const byCode = new Map(load.neighborhoods.map((n) => [n.code, n]));

  return (
    <label className="field">
      {label}
      <select
        defaultValue={initial}
        onChange={(e) => {
          const n = byCode.get(e.target.value);
          if (n) onPick(n);
        }}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {BOROUGHS.map((borough) => {
          const inBorough = load.neighborhoods.filter((n) => n.borough === borough);
          return (
            inBorough.length > 0 && (
              <optgroup key={borough} label={borough}>
                {inBorough.map((n) => (
                  <option key={n.code} value={n.code}>
                    {n.name}
                  </option>
                ))}
              </optgroup>
            )
          );
        })}
      </select>
    </label>
  );
}
