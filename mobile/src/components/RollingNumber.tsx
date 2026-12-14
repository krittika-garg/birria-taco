import { AnimatePresence, motion } from 'motion/react';
import { spring } from '../motion';

/** A number whose digits roll when it changes. The screen reader gets the plain value. */
export function RollingNumber({ value, label }: { value: string; label: string }) {
  return (
    <>
      <span className="sr-only">{label}</span>
      <span className="rolling" aria-hidden="true">
        {value.split('').map((char, place) => (
          <span key={place}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={char} initial={{ y: '70%', opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                exit={{ y: '-70%', opacity: 0 }} transition={spring.snappy}>{char}</motion.span>
            </AnimatePresence>
          </span>
        ))}
      </span>
    </>
  );
}
