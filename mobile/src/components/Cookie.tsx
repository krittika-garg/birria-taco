import { useId } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { Restaurant } from '../api/endpoints';
import { ease } from '../motion';

const MOUTHS = { liked: 'M35 57q15 19 30 0', fine: 'M37 62h26', disliked: 'M36 68q14 -15 28 0' };
const CHIPS = [[29, 33, 20], [60, 23, -15], [74, 51, 40], [47, 52, 10], [25, 63, -30], [56, 78, 25]];
const FACE_CHIPS = [[25, 27, 20], [71, 21, -15], [82, 58, 40], [20, 66, -30], [52, 84, 10]];
/** Each bite is three overlapping circles: x, y, radius. */
const BITES = [
  [[92, 12, 17], [75, 4, 11], [99, 31, 11]],
  [[6, 78, 17], [5, 60, 10], [22, 93, 12]],
  [[95, 80, 18], [99, 60, 11], [78, 95, 12]],
];

/** A slightly uneven circle, so the cookie looks baked. */
function outline(radius: number) {
  const points = Array.from({ length: 120 }, (_, i) => {
    const angle = (i / 120) * Math.PI * 2;
    const r = radius + 0.35 * Math.sin(angle * 5) + 0.45 * Math.sin(angle * 11 + 1);
    return `${(50 + r * Math.cos(angle)).toFixed(1)} ${(50 + r * Math.sin(angle)).toFixed(1)}`;
  });
  return `M${points.join('L')}Z`;
}
const CRUST = outline(47);
const DOUGH = outline(43);

interface CookieMarkProps {
  size?: number | string;
  mood?: keyof typeof MOUTHS;
  bites?: number;
}

/** The drawn cookie: plain, with a face when it has a mood, or bitten. */
export function CookieMark({ size = 56, mood, bites = 0 }: CookieMarkProps) {
  const mask = useId();
  return (
    <svg className="cookie-mark" style={{ width: size, height: size }} viewBox="0 0 100 100" aria-hidden="true">
      <mask id={mask}>
        <rect width="100" height="100" fill="#fff" />
        {BITES.slice(0, bites).map((circles, i) => (
          <g key={i} className="bite">{circles.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}</g>
        ))}
      </mask>
      <g mask={`url(#${mask})`}>
        <path d={CRUST} fill="var(--crust)" />
        <path d={DOUGH} fill="var(--dough)" transform="translate(-0.8 -1.4)" />
        <path d="M15 42a37 37 0 0 1 24-27" fill="none" stroke="var(--dough-light)" strokeWidth="4" strokeLinecap="round" />
        {(mood ? FACE_CHIPS : CHIPS).map(([x, y, turn]) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${turn})`}>
            <ellipse rx="6.4" ry="5" fill="var(--chip)" />
            <ellipse cx="-1.6" cy="-1.6" rx="2" ry="1.1" fill="#fff" opacity="0.28" />
          </g>
        ))}
        {mood && (
          <g fill="none" stroke="var(--ink)" strokeWidth="5.5" strokeLinecap="round">
            <path d="M38 42v4M62 42v4" /><path d={MOUTHS[mood]} />
          </g>
        )}
      </g>
    </svg>
  );
}

const CRUMBS = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * Math.PI * 2 + (i % 3) * 0.2;
  const reach = 70 + (i % 4) * 22;
  return { x: Math.cos(angle) * reach, y: Math.sin(angle) * reach, size: 5 + (i % 3) * 3 };
});

/** Crumbs flying out from the middle of the parent. Nothing with reduced motion on. */
export function Crumbs() {
  if (useReducedMotion()) return null;
  return (
    <span className="crumbs" aria-hidden="true">
      {CRUMBS.map(({ x, y, size }, i) => (
        <motion.span key={i} className={i % 3 ? 'crumb' : 'crumb dark'} style={{ width: size, height: size }}
          initial={{ x: x * 0.3, y: y * 0.3, opacity: 1 }} animate={{ x, y: [y * 0.3, y, y + 46], opacity: [1, 1, 0], rotate: i * 40 }}
          transition={{ duration: 0.8, ease: ease.out }} />
      ))}
    </span>
  );
}

interface CookieProps {
  place: Pick<Restaurant, 'name' | 'cuisine' | 'city'>;
  tag?: string;
  bitten?: boolean;
  onPick?: () => void;
  label?: string;
  disabled?: boolean;
}

/** A place as a cookie card you tap; a bite comes out once it's picked. */
export function Cookie({ place, tag, bitten, onPick, label, disabled }: CookieProps) {
  return (
    <button type="button" className="cookie-card" onClick={onPick} disabled={disabled}
      aria-label={label ?? place.name} aria-pressed={bitten}>
      <span className="cookie-art"><CookieMark size="100%" bites={bitten ? 1 : 0} />{bitten && <Crumbs />}</span>
      <span className="cookie-text">
        {tag && <span className="footnote">{tag}</span>}
        <span className="cookie-name">{place.name}</span>
        <span className="footnote">{[place.cuisine, place.city].filter(Boolean).join(' · ')}</span>
      </span>
    </button>
  );
}

/** A small dot, for the progress count. */
export function CookieDot({ filled = true }: { filled?: boolean }) {
  return <span className={filled ? 'cookie-dot' : 'cookie-dot hollow'} />;
}
