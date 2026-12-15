import { useEffect, useRef, useState } from 'react';
import { dismissPanel } from './useNavigationMotion';

export function VisitPicker({ title, options, current, save, close }: {
  title: 'Dishes' | 'Companions'; options: string[]; current: string[];
  save: (next: string[]) => void; close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [query, search] = useState('');
  const [selected, choose] = useState(current);
  const matches = options.filter(item => item.toLowerCase().includes(query.trim().toLowerCase()));
  useEffect(() => { ref.current?.showModal(); }, []);
  function cancel() { dismissPanel(ref.current); }
  return <dialog ref={ref} className="venue-panel note-panel visit-picker" aria-label={title}
    onKeyDown={e => e.stopPropagation()} onClose={close}
    onCancel={e => { e.preventDefault(); cancel(); }}
    onClick={e => { if (e.target === e.currentTarget) cancel(); }}>
    <header>
      <button aria-label={'Cancel ' + title.toLowerCase()} onClick={cancel}><i className="ph ph-x" /></button>
      <h2>{title}</h2>
      <button onClick={() => { save(selected); cancel(); }}>Done</button>
    </header>
    {options.length > 5 && <input type="search" aria-label={'Search ' + title.toLowerCase()} placeholder="Search"
      value={query} onChange={e => search(e.target.value)} />}
    <div>
      {matches.length === 0 && <p>No matches</p>}
      {matches.map(item => {
        const checked = selected.includes(item);
        const next = checked ? selected.filter(name => name !== item) : [...selected, item];
        return <button key={item} aria-pressed={checked} onClick={() => choose(next)}
          disabled={title === 'Companions' && next.join(', ').length > 180}>
          {item}{checked && <i aria-hidden="true" className="ph ph-check" />}
        </button>;
      })}
    </div>
  </dialog>;
}
