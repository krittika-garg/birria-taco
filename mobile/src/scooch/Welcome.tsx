import type { CSSProperties, ReactNode } from 'react';
import { PartSvg, PartPath6, PartG } from './Brand';

export function Welcome({ children }: { children: ReactNode }) {
  return <div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--onboard pcz-b--Welcome" hidden />
    <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/birria-dip.jpg" alt="Birria taco dipped into consomé" /></div>
    <div style={{position: "absolute",inset: "0",background: "linear-gradient(to top, rgba(0,0,0,.94) 40%, rgba(0,0,0,.6) 62%, rgba(0,0,0,0) 88%)",zIndex: "3"} as CSSProperties} />
    <div style={{ position: 'absolute', inset: 'auto 16px max(24px, env(safe-area-inset-bottom))', zIndex: 5,
      color: 'white', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <span className="app-icon sco-icon" style={{ width: 44, height: 44, borderRadius: 12 }}>{PartSvg}</span>
        <svg className="sco-wm sco-wm--svg" viewBox="0 -1510 5200 1650" role="img" aria-label="scooch"
          style={{ height: 42, width: 135, fill: 'white', overflow: 'visible' }}>{PartPath6}{PartG}</svg>
      </div>
      <span style={{ fontSize: 21, lineHeight: '26px', fontWeight: 600, letterSpacing: '-.4px', marginBottom: 26 }}>
        Find your next meal together.
      </span>
      {children}
    </div>
  </div>;
}
