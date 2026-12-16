import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { spring } from '../motion';
import { CookieMark } from './Cookie';

/** Placeholder rows while a list loads. */
export function LoadingRows() {
  return (
    <div role="status">
      <span className="sr-only">Warming up the oven…</span>
      <div className="rows" aria-hidden="true">
        {[62, 45, 70, 52, 58].map((width) => (
          <div key={width} className="place">
            <span className="skeleton tile" />
            <span className="place-text">
              <span className="skeleton" style={{ width: `${width}%`, height: 16 }} />
              <span className="skeleton" style={{ width: '36%', height: 12 }} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ErrorNote({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <motion.div className="error" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={spring.bouncy}>
      <p role="alert">{message}</p>
      {onRetry && <button type="button" className="btn small" onClick={onRetry}>Try again</button>}
    </motion.div>
  );
}

export function Empty({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <div className="empty">
      <motion.span initial={{ scale: 0.8, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={spring.bouncy}>
        <CookieMark size={120} bites={2} />
      </motion.span>
      <h2 className="title">{title}</h2>
      <p className="muted">{text}</p>
      {children}
    </div>
  );
}
