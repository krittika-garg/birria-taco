import type { Transition, Variants } from 'motion/react';

/** Shared motion values, tuned to feel like iOS. styles.css mirrors the ones it needs. */
export const ease = {
  out: [0.23, 1, 0.32, 1],
  in: [0.4, 0, 1, 1],
  ios: [0.32, 0.72, 0, 1],
} as const;

export const dur = { small: 0.2, medium: 0.3, large: 0.5 } as const;

export const spring = {
  snappy: { type: 'spring', duration: 0.35, bounce: 0.12 },
  gentle: { type: 'spring', duration: 0.6, bounce: 0.2 },
  bouncy: { type: 'spring', duration: 0.7, bounce: 0.45 },
} satisfies Record<string, Transition>;

export const t = {
  enter: (d: number = dur.small): Transition => ({ duration: d, ease: ease.out }),
  exit: (d: number = dur.small): Transition => ({ duration: d * 0.75, ease: ease.in }),
  slide: { duration: dur.large, ease: ease.ios } satisfies Transition,
};

/** Switching tabs: the new screen settles into place. */
export const tabChange = { initial: { opacity: 0, scale: 0.98 }, animate: { opacity: 1, scale: 1 }, transition: t.enter(dur.medium) };

/** Going deeper (1) or back (-1), like an iOS navigation stack. Pass the direction as `custom`. */
export const push: Variants = {
  enter: (direction: number) => (direction > 0 ? { x: '100%', zIndex: 1 } : { x: '-30%', zIndex: 0 }),
  center: { x: 0, zIndex: 0 },
  exit: (direction: number) => ({ x: direction > 0 ? '-30%' : '100%', zIndex: direction > 0 ? 0 : 1, pointerEvents: 'none' }),
};

/** List items arriving one after another; later ones share the last delay. */
export const rise = (index: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { ...spring.gentle, delay: Math.min(index, 8) * 0.035 },
});
