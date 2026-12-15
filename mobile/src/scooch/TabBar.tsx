import { Children, useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';

type Props = { selected: number; children: ReactNode; label?: string };

export function TabBar({ selected, children, label = 'Tabs' }: Props) {
  const count = Children.count(children);
  const drag = useRef<{ id: number; start: number; index: number; width: number } | null>(null);

  function press(e: PointerEvent<HTMLElement>) {
    if (!e.isPrimary || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const bar = e.currentTarget;
    const tab = (e.target as Element).closest<HTMLElement>('.cr-tab');
    if (!tab || !bar.setPointerCapture) return;
    e.stopPropagation();
    bar.setPointerCapture(e.pointerId);
    const index = Array.from(bar.querySelectorAll('.cr-tab')).indexOf(tab);
    tab.setAttribute('data-over', '');
    drag.current = { id: e.pointerId, start: e.clientX, index, width: tab.offsetWidth };
    bar.style.setProperty('--slide', String(index));
    bar.dataset.pressed = '';
  }

  function track(e: PointerEvent<HTMLElement>) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const bar = e.currentTarget;
    const position = Math.max(0, Math.min(count - 1, d.index + (e.clientX - d.start) / d.width));
    bar.style.setProperty('--slide', String(position));
    const tabs = bar.querySelectorAll<HTMLElement>('.cr-tab');
    const next = tabs[Math.round(position)];
    for (const tab of tabs) tab.toggleAttribute('data-over', tab === next);
    return next;
  }

  function finish(e: PointerEvent<HTMLElement>) {
    if (drag.current?.id !== e.pointerId || e.target !== e.currentTarget) return;
    e.stopPropagation();
    const bar = e.currentTarget;
    const { top, bottom } = bar.getBoundingClientRect();
    const next = e.type === 'pointerup' && e.clientY >= top - 40 && e.clientY <= bottom + 40 && track(e);
    drag.current = null;
    delete bar.dataset.pressed;
    bar.style.removeProperty('--slide');
    bar.querySelector('[data-over]')?.removeAttribute('data-over');
    // Capture keeps the browser click on the bar. Activate only the released link.
    if (next) next.click();
  }

  return <nav className="cr-tabbar cr-glass pl-tabbar" aria-label={label}
    style={{ '--n': count, '--sel': selected } as CSSProperties}
    onPointerDown={press} onPointerMove={track} onPointerUp={finish}
    onPointerCancel={finish} onLostPointerCapture={finish}
    onTouchEnd={e => e.stopPropagation()} onContextMenu={e => e.preventDefault()}>
    <span className="cr-tabbar__lens" />
    {children}
  </nav>;
}
