import { useLayoutEffect, useRef, useState, type PointerEvent } from 'react';

const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// A native modal keeps the page inert. Its box must follow the *visual*
// viewport while iOS pans the layout viewport to reveal the keyboard.
export function useCommentSheet() {
  const ref = useRef<HTMLDialogElement>(null);
  const [full, expand] = useState(false);
  const moved = useRef(false);
  const drag = useRef<{ y: number; height: number; id: number }>(undefined);
  useLayoutEffect(() => {
    const panel = ref.current!;
    const vv = window.visualViewport;
    function fit() {
      const height = vv?.height ?? innerHeight;
      const lift = Math.max(0, innerHeight - height - (vv?.offsetTop ?? 0));
      panel.style.setProperty('--available', height + 'px');
      panel.style.bottom = lift + 'px';
      panel.toggleAttribute('data-compact', height < 470);
    }
    fit();
    panel.showModal();
    const opening = reduced() ? undefined : panel.animate?.([{ transform: 'translateY(100%)' }, { transform: 'translateY(0)' }],
      { duration: 310, easing: 'cubic-bezier(.2,.87,.26,1)' });
    vv?.addEventListener('resize', fit);
    vv?.addEventListener('scroll', fit);
    window.addEventListener('resize', fit);
    return () => {
      opening?.cancel();
      vv?.removeEventListener('resize', fit);
      vv?.removeEventListener('scroll', fit);
      window.removeEventListener('resize', fit);
    };
  }, []);

  function dismiss() {
    const panel = ref.current;
    if (!panel || panel.hasAttribute('data-closing')) return;
    panel.setAttribute('data-closing', '');
    const motion = !reduced() && panel.animate?.([{ transform: getComputedStyle(panel).transform },
      { transform: 'translateY(104%)' }], { duration: 190, easing: 'ease-in', fill: 'forwards' });
    if (motion) motion.finished.then(() => panel.close(), () => panel.close());
    else panel.close();
  }
  function settle(e: PointerEvent<HTMLButtonElement>) {
    const start = drag.current;
    if (!start || e.pointerId !== start.id) return;
    drag.current = undefined;
    const panel = ref.current!;
    const dy = e.clientY - start.y;
    if (Math.abs(dy) < 6 && e.type !== 'pointercancel') {
      panel.style.removeProperty('height');
      panel.style.removeProperty('transform');
      return;
    }
    moved.current = true;
    const before = panel.getBoundingClientRect().top;
    if (e.type !== 'pointercancel' && dy > (full ? 180 : 74)) return dismiss();
    panel.style.removeProperty('height');
    panel.style.removeProperty('transform');
    if (e.type !== 'pointercancel' && Math.abs(dy) > 42) expand(dy < 0);
    if (!reduced()) requestAnimationFrame(() => {
      const delta = before - panel.getBoundingClientRect().top;
      panel.animate?.([{ transform: 'translateY(' + delta + 'px)' }, { transform: 'none' }],
        { duration: 220, easing: 'ease-out' });
    });
  }
  const grip = {
    onPointerDown(e: PointerEvent<HTMLButtonElement>) {
      if (e.button !== 0 || !e.isPrimary) return;
      moved.current = false;
      e.currentTarget.setPointerCapture(e.pointerId);
      drag.current = { id: e.pointerId, y: e.clientY, height: ref.current!.offsetHeight };
    },
    onPointerMove(e: PointerEvent<HTMLButtonElement>) {
      const start = drag.current;
      if (!start || e.pointerId !== start.id) return;
      const panel = ref.current!;
      const dy = e.clientY - start.y;
      if (Math.abs(dy) < 6) return;
      panel.style.transform = dy > 0 ? 'translateY(' + dy + 'px)' : '';
      panel.style.height = dy < 0 ? start.height - dy + 'px' : '';
    },
    onPointerCancel: settle, onPointerUp: settle,
    onClick() { if (!moved.current) expand(value => !value); moved.current = false; },
  };
  return { ref, full, grip, dismiss, expand };
}
