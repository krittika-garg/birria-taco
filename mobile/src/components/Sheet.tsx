import { useId, useLayoutEffect, useRef, type ReactNode } from 'react';
import { motion, useDragControls, useIsPresent, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { dur, ease, t } from '../motion';
import { Icon } from './Icon';

/** An iOS sheet on a native modal <dialog>: the page behind steps back. Render it inside <AnimatePresence>. */
export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const drag = useDragControls();
  const open = useIsPresent();
  const reduced = useReducedMotion();
  const y = useMotionValue(0);
  // The scrim lightens as the sheet is dragged away.
  const dim = useTransform(y, [0, 600], [1, 0]);
  const away = reduced ? { opacity: 0 } : { y: window.innerHeight };

  // Layout effect: close() must run while the dialog is still in the page to hand focus back.
  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    element.querySelector('input')?.focus({ preventScroll: true });
    return () => element.close();
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.setProperty('--sheet-y', `${window.scrollY}px`);
    root.classList.add('sheet-open');
    return () => root.classList.remove('sheet-open');
  }, [open]);

  return (
    <dialog ref={dialog} className="sheet-dialog" aria-labelledby={titleId}
      onCancel={(event) => { event.preventDefault(); onClose(); }}>
      <motion.div className="scrim-fade" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={t.enter(dur.medium)}>
        <motion.div className="scrim" onClick={onClose} style={{ opacity: dim }} />
      </motion.div>
      <motion.div className="sheet-panel" style={{ y }}
        initial={away} animate={{ y: 0, opacity: 1 }}
        exit={{ ...away, transition: { duration: 0.35, ease: ease.ios } }}
        transition={t.slide}
        drag="y" dragControls={drag} dragListener={false} dragSnapToOrigin
        dragConstraints={{ top: 0 }} dragElastic={{ top: 0.04 }}
        onDragEnd={(_, { offset, velocity }) => {
          const height = dialog.current?.querySelector('.sheet-panel')?.clientHeight ?? 0;
          if (offset.y > height / 4 || velocity.y > 500) onClose();
        }}>
        <header className="sheet-head" onPointerDown={(event) => drag.start(event)}>
          <h2 id={titleId} className="title">{title}</h2>
          <button type="button" className="round-btn glass" aria-label="Close" onClick={onClose}><Icon name="close" size={18} /></button>
        </header>
        {children}
      </motion.div>
    </dialog>
  );
}
