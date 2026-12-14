import type { ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface ScreenProps {
  title: string;
  /** A round button at the top right. */
  action?: ReactNode;
  /** Shown in place of the large title. Must hold the page's h1. */
  hero?: ReactNode;
  children: ReactNode;
}

/** An iOS screen: the large title scrolls away and a small one fades into the top bar. */
export function Screen({ title, action, hero, children }: ScreenProps) {
  const { scrollY } = useScroll();
  const range = hero ? [110, 150] : [20, 52];
  const shown = useTransform(scrollY, range, [0, 1]);
  const lift = useTransform(scrollY, range, [8, 0]);
  // Pulling past the top stretches the title, as iOS does.
  const stretch = useTransform(scrollY, [-140, 0], [1.14, 1]);

  return (
    <main className="screen">
      <div className="bar">
        <motion.span className="bar-glass" style={{ opacity: shown }} />
        <motion.span className="bar-title" aria-hidden="true" style={{ opacity: shown, y: lift }}>{title}</motion.span>
        {action}
      </div>
      {hero ?? <motion.h1 className="display" style={{ scale: stretch, originX: 0 }}>{title}</motion.h1>}
      {children}
    </main>
  );
}
