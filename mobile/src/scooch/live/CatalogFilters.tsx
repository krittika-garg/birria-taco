import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { filterCatalog, type CatalogVenue } from './catalog';
import { dismissPanel } from './useNavigationMotion';

export function CatalogFilters({ rows }: { rows: CatalogVenue[] }) {
  const sheet = useRef<HTMLDialogElement>(null);
  const [params, replace] = useSearchParams();
  const [draft, change] = useState(params);
  const [query, search] = useState('');
  const types = [...new Set(rows.flatMap(v => v.cuisine ? [v.cuisine] : []))].sort();
  const visible = types.filter(t => t.toLowerCase().includes(query.trim().toLowerCase()));
  const count = filterCatalog(rows, draft).length;
  const rated = rows.some(v => v.rating);
  const active = [params.get('cuisine'), params.get('min') && params.get('min') + '+', params.has('order') && (params.get('order') === 'rating' ? 'Top rated' : 'A–Z')].filter(Boolean);
  if (rows.length < 2 && !active.length && !rated) return null;
  function pick(key: string, value: string) {
    const next = new URLSearchParams(draft);
    if (value) next.set(key, value); else next.delete(key);
    change(next);
  }
  function reset() {
    const next = new URLSearchParams(draft);
    for (const key of ['min', 'cuisine', 'order']) next.delete(key);
    change(next);
    search('');
  }
  function close() { dismissPanel(sheet.current); }
  const choices = (key: string, values: Record<string, string>) => <div className="list-order">
    {Object.entries(values).sort(([a],[b]) => Number(!!a) - Number(!!b)).map(([id, title]) => <button key={id}
      aria-pressed={(draft.get(key) ?? '') === id} onClick={() => pick(key, id)}>{title}</button>)}
  </div>;
  const shown = filterCatalog(rows, params).length;
  return <div className="discovery-sort">
    <span>{shown} {shown === 1 ? 'place' : 'places'}</span>
    <button className="discovery-field" aria-haspopup="dialog"
      onPointerDown={e => { e.currentTarget.dataset.touch = String(e.pointerType === 'touch'); }}
      onKeyDown={e => { delete e.currentTarget.dataset.touch; }} onClick={e => {
      e.currentTarget.focus({ preventScroll: true }); change(params); search(''); sheet.current?.showModal();
    }} aria-label="Filter results"><span>{active.join(', ') || 'Filter and sort'}</span><i className="ph ph-sliders-horizontal" /></button>
    <dialog ref={sheet} className="venue-panel cuisine-picker discovery-panel" aria-label="Filter results" closedby="any"
      onCancel={e => { e.preventDefault(); close(); }}>
      <header><h2>Filter and sort</h2><button className="list-reset" onClick={reset}>Reset</button>
        <button className="cr-icon-btn" aria-label="Close filters" onClick={close}><i className="ph ph-x" /></button></header>
      <div className="cuisine-options">
        <h3>Order</h3>
        {choices('order', { '': 'Default', name: 'A–Z', ...(rated && { rating: 'Top rated' }) })}
        {rated && <><h3>Neighborhood rating</h3>{choices('min', { '': 'Any', 6: '6+', 7: '7+', 8: '8+', 9: '9+' })}</>}
        {!!types.length && <h3>Cuisine</h3>}
        {types.length > 8 && <input type="search" placeholder="Find a cuisine" aria-label="Find a cuisine" value={query} onChange={e => search(e.target.value)} />}
        {!!types.length && ['', ...visible].map(t => <button key={t} aria-pressed={(draft.get('cuisine') ?? '') === t}
          onClick={() => pick('cuisine', t)}><span>{t || 'All cuisines'}</span><small />
          {(draft.get('cuisine') ?? '') === t && <i className="ph ph-check" />}</button>)}
      </div>
      <button className="cr-btn cr-btn--primary" disabled={!count} onClick={() => { replace(draft, { replace: true }); close(); }}>
        {count ? 'Show ' + count + (count === 1 ? ' place' : ' places') : 'No matches'}
      </button>
    </dialog>
  </div>;
}
