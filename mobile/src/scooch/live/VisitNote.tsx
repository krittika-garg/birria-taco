import { useRef, useState } from 'react';
import { dismissPanel } from './useNavigationMotion';

export function VisitNote({ value = '', update }: { value?: string; update?: (note: string) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [draft, write] = useState('');
  function close() { dismissPanel(ref.current); }
  return <>
    <button type="button" className="visit-note" aria-label={update ? value ? "Edit private note" : "Add private note" : "Read private note"} aria-haspopup="dialog" onClick={() => {
      write(value);
      ref.current?.showModal();
      ref.current?.querySelector("textarea")?.focus();
    }}>
      <i aria-hidden="true" className="ph ph-note" />Private note
      {update ? <><span className="visit-value">{value ? 'Edit' : 'Add'}</span><i className="ph ph-caret-right" /></> : <span>Read</span>}
    </button>
    <dialog ref={ref} className="venue-panel note-panel" aria-label="Visit note" onKeyDown={e => e.stopPropagation()}
      onCancel={e => { e.preventDefault(); close(); }} onClick={e => { if (e.target === e.currentTarget) close(); }}
      onClose={() => write('')}>
      <header>
        <button type="button" aria-label={update ? 'Cancel note' : 'Close note'} onClick={close}><i className="ph ph-x" /></button>
        <h2>Private note</h2>
        {update && <button type="button" onClick={() => { update(draft.trim()); close(); }}>Done</button>}
      </header>
      {update ? <textarea aria-label="Private note" maxLength={1000} placeholder="What do you want to remember?"
        rows={6} value={draft} onChange={e => write(e.target.value)} /> : <p>{draft}</p>}
    </dialog>
  </>;
}
