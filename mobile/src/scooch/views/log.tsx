import { Verdict } from '../Ranking';
import { Result } from '../Ranking';
import type { CSSProperties } from 'react';

const PartScSheetScBirriaLandia = (<div className="sc__sheet sc__sheet--large"><div className="cr-sheet" style={{paddingBottom: "34px"} as CSSProperties}>
    <span className="cr-sheet__grabber" />
    <div className="cr-sheet__head">
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/LogHow" data-go="LogHow" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Birria-Landia</span>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/LogDiscard" data-go="LogDiscard" aria-label="Discard visit"><i className="ph-bold ph-x cr-ico" aria-hidden="true" /></a>
    </div>
    <div className="cr-progress" aria-label="Step 3 of 4">
      <i className="is-done" style={{background: "var(--label)"} as CSSProperties} />
      <i className="is-done" style={{background: "var(--label)"} as CSSProperties} />
      <i className="is-done" style={{background: "var(--label)"} as CSSProperties} />
      <i />
    </div>
    <span className="cr-t-title2 pa-serif" style={{textAlign: "center"} as CSSProperties}>Which was better?</span>
    <div style={{position: "relative",display: "grid",gridTemplateColumns: "1fr 1fr",gap: "10px"} as CSSProperties}>
      <a className="cr-press" href="/scooch/RankLanded" data-go="RankLanded" style={{position: "relative",display: "block",aspectRatio: "9/16",borderRadius: "22px",overflow: "hidden",boxShadow: "var(--shadow-card)"} as CSSProperties}>
        <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0",height: "100%"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
        <div className="cr-scrim" />
        <div className="hero-over" style={{padding: "12px",gap: "2px"} as CSSProperties}>
          <b style={{fontSize: "17px",lineHeight: "22px"} as CSSProperties}>Birria-Landia</b>
          <span style={{fontSize: "13px",opacity: ".9"} as CSSProperties}>Was your #2</span>
        </div>
      </a>
      <a className="cr-press" href="/scooch/RankLanded" data-go="RankLanded" style={{position: "relative",display: "block",aspectRatio: "9/16",borderRadius: "22px",overflow: "hidden",boxShadow: "var(--shadow-card)"} as CSSProperties}>
        <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0",height: "100%"} as CSSProperties}><img src="/scooch/r-tacombi.webp" alt="Tacombi dining room lit up at night" /></div>
        <div className="cr-scrim" />
        <div className="hero-over" style={{padding: "12px",gap: "2px"} as CSSProperties}>
          <b style={{fontSize: "17px",lineHeight: "22px"} as CSSProperties}>Tacombi</b>
          <span style={{fontSize: "13px",opacity: ".9"} as CSSProperties}>Your #1 Mexican</span>
        </div>
      </a>
      <span className="cr-glass" style={{position: "absolute",left: "50%",top: "50%",transform: "translate(-50%,-50%)",width: "44px",height: "44px",borderRadius: "50%",display: "grid",placeItems: "center",fontWeight: "700",fontSize: "15px"} as CSSProperties}>or</span>
    </div>
    <div className="cr-row" style={{justifyContent: "center",gap: "8px"} as CSSProperties}>
      <a className="cr-btn cr-btn--sm" href="/scooch/LogCompareTie" data-go="LogCompareTie">Too close to call</a>
      <button className="cr-btn cr-btn--sm"><i className="ph ph-arrow-counter-clockwise cr-ico--sm" aria-hidden="true" />Undo</button>
    </div>
    <a href="/scooch/ListsUnranked" data-go="ListsUnranked" style={{alignSelf: "center",fontSize: "15px",color: "var(--label-2)",textDecoration: "underline",padding: "12px 8px",minHeight: "44px"} as CSSProperties}>Place it later</a>
    <span className="cr-grow" />
    <div className="cr-card" style={{padding: "12px 14px",display: "flex",flexDirection: "column",gap: "8px",background: "var(--surface-2)",boxShadow: "none"} as CSSProperties}>
      <span className="cr-t-foot">Your Mexican list</span>
      <div className="cr-row" style={{gap: "10px"} as CSSProperties}>
        <span className="rk rk--sm" role="img" aria-label="Ranked 1"><span className="rk__n" aria-hidden="true">1</span></span>
        <span className="cr-t-sub cr-grow" style={{color: "var(--label)"} as CSSProperties}>Tacombi</span>
      </div>
      <div className="cr-row" style={{gap: "10px"} as CSSProperties}>
        <span className="rk rk--unplaced rk--sm" aria-label="Not placed yet"><span className="rk__n">?</span></span>
        <span className="cr-t-sub cr-grow" style={{color: "var(--label)",fontWeight: "600"} as CSSProperties}>Birria-Landia</span>
        <span className="cr-t-foot">still #2?</span>
      </div>
    </div>
  </div></div>);
const PartCrCelebrateBirriaLandiaWould = (<div className="cr-celebrate" style={{position: "relative",width: "256px",alignSelf: "center",marginTop: "-8px"} as CSSProperties}>
  <div className="cr-photo " style={{aspectRatio: "4/5",borderRadius: "26px",boxShadow: "var(--shadow-lift)"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
  <div className="cr-scrim" style={{borderRadius: "26px"} as CSSProperties} />
  <div className="hero-over" style={{gap: "6px"} as CSSProperties}>
    <b className="cr-wordmark" style={{fontSize: "24px",textShadow: "none"} as CSSProperties}>Birria-Landia</b>
    <Verdict />
  </div>
</div>);
const PartDivWhenFriDec = (<div><div className="cr-list">
    <div className="cr-row-item">
      <span className="cr-grow">When</span>
      <span className="cr-row-item__value">Fri Dec 12</span>
      <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
    </div>
    <div className="cr-row-item">
      <span className="cr-grow">With</span>
      <span className="cr-row-item__value"><span className="cr-pile">
          <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
          <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
          <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
          <span className="cr-pile__more">+1</span>
        </span></span>
      <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
    </div>
    <div className="cr-row-item">
      <span className="cr-grow">Who sees it</span>
      <span className="cr-row-item__value">Followers</span>
      <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
    </div>
  </div></div>);
const PartCrFieldWhatDid = (<div className="cr-field">
  <span className="cr-field__label">What did you get?</span>
  <div className="cr-chips">
    <button className="cr-chip cr-press" aria-pressed="true"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />Birria tacos</button>
    <button className="cr-chip cr-press" aria-pressed="true"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />Mulitas</button>
    <button className="cr-chip cr-press" aria-pressed="false"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />Consomé</button>
    <a className="cr-chip tt-addchip" href="/scooch/Search" data-go="Search" aria-label="Add a dish"><i className="ph-bold ph-plus cr-ico--sm" aria-hidden="true" /></a>
  </div>
</div>);

export default {

  LogCompare: (<div className="sc sc--stacked pa" data-theme="light">
    <div className="sc__stack" aria-hidden="true" style={{background: "var(--bg)"} as CSSProperties}>
      <div className="cr-photo " style={{height: "300px",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
      <div style={{padding: "16px",display: "flex",flexDirection: "column",gap: "4px"} as CSSProperties}><span className="cr-t-title1">Birria-Landia</span><span className="cr-t-foot">Mexican</span></div>
    </div>
    {PartScSheetScBirriaLandia}
  </div>),

  LogCompareTie: (<div className="sc sc--stacked pa" data-theme="light">
    <div className="sc__stack" aria-hidden="true" style={{background: "var(--bg)"} as CSSProperties}>
      <div className="cr-photo " style={{height: "300px",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
      <div style={{padding: "16px",display: "flex",flexDirection: "column",gap: "4px"} as CSSProperties}><span className="cr-t-title1">Birria-Landia</span><span className="cr-t-foot">Mexican</span></div>
    </div>
    <div className="sc__sheet sc__sheet--large"><div className="cr-sheet" style={{paddingBottom: "34px"} as CSSProperties}>
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Place" data-go="Place" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties} />
          <span style={{width: "44px"} as CSSProperties} />
        </div>
        {PartCrCelebrateBirriaLandiaWould}
        <Result tie />

        <div className="cr-card" style={{padding: "12px 14px",display: "flex",alignItems: "center",gap: "12px"} as CSSProperties}>
          <span className="cr-pile">
            <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
            <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
          </span>
          <span className="cr-t-sub-em cr-grow">Maya and Ren have it top 3 too</span>
        </div>
        <span className="cr-grow" />
        <div className="cr-col" style={{gap: "10px"} as CSSProperties}>
          <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/Main" data-go="Main">Post to friends</a>
          <div className="cr-row">
            <a className="cr-btn cr-grow" href="/scooch/ShareStory" data-go="ShareStory"><i className="ph ph-instagram-logo cr-ico--sm" aria-hidden="true" />Share to story</a>
            <a className="cr-btn cr-grow" href="/scooch/Lists" data-go="Lists">Just save</a>
          </div>
        </div>
      </div></div>
  </div>),

  LogDiscard: (<div className="sc sc--stacked pa" data-theme="light">
    <div className="sc__stack" aria-hidden="true" style={{background: "var(--bg)"} as CSSProperties}>
      <div className="cr-photo " style={{height: "300px",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
      <div style={{padding: "16px",display: "flex",flexDirection: "column",gap: "4px"} as CSSProperties}><span className="cr-t-title1">Birria-Landia</span><span className="cr-t-foot">Mexican</span></div>
    </div>
    {PartScSheetScBirriaLandia}
    <div className="sc__dim" style={{zIndex: "32"} as CSSProperties} />
    <div role="dialog" aria-label="Discard this visit?" style={{position: "absolute",left: "8px",right: "8px",bottom: "30px",zIndex: "33",display: "flex",flexDirection: "column",gap: "8px"} as CSSProperties}>
      <div className="cr-glass" style={{background: "var(--glass-fallback)",borderRadius: "24px",overflow: "hidden"} as CSSProperties}>
        <div className="cr-t-foot" style={{textAlign: "center",padding: "14px 18px"} as CSSProperties}>Discard this visit?</div>
        <a href="/scooch/Place" data-go="Place" style={{display: "block",padding: "16px",textAlign: "center",fontSize: "17px",color: "var(--label)",borderTop: ".5px solid var(--separator)"} as CSSProperties}>Discard</a>
        <a href="/scooch/ListsUnranked" data-go="ListsUnranked" style={{display: "block",padding: "16px",textAlign: "center",fontSize: "17px",color: "var(--label)",borderTop: ".5px solid var(--separator)"} as CSSProperties}>Place it later</a>
      </div>
      <a className="cr-glass" href="/scooch/LogCompare" data-go="LogCompare" style={{background: "var(--glass-fallback)",borderRadius: "24px",padding: "16px",textAlign: "center",fontSize: "17px",fontWeight: "600",color: "var(--label)"} as CSSProperties}>Keep going</a>
    </div>
  </div>),

  LogFirst: (<div className="sc sc--stacked pa" data-theme="light">
    <div className="sc__stack" aria-hidden="true" style={{background: "var(--bg)"} as CSSProperties}>
      <div className="cr-photo " style={{height: "300px",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Cooks at the Vanessa's Dumpling House stoves" /></div>
      <div style={{padding: "16px",display: "flex",flexDirection: "column",gap: "4px"} as CSSProperties}><span className="cr-t-title1">Vanessa's</span><span className="cr-t-foot">Dumplings</span></div>
    </div>
    <div className="sc__sheet sc__sheet--large"><div className="cr-sheet" style={{paddingBottom: "34px"} as CSSProperties}>
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Place" data-go="Place" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-row f2-who" style={{flex: "1",justifyContent: "center",gap: "8px"} as CSSProperties}>
            <span className="cr-avatar" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties} aria-hidden="true">SO</span>
            <span className="cr-col" style={{gap: "0",alignItems: "flex-start"} as CSSProperties}><span className="cr-t-headline">Sam</span><span className="cr-t-cap">@sam</span></span>
          </span>
          <span style={{width: "44px"} as CSSProperties} />
        </div>
        <div className="cr-celebrate" style={{position: "relative",width: "256px",alignSelf: "center",marginTop: "-8px"} as CSSProperties}>
          <div className="cr-photo " style={{aspectRatio: "4/5",borderRadius: "26px",boxShadow: "var(--shadow-lift)"} as CSSProperties}><img src="/scooch/r-vanessas.webp" alt="Cooks at the Vanessa's Dumpling House stoves" /></div>
          <div className="cr-scrim" style={{borderRadius: "26px"} as CSSProperties} />
          <div className="hero-over" style={{gap: "6px"} as CSSProperties}>
            <b className="cr-wordmark" style={{fontSize: "24px",textShadow: "none"} as CSSProperties}>Vanessa's</b>
            <span className="cr-verdict cr-verdict--back cr-verdict--over">Would go back</span>
          </div>
        </div>
        <span className="rk rk--moment" role="img" aria-label="Ranked 1 of 1"><span className="rk__n" aria-hidden="true">1</span><span className="rk__of">of 1 on your list</span></span>
        <span className="cr-t-sub" style={{textAlign: "center"} as CSSProperties}><b style={{color: "var(--label)"} as CSSProperties}>Your first rank</b></span>
        <div className="cr-card" style={{padding: "12px 14px",display: "flex",alignItems: "center",gap: "12px"} as CSSProperties}>
          <span className="bn f5-plates " aria-hidden="true"><svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}><g>
                <path className="bn-rim" d="M41.7 22.0 C41.7 22.7 41.7 23.5 41.7 24.2 C41.6 25.0 41.6 25.7 41.4 26.4 C41.3 27.2 41.1 27.9 40.9 28.6 C40.7 29.3 40.4 30.1 40.1 30.7 C39.8 31.4 39.5 32.1 39.1 32.7 C38.7 33.4 38.2 34.0 37.8 34.6 C37.3 35.1 36.8 35.7 36.2 36.2 C35.7 36.7 35.1 37.2 34.5 37.7 C33.9 38.1 33.3 38.6 32.7 39.0 C32.0 39.4 31.4 39.7 30.7 40.0 C30.0 40.4 29.3 40.7 28.6 40.9 C27.9 41.2 27.2 41.4 26.5 41.6 C25.7 41.8 25.0 41.9 24.3 42.0 C23.5 42.1 22.8 42.1 22.0 42.1 C21.2 42.1 20.5 42.1 19.7 42.0 C19.0 41.9 18.3 41.8 17.5 41.6 C16.8 41.4 16.1 41.2 15.4 40.9 C14.7 40.7 14.0 40.4 13.3 40.0 C12.7 39.7 12.0 39.3 11.4 38.9 C10.7 38.5 10.1 38.1 9.6 37.6 C9.0 37.1 8.4 36.6 7.9 36.1 C7.3 35.6 6.8 35.0 6.4 34.5 C5.9 33.9 5.4 33.3 5.0 32.7 C4.6 32.0 4.2 31.4 3.9 30.7 C3.6 30.1 3.3 29.4 3.0 28.6 C2.8 27.9 2.6 27.2 2.4 26.5 C2.3 25.7 2.2 25.0 2.1 24.2 C2.0 23.5 2.0 22.7 2.1 22.0 C2.1 21.3 2.2 20.5 2.3 19.8 C2.4 19.1 2.6 18.3 2.8 17.6 C3.0 16.9 3.2 16.2 3.5 15.5 C3.7 14.8 4.0 14.2 4.3 13.5 C4.6 12.8 5.0 12.2 5.4 11.5 C5.7 10.9 6.1 10.3 6.6 9.7 C7.0 9.1 7.5 8.5 7.9 7.9 C8.4 7.4 9.0 6.9 9.5 6.4 C10.1 5.9 10.7 5.4 11.3 5.0 C11.9 4.5 12.6 4.1 13.2 3.8 C13.9 3.5 14.6 3.2 15.3 2.9 C16.0 2.6 16.8 2.4 17.5 2.2 C18.2 2.1 19.0 2.0 19.7 1.9 C20.5 1.8 21.2 1.8 22.0 1.8 C22.8 1.8 23.5 1.8 24.3 1.9 C25.0 2.0 25.8 2.1 26.5 2.3 C27.2 2.4 28.0 2.6 28.7 2.9 C29.4 3.1 30.1 3.4 30.8 3.8 C31.5 4.1 32.1 4.5 32.8 4.9 C33.4 5.3 34.0 5.8 34.6 6.2 C35.1 6.7 35.7 7.3 36.2 7.8 C36.7 8.4 37.2 9.0 37.6 9.6 C38.0 10.2 38.4 10.8 38.8 11.5 C39.1 12.1 39.4 12.8 39.7 13.5 C40.0 14.1 40.3 14.8 40.5 15.5 C40.7 16.2 40.9 16.9 41.1 17.6 C41.2 18.4 41.4 19.1 41.5 19.8 C41.6 20.5 41.7 21.3 41.7 22.0 Z" strokeWidth="0.90" />
                <clipPath id="bnc274"><path d="M38.9 22.0 C38.9 22.6 38.9 23.3 38.8 23.9 C38.7 24.5 38.6 25.1 38.4 25.7 C38.3 26.4 38.1 27.0 37.8 27.5 C37.6 28.1 37.4 28.7 37.1 29.3 C36.8 29.8 36.4 30.3 36.1 30.9 C35.7 31.4 35.4 31.9 35.0 32.3 C34.6 32.8 34.1 33.3 33.7 33.7 C33.2 34.1 32.8 34.5 32.3 34.9 C31.8 35.3 31.3 35.6 30.8 36.0 C30.3 36.3 29.7 36.6 29.2 36.9 C28.6 37.2 28.1 37.5 27.5 37.7 C26.9 38.0 26.3 38.2 25.7 38.3 C25.1 38.5 24.5 38.6 23.9 38.7 C23.3 38.8 22.6 38.9 22.0 38.9 C21.4 38.9 20.7 38.9 20.1 38.8 C19.5 38.8 18.8 38.7 18.2 38.5 C17.6 38.4 17.0 38.2 16.4 38.0 C15.8 37.8 15.2 37.5 14.6 37.3 C14.1 37.0 13.5 36.7 13.0 36.3 C12.5 36.0 11.9 35.6 11.5 35.2 C11.0 34.8 10.5 34.4 10.0 34.0 C9.6 33.5 9.2 33.0 8.8 32.5 C8.4 32.1 8.0 31.5 7.7 31.0 C7.3 30.5 7.0 29.9 6.8 29.3 C6.5 28.8 6.3 28.2 6.1 27.6 C5.9 27.0 5.7 26.4 5.6 25.7 C5.5 25.1 5.4 24.5 5.3 23.9 C5.3 23.3 5.3 22.6 5.3 22.0 C5.3 21.4 5.3 20.8 5.4 20.1 C5.5 19.5 5.6 18.9 5.8 18.3 C5.9 17.7 6.1 17.1 6.3 16.5 C6.5 15.9 6.7 15.3 7.0 14.8 C7.2 14.2 7.5 13.6 7.8 13.1 C8.2 12.6 8.5 12.0 8.9 11.5 C9.3 11.0 9.7 10.6 10.1 10.1 C10.6 9.7 11.0 9.2 11.5 8.8 C12.0 8.5 12.5 8.1 13.1 7.8 C13.6 7.4 14.1 7.1 14.7 6.9 C15.3 6.6 15.9 6.4 16.5 6.2 C17.1 6.0 17.7 5.8 18.3 5.7 C18.9 5.6 19.5 5.5 20.1 5.4 C20.8 5.4 21.4 5.3 22.0 5.3 C22.6 5.3 23.2 5.4 23.9 5.4 C24.5 5.5 25.1 5.6 25.7 5.7 C26.3 5.8 26.9 6.0 27.5 6.1 C28.1 6.3 28.7 6.6 29.3 6.8 C29.9 7.1 30.5 7.4 31.0 7.7 C31.5 8.0 32.1 8.4 32.6 8.7 C33.1 9.1 33.5 9.6 34.0 10.0 C34.4 10.5 34.9 10.9 35.3 11.4 C35.7 11.9 36.0 12.4 36.3 13.0 C36.7 13.5 37.0 14.1 37.3 14.7 C37.5 15.2 37.8 15.8 38.0 16.4 C38.2 17.0 38.3 17.6 38.5 18.2 C38.6 18.9 38.7 19.5 38.8 20.1 C38.9 20.7 38.9 21.4 38.9 22.0 Z" /></clipPath>
                <image href="/scooch/a-krit.webp" x="2.0" y="2.0" width="40.0" height="40.0" preserveAspectRatio="xMidYMid slice" clipPath="url(#bnc274)" />
              </g></svg></span>
          <span className="cr-col cr-grow"><span className="cr-t-sub-em">Krittika was at the table</span><span className="cr-t-foot">Sunday dumplings</span></span>
        </div>
        <a className="cr-card pl-crave" href="/scooch/OnbCuisines" data-go="OnbCuisines">
          <span className="pl-minis" aria-hidden="true">
            <span className="pl-mini"><div className="cr-photo "><img src="/scooch/ramen-lift.webp" alt="Ramen noodles lifted from a bowl" /></div></span>
            <span className="pl-mini"><div className="cr-photo "><img src="/scooch/dumplings.webp" alt="Hands folding dumplings" /></div></span>
            <span className="pl-mini"><div className="cr-photo "><img src="/scooch/taco-lime.webp" alt="Lime squeezed over tacos" /></div></span>
          </span>
          <span className="cr-col cr-grow"><span className="cr-t-sub-em">What else do you crave?</span></span>
          <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
        </a>
        <span className="cr-grow" />
        <div className="cr-col" style={{gap: "10px"} as CSSProperties}>
          <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/Main" data-go="Main">Post to friends</a>
          <div className="cr-row">
            <a className="cr-btn cr-grow" href="/scooch/ShareSheet" data-go="ShareSheet"><i className="ph ph-instagram-logo cr-ico--sm" aria-hidden="true" />Share to story</a>
            <a className="cr-btn cr-grow" href="/scooch/Lists" data-go="Lists">Just save</a>
          </div>
        </div>
      </div></div>
  </div>),

  LogHow: (<div className="sc sc--stacked pa" data-theme="light">
    <div className="sc__stack" aria-hidden="true" style={{background: "var(--bg)"} as CSSProperties}>
      <div className="cr-photo " style={{height: "300px",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
      <div style={{padding: "16px",display: "flex",flexDirection: "column",gap: "4px"} as CSSProperties}><span className="cr-t-title1">Birria-Landia</span><span className="cr-t-foot">Mexican</span></div>
    </div>
    <div className="sc__sheet sc__sheet--large"><div className="cr-sheet" style={{paddingBottom: "34px"} as CSSProperties}>
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/LogVisit" data-go="LogVisit" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Birria-Landia</span>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/LogDiscard" data-go="LogDiscard" aria-label="Discard visit"><i className="ph-bold ph-x cr-ico" aria-hidden="true" /></a>
        </div>
        <div className="cr-progress" aria-label="Step 2 of 4">
          <i className="is-done" style={{background: "var(--label)"} as CSSProperties} />
          <i className="is-done" style={{background: "var(--label)"} as CSSProperties} />
          <i />
          <i />
        </div>
        <div className="cr-row" style={{gap: "12px"} as CSSProperties}>
          <div className="cr-photo " style={{width: "56px",height: "56px",aspectRatio: "1",borderRadius: "12px"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
          <span className="cr-col"><span className="cr-t-title2 pa-serif">How was it?</span><span className="cr-t-foot">Fri with 4</span></span>
        </div>
        <div className="cr-col" role="radiogroup" aria-label="How was it?" style={{gap: "10px"} as CSSProperties}>
          <button type="button" className="cr-row cr-press" role="radio" aria-checked="true" data-pa-sel="" style={{width: "100%",textAlign: "left",font: "inherit",border: "0",gap: "14px",padding: "16px",borderRadius: "20px"} as CSSProperties}>
            <span className="pa-dot" />
            <span className="cr-t-headline cr-grow">Would go back</span>
            <i className="ph-fill ph-check-circle cr-ico" aria-hidden="true" />
          </button>
          <button type="button" className="cr-row cr-press" role="radio" aria-checked="false" style={{width: "100%",textAlign: "left",font: "inherit",color: "inherit",border: "0",gap: "14px",padding: "16px",borderRadius: "20px",background: "var(--fill-2)"} as CSSProperties}>
            <span style={{width: "14px",height: "14px",borderRadius: "50%",background: "var(--label-3)",flex: "none"} as CSSProperties} />
            <span className="cr-t-headline cr-grow">Once was enough</span>
          </button>
          <button type="button" className="cr-row cr-press" role="radio" aria-checked="false" style={{width: "100%",textAlign: "left",font: "inherit",color: "inherit",border: "0",gap: "14px",padding: "16px",borderRadius: "20px",background: "var(--fill-2)"} as CSSProperties}>
            <span style={{width: "14px",height: "14px",borderRadius: "50%",background: "transparent",flex: "none"} as CSSProperties} />
            <span className="cr-t-headline cr-grow">Skip it</span>
          </button>
        </div>
        <span className="cr-grow" />
        <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/LogCompare" data-go="LogCompare">Next</a>
      </div></div>
  </div>),

  LogPickPhotos: (<div className="sc sc--stacked pa" data-theme="light">
    <div className="sc__stack" style={{background: "var(--mt-bg, var(--bg-grouped))"} as CSSProperties}>
      <div className="sc__stack" aria-hidden="true" style={{background: "var(--bg)"} as CSSProperties}>
        <div className="cr-photo " style={{height: "300px",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
        <div style={{padding: "16px",display: "flex",flexDirection: "column",gap: "4px"} as CSSProperties}><span className="cr-t-title1">Birria-Landia</span><span className="cr-t-foot">Mexican</span></div>
      </div>
      <div className="sc__sheet f2-medium"><div className="cr-sheet" style={{paddingBottom: "34px"} as CSSProperties}>
          <span className="cr-sheet__grabber" />
          <div className="cr-sheet__head">
            <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Place" data-go="Place" aria-label="Close"><i className="ph-bold ph-x cr-ico" aria-hidden="true" /></a>
            <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Log a visit</span>
            <span style={{width: "44px"} as CSSProperties} />
          </div>
          <div className="cr-progress" aria-label="Step 1 of 4"><i className="is-done" style={{background: "var(--label)"} as CSSProperties} /><i /><i /><i /></div>
          <a className="cr-row" href="/scooch/Search" data-go="Search" style={{gap: "12px"} as CSSProperties}>
            <div className="cr-photo " style={{width: "56px",height: "56px",aspectRatio: "1",borderRadius: "12px"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
            <span className="cr-col cr-grow"><span className="cr-t-headline">Birria-Landia</span><span className="cr-t-foot">From Friday birria</span></span>
            <span className="cr-btn cr-btn--sm">Change</span>
          </a>
          {PartDivWhenFriDec}
          <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
            <a className="cr-btn" href="/scooch/PhotoGrade" data-go="PhotoGrade" style={{width: "104px",height: "104px",flexDirection: "column",gap: "4px",borderRadius: "18px",flex: "none"} as CSSProperties}><i className="ph ph-camera cr-ico cr-ico--lg" aria-hidden="true" /><span style={{fontSize: "13px"} as CSSProperties}>Add</span></a>
            <a href="/scooch/PhotoGrade" data-go="PhotoGrade" aria-label="Edit photo" style={{display: "block",flex: "none"} as CSSProperties}><div className="cr-photo grade" style={{width: "104px",height: "104px",aspectRatio: "1",borderRadius: "18px"} as CSSProperties}><img src="/scooch/tacos-dark.webp" alt="Crispy tacos with onion and cilantro" /></div></a>
            <a href="/scooch/PhotoGrade" data-go="PhotoGrade" aria-label="Edit photo, Live" style={{display: "block",flex: "none",position: "relative"} as CSSProperties}>
              <div className="cr-photo grade" style={{width: "104px",height: "104px",aspectRatio: "1",borderRadius: "18px"} as CSSProperties}><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
              <span className="live-badge live-badge--sm"><span className="live-badge__ring" aria-hidden="true" /></span>
            </a>
          </div>
          {PartCrFieldWhatDid}
          <label className="cr-field">
            <span className="cr-field__label">Caption</span>
            <input className="cr-field__input" placeholder="What should friends order?" defaultValue="get the mulitas" />
          </label>
          <span className="cr-grow" />
          <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/LogHow" data-go="LogHow">Next</a>
        </div></div>
    </div>
    <div className="sc__sheet sc__sheet--large"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/LogVisit" data-go="LogVisit" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Photos</span>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/LogVisit" data-go="LogVisit" aria-label="Done" style={{background: "var(--ink)",color: "var(--on-ink)"} as CSSProperties}><i className="ph-bold ph-check " aria-hidden="true" /></a>
        </div>
        <div className="pa-seg" role="radiogroup" aria-label="Photo source"><button role="radio" aria-checked="true"><span>Album</span></button><button role="radio" aria-checked="false"><span>Your photos</span></button></div>
        <div className="fl-grid">
          <span className="fl-t is-on " aria-label="Photo from you">
            <div className="cr-photo "><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
            <span className="fl-t__who"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span></span>
            <i className="fl-t__chk is-on">2</i>
          </span>
          <span className="fl-t is-on " aria-label="Photo from you">
            <div className="cr-photo "><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
            <span className="fl-t__who"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span></span>
            <i className="fl-t__chk is-on">1</i>
          </span>
          <span className="fl-t is-on " aria-label="Photo from Maya">
            <div className="cr-photo "><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consomé" /></div>
            <span className="fl-t__who"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span></span>
            <i className="fl-t__chk is-on">3</i>
          </span>
          <span className="fl-t " aria-label="Photo from you">
            <div className="cr-photo "><img src="/scooch/taco-lime.webp" alt="Lime squeezed over tacos" /></div>
            <span className="fl-t__who"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span></span>
            <i className="fl-t__chk" />
          </span>
          <span className="fl-t " aria-label="Photo from Krittika">
            <div className="cr-photo "><img src="/scooch/tacos-dark.webp" alt="Crispy tacos with onion and cilantro" /></div>
            <span className="fl-t__who"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span></span>
            <i className="fl-t__chk" />
          </span>
        </div>
      </div></div>
  </div>),

  LogVisit: (<div className="sc sc--stacked pa" data-theme="light">
    <div className="sc__stack" aria-hidden="true" style={{background: "var(--bg)"} as CSSProperties}>
      <div className="cr-photo " style={{height: "300px",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
      <div style={{padding: "16px",display: "flex",flexDirection: "column",gap: "4px"} as CSSProperties}><span className="cr-t-title1">Birria-Landia</span><span className="cr-t-foot">Mexican</span></div>
    </div>
    <div className="sc__sheet sc__sheet--large"><div className="cr-sheet" style={{paddingBottom: "34px"} as CSSProperties}>
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Place" data-go="Place" aria-label="Close"><i className="ph-bold ph-x cr-ico" aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Log a visit</span>
          <span style={{width: "44px"} as CSSProperties} />
        </div>
        <div className="cr-progress" aria-label="Step 1 of 4"><i className="is-done" style={{background: "var(--label)"} as CSSProperties} /><i /><i /><i /></div>
        <a className="cr-row" href="/scooch/Search" data-go="Search" style={{gap: "12px"} as CSSProperties}>
          <div className="cr-photo " style={{width: "56px",height: "56px",aspectRatio: "1",borderRadius: "12px"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
          <span className="cr-col cr-grow"><span className="cr-t-headline">Birria-Landia</span><span className="cr-t-foot">From Friday birria</span></span>
          <span className="cr-btn cr-btn--sm">Change</span>
        </a>
        <div><div className="cr-list">
            <div className="cr-row-item">
              <span className="cr-grow">When</span>
              <span className="cr-row-item__value">Fri Dec 12</span>
              <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
            </div>
            <a className="cr-row-item" href="/scooch/LogWith" data-go="LogWith">
              <span className="cr-grow">With</span>
              <span className="cr-row-item__value"><span className="cr-pile">
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
                  <span className="cr-pile__more">+1</span>
                </span></span>
              <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
            </a>
            <div className="cr-row-item">
              <span className="cr-grow">Who sees it</span>
              <span className="cr-row-item__value">Followers</span>
              <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
            </div>
          </div></div>
        <span className="fl-albumchip"><i className="ph ph-images cr-ico--sm" aria-hidden="true" />From the album</span>
        <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
          <a className="cr-btn" href="/scooch/LogPickPhotos" data-go="LogPickPhotos" style={{width: "104px",height: "104px",flexDirection: "column",gap: "4px",borderRadius: "18px",flex: "none"} as CSSProperties}><i className="ph ph-camera cr-ico cr-ico--lg" aria-hidden="true" /><span style={{fontSize: "13px"} as CSSProperties}>Add</span></a>
          <a href="/scooch/PhotoGrade" data-go="PhotoGrade" aria-label="Edit photo" style={{display: "block",flex: "none"} as CSSProperties}><div className="cr-photo grade" style={{width: "104px",height: "104px",aspectRatio: "1",borderRadius: "18px"} as CSSProperties}><img src="/scooch/friends-overhead.webp" alt="Friends sharing dishes at a table" /></div></a>
          <a href="/scooch/PhotoGrade" data-go="PhotoGrade" aria-label="Edit photo, Live" style={{display: "block",flex: "none",position: "relative"} as CSSProperties}>
            <div className="cr-photo grade" style={{width: "104px",height: "104px",aspectRatio: "1",borderRadius: "18px"} as CSSProperties}><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
            <span className="live-badge live-badge--sm"><span className="live-badge__ring" aria-hidden="true" /></span>
          </a>
        </div>
        {PartCrFieldWhatDid}
        <label className="cr-field">
          <span className="cr-field__label">Caption</span>
          <input className="cr-field__input" placeholder="What should friends order?" defaultValue="get the mulitas" />
        </label>
        <span className="cr-grow" />
        <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/LogHow" data-go="LogHow">Next</a>
      </div></div>
  </div>),

  LogWith: (<div className="sc sc--stacked pa" data-theme="light">
    <div className="sc__stack" style={{background: "var(--mt-bg, var(--bg-grouped))"} as CSSProperties}>
      <div className="sc__stack" aria-hidden="true" style={{background: "var(--bg)"} as CSSProperties}>
        <div className="cr-photo " style={{height: "300px",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
        <div style={{padding: "16px",display: "flex",flexDirection: "column",gap: "4px"} as CSSProperties}><span className="cr-t-title1">Birria-Landia</span><span className="cr-t-foot">Mexican</span></div>
      </div>
      <div className="sc__sheet f2-medium"><div className="cr-sheet" style={{paddingBottom: "34px"} as CSSProperties}>
          <span className="cr-sheet__grabber" />
          <div className="cr-sheet__head">
            <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Place" data-go="Place" aria-label="Close"><i className="ph-bold ph-x cr-ico" aria-hidden="true" /></a>
            <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Log a visit</span>
            <span style={{width: "44px"} as CSSProperties} />
          </div>
          <div className="cr-progress" aria-label="Step 1 of 4"><i className="is-done" style={{background: "var(--label)"} as CSSProperties} /><i /><i /><i /></div>
          <a className="cr-row" href="/scooch/Search" data-go="Search" style={{gap: "12px"} as CSSProperties}>
            <div className="cr-photo " style={{width: "56px",height: "56px",aspectRatio: "1",borderRadius: "12px"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
            <span className="cr-col cr-grow"><span className="cr-t-headline">Birria-Landia</span><span className="cr-t-foot">From Friday birria</span></span>
            <span className="cr-btn cr-btn--sm">Change</span>
          </a>
          {PartDivWhenFriDec}
          <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
            <a className="cr-btn" href="/scooch/PhotoGrade" data-go="PhotoGrade" style={{width: "104px",height: "104px",flexDirection: "column",gap: "4px",borderRadius: "18px",flex: "none"} as CSSProperties}><i className="ph ph-camera cr-ico cr-ico--lg" aria-hidden="true" /><span style={{fontSize: "13px"} as CSSProperties}>Add</span></a>
            <a href="/scooch/PhotoGrade" data-go="PhotoGrade" aria-label="Edit photo" style={{display: "block",flex: "none"} as CSSProperties}><div className="cr-photo grade" style={{width: "104px",height: "104px",aspectRatio: "1",borderRadius: "18px"} as CSSProperties}><img src="/scooch/friends-overhead.webp" alt="Friends sharing dishes at a table" /></div></a>
            <a href="/scooch/PhotoGrade" data-go="PhotoGrade" aria-label="Edit photo, Live" style={{display: "block",flex: "none",position: "relative"} as CSSProperties}>
              <div className="cr-photo grade" style={{width: "104px",height: "104px",aspectRatio: "1",borderRadius: "18px"} as CSSProperties}><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
              <span className="live-badge live-badge--sm"><span className="live-badge__ring" aria-hidden="true" /></span>
            </a>
          </div>
          {PartCrFieldWhatDid}
          <label className="cr-field">
            <span className="cr-field__label">Caption</span>
            <input className="cr-field__input" placeholder="What should friends order?" defaultValue="get the mulitas" />
          </label>
          <span className="cr-grow" />
          <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/LogHow" data-go="LogHow">Next</a>
        </div></div>
    </div>
    <div className="sc__sheet f2-medium s2-top"><div className="cr-sheet" style={{paddingBottom: "30px"} as CSSProperties}>
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/LogVisit" data-go="LogVisit" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Who was there</span>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/LogVisit" data-go="LogVisit" aria-label="Done" style={{background: "var(--ink)",color: "var(--on-ink)"} as CSSProperties}><i className="ph-bold ph-check " aria-hidden="true" /></a>
        </div>
        <div className="s2-scroll" style={{gap: "14px",paddingBottom: "8px"} as CSSProperties}>
          <div className="s2-tb">
            <div className="bn bn--md" role="img" aria-label="Who was there: you, Krittika, Matthew and Maya. Priya is a guest. Tap a face to untag" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 240.0 179.8" width="240.0" height="179.8" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
                <defs>
                  <filter id="g3d619b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                  <filter id="g3d619b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                  <filter id="g3d619b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                  <filter id="g3d619b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                  <filter id="g3d619b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                  <filter id="g3d619b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                  <filter id="g3d619b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                  <filter id="g3d619b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                  <filter id="g3d619mute"><feColorMatrix type="saturate" values=".1" /></filter>
                  <filter id="g3d619tone"><feColorMatrix type="saturate" values=".92" /></filter>
                  <filter id="g3d619eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                  <clipPath id="g3c620"><circle cx="120.0" cy="85.5" r="43.3" /></clipPath>
                  <clipPath id="g3c621"><circle cx="190.4" cy="76.8" r="18.9" /></clipPath>
                  <clipPath id="g3c622"><circle cx="55.0" cy="79.0" r="18.1" /></clipPath>
                  <clipPath id="g3c623"><circle cx="163.0" cy="151.2" r="18.2" /></clipPath>
                  <clipPath id="g3c624"><circle cx="85.4" cy="143.3" r="19.4" /></clipPath>
                </defs>
                <g data-dish="main0">
                  <circle cx="120.0" cy="90.3" r="52.8" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d619b6)" />
                  <circle cx="120.0" cy="85.5" r="52.8" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                  <path d="M76.7 63.4A49.1 49.1 0 0 1 163.3 63.4" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="2.6" strokeLinecap="round" />
                  <g>
                    <image href="/scooch/tacos-dark.webp" x="55.1" y="17.1" width="129.9" height="129.9" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c620)" />
                    <circle cx="120.0" cy="85.5" r="43.3" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                  </g>
                </g>
                <g data-person="priya" data-status="going" aria-label="Priya, going.">
                  <circle cx="150.0" cy="30.1" r="19.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d619b2)" />
                  <circle cx="150.0" cy="28.2" r="20.2" fill="var(--g-ring,#f5eee2)" />
                  <circle cx="150.0" cy="28.2" r="18.8" fill="var(--g-t-crema,#f2ebdf)" />
                  <text x="150.0" y="32.8" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="12.8" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
                </g>
                <g data-person="maya" data-status="going" aria-label="Maya, going.">
                  <circle cx="190.4" cy="78.7" r="19.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d619b2)" />
                  <circle cx="190.4" cy="76.8" r="20.4" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c621)"><image href="/scooch/a-maya.webp" x="170.7" y="58.2" width="39.4" height="39.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d619tone)" transform="rotate(-3.0 190.4 76.8)" /></g>
                </g>
                <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                  <circle cx="55.0" cy="80.8" r="18.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d619b2)" />
                  <circle cx="55.0" cy="79.0" r="19.5" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c622)"><image href="/scooch/a-matt.webp" x="36.2" y="61.3" width="37.7" height="37.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d619tone)" transform="rotate(2.8 55.0 79.0)" /></g>
                </g>
                <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                  <circle cx="163.0" cy="153.0" r="18.9" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d619b2)" />
                  <circle cx="163.0" cy="151.2" r="19.6" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c623)"><image href="/scooch/a-krit.webp" x="144.0" y="133.3" width="37.9" height="37.9" preserveAspectRatio="xMidYMid slice" filter="url(#g3d619tone)" transform="rotate(2.0 163.0 151.2)" /></g>
                </g>
                <g data-person="dani" data-status="going" aria-label="You, host, going.">
                  <circle cx="85.4" cy="145.2" r="20.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d619b3)" />
                  <circle cx="85.4" cy="143.3" r="20.9" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c624)"><image href="/scooch/a-dani.webp" x="65.2" y="124.3" width="40.4" height="40.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d619tone)" transform="rotate(-4.3 85.4 143.3)" /></g>
                </g>
              </svg></div>
            <span className="s2-sum">You, Krittika, Matthew and Maya</span>
          </div>
          <div className="s2-list s2-g" style={{padding: "10px 14px"} as CSSProperties}>
            <span className="cr-avatar s2-face " style={{background: "var(--fill-2)",color: "var(--label)",width: "36px",height: "36px",fontSize: "12px",flex: "none"} as CSSProperties} aria-hidden="true">PS</span>
            <span className="s2-g__c"><span className="s2-g__n" style={{fontSize: "15px"} as CSSProperties}>Priya is a guest</span></span>
            <span className="s2-needs__ic" aria-hidden="true"><i className="ph-fill ph-lock-simple " aria-hidden="true" /></span>
          </div>
          <div className="cr-search"><i className="ph ph-magnifying-glass " aria-hidden="true" /><span>Add someone else</span></div>
        </div>
      </div></div>
  </div>),

  PhotoCrop: (<div className="sc sc--stacked pa" data-theme="light">
    <div className="sc__stack" aria-hidden="true" style={{background: "var(--bg)"} as CSSProperties}>
      <div className="cr-photo " style={{height: "300px",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
      <div style={{padding: "16px",display: "flex",flexDirection: "column",gap: "4px"} as CSSProperties}><span className="cr-t-title1">Birria-Landia</span><span className="cr-t-foot">Mexican</span></div>
    </div>
    <div className="sc__sheet sc__sheet--large"><div className="cr-sheet" style={{paddingBottom: "34px"} as CSSProperties}>
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/PhotoGrade" data-go="PhotoGrade" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Crop</span>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Place" data-go="Place" aria-label="Discard visit"><i className="ph-bold ph-x cr-ico" aria-hidden="true" /></a>
        </div>
        <div className="ph-edit"><div className="ph-edit__frame" style={{aspectRatio: "4/5"} as CSSProperties}>
            <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0",height: "100%"} as CSSProperties}><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
            <span className="crop-dim" style={{top: "0"} as CSSProperties} />
            <span className="crop-dim" style={{bottom: "0"} as CSSProperties} />
            <span className="crop-box" aria-label="Crop area, 1 to 1"><i /><i /><i /><i /></span>
          </div></div>
        <div className="pa-seg" role="radiogroup" aria-label="Crop shape"><button role="radio" aria-checked="false"><span>4:5</span></button><button role="radio" aria-checked="true"><span>1:1</span></button></div>
        <div className="pa-seg" role="radiogroup" aria-label="Photo look"><button role="radio" aria-checked="true"><span>Original</span></button><button role="radio" aria-checked="false"><span>Graded</span></button></div>
        <span className="cr-t-foot" style={{textAlign: "center"} as CSSProperties}>Drag to reframe</span>
        <div className="cr-row">
          <button className="cr-btn cr-grow" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Reset</button>
          <a className="cr-btn cr-btn--primary cr-grow" href="/scooch/PhotoGrade" data-go="PhotoGrade">Done</a>
        </div>
      </div></div>
  </div>),

  PhotoGrade: (<div className="sc sc--stacked pa" data-theme="light">
    <div className="sc__stack" aria-hidden="true" style={{background: "var(--bg)"} as CSSProperties}>
      <div className="cr-photo " style={{height: "300px",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
      <div style={{padding: "16px",display: "flex",flexDirection: "column",gap: "4px"} as CSSProperties}><span className="cr-t-title1">Birria-Landia</span><span className="cr-t-foot">Mexican</span></div>
    </div>
    <div className="sc__sheet sc__sheet--large"><div className="cr-sheet" style={{paddingBottom: "34px"} as CSSProperties}>
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/LogVisit" data-go="LogVisit" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Photo</span>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/LogVisit" data-go="LogVisit" aria-label="Remove photo"><i className="ph ph-trash cr-ico" aria-hidden="true" /></a>
        </div>
        <div className="ph-edit"><div className="ph-edit__frame" style={{aspectRatio: "4/5"} as CSSProperties}>
            <div className="cr-photo grade" style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0",height: "100%"} as CSSProperties}><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
            <span className="live-badge"><span className="live-badge__ring" aria-hidden="true" />LIVE</span>
          </div></div>
        <div className="pa-seg" role="radiogroup" aria-label="Photo look"><button role="radio" aria-checked="false"><span>Original</span></button><button role="radio" aria-checked="true"><span>Graded</span></button></div>
        <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
          <span className="cr-t-sub-em cr-grow">Crop</span>
          <button className="cr-chip pa-on" aria-pressed="true"><i className="ph-bold ph-check cr-ico--sm" aria-hidden="true" />4:5</button>
          <a className="cr-chip" href="/scooch/PhotoCrop" data-go="PhotoCrop">1:1</a>
          <a className="cr-btn cr-btn--sm" href="/scooch/PhotoCrop" data-go="PhotoCrop"><i className="ph ph-crop cr-ico--sm" aria-hidden="true" />Adjust</a>
        </div>
        <div><div className="cr-list"><div className="cr-row-item"><span className="cr-grow">Live Photo</span><button className="cr-switch" role="switch" aria-checked="true" aria-label="Live Photo" /></div></div></div>
        <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/LogVisit" data-go="LogVisit">Use photo</a>
      </div></div>
  </div>),

  RankLanded: (<div className="sc sc--stacked pa" data-theme="light">
    <div className="sc__stack" aria-hidden="true" style={{background: "var(--bg)"} as CSSProperties}>
      <div className="cr-photo " style={{height: "300px",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
      <div style={{padding: "16px",display: "flex",flexDirection: "column",gap: "4px"} as CSSProperties}><span className="cr-t-title1">Birria-Landia</span><span className="cr-t-foot">Mexican</span></div>
    </div>
    <div className="sc__sheet sc__sheet--large"><div className="cr-sheet" style={{paddingBottom: "34px"} as CSSProperties}>
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Place" data-go="Place" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties} />
          <span style={{width: "44px"} as CSSProperties} />
        </div>
        {PartCrCelebrateBirriaLandiaWould}
        <Result />

        <div className="cr-card" style={{padding: "12px 14px",display: "flex",alignItems: "center",gap: "12px"} as CSSProperties}>
          <span className="cr-pile">
            <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
            <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
          </span>
          <span className="cr-t-sub-em cr-grow">Maya and Ren have it top 3 too</span>
        </div>
        <span className="cr-grow" />
        <div className="cr-col" style={{gap: "10px"} as CSSProperties}>
          <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/PostPosted" data-go="PostPosted">Post to friends</a>
          <div className="cr-row">
            <a className="cr-btn cr-grow" href="/scooch/ShareStory" data-go="ShareStory"><i className="ph ph-instagram-logo cr-ico--sm" aria-hidden="true" />Share to story</a>
            <a className="cr-btn cr-grow" href="/scooch/Lists" data-go="Lists">Just save</a>
          </div>
        </div>
      </div></div>
  </div>),

  ShareStory: (<div className="sc sc--ink pa" data-theme="dark">
    <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/taco-lime.webp" alt="Lime squeezed over tacos" /></div>
    <div className="cr-scrim cr-scrim--top" />
    <div style={{position: "absolute",top: "56px",left: "16px",right: "16px",zIndex: "6",display: "flex",justifyContent: "space-between"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-glass--clear" href="/scooch/RankLanded" data-go="RankLanded" aria-label="Close" style={{color: "#fff"} as CSSProperties}><i className="ph-bold ph-x cr-ico" aria-hidden="true" /></a>
      <span className="cr-row">
        <button className="cr-icon-btn cr-glass cr-glass--clear" aria-label="Text" style={{color: "#fff"} as CSSProperties}><i className="ph ph-text-aa cr-ico" aria-hidden="true" /></button>
        <button className="cr-icon-btn cr-glass cr-glass--clear" aria-label="Swap photo" style={{color: "#fff"} as CSSProperties}><i className="ph ph-image cr-ico" aria-hidden="true" /></button>
      </span>
    </div>
    <div style={{position: "absolute",left: "50%",top: "300px",transform: "translateX(-50%)",zIndex: "6",background: "var(--crema)",color: "var(--ember)",borderRadius: "22px",padding: "12px 16px 12px 12px",boxShadow: "var(--shadow-lift)",display: "flex",alignItems: "center",gap: "12px",whiteSpace: "nowrap"} as CSSProperties}>
      <span className="rk rk--share" role="img" aria-label="Ranked 2 on dani's list"><span className="rk__n" aria-hidden="true">2</span></span>
      <div className="cr-photo " style={{width: "52px",height: "52px",aspectRatio: "1",borderRadius: "12px"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
      <span className="cr-col" style={{textAlign: "left"} as CSSProperties}>
        <span className="cr-wordmark" style={{fontSize: "20px",textShadow: "none"} as CSSProperties}>Birria-Landia</span>
        <span style={{fontSize: "12px",fontWeight: "600"} as CSSProperties}>on dani's list</span>
      </span>
    </div>
    <div style={{position: "absolute",left: "16px",right: "16px",bottom: "34px",zIndex: "6",display: "flex",gap: "10px"} as CSSProperties}>
      <button className="cr-btn cr-glass cr-glass--clear" style={{color: "#fff",flex: "none",padding: "0 18px"} as CSSProperties}><i className="ph ph-download-simple cr-ico--sm" aria-hidden="true" />Save</button>
      <button className="cr-btn cr-grow" style={{background: "#fff",color: "#000"} as CSSProperties}><i className="ph ph-instagram-logo cr-ico--sm" aria-hidden="true" />Share to story</button>
    </div>
  </div>),
};
