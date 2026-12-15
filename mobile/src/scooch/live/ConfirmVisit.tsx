import { useRef } from 'react';
import { dismissPanel } from './useNavigationMotion';

type Props = { name: string; address?: string; compact?: boolean; saved: boolean; busy: boolean; commit: () => void };

export function ConfirmVisit({ name, address, compact, saved, busy, commit }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const cancel = () => dismissPanel(ref.current);
  return <>
    <button className={compact ? undefined : 'cr-btn'} disabled={busy} aria-haspopup="dialog"
      aria-label={compact ? 'Log a visit at ' + name : undefined}
      onClick={e => { e.currentTarget.focus({ preventScroll: true }); ref.current?.showModal(); }}>
      {compact ? <><i className="ph ph-plus" aria-hidden="true" />Log</> : 'Log a visit'}
    </button>
    <dialog className="venue-panel visit-confirm" ref={ref} aria-label="Save visit" closedby="any"
      onCancel={e => { e.preventDefault(); cancel(); }}>
      <h2>Save a visit to {name}?</h2>
      {address && <p>{address}</p>}
      {saved && <p>Moves this place from Want to try to Visited.</p>}
      <div className="venue-actions">
        <button className="cr-btn" onClick={cancel}>Cancel</button>
        <button className="cr-btn cr-btn--primary" onClick={() => { ref.current?.close(); commit(); }}>Save visit</button>
      </div>
    </dialog>
  </>;
}
