import { useLayoutEffect, useRef, type ReactNode } from 'react';

// A new meal, an edit and the roster all dismiss the same way, including Back.
export function GroupSheet({ heading, cover, close, busy, shouldClose, back, children }: {
  heading: string; back?: () => void; cover?: number; close: () => void; busy?: boolean; shouldClose?: () => boolean; children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const start = useRef<number | null>(null);
  const step = useRef(back);
  useLayoutEffect(() => {
    if (Boolean(step.current) !== Boolean(back)) {
      const dialog = ref.current!;
      dialog.querySelector<HTMLButtonElement>('header button')?.focus({ preventScroll: true });
      dialog.querySelector<HTMLElement>('.meal-roster')?.scrollTo?.(0, 0);
    }
    step.current = back;
  });
  useLayoutEffect(() => {
    const dialog = ref.current!;
    const trigger = document.activeElement;
    dialog.showModal();
    const mark = () => history.pushState({ ...history.state, mealSheet: true }, '');
    if (!history.state?.mealSheet) mark();
    function back() {
      if (dialog.inert) return;
      if (step.current) { step.current(); return mark(); }
      if (shouldClose && !shouldClose()) return mark();
      if (!dialog.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return close();
      dialog.inert = true;
      // Begin at the displayed offset, even if the user interrupted entry.
      const offset = getComputedStyle(dialog).transform;
      dialog.style.animation = 'none';
      dialog.animate({ transform: [offset, 'translateY(100%)'] },
        { duration: 180, easing: 'ease-in', fill: 'forwards' }).onfinish = () => { if (dialog.isConnected) close(); };
    }
    window.addEventListener('popstate', back);
    return () => {
      window.removeEventListener('popstate', back);
      dialog.close();
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [close, shouldClose]);

  function resetDrag() {
    const dialog = ref.current!;
    const from = dialog.style.translate;
    dialog.style.translate = '';
    if (from && !matchMedia('(prefers-reduced-motion: reduce)').matches)
      dialog.animate?.({ translate: [from, '0 0'] }, { duration: 160, easing: 'ease-out' });
  }

  function dismiss() {
    if (step.current) { resetDrag(); step.current(); return; }
    if (busy || (shouldClose && !shouldClose())) {
      resetDrag();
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
      else resetDrag();
    }} onPointerCancel={() => { start.current = null; resetDrag(); }}>
      <button type="button" aria-label={back ? 'Back' : 'Close'} disabled={busy} onClick={dismiss}><i className={back ? 'ph ph-caret-left' : 'ph ph-x'} /></button>
      <strong>{heading}</strong>
    </header>
    {children}
  </dialog>;
}
