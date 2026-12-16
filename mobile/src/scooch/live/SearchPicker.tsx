import { useRef, useState } from 'react';
import { dismissPanel } from './useNavigationMotion';

export function SearchPicker({ title, options, value, change, prompt }: {
  title: string; options: { id: string; name: string; detail?: string }[]; value: string;
  change: (value: string) => void; prompt: string;
}) {
  const picker = useRef<HTMLDialogElement>(null);
  const [term, type] = useState('');
  const needle = term.trim().toLowerCase();
  const matches = options.filter(o => (o.name + ' ' + (o.detail ?? '')).toLowerCase().includes(needle))
    .sort((a, b) => Number(b.name.toLowerCase() === needle) - Number(a.name.toLowerCase() === needle));
  const label = options.find(o => o.id === value)?.name || prompt;
  const close = () => dismissPanel(picker.current);
  return <>
    <button type="button" className="discovery-field" aria-label={title} aria-description={label} aria-haspopup="dialog"
      onPointerDown={e => { e.currentTarget.dataset.touch = String(e.pointerType === "touch"); }} onKeyDown={e => { delete e.currentTarget.dataset.touch; }}
      onClick={e => { e.currentTarget.focus({ preventScroll: true }); picker.current?.showModal(); }}>
      <span>{label}</span><i aria-hidden="true" className="ph ph-sliders-horizontal" />
    </button>
    <dialog ref={picker} aria-label={title + ' options'} className="venue-panel cuisine-picker discovery-panel"
      closedby="any" onCancel={e => { e.preventDefault(); e.stopPropagation(); close(); }} onClose={e => { e.stopPropagation(); type(''); }}>
      <header><h2>{title}</h2><button type="button" aria-label="Close picker" className="cr-icon-btn" onClick={close}><i className="ph ph-x" /></button></header>
      {options.length > 8 && <input type="search" placeholder="Search" aria-label={'Search ' + title.toLowerCase()} value={term}
        onChange={e => { type(e.target.value); picker.current?.querySelector('.cuisine-options')?.scrollTo(0, 0); }} />}
      <div className="cuisine-options">
        {matches.map(o => <button type="button" key={o.id} aria-pressed={value === o.id} aria-label={o.name}
          onClick={e => { change(o.id); dismissPanel(e.currentTarget.closest('dialog')); }}>
          <span>{o.name}</span><small>{o.detail}</small>{value === o.id && <i className="ph ph-check" />}</button>)}
        {!matches.length && <p role="status">No matches</p>}
      </div>
    </dialog>
  </>;
}
