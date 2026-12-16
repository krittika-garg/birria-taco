import { useLayoutEffect, useRef, useState, type PointerEvent } from 'react';
import { flushSync } from 'react-dom';

const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// A native modal keeps the page inert. Its box must follow the *visual*
// viewport while iOS pans the layout viewport to reveal the keyboard.
export function useCommentSheet() {
  const ref = useRef<HTMLDialogElement>(null);
  const [full, expand] = useState(false);
  const moved = useRef(false);
  const resize = useRef<Animation>(undefined);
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
      resize.current?.cancel();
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
  // Read both bounds in the same frame. Waiting until the next paint would
  // show the destination for a frame before the animation begins.
  function snap(expanded: boolean) {
    const panel = ref.current!;
    const before = panel.getBoundingClientRect();
    resize.current?.cancel();
    panel.style.removeProperty('height');
    panel.removeAttribute('data-sizing');
    flushSync(() => expand(expanded));
    if (reduced() || !panel.animate) return;
    const height = panel.offsetHeight;
    panel.setAttribute('data-sizing', '');
    const motion = panel.animate([
      { height: before.height + 'px' },
      { height: height + 'px' },
    ], { duration: 260, easing: 'cubic-bezier(.2,.87,.26,1)' });
    resize.current = motion;
    motion.onfinish = () => panel.removeAttribute('data-sizing');
  }
  function settle(e: PointerEvent<HTMLButtonElement>) {
    const start = drag.current;
    if (!start || e.pointerId !== start.id) return;
    drag.current = undefined;
    const panel = ref.current!;
    const dy = e.clientY - start.y;
    if (Math.abs(dy) < 6 && e.type !== 'pointercancel') {
      if (panel.style.height) snap(full);
      return;
    }
    moved.current = true;
    if (e.type !== 'pointercancel' && dy > (full ? 180 : 74)) return dismiss();
    snap(e.type !== 'pointercancel' && Math.abs(dy) > 42 ? dy < 0 : full);
  }
  const grip = {
    onPointerDown(e: PointerEvent<HTMLButtonElement>) {
      if (e.button !== 0 || !e.isPrimary || ref.current?.hasAttribute('data-closing')) return;
      moved.current = false;
      e.currentTarget.setPointerCapture(e.pointerId);
      const panel = ref.current!;
      const height = panel.offsetHeight;
      if (resize.current?.playState === 'running') {
        panel.style.height = height + 'px';
        resize.current.cancel();
      }
      drag.current = { id: e.pointerId, y: e.clientY, height };
    },
    onPointerMove(e: PointerEvent<HTMLButtonElement>) {
      const start = drag.current;
      if (!start || e.pointerId !== start.id) return;
      const panel = ref.current!;
      const dy = e.clientY - start.y;
      if (Math.abs(dy) < 6) return;
      panel.setAttribute('data-sizing', '');
      panel.style.height = Math.max(1, start.height - dy) + 'px';
    },
    onPointerCancel: settle, onPointerUp: settle,
    onClick(e: { detail: number }) { if (!moved.current || !e.detail) snap(!full); moved.current = false; },
  };
  return { ref, full, grip, dismiss };
}
