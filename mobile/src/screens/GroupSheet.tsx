import { useLayoutEffect, useRef, type ReactNode } from 'react';

// A new meal, an edit and the roster all dismiss the same way, including Back.
export function GroupSheet({ heading, cover, close, busy, shouldClose, children }: {
  heading: string; cover?: number; close: () => void; busy?: boolean; shouldClose?: () => boolean; children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const start = useRef<number | null>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    const trigger = document.activeElement;
    dialog.showModal();
    const mark = () => history.pushState({ ...history.state, mealSheet: true }, '');
    if (!history.state?.mealSheet) mark();
    function back() {
      if (shouldClose && !shouldClose()) return mark();
      if (!dialog.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return close();
      dialog.inert = true;
      dialog.animate({ translate: [dialog.style.translate || '0 0', '0 100%'] },
        { duration: 220, easing: 'ease-in', fill: 'forwards' }).onfinish = () => { if (dialog.isConnected) close(); };
    }
    window.addEventListener('popstate', back);
    return () => {
      window.removeEventListener('popstate', back);
      dialog.close();
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [close, shouldClose]);

  function dismiss() {
    if (busy || (shouldClose && !shouldClose())) {
      if (ref.current) ref.current.style.translate = '';
    } else history.back();
  }

  return <dialog className="meal-sheet" data-cover={cover} aria-label={heading} ref={ref}
    onCancel={e => { e.preventDefault(); dismiss(); }}
    onClick={e => { if (e.target === ref.current) dismiss(); }}>
    <header onPointerDown={e => {
      if (!e.isPrimary || e.button || (e.target as Element).closest('button')) return;
      e.preventDefault();
      e.currentTarget.setPointerCapture(e.pointerId);
      start.current = e.clientY;
    }} onPointerMove={e => {
      if (start.current !== null && !matchMedia('(prefers-reduced-motion: reduce)').matches)
        ref.current!.style.translate = '0 ' + Math.max(0, e.clientY - start.current) + 'px';
    }} onPointerUp={e => {
      const pulled = start.current !== null && e.clientY - start.current > 86;
      start.current = null;
      if (pulled) dismiss();
      else ref.current!.style.translate = '';
    }} onPointerCancel={() => { start.current = null; ref.current!.style.translate = ''; }}>
      <button type="button" aria-label="Close" disabled={busy} onClick={dismiss}><i className="ph ph-x" /></button>
      <strong>{heading}</strong>
    </header>
    {children}
  </dialog>;
}
