import { createPortal } from 'react-dom';
import { useLayoutEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import type { getVenueMenu } from '../../api/endpoints';
import { Photo } from './Photo';
import { dismissPanel } from './useNavigationMotion';

type Menu = NonNullable<Awaited<ReturnType<typeof getVenueMenu>>>;
type Options = { shortcut: HTMLDivElement | null; menu: Menu; venue: string; restaurant: string; plan?: string; post?: string };

function price(cents?: number | null) {
  return cents != null && <span className="dish-price">${(cents / 100).toFixed(2)}</span>;
}

export function VenueMenu({ shortcut, menu, venue, restaurant, plan, post }: Options) {
  const navigate = useNavigate();
  const section = useRef<HTMLElement>(null);
  const { pathname, search, state } = useLocation();
  const dialog = useRef<HTMLDialogElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const items = menu.items.slice().sort((a, b) => Number(b.name === state?.dish) - Number(a.name === state?.dish));
  const index = items.findIndex(d => d.name === state?.menuSelection?.name && d.section === state?.menuSelection?.section);
  const current = items[index];
  const open = !!current;
  useLayoutEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  useLayoutEffect(() => {
    dialog.current?.querySelector('.dish-thumbs [aria-pressed=true]')?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
  }, [index]);
  function select(i: number) {
    const { name, section } = items[i];
    navigate(pathname + search, { replace: open, state: { ...state, menuSelection: { name, section } } });
  }
  function step(by: number) {
    if (items.length > 1) select((index + by + items.length) % items.length);
  }
  function close() { dismissPanel(dialog.current); }

  const prices = items.flatMap(d => d.price_cents == null ? [] : [d.price_cents / 100]);
  const range = prices.length > 1 && prices.length === items.length && Math.min(...prices) < Math.max(...prices);
  return <section ref={section} tabIndex={-1} className="venue-menu" aria-label="Menu highlights">
    {shortcut && createPortal(<button className="jump-menu" onClick={() => {
      section.current?.focus({ preventScroll: true });
      section.current?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }}><i aria-hidden="true" className="ph ph-fork-knife" />Menu</button>, shortcut)}
    <div className="menu-heading"><h2>Menu highlights</h2>
      <a href={menu.source_url} target="_blank" rel="noreferrer">View menu</a>
    </div>
    {range && <small>Featured dishes from ${Math.min(...prices)} to ${Math.max(...prices)}</small>}
    {items.map(({ section, name, price_cents }, i) =>
      <button className="cr-row" key={section + '/' + name} aria-haspopup="dialog" aria-label={'See ' + name} onClick={() => select(i)}>
        <Photo id={venue} dish={name} size={64} link={false} />
        <span className="cr-col cr-grow"><b>{name}</b><span className="cr-t-foot">{section}</span></span>
        {price(price_cents)}
      </button>)}
    {current && <dialog className="venue-panel dish-reader" ref={dialog} closedby="any" aria-label={current.name}
      onCancel={e => { e.preventDefault(); close(); }} onClose={() => navigate(-1)}
      onKeyDown={e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}>
      <header><b>{restaurant}</b><button className="cr-icon-btn" aria-label="Close dish" onClick={close}><i className="ph ph-x" /></button></header>
      <div key={index} className="dish-focus" aria-live="polite"
        onTouchStart={e => {
          const t = e.touches[0];
          swipe.current = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
        }}
        onTouchCancel={() => { swipe.current = null; }}
        onTouchEnd={e => {
          const start = swipe.current;
          swipe.current = null;
          if (!start) return;
          const end = e.changedTouches[0];
          const dx = end.clientX - start.x;
          if (Math.abs(dx) > Math.max(44, Math.abs(end.clientY - start.y) * 1.5)) step(dx < 0 ? 1 : -1);
        }}>
        <Photo id={venue} dish={current.name} priority />
        <div><h2>{current.name}</h2>{price(current.price_cents)}</div>
        <small>{current.section}</small>
      </div>
      {items.length > 1 && <div className="dish-switch">
        <button aria-label="Previous dish" className="cr-icon-btn" onClick={() => step(-1)}><i className="ph ph-caret-left" /></button>
        <div className="dish-thumbs" role="group" aria-label="Menu photos">
          {items.map((item, i) => <button key={item.name + item.section} aria-pressed={index === i}
            aria-label={'Show ' + item.name} title={item.name} onClick={() => select(i)}>
            <Photo id={venue} dish={item.name} size={44} link={false} />
            <span>{item.name}</span>
          </button>)}
        </div>
        <button aria-label="Next dish" className="cr-icon-btn" onClick={() => step(1)}><i className="ph ph-caret-right" /></button>
      </div>}
      <div className="venue-actions">
        {plan && <Link className="cr-btn cr-btn--primary" to={plan} state={{ returnBack: true, dish: current.name }}>Plan a meal</Link>}
        {post && <Link className="cr-btn" to={post} state={{ returnBack: true, dish: current.name }}>Write a post</Link>}
        {!plan && <a className="cr-btn" href={menu.source_url} target="_blank" rel="noreferrer">View menu</a>}
      </div>
    </dialog>}
  </section>;
}
