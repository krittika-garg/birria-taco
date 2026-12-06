import type { CSSProperties } from 'react';

/** Chip positions as % of the cookie, picked per name so each cookie differs. */
const CHIP_SETS = [
  [[16, 22], [72, 19], [13, 67], [76, 71], [47, 81]],
  [[21, 17], [67, 25], [17, 72], [71, 76], [46, 10]],
  [[26, 14], [76, 38], [12, 46], [64, 80], [30, 82]],
];

function chipsFor(seed: string) {
  let hash = 0;
  for (const char of seed) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return CHIP_SETS[hash % CHIP_SETS.length];
}

interface CookieProps {
  name: string;
  meta?: string;
  tag?: string;
  bitten?: boolean;
  size?: number;
  onPick?: () => void;
  label?: string;
  disabled?: boolean;
  style?: CSSProperties;
}

/** A chocolate-chip cookie you tap; a bite comes out once it's picked. */
export function Cookie({ name, meta, tag, bitten, size = 210, onPick, label, disabled, style }: CookieProps) {
  return (
    <button
      type="button"
      className="cookie"
      onClick={onPick}
      disabled={disabled}
      aria-label={label ?? name}
      aria-pressed={bitten}
      style={{ width: size, height: size, ...style }}
    >
      {chipsFor(name).map(([left, top]) => (
        <span key={`${left}-${top}`} className="cookie-chip" style={{ left: `${left}%`, top: `${top}%` }} />
      ))}
      <span className="cookie-text">
        {tag && <span className="pill">{tag}</span>}
        <span className="cookie-name">{name}</span>
        {meta && <span className="cookie-meta">{meta}</span>}
      </span>
      {bitten && <span className="cookie-bite" aria-hidden="true" />}
    </button>
  );
}

/** A small cookie, for the progress dots and logo. */
export function CookieDot({ filled = true, size = 14 }: { filled?: boolean; size?: number }) {
  return <span className={filled ? 'cookie-dot' : 'cookie-dot hollow'} style={{ width: size, height: size }} />;
}
