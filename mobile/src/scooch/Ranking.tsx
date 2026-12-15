import { createContext, useContext } from "react";
import { useSession } from './session';
const RankPosition = createContext<number | null>(null);

export function Verdict() {
  const { bucket } = useSession();
  return <span className="cr-verdict cr-verdict--back cr-verdict--over">
    {{ liked: 'Would go back', fine: 'Once was enough', disliked: 'Skip it' }[bucket]}
  </span>;
}

export function Result({ tie = false }: { tie?: boolean }) {
  const { rank } = useSession();
  const summary = rank === 1 ? 'Ahead of Tacombi' : rank > 2 ? 'Your list is updated' :
    tie ? 'Right next to Tacombi' : 'Just under Tacombi';
  return <>
    <span className="rk rk--moment" role="img" aria-label={'Ranked ' + rank + ' of 42'}>
      <span className="rk__n" aria-hidden="true">{rank}</span>
      <span className="rk__of">of 42 on your list</span>
    </span>
    <span className="cr-t-sub" style={{ textAlign: 'center' }}>
      <b style={{ color: 'var(--label)' }}>{rank === 2 ? 'Still' : 'Now'} your #{rank}</b>
      <br />{summary}
    </span>
  </>;
}

// Only the three ranked preview restaurants participate in comparisons.
export function RankedRows({ children }: { children: React.ReactNode[] }) {
  const { rank } = useSession();
  const rows = children.slice();
  const [birria] = rows.splice(1, 1);
  rows.splice(rank - 1, 0, birria);
  return rows.map((row, i) => <RankPosition.Provider key={i} value={i + 1}>{row}</RankPosition.Provider>);
}

export function NumberBadge({ initial }: { initial: number }) {
  const position = useContext(RankPosition) ?? initial;
  return <span className="rk rk--col" role="img" aria-label={'Ranked ' + position}>
    <span className="rk__n" aria-hidden="true">{position}</span>
  </span>;
}
