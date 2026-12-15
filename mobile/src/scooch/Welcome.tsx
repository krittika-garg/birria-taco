import type { CSSProperties, ReactNode } from 'react';
import { PartSvg, PartPath6, PartG } from './Brand';

export function Welcome({ children }: { children: ReactNode }) {
  return <div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--onboard pcz-b--Welcome" hidden />
    <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consomé" /></div>
    <div style={{position: "absolute",inset: "0",background: "linear-gradient(to top, rgba(0,0,0,.94) 40%, rgba(0,0,0,.6) 62%, rgba(0,0,0,0) 88%)",zIndex: "3"} as CSSProperties} />
    <div style={{position: "absolute",left: "24px",right: "24px",bottom: "288px",zIndex: "5",color: "#fff",display: "flex",flexDirection: "column",gap: "12px"} as CSSProperties}>
      <span className="app-icon sco-icon" style={{width: "56px",height: "56px",borderRadius: "13px"} as CSSProperties}>{PartSvg}</span>
      <svg className="sco-wm sco-wm--svg" viewBox="0 -1510 5200 1650" role="img" aria-label="scooch" style={{height: "46.2px",width: "auto",fill: "#fff",verticalAlign: "-3.9px",overflow: "visible"} as CSSProperties}>{PartPath6}{PartG}</svg>
      <span style={{fontSize: "22px",lineHeight: "28px",fontWeight: "600",letterSpacing: "-.3px"} as CSSProperties}>Get the group to the same table.</span>
    </div>
    <div style={{position: "absolute",left: "16px",right: "16px",bottom: "24px",zIndex: "5",display: "flex",flexDirection: "column",gap: "10px"} as CSSProperties}>
      {children}
    </div>
  </div>;
}
