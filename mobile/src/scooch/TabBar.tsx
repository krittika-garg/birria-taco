import { Children, useLayoutEffect, useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';

type Props = { selected: number; children: ReactNode; label?: string };

// Both routers replace the screen on navigation. Hand the in-flight lens to the
// destination for one transition, including when its view is loaded lazily.
let release: { path: string; translate: string; scale: string; time: number } | undefined;

export function TabBar({ selected, children, label = 'Tabs' }: Props) {
  const count = Children.count(children);
  const lens = useRef<HTMLSpanElement>(null);
  const drag = useRef<{ id: number; start: number; left: number; width: number; top: number; bottom: number; tabs: HTMLElement[] } | null>(null);

  useLayoutEffect(() => {
    const from = release;
    release = undefined;
    if (from?.path !== location.pathname || performance.now() - from.time > 600 ||
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    lens.current?.animate?.([{ translate: from.translate, scale: from.scale }, {}],
      { duration: 340, easing: 'cubic-bezier(.22,1.25,.36,1)' });
  }, [selected]);

  useLayoutEffect(() => {
    // App switching can interrupt the gesture without delivering pointerup.
    function cancel() {
      if (!drag.current) return;
      drag.current = null;
      if (lens.current?.parentElement) settle(lens.current.parentElement);
    }
    window.addEventListener('blur', cancel);
    document.addEventListener('visibilitychange', cancel);
    return () => {
      window.removeEventListener('blur', cancel);
      document.removeEventListener('visibilitychange', cancel);
    };
  }, []);

  function press(e: PointerEvent<HTMLElement>) {
    if (drag.current || !e.isPrimary || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const bar = e.currentTarget;
    if (!bar.setPointerCapture) return;
    e.stopPropagation();
    bar.setPointerCapture(e.pointerId);
    lens.current?.getAnimations().forEach(a => a.cancel());
    const tabs = Array.from(bar.querySelectorAll<HTMLElement>('.cr-tab'));
    const { left, width } = tabs[0].getBoundingClientRect();
    const { top, bottom } = bar.getBoundingClientRect();
    drag.current = { id: e.pointerId, start: e.clientX, left, width, top, bottom, tabs };
    track(e);
  }

  function track(e: PointerEvent<HTMLElement>) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const bar = e.currentTarget;
    // Leaving the activation area should visibly cancel before release.
    if (e.clientY < d.top - 40 || e.clientY > d.bottom + 40) return settle(bar);
    bar.dataset.pressed = '';
    if (Math.abs(e.clientX - d.start) >= 4) bar.dataset.sliding = '';
    const sliding = 'sliding' in bar.dataset;
    const x = sliding ? e.clientX : d.start;
    const position = Math.max(0, Math.min(count - 1, (x - d.left) / d.width - .5));
    const index = Math.round(position);
    const next = d.tabs[index];
    bar.style.setProperty('--slide', String(sliding ? position : index));
    // Stretch between destinations and round off as the lens reaches each icon.
    bar.style.setProperty('--stretch', String(sliding ? Math.abs(position - index) : 0));
    for (const tab of d.tabs) tab.toggleAttribute('data-over', tab === next);
    return next;
  }

  function finish(e: PointerEvent<HTMLElement>) {
    if (drag.current?.id !== e.pointerId) return;
    e.stopPropagation();
    const bar = e.currentTarget;
    const next = e.type === 'pointerup' && track(e);
    drag.current = null;
    // Activate once. Suppress the compatibility click on touchend, which can
    // hit the neighboring link even after the pointer was captured.
    if (next) next.click();
    settle(bar);
  }

  function settle(bar: HTMLElement) {
    delete bar.dataset.pressed;
    delete bar.dataset.sliding;
    bar.style.removeProperty('--slide');
    bar.style.removeProperty('--stretch');
    bar.querySelector('[data-over]')?.removeAttribute('data-over');
  }

  return <nav className="cr-tabbar cr-glass pl-tabbar" aria-label={label}
    style={{ '--n': count, '--sel': selected } as CSSProperties}
    onClickCapture={e => {
      const link = (e.target as Element).closest('a');
      if (!link || link.pathname === location.pathname) return;
      const { translate, scale } = getComputedStyle(lens.current!);
      release = { path: link.pathname, translate, scale, time: performance.now() };
    }}
    onPointerDown={press} onPointerMove={track} onPointerUp={finish}
    onPointerCancel={finish} onLostPointerCapture={finish}
    onTouchEnd={e => { e.preventDefault(); e.stopPropagation(); }}
    onContextMenu={e => e.preventDefault()}>
    <span ref={lens} className="cr-tabbar__lens" />
    {children}
  </nav>;
}
