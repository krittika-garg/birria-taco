import type { CSSProperties } from 'react';
import * as shared from './shared';

const PartCrCardBirriaLandiaYou = (<div className="cr-card" style={{padding: "12px",display: "flex",flexDirection: "column",gap: "12px"} as CSSProperties}>
  <div className="cr-row" style={{gap: "10px"} as CSSProperties}>
    <div className="cr-photo " style={{width: "48px",height: "48px",aspectRatio: "1",borderRadius: "12px",flex: "none"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
    <span className="cr-col cr-grow" style={{minWidth: "0",gap: "4px"} as CSSProperties}>
      <span className="cr-row" style={{gap: "6px"} as CSSProperties}><span className="cr-t-sub-em cr-ellipsis">Birria-Landia</span></span>
      <span className="cr-t-foot po-mine"><i className="ph-bold ph-check cr-ico--sm" aria-hidden="true" />You approved</span>
    </span>
  </div>
  <div className="cr-row" style={{gap: "10px"} as CSSProperties}>
    <div className="cr-photo " style={{width: "48px",height: "48px",aspectRatio: "1",borderRadius: "12px",flex: "none"} as CSSProperties}><img src="/scooch/r-diana.webp" alt="Taqueria Diana storefront on 2nd Ave" /></div>
    <span className="cr-col cr-grow" style={{minWidth: "0",gap: "4px"} as CSSProperties}>
      <span className="cr-row" style={{gap: "6px"} as CSSProperties}><span className="cr-t-sub-em cr-ellipsis">Taqueria Diana</span></span>
      <span className="cr-t-foot po-mine po-mine--off">No vote</span>
    </span>
  </div>
  <div className="cr-row" style={{gap: "10px"} as CSSProperties}>
    <div className="cr-photo " style={{width: "48px",height: "48px",aspectRatio: "1",borderRadius: "12px",flex: "none"} as CSSProperties}><img src="/scooch/r-7thst.webp" alt="7th Street Burger sign" /></div>
    <span className="cr-col cr-grow" style={{minWidth: "0",gap: "4px"} as CSSProperties}>
      <span className="cr-row" style={{gap: "6px"} as CSSProperties}><span className="cr-t-sub-em cr-ellipsis">7th Street Burger</span></span>
      <span className="cr-t-foot po-mine"><i className="ph-bold ph-x cr-ico--sm" aria-hidden="true" />You vetoed</span>
    </span>
  </div>
</div>);
const PartPoVotedYouMaya = (<span className="po-voted" role="img" aria-label="You, Maya, Krittika, Matthew and Priya voted">
  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
  <span className="cr-avatar" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties} aria-hidden="true">PS</span>
</span>);
const PartCrCardPSWaitingOn = (<div className="cr-card" style={{padding: "12px",display: "flex",alignItems: "center",gap: "10px"} as CSSProperties}>
  {PartPoVotedYouMaya}
  <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true" hidden><img src="/scooch/a-jonah.webp" alt="" /></span>
  <span className="cr-t-sub-em cr-grow">Waiting on Jonah</span>
  <button className="cr-btn cr-btn--sm"><i className="ph ph-bell-ringing cr-ico--sm" aria-hidden="true" />Nudge</button>
</div>);
const PartMxvPileYes = (<span className="mxv-pile" role="img" aria-label="2 yes">
  <span className="mxv">
    <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
    <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
  </span>
  <span className="mxv">
    <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
    <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
  </span>
</span>);
const PartAPlace = (<a href="/scooch/Place" data-go="Place" style={{position: "relative",width: "96px",flex: "none",borderRadius: "14px",overflow: "hidden",filter: "grayscale(.7) brightness(.75)"} as CSSProperties} aria-hidden="true" tabIndex={-1}>
  <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-7thst.webp" alt="7th Street Burger sign" /></div>
  <span className="cr-badge" style={{position: "absolute",top: "6px",left: "6px",zIndex: "5",fontSize: "11px",background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Out</span>
</a>);
const PartScScrollItMatch = (<div className="sc__scroll" style={{paddingTop: "104px",gap: "10px"} as CSSProperties}>
  <div className="cr-card" style={{padding: "12px 14px",display: "flex",alignItems: "center",gap: "12px"} as CSSProperties}>
    <span className="cr-pile">
      <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
      <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
    </span>
    <span className="cr-t-sub-em cr-grow">It's a match: Prince Street Pizza</span>
  </div>
  <article className="cr-card " role="group" aria-label="Prince Street Pizza" aria-roledescription="vote card" data-actions="Approve, Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch"} as CSSProperties}>
    <span className="cr-sr">Prince Street Pizza. Pizza, 14 min walk. Your #7 and Maya's #12. Actions: Approve, Why.</span>
    <a href="/scooch/Place" data-go="Place" style={{position: "relative",width: "96px",flex: "none",borderRadius: "14px",overflow: "hidden"} as CSSProperties} aria-hidden="true" tabIndex={-1}><div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-prince.webp" alt="Prince Street Pizza square slice" /></div></a>
    <div className="cr-col cr-grow" style={{gap: "4px",minWidth: "0"} as CSSProperties}>
      <div className="cr-row" style={{gap: "6px"} as CSSProperties}>
        <span className="cr-t-headline cr-grow cr-ellipsis">Prince Street Pizza</span>
        <a className="cr-btn cr-btn--plain" href="/scooch/WhyPick" data-go="WhyPick" style={{height: "24px",fontSize: "13px",padding: "0",color: "var(--label-2)"} as CSSProperties}>Why?</a>
      </div>
      <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
        <span className="cr-t-foot cr-grow cr-ellipsis">Pizza<span className="f1-price" aria-label="Price $">$</span></span>
        <span className="mx-walk" role="text" aria-label="14 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />14 min</span>
      </div>
      <span className="cr-t-foot cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}>Your #7 and Maya's #12</span>
      <div className="cr-row" style={{marginTop: "auto",gap: "8px",minHeight: "44px"} as CSSProperties}>
        <span className="cr-grow" />
        <button className="cr-vote__btn cr-vote__btn--yes is-on" style={{width: "44px",height: "44px",fontSize: "20px"} as CSSProperties} aria-label="Approve Prince Street Pizza" aria-pressed="true"><i className="ph-bold ph-check " aria-hidden="true" /></button>
      </div>
    </div>
  </article>
  <article className="cr-card " role="group" aria-label="Kati Roll Company" aria-roledescription="vote card" data-actions="Approve, Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch"} as CSSProperties}>
    <span className="cr-sr">Kati Roll Company. Indian, 4 min walk. Maya saved it. Actions: Approve, Why.</span>
    <a href="/scooch/Place" data-go="Place" style={{position: "relative",width: "96px",flex: "none",borderRadius: "14px",overflow: "hidden"} as CSSProperties} aria-hidden="true" tabIndex={-1}>
      <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-kati.webp" alt="Chicken kati roll" /></div>
      <span className="cr-badge cr-badge--over" style={{position: "absolute",top: "6px",left: "6px",zIndex: "5",fontSize: "11px"} as CSSProperties}>New to you</span>
    </a>
    <div className="cr-col cr-grow" style={{gap: "4px",minWidth: "0"} as CSSProperties}>
      <div className="cr-row" style={{gap: "6px"} as CSSProperties}>
        <span className="cr-t-headline cr-grow cr-ellipsis">Kati Roll Company</span>
        <a className="cr-btn cr-btn--plain" href="/scooch/WhyPick" data-go="WhyPick" style={{height: "24px",fontSize: "13px",padding: "0",color: "var(--label-2)"} as CSSProperties}>Why?</a>
      </div>
      <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
        <span className="cr-t-foot cr-grow cr-ellipsis">Indian<span className="f1-price" aria-label="Price $">$</span></span>
        <span className="mx-walk" role="text" aria-label="4 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />4 min</span>
      </div>
      <span className="cr-t-foot cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}>Maya saved it</span>
      <div className="cr-row" style={{marginTop: "auto",gap: "8px",minHeight: "44px"} as CSSProperties}>
        <span className="cr-grow" />
        <button className="cr-vote__btn cr-vote__btn--yes" style={{width: "44px",height: "44px",fontSize: "20px"} as CSSProperties} aria-label="Approve Kati Roll Company" aria-pressed="false"><i className="ph-bold ph-check " aria-hidden="true" /></button>
      </div>
    </div>
  </article>
  <article className="cr-card " role="group" aria-label="Taqueria Diana" aria-roledescription="vote card" data-actions="Approve, Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch"} as CSSProperties}>
    <span className="cr-sr">Taqueria Diana. Mexican, 13 min walk. You both saved it. Actions: Approve, Why.</span>
    <a href="/scooch/Place" data-go="Place" style={{position: "relative",width: "96px",flex: "none",borderRadius: "14px",overflow: "hidden"} as CSSProperties} aria-hidden="true" tabIndex={-1}><div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-diana.webp" alt="Taqueria Diana storefront on 2nd Ave" /></div></a>
    <div className="cr-col cr-grow" style={{gap: "4px",minWidth: "0"} as CSSProperties}>
      <div className="cr-row" style={{gap: "6px"} as CSSProperties}>
        <span className="cr-t-headline cr-grow cr-ellipsis">Taqueria Diana</span>
        <a className="cr-btn cr-btn--plain" href="/scooch/WhyPick" data-go="WhyPick" style={{height: "24px",fontSize: "13px",padding: "0",color: "var(--label-2)"} as CSSProperties}>Why?</a>
      </div>
      <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
        <span className="cr-t-foot cr-grow cr-ellipsis">Mexican<span className="f1-price" aria-label="Price $">$</span></span>
        <span className="mx-walk" role="text" aria-label="13 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />13 min</span>
      </div>
      <span className="cr-t-foot cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}>You both saved it</span>
      <div className="cr-row" style={{marginTop: "auto",gap: "8px",minHeight: "44px"} as CSSProperties}>
        <span className="cr-grow" />
        <button className="cr-vote__btn cr-vote__btn--yes" style={{width: "44px",height: "44px",fontSize: "20px"} as CSSProperties} aria-label="Approve Taqueria Diana" aria-pressed="false"><i className="ph-bold ph-check " aria-hidden="true" /></button>
      </div>
    </div>
  </article>
  <button className="cr-btn" style={{alignSelf: "center"} as CSSProperties}><i className="ph-bold ph-shuffle cr-ico--sm" aria-hidden="true" />Shuffle</button>
</div>);
const PartCrNav12 = (<div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
  <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/HostNext" data-go="HostNext" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
  <span className="cr-nav__title cr-ellipsis" />
  {shared.PartCrNavGroup}
</div>);

export default {

  DeepLinkVote: (<div className="sc mx pb" data-theme="light">
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-btn cr-glass cr-lens gb-backpill" href="/scooch/Meals" data-go="Meals" aria-label="Back to Meals"><i className="ph-bold ph-caret-left cr-ico--sm" aria-hidden="true" />Meals</a>
      <span className="cr-nav__title cr-ellipsis" />
      {shared.PartCrNavGroup}
    </div>
    {shared.PartScScrollPickPlaceHow}
    {shared.PartScBottomPSWaitingOn}
  </div>),

  HandPick: (<div className="sc sc--stacked mx pb" data-theme="light">
    <div className="sc__stack" style={{background: "var(--mt-bg, var(--bg-grouped))"} as CSSProperties}>
      <i className="mtk mtk--birria" aria-hidden="true" hidden />
      {shared.PartCrNav}
      <div className="sc__scroll" style={{paddingTop: "104px",gap: "14px"} as CSSProperties}>
        <div className="cr-col">
          <span className="cr-wordmark" style={{fontSize: "30px",color: "var(--label)",textShadow: "none"} as CSSProperties}>Friday birria</span>
          <span className="cr-t-foot">Fri 7:30 PM</span>
        </div>
        {shared.PartCrCardTheGroup2}
        <div className="cr-row">
          <a className="cr-btn cr-grow" href="/scooch/Directions" data-go="Directions"><i className="ph ph-navigation-arrow cr-ico--sm" aria-hidden="true" />Directions</a>
          <button className="cr-btn cr-grow"><i className="ph ph-calendar-plus cr-ico--sm" aria-hidden="true" />Calendar</button>
          <a className="cr-btn cr-btn--primary cr-grow" href="/scooch/ShareSheet" data-go="ShareSheet"><i className="ph-bold ph-export cr-ico--sm" aria-hidden="true" />Share</a>
        </div>
        <div className="cr-card" style={{padding: "12px 14px",display: "flex",flexDirection: "column",gap: "10px"} as CSSProperties}>
          {shared.PartCrRowMayaSee}
          <a className="cr-col bn-link" href="/scooch/Guests" data-go="Guests">
            <div className="bn " role="img" aria-label="5 at the table: you, Krittika, Matthew, Maya and Priya. Jonah can't go. Opens guests" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 300.0 223.0" width="300.0" height="223.0" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
                <defs>
                  <filter id="g3d172b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                  <filter id="g3d172b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                  <filter id="g3d172b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                  <filter id="g3d172b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                  <filter id="g3d172b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                  <filter id="g3d172b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                  <filter id="g3d172b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                  <filter id="g3d172b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                  <filter id="g3d172mute"><feColorMatrix type="saturate" values=".1" /></filter>
                  <filter id="g3d172tone"><feColorMatrix type="saturate" values=".92" /></filter>
                  <filter id="g3d172eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                  <clipPath id="g3c173"><circle cx="150.0" cy="106.2" r="54.1" /></clipPath>
                  <clipPath id="g3c174"><circle cx="238.0" cy="95.2" r="23.7" /></clipPath>
                  <clipPath id="g3c175"><circle cx="68.8" cy="98.0" r="22.6" /></clipPath>
                  <clipPath id="g3c176"><circle cx="203.7" cy="188.2" r="22.8" /></clipPath>
                  <clipPath id="g3c177"><circle cx="106.8" cy="178.4" r="24.3" /></clipPath>
                </defs>
                <g data-dish="main0">
                  <circle cx="150.0" cy="112.1" r="66.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d172b7)" />
                  <circle cx="150.0" cy="106.2" r="66.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                  <path d="M95.9 78.4A61.4 61.4 0 0 1 204.1 78.4" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="3.3" strokeLinecap="round" />
                  <g>
                    <image href="/scooch/tacos-dark.webp" x="68.8" y="20.7" width="162.4" height="162.4" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c173)" />
                    <circle cx="150.0" cy="106.2" r="54.1" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                  </g>
                </g>
                <g data-person="priya" data-status="going" aria-label="Priya, going.">
                  <circle cx="187.5" cy="36.9" r="24.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d172b3)" />
                  <circle cx="187.5" cy="34.5" r="25.3" fill="var(--g-ring,#f5eee2)" />
                  <circle cx="187.5" cy="34.5" r="23.5" fill="var(--g-t-crema,#f2ebdf)" />
                  <text x="187.5" y="40.3" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.0" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
                </g>
                <g data-person="maya" data-status="going" aria-label="Maya, going.">
                  <circle cx="238.0" cy="97.6" r="24.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d172b3)" />
                  <circle cx="238.0" cy="95.2" r="25.4" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c174)"><image href="/scooch/a-maya.webp" x="213.4" y="72.1" width="49.2" height="49.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d172tone)" transform="rotate(-3.0 238.0 95.2)" /></g>
                </g>
                <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                  <circle cx="68.8" cy="100.3" r="23.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d172b3)" />
                  <circle cx="68.8" cy="98.0" r="24.3" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c175)"><image href="/scooch/a-matt.webp" x="45.3" y="75.9" width="47.1" height="47.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d172tone)" transform="rotate(2.8 68.8 98.0)" /></g>
                </g>
                <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                  <circle cx="203.7" cy="190.5" r="23.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d172b3)" />
                  <circle cx="203.7" cy="188.2" r="24.5" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c176)"><image href="/scooch/a-krit.webp" x="180.0" y="165.9" width="47.4" height="47.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d172tone)" transform="rotate(2.0 203.7 188.2)" /></g>
                </g>
                <g data-person="dani" data-status="going" aria-label="You, host, going.">
                  <circle cx="106.8" cy="180.8" r="25.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d172b3)" />
                  <circle cx="106.8" cy="178.4" r="26.1" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c177)"><image href="/scooch/a-dani.webp" x="81.5" y="154.6" width="50.5" height="50.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d172tone)" transform="rotate(-4.3 106.8 178.4)" /></g>
                </g>
              </svg></div>
            <span className="cr-row" style={{gap: "8px",width: "100%"} as CSSProperties}>
              <span className="cr-t-sub-em cr-grow">5 at the table</span>
              <span className="cr-t-foot">Jonah can't go</span>
              <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
            </span>
          </a>
        </div>
        {shared.PartCrCardDirections2}
      </div>
    </div>
    <div className="sc__sheet sc__sheet--large"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/HostVote" data-go="HostVote" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Pick the place</span>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealDecided" data-go="MealDecided" aria-label="Done" style={{background: "var(--ink)",color: "var(--on-ink)"} as CSSProperties}><i className="ph-bold ph-check " aria-hidden="true" /></a>
        </div>
        <div className="cr-col" style={{gap: "10px",padding: "0 4px"} as CSSProperties}>
          <div style={{display: "flex",alignItems: "center",gap: "8px",height: "40px",padding: "0 10px",borderRadius: "999px",background: "var(--fill-2)"} as CSSProperties}>
            <i className="ph ph-magnifying-glass cr-ico--sm" aria-hidden="true" style={{color: "var(--label-2)"} as CSSProperties} />
            <span className="cr-grow" style={{color: "var(--label)",fontSize: "17px"} as CSSProperties}>sushi</span>
            <i className="ph-fill ph-x-circle cr-ico--sm" aria-hidden="true" style={{color: "var(--label-3)"} as CSSProperties} />
          </div>
          <div className="cr-row" style={{gap: "12px",padding: "8px 4px",background: "var(--fill-2)",borderRadius: "14px"} as CSSProperties}>
            <div className="cr-photo " style={{width: "48px",height: "48px",aspectRatio: "1",borderRadius: "12px",flex: "none"} as CSSProperties}><img src="/scooch/r-kazunori.webp" alt="Hand roll held over a dish of soy" /></div>
            <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="cr-t-sub-em cr-ellipsis">KazuNori</span><span className="cr-t-foot cr-ellipsis">Hand rolls</span></span>
            <span className="mx-walk" role="text" aria-label="6 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />6 min</span>
            <i className="ph-fill ph-check-circle cr-ico" aria-hidden="true" />
          </div>
          {shared.PartMxAllergyShellfishAllergy3}
          <div className="sec-h" style={{padding: "6px 4px 0"} as CSSProperties}><b>More places</b></div>
          <div className="cr-row" style={{gap: "12px",padding: "8px 4px"} as CSSProperties}>
            <div className="cr-photo " style={{width: "48px",height: "48px",aspectRatio: "1",borderRadius: "12px",flex: "none"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
            <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="cr-t-sub-em cr-ellipsis">Birria-Landia</span><span className="cr-t-foot cr-ellipsis">Your #2</span></span>
            <span className="mx-walk" role="text" aria-label="13 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />13 min</span>
          </div>
          <div className="cr-row" style={{gap: "12px",padding: "8px 4px"} as CSSProperties}>
            <div className="cr-photo " style={{width: "48px",height: "48px",aspectRatio: "1",borderRadius: "12px",flex: "none"} as CSSProperties}><img src="/scooch/r-diana.webp" alt="Taqueria Diana storefront on 2nd Ave" /></div>
            <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="cr-t-sub-em cr-ellipsis">Taqueria Diana</span><span className="cr-t-foot cr-ellipsis">Krittika ranks it top 5</span></span>
            <span className="mx-walk" role="text" aria-label="13 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />13 min</span>
          </div>
          <div className="cr-row" style={{gap: "12px",padding: "8px 4px"} as CSSProperties}>
            <div className="cr-photo " style={{width: "48px",height: "48px",aspectRatio: "1",borderRadius: "12px",flex: "none"} as CSSProperties}><img src="/scooch/r-7thst.webp" alt="7th Street Burger sign" /></div>
            <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="cr-t-sub-em cr-ellipsis">7th Street Burger</span><span className="cr-t-foot cr-ellipsis">Burgers</span></span>
            <span className="mx-walk" role="text" aria-label="17 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />17 min</span>
          </div>
        </div>
      </div></div>
  </div>),

  HostGuestLimit: (<div className="sc sc--stacked mx pb" data-theme="light">
    <div className="sc__stack" style={{background: "var(--mt-bg, var(--bg-grouped))"} as CSSProperties}>
      <i className="mtk mtk--birria" aria-hidden="true" hidden />
      {shared.PartCrNav}
      <div className="sc__scroll" style={{paddingTop: "104px",gap: "14px"} as CSSProperties}>
        <div className="cr-col">
          <span className="cr-wordmark" style={{fontSize: "30px",color: "var(--label)",textShadow: "none"} as CSSProperties}>Friday birria</span>
          <span className="cr-t-foot">Fri 7:30 PM</span>
        </div>
        {shared.PartCrCardTheGroup2}
        <div className="cr-row">
          <a className="cr-btn cr-grow" href="/scooch/Directions" data-go="Directions"><i className="ph ph-navigation-arrow cr-ico--sm" aria-hidden="true" />Directions</a>
          <button className="cr-btn cr-grow"><i className="ph ph-calendar-plus cr-ico--sm" aria-hidden="true" />Calendar</button>
          <a className="cr-btn cr-btn--primary cr-grow" href="/scooch/ShareSheet" data-go="ShareSheet"><i className="ph-bold ph-export cr-ico--sm" aria-hidden="true" />Share</a>
        </div>
        <div className="cr-card" style={{padding: "12px 14px",display: "flex",flexDirection: "column",gap: "10px"} as CSSProperties}>
          {shared.PartCrRowMayaSee}
          <a className="cr-col bn-link" href="/scooch/Guests" data-go="Guests">
            <div className="bn " role="img" aria-label="5 at the table: you, Krittika, Matthew, Maya and Priya. Jonah can't go. Opens guests" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 300.0 223.0" width="300.0" height="223.0" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
                <defs>
                  <filter id="g3d208b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                  <filter id="g3d208b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                  <filter id="g3d208b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                  <filter id="g3d208b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                  <filter id="g3d208b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                  <filter id="g3d208b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                  <filter id="g3d208b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                  <filter id="g3d208b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                  <filter id="g3d208mute"><feColorMatrix type="saturate" values=".1" /></filter>
                  <filter id="g3d208tone"><feColorMatrix type="saturate" values=".92" /></filter>
                  <filter id="g3d208eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                  <clipPath id="g3c209"><circle cx="150.0" cy="106.2" r="54.1" /></clipPath>
                  <clipPath id="g3c210"><circle cx="238.0" cy="95.2" r="23.7" /></clipPath>
                  <clipPath id="g3c211"><circle cx="68.8" cy="98.0" r="22.6" /></clipPath>
                  <clipPath id="g3c212"><circle cx="203.7" cy="188.2" r="22.8" /></clipPath>
                  <clipPath id="g3c213"><circle cx="106.8" cy="178.4" r="24.3" /></clipPath>
                </defs>
                <g data-dish="main0">
                  <circle cx="150.0" cy="112.1" r="66.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d208b7)" />
                  <circle cx="150.0" cy="106.2" r="66.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                  <path d="M95.9 78.4A61.4 61.4 0 0 1 204.1 78.4" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="3.3" strokeLinecap="round" />
                  <g>
                    <image href="/scooch/tacos-dark.webp" x="68.8" y="20.7" width="162.4" height="162.4" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c209)" />
                    <circle cx="150.0" cy="106.2" r="54.1" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                  </g>
                </g>
                <g data-person="priya" data-status="going" aria-label="Priya, going.">
                  <circle cx="187.5" cy="36.9" r="24.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d208b3)" />
                  <circle cx="187.5" cy="34.5" r="25.3" fill="var(--g-ring,#f5eee2)" />
                  <circle cx="187.5" cy="34.5" r="23.5" fill="var(--g-t-crema,#f2ebdf)" />
                  <text x="187.5" y="40.3" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.0" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
                </g>
                <g data-person="maya" data-status="going" aria-label="Maya, going.">
                  <circle cx="238.0" cy="97.6" r="24.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d208b3)" />
                  <circle cx="238.0" cy="95.2" r="25.4" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c210)"><image href="/scooch/a-maya.webp" x="213.4" y="72.1" width="49.2" height="49.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d208tone)" transform="rotate(-3.0 238.0 95.2)" /></g>
                </g>
                <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                  <circle cx="68.8" cy="100.3" r="23.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d208b3)" />
                  <circle cx="68.8" cy="98.0" r="24.3" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c211)"><image href="/scooch/a-matt.webp" x="45.3" y="75.9" width="47.1" height="47.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d208tone)" transform="rotate(2.8 68.8 98.0)" /></g>
                </g>
                <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                  <circle cx="203.7" cy="190.5" r="23.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d208b3)" />
                  <circle cx="203.7" cy="188.2" r="24.5" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c212)"><image href="/scooch/a-krit.webp" x="180.0" y="165.9" width="47.4" height="47.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d208tone)" transform="rotate(2.0 203.7 188.2)" /></g>
                </g>
                <g data-person="dani" data-status="going" aria-label="You, host, going.">
                  <circle cx="106.8" cy="180.8" r="25.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d208b3)" />
                  <circle cx="106.8" cy="178.4" r="26.1" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c213)"><image href="/scooch/a-dani.webp" x="81.5" y="154.6" width="50.5" height="50.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d208tone)" transform="rotate(-4.3 106.8 178.4)" /></g>
                </g>
              </svg></div>
            <span className="cr-row" style={{gap: "8px",width: "100%"} as CSSProperties}>
              <span className="cr-t-sub-em cr-grow">5 at the table</span>
              <span className="cr-t-foot">Jonah can't go</span>
              <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
            </span>
          </a>
        </div>
        {shared.PartCrCardDirections2}
      </div>
    </div>
    <div className="sc__sheet f2-medium"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/HostMenu" data-go="HostMenu" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Guest limit</span>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealDecided" data-go="MealDecided" aria-label="Done" style={{background: "var(--ink)",color: "var(--on-ink)"} as CSSProperties}><i className="ph-bold ph-check " aria-hidden="true" /></a>
        </div>
        <div className="cr-col" style={{gap: "14px",padding: "0 4px 12px"} as CSSProperties}>
          <div className="cr-list">
            <div className="cr-row-item">
              <span className="cr-col cr-grow"><span>Seats</span><span className="cr-t-foot">Including you</span></span>
              <div className="cr-row" style={{gap: "0",background: "var(--fill-2)",borderRadius: "999px"} as CSSProperties}>
                <button className="cr-icon-btn" aria-label="Fewer seats"><i className="ph-bold ph-minus cr-ico--sm" aria-hidden="true" /></button>
                <span style={{width: "28px",textAlign: "center",fontWeight: "600",fontVariantNumeric: "tabular-nums"} as CSSProperties}>6</span>
                <button className="cr-icon-btn" aria-label="More seats"><i className="ph-bold ph-plus cr-ico--sm" aria-hidden="true" /></button>
              </div>
            </div>
            <div className="cr-row-item">
              <span className="cr-col cr-grow"><span>Let friends ask to join</span><span className="cr-t-foot">Sihan's ask is waiting in Guests</span></span>
              <button className="cr-switch" role="switch" aria-checked="true" aria-label="Let friends ask to join" />
            </div>
          </div>
          <div className="cr-row" style={{gap: "10px",padding: "0 4px"} as CSSProperties}>
            <span className="cr-pile">
              <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
              <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
              <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
              <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
              <span className="cr-avatar cr-avatar--md" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties} aria-hidden="true">PS</span>
            </span>
            <span className="cr-t-foot cr-grow">1 seat open</span>
          </div>
        </div>
      </div></div>
  </div>),

  HostInviting: (<div className="sc sc--plain mx pb" data-theme="light">
    <i className="mtk mtk--birria" aria-hidden="true" hidden />
    {shared.PartCrNav11}
    <div className="sc__scroll ct" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      <div className="ct-hero">
        <span className="cr-badge" style={{alignSelf: "flex-start",background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Inviting</span>
        <div className="ct-card__title">Friday birria</div>
        <div className="ct-card__meta" style={{fontSize: "15px",color: "var(--label)"} as CSSProperties}>
          <span><i className="ph ph-calendar-blank cr-ico--sm" aria-hidden="true" />Fri Dec 12, 7:30 PM</span>
          <span><i className="ph ph-map-pin cr-ico--sm" aria-hidden="true" />Near Washington Sq</span>
        </div>
        <div style={{display: "flex",justifyContent: "center",marginTop: "6px"} as CSSProperties}><div className="gx-heroslot"><div className="bn bn--xl" role="group" aria-label="At the table: you, Krittika, Matthew and Maya going. Jonah and Priya invited. One seat open" data-t3="hero"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 340.0 216.7" width="340.0" height="216.7" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
                <defs>
                  <filter id="g3d699b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                  <filter id="g3d699b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                  <filter id="g3d699b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                  <filter id="g3d699b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                  <filter id="g3d699b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                  <filter id="g3d699b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                  <filter id="g3d699b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                  <filter id="g3d699b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                  <filter id="g3d699mute"><feColorMatrix type="saturate" values=".1" /></filter>
                  <filter id="g3d699tone"><feColorMatrix type="saturate" values=".92" /></filter>
                  <filter id="g3d699eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                  <clipPath id="g3c700"><circle cx="170.0" cy="100.7" r="37.3" /></clipPath>
                  <clipPath id="g3c701"><circle cx="140.7" cy="37.1" r="24.1" /></clipPath>
                  <clipPath id="g3c702"><circle cx="240.8" cy="93.1" r="26.8" /></clipPath>
                  <clipPath id="g3c703"><circle cx="98.5" cy="94.3" r="25.6" /></clipPath>
                  <clipPath id="g3c704"><circle cx="224.5" cy="158.5" r="25.6" /></clipPath>
                  <clipPath id="g3c705"><circle cx="129.6" cy="163.5" r="27.5" /></clipPath>
                </defs>
                <a href="/scooch/Crew" data-go="Crew" aria-label="Open the crew"><g data-dish="empty0">
                    <circle cx="170.0" cy="105.4" r="51.7" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d699b6)" />
                    <circle cx="170.0" cy="100.7" r="51.7" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                    <path d="M127.6 79.0A48.1 48.1 0 0 1 212.4 79.0" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="2.6" strokeLinecap="round" />
                    <circle cx="170.0" cy="100.7" r="37.3" fill="var(--g-well,#f4efe8)" />
                    <g clipPath="url(#g3c700)"><circle cx="170.0" cy="97.0" r="38.8" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="6.0" filter="url(#g3d699b3)" /></g>
                    <circle cx="170.0" cy="100.7" r="37.3" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                    <path d="M165.4 97.5V112.3M162.8 89.2V95.4Q162.8 97.5 165.4 97.5Q167.9 97.5 167.9 95.4V89.2M165.4 89.2V96.1M174.6 112.3V101.2M174.6 101.2V89.2Q177.9 92.0 177.4 100.3L174.6 101.2" fill="none" stroke="var(--g-etch,rgba(60,45,30,.17))" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" data-etch="1" />
                  </g></a>
                <a href="/scooch/PersonCardJonah" data-go="PersonCardJonah" aria-label="Jonah, invited, no answer yet."><g data-person="jonah" data-status="invited" aria-label="Jonah, invited, no answer yet.">
                    <circle className="hit" cx="140.7" cy="37.1" r="28.1" fill="transparent" />
                    <g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d699mute)">
                        <circle cx="140.7" cy="39.5" r="25.0" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d699b3)" />
                        <circle cx="140.7" cy="37.1" r="25.9" fill="var(--g-ring,#f5eee2)" />
                        <g clipPath="url(#g3c701)"><image href="/scooch/a-jonah.webp" x="115.6" y="13.5" width="50.1" height="50.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d699tone)" transform="rotate(2.6 140.7 37.1)" /></g>
                      </g></g>
                  </g></a>
                <a href="/scooch/PersonCardPriya" data-go="PersonCardPriya" aria-label="Priya, invited, no answer yet."><g data-person="priya" data-status="invited" aria-label="Priya, invited, no answer yet.">
                    <circle className="hit" cx="200.1" cy="44.4" r="28.5" fill="transparent" />
                    <g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d699mute)">
                        <circle cx="200.1" cy="46.8" r="25.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d699b3)" />
                        <circle cx="200.1" cy="44.4" r="26.3" fill="var(--g-ring,#f5eee2)" />
                        <circle cx="200.1" cy="44.4" r="24.5" fill="var(--g-t-crema,#f2ebdf)" />
                        <text x="200.1" y="50.4" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.7" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
                      </g></g>
                  </g></a>
                <a href="/scooch/PersonCard" data-go="PersonCard" aria-label="Maya, going."><g data-person="maya" data-status="going" aria-label="Maya, going.">
                    <circle className="hit" cx="240.8" cy="93.1" r="30.8" fill="transparent" />
                    <circle cx="240.8" cy="95.8" r="27.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d699b3)" />
                    <circle cx="240.8" cy="93.1" r="28.8" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c702)"><image href="/scooch/a-maya.webp" x="213.0" y="66.9" width="55.7" height="55.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d699tone)" transform="rotate(-3.0 240.8 93.1)" /></g>
                  </g></a>
                <a href="/scooch/Crew" data-go="Crew" aria-label="Matthew, going."><g data-person="matt" data-status="going" aria-label="Matthew, going.">
                    <circle className="hit" cx="98.5" cy="94.3" r="29.6" fill="transparent" />
                    <circle cx="98.5" cy="96.9" r="26.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d699b3)" />
                    <circle cx="98.5" cy="94.3" r="27.5" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c703)"><image href="/scooch/a-matt.webp" x="72.0" y="69.3" width="53.2" height="53.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d699tone)" transform="rotate(2.8 98.5 94.3)" /></g>
                  </g></a>
                <a href="/scooch/PassThePlate" data-go="PassThePlate" aria-label="Krittika, going."><g data-person="krit" data-status="going" aria-label="Krittika, going.">
                    <circle className="hit" cx="224.5" cy="158.5" r="29.6" fill="transparent" />
                    <circle cx="224.5" cy="161.0" r="26.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d699b3)" />
                    <circle cx="224.5" cy="158.5" r="27.5" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c704)"><image href="/scooch/a-krit.webp" x="197.9" y="133.4" width="53.2" height="53.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d699tone)" transform="rotate(2.0 224.5 158.5)" /></g>
                  </g></a>
                {shared.PartGOpenSpot}
                <a href="/scooch/PersonCardYou" data-go="PersonCardYou" aria-label="You, host, going."><g data-person="dani" data-status="going" aria-label="You, host, going.">
                    <circle className="hit" cx="129.6" cy="163.5" r="31.5" fill="transparent" />
                    <circle cx="129.6" cy="166.2" r="28.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d699b4)" />
                    <circle cx="129.6" cy="163.5" r="29.5" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c705)"><image href="/scooch/a-dani.webp" x="101.0" y="136.6" width="57.1" height="57.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d699tone)" transform="rotate(-4.3 129.6 163.5)" /></g>
                  </g></a>
              </svg></div></div></div>
      </div>
      <span className="s2-wait">
        <span className="cr-col f2-status cr-grow" style={{gap: "1px"} as CSSProperties}><span className="cr-t-sub-em">Waiting on Jonah and Priya</span><span className="cr-t-foot">Vote opens Thu 7 PM</span></span>
        <a className="cr-btn cr-press cr-glass s2-nbtn" href="/scooch/HostRemind" data-go="HostRemind"><i className="ph ph-hand-waving cr-ico--sm" aria-hidden="true" />Nudge</a>
      </span>
      {shared.PartCrCardInThe2}
      <a className="cr-row" href="/scooch/Guests" data-go="Guests" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Maya</b>{" i'm in, saving room for the consomé"}</span>
          <span className="cr-t-cap">12 min</span>
        </span>
      </a>
      <a className="cr-btn cr-press cr-btn--lg" href="/scooch/VoteShuffle" data-go="VoteShuffle" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Open vote now</a>
    </div>
  </div>),

  HostInvitingLive: (<div className="sc sc--plain mx pb" data-theme="light">
    <i className="mtk mtk--birria" aria-hidden="true" hidden />
    {shared.PartCrNav11}
    <div className="sc__scroll ct" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      <div className="ct-hero">
        <span className="cr-badge" style={{alignSelf: "flex-start",background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Inviting</span>
        <div className="ct-card__title">Friday birria</div>
        <div className="ct-card__meta" style={{fontSize: "15px",color: "var(--label)"} as CSSProperties}>
          <span><i className="ph ph-calendar-blank cr-ico--sm" aria-hidden="true" />Fri Dec 12, 7:30 PM</span>
          <span><i className="ph ph-map-pin cr-ico--sm" aria-hidden="true" />Near Washington Sq</span>
        </div>
        <a href="/scooch/Guests" data-go="Guests" style={{display: "flex",justifyContent: "center",marginTop: "6px"} as CSSProperties}><div className="bn bn--xl" role="img" aria-label="At the table: you, Krittika, Matthew and Maya going. Jonah and Priya invited. One seat open" data-t3="hero"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 340.0 216.7" width="340.0" height="216.7" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
              <defs>
                <filter id="g3d706b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d706b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d706b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d706b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d706b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d706b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d706b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d706b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d706mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d706tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d706eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c707"><circle cx="170.0" cy="100.7" r="37.3" /></clipPath>
                <clipPath id="g3c708"><circle cx="140.7" cy="37.1" r="24.1" /></clipPath>
                <clipPath id="g3c709"><circle cx="240.8" cy="93.1" r="27.2" /></clipPath>
                <clipPath id="g3c710"><circle cx="98.5" cy="94.3" r="25.6" /></clipPath>
                <clipPath id="g3c711"><circle cx="224.5" cy="158.5" r="25.6" /></clipPath>
                <clipPath id="g3c712"><circle cx="129.6" cy="163.5" r="27.5" /></clipPath>
              </defs>
              <g data-dish="empty0">
                <circle cx="170.0" cy="105.4" r="51.7" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d706b6)" />
                <circle cx="170.0" cy="100.7" r="51.7" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M127.6 79.0A48.1 48.1 0 0 1 212.4 79.0" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="2.6" strokeLinecap="round" />
                <circle cx="170.0" cy="100.7" r="37.3" fill="var(--g-well,#f4efe8)" />
                <g clipPath="url(#g3c707)"><circle cx="170.0" cy="97.0" r="38.8" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="6.0" filter="url(#g3d706b3)" /></g>
                <circle cx="170.0" cy="100.7" r="37.3" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M165.4 97.5V112.3M162.8 89.2V95.4Q162.8 97.5 165.4 97.5Q167.9 97.5 167.9 95.4V89.2M165.4 89.2V96.1M174.6 112.3V101.2M174.6 101.2V89.2Q177.9 92.0 177.4 100.3L174.6 101.2" fill="none" stroke="var(--g-etch,rgba(60,45,30,.17))" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" data-etch="1" />
              </g>
              <g data-person="jonah" data-status="invited" aria-label="Jonah, invited, no answer yet.">
                <circle className="hit" cx="140.7" cy="37.1" r="28.1" fill="transparent" />
                <g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d706mute)">
                    <circle cx="140.7" cy="39.5" r="25.0" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d706b3)" />
                    <circle cx="140.7" cy="37.1" r="25.9" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c708)"><image href="/scooch/a-jonah.webp" x="115.6" y="13.5" width="50.1" height="50.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d706tone)" transform="rotate(2.6 140.7 37.1)" /></g>
                  </g></g>
              </g>
              <g data-person="priya" data-status="invited" aria-label="Priya, invited, no answer yet.">
                <circle className="hit" cx="200.1" cy="44.4" r="28.5" fill="transparent" />
                <g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d706mute)">
                    <circle cx="200.1" cy="46.8" r="25.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d706b3)" />
                    <circle cx="200.1" cy="44.4" r="26.3" fill="var(--g-ring,#f5eee2)" />
                    <circle cx="200.1" cy="44.4" r="24.5" fill="var(--g-t-crema,#f2ebdf)" />
                    <text x="200.1" y="50.4" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.7" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
                  </g></g>
              </g>
              <g data-person="maya" data-status="going" aria-label="Maya, going.">
                <circle className="hit" cx="240.8" cy="93.1" r="31.2" fill="transparent" />
                <g opacity="0.92">
                  <circle cx="240.8" cy="95.8" r="28.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d706b4)" />
                  <circle cx="240.8" cy="93.1" r="29.2" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c709)"><image href="/scooch/a-maya.webp" x="212.5" y="66.4" width="56.6" height="56.6" preserveAspectRatio="xMidYMid slice" filter="url(#g3d706tone)" transform="rotate(4.0 240.8 93.1)" /></g>
                </g>
              </g>
              <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                <circle className="hit" cx="98.5" cy="94.3" r="29.6" fill="transparent" />
                <circle cx="98.5" cy="96.9" r="26.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d706b3)" />
                <circle cx="98.5" cy="94.3" r="27.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c710)"><image href="/scooch/a-matt.webp" x="72.0" y="69.3" width="53.2" height="53.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d706tone)" transform="rotate(2.8 98.5 94.3)" /></g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                <circle className="hit" cx="224.5" cy="158.5" r="29.6" fill="transparent" />
                <circle cx="224.5" cy="161.0" r="26.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d706b3)" />
                <circle cx="224.5" cy="158.5" r="27.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c711)"><image href="/scooch/a-krit.webp" x="197.9" y="133.4" width="53.2" height="53.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d706tone)" transform="rotate(2.0 224.5 158.5)" /></g>
              </g>
              {shared.PartGOpenSpot}
              <g data-person="dani" data-status="going" aria-label="You, host, going.">
                <circle className="hit" cx="129.6" cy="163.5" r="31.5" fill="transparent" />
                <circle cx="129.6" cy="166.2" r="28.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d706b4)" />
                <circle cx="129.6" cy="163.5" r="29.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c712)"><image href="/scooch/a-dani.webp" x="101.0" y="136.6" width="57.1" height="57.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d706tone)" transform="rotate(-4.3 129.6 163.5)" /></g>
              </g>
            </svg></div></a>
      </div>
      <span className="cr-col f2-status" style={{gap: "1px"} as CSSProperties}><span className="cr-t-sub-em">Waiting on Jonah and Priya</span><span className="cr-t-foot">Vote opens Thu 7 PM</span></span>
      {shared.PartCrCardInThe2}
      <a className="cr-row mx-arrive" href="/scooch/HostInviting" data-go="HostInviting" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Maya</b>{" i'm in, saving room for the consomé"}</span>
          <span className="cr-t-cap">Just now</span>
        </span>
      </a>
      <a className="cr-btn cr-press cr-btn--lg" href="/scooch/VoteShuffle" data-go="VoteShuffle" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Open vote now</a>
    </div>
  </div>),

  HostMenu: (<div className="sc sc--plain mx pb" data-theme="light">
    <i className="mtk mtk--birria" aria-hidden="true" hidden />
    {shared.PartCrNav}
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "14px"} as CSSProperties}>
      <div className="cr-col">
        <span className="cr-wordmark" style={{fontSize: "30px",color: "var(--label)",textShadow: "none"} as CSSProperties}>Friday birria</span>
        <span className="cr-t-foot">Fri 7:30 PM</span>
      </div>
      {shared.PartCrCardTheGroup2}
      <div className="cr-row">
        <a className="cr-btn cr-grow" href="/scooch/Directions" data-go="Directions"><i className="ph ph-navigation-arrow cr-ico--sm" aria-hidden="true" />Directions</a>
        <button className="cr-btn cr-grow"><i className="ph ph-calendar-plus cr-ico--sm" aria-hidden="true" />Calendar</button>
        <a className="cr-btn cr-btn--primary cr-grow" href="/scooch/ShareSheet" data-go="ShareSheet"><i className="ph-bold ph-export cr-ico--sm" aria-hidden="true" />Share</a>
      </div>
      <div className="cr-card" style={{padding: "12px 14px",display: "flex",flexDirection: "column",gap: "10px"} as CSSProperties}>
        {shared.PartCrRowMayaSee}
        <a className="cr-col bn-link" href="/scooch/Guests" data-go="Guests">
          <div className="bn " role="img" aria-label="5 at the table: you, Krittika, Matthew, Maya and Priya. Jonah can't go. Opens guests" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 300.0 223.0" width="300.0" height="223.0" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
              <defs>
                <filter id="g3d190b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d190b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d190b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d190b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d190b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d190b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d190b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d190b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d190mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d190tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d190eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c191"><circle cx="150.0" cy="106.2" r="54.1" /></clipPath>
                <clipPath id="g3c192"><circle cx="238.0" cy="95.2" r="23.7" /></clipPath>
                <clipPath id="g3c193"><circle cx="68.8" cy="98.0" r="22.6" /></clipPath>
                <clipPath id="g3c194"><circle cx="203.7" cy="188.2" r="22.8" /></clipPath>
                <clipPath id="g3c195"><circle cx="106.8" cy="178.4" r="24.3" /></clipPath>
              </defs>
              <g data-dish="main0">
                <circle cx="150.0" cy="112.1" r="66.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d190b7)" />
                <circle cx="150.0" cy="106.2" r="66.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M95.9 78.4A61.4 61.4 0 0 1 204.1 78.4" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="3.3" strokeLinecap="round" />
                <g>
                  <image href="/scooch/tacos-dark.webp" x="68.8" y="20.7" width="162.4" height="162.4" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c191)" />
                  <circle cx="150.0" cy="106.2" r="54.1" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                </g>
              </g>
              <g data-person="priya" data-status="going" aria-label="Priya, going.">
                <circle cx="187.5" cy="36.9" r="24.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d190b3)" />
                <circle cx="187.5" cy="34.5" r="25.3" fill="var(--g-ring,#f5eee2)" />
                <circle cx="187.5" cy="34.5" r="23.5" fill="var(--g-t-crema,#f2ebdf)" />
                <text x="187.5" y="40.3" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.0" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
              </g>
              <g data-person="maya" data-status="going" aria-label="Maya, going.">
                <circle cx="238.0" cy="97.6" r="24.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d190b3)" />
                <circle cx="238.0" cy="95.2" r="25.4" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c192)"><image href="/scooch/a-maya.webp" x="213.4" y="72.1" width="49.2" height="49.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d190tone)" transform="rotate(-3.0 238.0 95.2)" /></g>
              </g>
              <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                <circle cx="68.8" cy="100.3" r="23.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d190b3)" />
                <circle cx="68.8" cy="98.0" r="24.3" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c193)"><image href="/scooch/a-matt.webp" x="45.3" y="75.9" width="47.1" height="47.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d190tone)" transform="rotate(2.8 68.8 98.0)" /></g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                <circle cx="203.7" cy="190.5" r="23.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d190b3)" />
                <circle cx="203.7" cy="188.2" r="24.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c194)"><image href="/scooch/a-krit.webp" x="180.0" y="165.9" width="47.4" height="47.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d190tone)" transform="rotate(2.0 203.7 188.2)" /></g>
              </g>
              <g data-person="dani" data-status="going" aria-label="You, host, going.">
                <circle cx="106.8" cy="180.8" r="25.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d190b3)" />
                <circle cx="106.8" cy="178.4" r="26.1" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c195)"><image href="/scooch/a-dani.webp" x="81.5" y="154.6" width="50.5" height="50.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d190tone)" transform="rotate(-4.3 106.8 178.4)" /></g>
              </g>
            </svg></div>
          <span className="cr-row" style={{gap: "8px",width: "100%"} as CSSProperties}>
            <span className="cr-t-sub-em cr-grow">5 at the table</span>
            <span className="cr-t-foot">Jonah can't go</span>
            <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
          </span>
        </a>
      </div>
      {shared.PartCrCardDirections2}
    </div>
    <div style={{position: "absolute",top: "98px",right: "16px",zIndex: "32",transformOrigin: "top right"} as CSSProperties}><div className="cr-menu cr-glass" role="menu" aria-label="Meal options">
        <a role="menuitem" href="/scooch/EditMeal" data-go="EditMeal" className="" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}><span className="cr-grow" style={{paddingLeft: "0"} as CSSProperties}>Edit meal</span><i className="ph ph-pencil-simple cr-ico" aria-hidden="true" /></a>
        <a role="menuitem" href="/scooch/Guests" data-go="Guests" className="" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}><span className="cr-grow" style={{paddingLeft: "0"} as CSSProperties}>Guests</span><i className="ph ph-users cr-ico" aria-hidden="true" /></a>
        <a role="menuitem" href="/scooch/EditMealReset" data-go="EditMealReset" className="" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}>
          <span className="cr-grow" style={{paddingLeft: "0"} as CSSProperties}>Reschedule</span>
          <i className="ph ph-calendar-blank cr-ico" aria-hidden="true" />
        </a>
        <a role="menuitem" href="/scooch/HandPick" data-go="HandPick" className="" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}>
          <span className="cr-grow" style={{paddingLeft: "0"} as CSSProperties}>Pick the place myself</span>
          <i className="ph ph-hand-pointing cr-ico" aria-hidden="true" />
        </a>
        <a role="menuitem" href="/scooch/MealWrapping" data-go="MealWrapping" className="" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}><span className="cr-grow" style={{paddingLeft: "0"} as CSSProperties}>Wrap up</span><i className="ph ph-flag-checkered cr-ico" aria-hidden="true" /></a>
        <hr />
        <a role="menuitem" href="/scooch/HostRemind" data-go="HostRemind" className="" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}>
          <span className="cr-grow" style={{paddingLeft: "0"} as CSSProperties}>Remind who hasn't answered</span>
          <i className="ph ph-bell-ringing cr-ico" aria-hidden="true" />
        </a>
        <a role="menuitem" href="/scooch/HostGuestLimit" data-go="HostGuestLimit" className="" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}><span className="cr-grow" style={{paddingLeft: "0"} as CSSProperties}>Set a guest limit</span><i className="ph ph-users cr-ico" aria-hidden="true" /></a>
        <a role="menuitem" href="/scooch/HostUpdate" data-go="HostUpdate" className="" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}>
          <span className="cr-grow" style={{paddingLeft: "0"} as CSSProperties}>Send an update</span>
          <i className="ph ph-megaphone-simple cr-ico" aria-hidden="true" />
        </a>
        <a role="menuitem" href="/scooch/MealMuted" data-go="MealMuted" className="" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}>
          <span className="cr-grow" style={{paddingLeft: "0"} as CSSProperties}>Mute this meal</span>
          <i className="ph ph-bell-slash cr-ico" aria-hidden="true" />
        </a>
        <hr />
        <a role="menuitem" href="/scooch/CancelAlert" data-go="CancelAlert" className="is-danger" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}><span className="cr-grow" style={{paddingLeft: "0"} as CSSProperties}>Cancel meal</span><i className="ph ph-x-circle cr-ico" aria-hidden="true" /></a>
      </div></div>
  </div>),

  HostNext: (<div className="sc sc--plain mx ct pb" data-theme="light">
    <i className="mtk mtk--tacos" aria-hidden="true" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Meals" data-go="Meals" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis" />
      <span className="cr-nav__group cr-glass">
        <a className="cr-icon-btn" href="/scooch/Invite" data-go="Invite" aria-label="Invite more"><i className="ph ph-user-plus cr-ico" aria-hidden="true" /></a>
        <a className="cr-icon-btn" href="/scooch/ShareSheet" data-go="ShareSheet" aria-label="Share"><i className="ph ph-export cr-ico" aria-hidden="true" /></a>
        <a className="cr-icon-btn" href="/scooch/EditAfterSend" data-go="EditAfterSend" aria-label="Edit meal"><i className="ph ph-pencil-simple cr-ico" aria-hidden="true" /></a>
        <a className="cr-icon-btn" href="/scooch/HostMenu" data-go="HostMenu" aria-label="Meal options"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></a>
      </span>
    </div>
    <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      {shared.PartCtHeroInvitingFridayDinner}
      <div className="cr-row" style={{alignItems: "flex-start",gap: "10px",margin: "-4px 0 0"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Maya</b>{" taqueria diana or bust"}</span>
          <span className="cr-t-cap">Just now</span>
        </span>
      </div>
      {shared.PartCrCardInThe4}
      <a className="cr-btn cr-press cr-btn--lg" href="/scooch/VoteOpenDinner" data-go="VoteOpenDinner" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Open vote now</a>
    </div>
  </div>),

  HostNudged: (<div className="sc sc--plain mx pb" data-theme="light">
    <i className="mtk mtk--birria" aria-hidden="true" hidden />
    {shared.PartCrNav11}
    <div className="sc__scroll ct" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      <div className="ct-hero">
        <span className="cr-badge" style={{alignSelf: "flex-start",background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Inviting</span>
        <div className="ct-card__title">Friday birria</div>
        <div className="ct-card__meta" style={{fontSize: "15px",color: "var(--label)"} as CSSProperties}>
          <span><i className="ph ph-calendar-blank cr-ico--sm" aria-hidden="true" />Fri Dec 12, 7:30 PM</span>
          <span><i className="ph ph-map-pin cr-ico--sm" aria-hidden="true" />Near Washington Sq</span>
        </div>
        <a href="/scooch/Guests" data-go="Guests" style={{display: "flex",justifyContent: "center",marginTop: "6px"} as CSSProperties}><div className="bn bn--xl" role="img" aria-label="At the table: you, Krittika, Matthew and Maya going. Jonah and Priya invited. One seat open" data-t3="hero"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 340.0 216.7" width="340.0" height="216.7" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
              <defs>
                <filter id="g3d720b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d720b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d720b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d720b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d720b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d720b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d720b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d720b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d720mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d720tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d720eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c721"><circle cx="170.0" cy="100.7" r="37.3" /></clipPath>
                <clipPath id="g3c722"><circle cx="140.7" cy="37.1" r="24.1" /></clipPath>
                <clipPath id="g3c723"><circle cx="240.8" cy="93.1" r="26.8" /></clipPath>
                <clipPath id="g3c724"><circle cx="98.5" cy="94.3" r="25.6" /></clipPath>
                <clipPath id="g3c725"><circle cx="224.5" cy="158.5" r="25.6" /></clipPath>
                <clipPath id="g3c726"><circle cx="129.6" cy="163.5" r="27.5" /></clipPath>
              </defs>
              <g data-dish="empty0">
                <circle cx="170.0" cy="105.4" r="51.7" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d720b6)" />
                <circle cx="170.0" cy="100.7" r="51.7" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M127.6 79.0A48.1 48.1 0 0 1 212.4 79.0" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="2.6" strokeLinecap="round" />
                <circle cx="170.0" cy="100.7" r="37.3" fill="var(--g-well,#f4efe8)" />
                <g clipPath="url(#g3c721)"><circle cx="170.0" cy="97.0" r="38.8" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="6.0" filter="url(#g3d720b3)" /></g>
                <circle cx="170.0" cy="100.7" r="37.3" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M165.4 97.5V112.3M162.8 89.2V95.4Q162.8 97.5 165.4 97.5Q167.9 97.5 167.9 95.4V89.2M165.4 89.2V96.1M174.6 112.3V101.2M174.6 101.2V89.2Q177.9 92.0 177.4 100.3L174.6 101.2" fill="none" stroke="var(--g-etch,rgba(60,45,30,.17))" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" data-etch="1" />
              </g>
              <g data-person="jonah" data-status="invited" aria-label="Jonah, invited, no answer yet.">
                <circle className="hit" cx="140.7" cy="37.1" r="28.1" fill="transparent" />
                <g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d720mute)">
                    <circle cx="140.7" cy="39.5" r="25.0" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d720b3)" />
                    <circle cx="140.7" cy="37.1" r="25.9" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c722)"><image href="/scooch/a-jonah.webp" x="115.6" y="13.5" width="50.1" height="50.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d720tone)" transform="rotate(2.6 140.7 37.1)" /></g>
                  </g></g>
              </g>
              <g data-person="priya" data-status="invited" aria-label="Priya, invited, no answer yet.">
                <circle className="hit" cx="200.1" cy="44.4" r="28.5" fill="transparent" />
                <g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d720mute)">
                    <circle cx="200.1" cy="46.8" r="25.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d720b3)" />
                    <circle cx="200.1" cy="44.4" r="26.3" fill="var(--g-ring,#f5eee2)" />
                    <circle cx="200.1" cy="44.4" r="24.5" fill="var(--g-t-crema,#f2ebdf)" />
                    <text x="200.1" y="50.4" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.7" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
                  </g></g>
              </g>
              <g data-person="maya" data-status="going" aria-label="Maya, going.">
                <circle className="hit" cx="240.8" cy="93.1" r="30.8" fill="transparent" />
                <circle cx="240.8" cy="95.8" r="27.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d720b3)" />
                <circle cx="240.8" cy="93.1" r="28.8" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c723)"><image href="/scooch/a-maya.webp" x="213.0" y="66.9" width="55.7" height="55.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d720tone)" transform="rotate(-3.0 240.8 93.1)" /></g>
              </g>
              <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                <circle className="hit" cx="98.5" cy="94.3" r="29.6" fill="transparent" />
                <circle cx="98.5" cy="96.9" r="26.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d720b3)" />
                <circle cx="98.5" cy="94.3" r="27.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c724)"><image href="/scooch/a-matt.webp" x="72.0" y="69.3" width="53.2" height="53.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d720tone)" transform="rotate(2.8 98.5 94.3)" /></g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                <circle className="hit" cx="224.5" cy="158.5" r="29.6" fill="transparent" />
                <circle cx="224.5" cy="161.0" r="26.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d720b3)" />
                <circle cx="224.5" cy="158.5" r="27.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c725)"><image href="/scooch/a-krit.webp" x="197.9" y="133.4" width="53.2" height="53.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d720tone)" transform="rotate(2.0 224.5 158.5)" /></g>
              </g>
              {shared.PartGOpenSpot}
              <g data-person="dani" data-status="going" aria-label="You, host, going.">
                <circle className="hit" cx="129.6" cy="163.5" r="31.5" fill="transparent" />
                <circle cx="129.6" cy="166.2" r="28.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d720b4)" />
                <circle cx="129.6" cy="163.5" r="29.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c726)"><image href="/scooch/a-dani.webp" x="101.0" y="136.6" width="57.1" height="57.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d720tone)" transform="rotate(-4.3 129.6 163.5)" /></g>
              </g>
            </svg></div></a>
      </div>
      <span className="s2-wait"><span className="cr-col f2-status cr-grow" style={{gap: "1px"} as CSSProperties}><span className="cr-t-sub-em">Waiting on Jonah and Priya</span></span></span>
      {shared.PartCrCardInThe2}
      <a className="cr-row" href="/scooch/Guests" data-go="Guests" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Maya</b>{" i'm in, saving room for the consomé"}</span>
          <span className="cr-t-cap">12 min</span>
        </span>
      </a>
      <a className="cr-btn cr-press cr-btn--lg" href="/scooch/VoteShuffle" data-go="VoteShuffle" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Open vote now</a>
    </div>
    <div className="cr-toast cr-glass" role="status" style={{position: "absolute",left: "16px",right: "16px",bottom: "120px",zIndex: "40",display: "flex",alignItems: "center",gap: "10px",padding: "12px 16px",borderRadius: "22px"} as CSSProperties}>
      <i className="ph-fill ph-check-circle cr-ico" aria-hidden="true" />
      <span className="cr-t-sub-em">Nudged Jonah</span>
      <a href="/scooch/HostRemind" data-go="HostRemind">Undo</a>
    </div>
  </div>),

  HostRecap: (<div className="sc sc--plain mx pb" data-theme="light">
    <i className="mtk mtk--birria" aria-hidden="true" hidden />
    {shared.PartCrNav}
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "14px"} as CSSProperties}>
      <div className="cr-row">
        <span className="cr-col cr-grow"><span className="cr-t-title2">Friday birria</span><span className="cr-t-foot">Birria-Landia</span></span>
        <span className="cr-badge cr-badge--done">Done</span>
      </div>
      <div className="cr-card" style={{padding: "14px",display: "flex",flexDirection: "column",gap: "6px",alignItems: "center"} as CSSProperties}>
        <div className="bn bn--md" role="img" aria-label="You and Maya rank it number 2. Krittika would go back. Matthew hasn't ranked it." data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 240.0 179.8" width="240.0" height="179.8" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
            <defs>
              <filter id="g3d508b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
              <filter id="g3d508b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
              <filter id="g3d508b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
              <filter id="g3d508b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
              <filter id="g3d508b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
              <filter id="g3d508b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
              <filter id="g3d508b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
              <filter id="g3d508b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
              <filter id="g3d508mute"><feColorMatrix type="saturate" values=".1" /></filter>
              <filter id="g3d508tone"><feColorMatrix type="saturate" values=".92" /></filter>
              <filter id="g3d508eaten"><feColorMatrix type="saturate" values=".88" /></filter>
              <clipPath id="g3c509"><circle cx="93.5" cy="33.9" r="15.6" /></clipPath>
              <clipPath id="g3c510"><circle cx="121.0" cy="142.8" r="14.3" /></clipPath>
              <clipPath id="g3c511"><circle cx="120.0" cy="85.5" r="39.8" /></clipPath>
              <mask id="g3m512" maskUnits="userSpaceOnUse" x="71.4" y="37.0" width="97.2" height="97.2">
                <rect x="71.4" y="37.0" width="97.2" height="97.2" fill="#fff" />
                <circle cx="155.7" cy="70.1" r="8.1" fill="#000" />
                <circle cx="157.2" cy="80.3" r="9.2" fill="#000" />
                <circle cx="158.6" cy="90.6" r="8.1" fill="#000" />
              </mask>
              <clipPath id="g3c513"><circle cx="190.4" cy="76.8" r="18.9" /></clipPath>
              <clipPath id="g3c514"><circle cx="55.0" cy="79.0" r="18.1" /></clipPath>
              <clipPath id="g3c515"><circle cx="163.0" cy="151.2" r="18.2" /></clipPath>
              <clipPath id="g3c516"><circle cx="85.4" cy="143.3" r="19.4" /></clipPath>
            </defs>
            <g data-dish="side1">
              <circle cx="93.5" cy="35.6" r="19.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d508b2)" />
              <circle cx="93.5" cy="33.9" r="19.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              <path d="M77.9 25.9A17.7 17.7 0 0 1 109.0 25.9" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="1.0" strokeLinecap="round" />
              <g>
                <g clipPath="url(#g3c509)"><image href="/scooch/taco-lime.webp" x="68.5" y="-28.8" width="71.7" height="71.7" preserveAspectRatio="xMidYMid slice" transform="rotate(-14 93.5 33.9)" /></g>
                <circle cx="93.5" cy="33.9" r="15.6" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
              </g>
            </g>
            <g data-dish="side2">
              <circle cx="121.0" cy="144.4" r="17.4" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d508b2)" />
              <circle cx="121.0" cy="142.8" r="17.4" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              <path d="M106.8 135.5A16.2 16.2 0 0 1 135.3 135.5" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="0.9" strokeLinecap="round" />
              <g>
                <g clipPath="url(#g3c510)"><image href="/scooch/birria-dip.webp" x="88.2" y="106.5" width="60.0" height="60.0" preserveAspectRatio="xMidYMid slice" transform="rotate(18 121.0 142.8)" /></g>
                <circle cx="121.0" cy="142.8" r="14.3" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
              </g>
            </g>
            <g data-dish="main0">
              <circle cx="120.0" cy="89.9" r="48.6" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d508b5)" />
              <circle cx="120.0" cy="85.5" r="48.6" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              <path d="M80.2 65.1A45.2 45.2 0 0 1 159.8 65.1" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="2.4" strokeLinecap="round" />
              <g mask="url(#g3m512)">
                <g clipPath="url(#g3c511)"><g filter="url(#g3d508eaten)"><image href="/scooch/tacos-dark.webp" x="60.3" y="22.6" width="119.5" height="119.5" preserveAspectRatio="xMidYMid slice" /></g></g>
                <circle cx="120.0" cy="85.5" r="39.8" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
              </g>
            </g>
            <g data-person="priya" data-status="going" aria-label="Priya, going.">
              <circle cx="150.0" cy="30.1" r="19.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d508b2)" />
              <circle cx="150.0" cy="28.2" r="20.2" fill="var(--g-ring,#f5eee2)" />
              <circle cx="150.0" cy="28.2" r="18.8" fill="var(--g-t-crema,#f2ebdf)" />
              <text x="150.0" y="32.8" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="12.8" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
            </g>
            <g data-person="maya" data-status="going" aria-label="Maya, going.">
              <circle cx="190.4" cy="78.7" r="19.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d508b2)" />
              <circle cx="190.4" cy="76.8" r="20.4" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c513)"><image href="/scooch/a-maya.webp" x="170.7" y="58.2" width="39.4" height="39.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d508tone)" transform="rotate(-3.0 190.4 76.8)" /></g>
            </g>
            <g data-person="matt" data-status="going" aria-label="Matthew, going.">
              <circle cx="55.0" cy="80.8" r="18.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d508b2)" />
              <circle cx="55.0" cy="79.0" r="19.5" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c514)"><image href="/scooch/a-matt.webp" x="36.2" y="61.3" width="37.7" height="37.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d508tone)" transform="rotate(2.8 55.0 79.0)" /></g>
            </g>
            <g data-person="krit" data-status="going" aria-label="Krittika, going.">
              <circle cx="163.0" cy="153.0" r="18.9" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d508b2)" />
              <circle cx="163.0" cy="151.2" r="19.6" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c515)"><image href="/scooch/a-krit.webp" x="144.0" y="133.3" width="37.9" height="37.9" preserveAspectRatio="xMidYMid slice" filter="url(#g3d508tone)" transform="rotate(2.0 163.0 151.2)" /></g>
            </g>
            <g data-person="dani" data-status="going" aria-label="You, host, going.">
              <circle cx="85.4" cy="145.2" r="20.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d508b3)" />
              <circle cx="85.4" cy="143.3" r="20.9" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c516)"><image href="/scooch/a-dani.webp" x="65.2" y="124.3" width="40.4" height="40.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d508tone)" transform="rotate(-4.3 85.4 143.3)" /></g>
            </g>
          </svg></div>
        <span className="cr-t-sub-em">You and Maya rank it #2</span>
      </div>
      <div className="sec-h">
        <b>Album</b>
        <span className="fl-meta" style={{margin: "0 auto 0 10px",fontSize: "13px",color: "var(--label-2)"} as CSSProperties}><i className="ph ph-clock cr-ico--sm" aria-hidden="true" />Open till Fri</span>
        <a href="/scooch/MealAlbum" data-go="MealAlbum" style={{fontSize: "15px"} as CSSProperties}>See all</a>
      </div>
      {shared.PartFlGrid}
      <div className="cr-row" style={{gap: "10px"} as CSSProperties}>
        <a className="cr-btn cr-press cr-btn--primary" href="/scooch/RecapCompose" data-go="RecapCompose" style={{flex: "1.4"} as CSSProperties}>Post recap</a>
        <a className="cr-btn cr-press" href="/scooch/RunItBack" data-go="RunItBack" style={{flex: "1",background: "var(--fill-2)"} as CSSProperties}>Run it back</a>
      </div>
    </div>
  </div>),

  HostRemind: (<div className="sc sc--stacked mx pb" data-theme="light">
    <div className="sc__stack" style={{background: "var(--mt-bg, var(--bg-grouped))"} as CSSProperties}>
      <i className="mtk mtk--birria" aria-hidden="true" hidden />
      {shared.PartCrNav}
      <div className="sc__scroll ct" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
        <div className="ct-hero">
          <span className="cr-badge" style={{alignSelf: "flex-start",background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Inviting</span>
          <div className="ct-card__title">Friday birria</div>
          <div className="ct-card__meta" style={{fontSize: "15px",color: "var(--label)"} as CSSProperties}>
            <span><i className="ph ph-calendar-blank cr-ico--sm" aria-hidden="true" />Fri Dec 12, 7:30 PM</span>
            <span><i className="ph ph-map-pin cr-ico--sm" aria-hidden="true" />Near Washington Sq</span>
          </div>
          <a href="/scooch/Guests" data-go="Guests" style={{display: "flex",justifyContent: "center",marginTop: "6px"} as CSSProperties}><div className="bn bn--xl" role="img" aria-label="At the table: you, Krittika, Matthew and Maya going. Jonah and Priya invited. One seat open" data-t3="hero"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 340.0 216.7" width="340.0" height="216.7" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
                <defs>
                  <filter id="g3d713b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                  <filter id="g3d713b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                  <filter id="g3d713b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                  <filter id="g3d713b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                  <filter id="g3d713b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                  <filter id="g3d713b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                  <filter id="g3d713b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                  <filter id="g3d713b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                  <filter id="g3d713mute"><feColorMatrix type="saturate" values=".1" /></filter>
                  <filter id="g3d713tone"><feColorMatrix type="saturate" values=".92" /></filter>
                  <filter id="g3d713eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                  <clipPath id="g3c714"><circle cx="170.0" cy="100.7" r="37.3" /></clipPath>
                  <clipPath id="g3c715"><circle cx="140.7" cy="37.1" r="24.1" /></clipPath>
                  <clipPath id="g3c716"><circle cx="240.8" cy="93.1" r="26.8" /></clipPath>
                  <clipPath id="g3c717"><circle cx="98.5" cy="94.3" r="25.6" /></clipPath>
                  <clipPath id="g3c718"><circle cx="224.5" cy="158.5" r="25.6" /></clipPath>
                  <clipPath id="g3c719"><circle cx="129.6" cy="163.5" r="27.5" /></clipPath>
                </defs>
                <g data-dish="empty0">
                  <circle cx="170.0" cy="105.4" r="51.7" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d713b6)" />
                  <circle cx="170.0" cy="100.7" r="51.7" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                  <path d="M127.6 79.0A48.1 48.1 0 0 1 212.4 79.0" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="2.6" strokeLinecap="round" />
                  <circle cx="170.0" cy="100.7" r="37.3" fill="var(--g-well,#f4efe8)" />
                  <g clipPath="url(#g3c714)"><circle cx="170.0" cy="97.0" r="38.8" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="6.0" filter="url(#g3d713b3)" /></g>
                  <circle cx="170.0" cy="100.7" r="37.3" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                  <path d="M165.4 97.5V112.3M162.8 89.2V95.4Q162.8 97.5 165.4 97.5Q167.9 97.5 167.9 95.4V89.2M165.4 89.2V96.1M174.6 112.3V101.2M174.6 101.2V89.2Q177.9 92.0 177.4 100.3L174.6 101.2" fill="none" stroke="var(--g-etch,rgba(60,45,30,.17))" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" data-etch="1" />
                </g>
                <g data-person="jonah" data-status="invited" aria-label="Jonah, invited, no answer yet.">
                  <circle className="hit" cx="140.7" cy="37.1" r="28.1" fill="transparent" />
                  <g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d713mute)">
                      <circle cx="140.7" cy="39.5" r="25.0" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d713b3)" />
                      <circle cx="140.7" cy="37.1" r="25.9" fill="var(--g-ring,#f5eee2)" />
                      <g clipPath="url(#g3c715)"><image href="/scooch/a-jonah.webp" x="115.6" y="13.5" width="50.1" height="50.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d713tone)" transform="rotate(2.6 140.7 37.1)" /></g>
                    </g></g>
                </g>
                <g data-person="priya" data-status="invited" aria-label="Priya, invited, no answer yet.">
                  <circle className="hit" cx="200.1" cy="44.4" r="28.5" fill="transparent" />
                  <g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d713mute)">
                      <circle cx="200.1" cy="46.8" r="25.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d713b3)" />
                      <circle cx="200.1" cy="44.4" r="26.3" fill="var(--g-ring,#f5eee2)" />
                      <circle cx="200.1" cy="44.4" r="24.5" fill="var(--g-t-crema,#f2ebdf)" />
                      <text x="200.1" y="50.4" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.7" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
                    </g></g>
                </g>
                <g data-person="maya" data-status="going" aria-label="Maya, going.">
                  <circle className="hit" cx="240.8" cy="93.1" r="30.8" fill="transparent" />
                  <circle cx="240.8" cy="95.8" r="27.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d713b3)" />
                  <circle cx="240.8" cy="93.1" r="28.8" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c716)"><image href="/scooch/a-maya.webp" x="213.0" y="66.9" width="55.7" height="55.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d713tone)" transform="rotate(-3.0 240.8 93.1)" /></g>
                </g>
                <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                  <circle className="hit" cx="98.5" cy="94.3" r="29.6" fill="transparent" />
                  <circle cx="98.5" cy="96.9" r="26.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d713b3)" />
                  <circle cx="98.5" cy="94.3" r="27.5" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c717)"><image href="/scooch/a-matt.webp" x="72.0" y="69.3" width="53.2" height="53.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d713tone)" transform="rotate(2.8 98.5 94.3)" /></g>
                </g>
                <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                  <circle className="hit" cx="224.5" cy="158.5" r="29.6" fill="transparent" />
                  <circle cx="224.5" cy="161.0" r="26.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d713b3)" />
                  <circle cx="224.5" cy="158.5" r="27.5" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c718)"><image href="/scooch/a-krit.webp" x="197.9" y="133.4" width="53.2" height="53.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d713tone)" transform="rotate(2.0 224.5 158.5)" /></g>
                </g>
                {shared.PartGOpenSpot}
                <g data-person="dani" data-status="going" aria-label="You, host, going.">
                  <circle className="hit" cx="129.6" cy="163.5" r="31.5" fill="transparent" />
                  <circle cx="129.6" cy="166.2" r="28.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d713b4)" />
                  <circle cx="129.6" cy="163.5" r="29.5" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c719)"><image href="/scooch/a-dani.webp" x="101.0" y="136.6" width="57.1" height="57.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d713tone)" transform="rotate(-4.3 129.6 163.5)" /></g>
                </g>
              </svg></div></a>
        </div>
        <span className="cr-col f2-status" style={{gap: "1px"} as CSSProperties}><span className="cr-t-sub-em">Waiting on Jonah and Priya</span><span className="cr-t-foot">Vote opens Thu 7 PM</span></span>
        {shared.PartCrCardInThe2}
        <a className="cr-row" href="/scooch/Guests" data-go="Guests" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
          <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
          <span className="cr-col cr-grow">
            <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Maya</b>{" i'm in, saving room for the consomé"}</span>
            <span className="cr-t-cap">12 min</span>
          </span>
        </a>
        <a className="cr-btn cr-press cr-btn--lg" href="/scooch/VoteShuffle" data-go="VoteShuffle" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Open vote now</a>
      </div>
    </div>
    <div className="sc__sheet f2-medium s2-top"><div className="cr-sheet" style={{background: "var(--bg-grouped)",paddingBottom: "30px"} as CSSProperties}>
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/HostInviting" data-go="HostInviting" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Nudge</span>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/HostNudged" data-go="HostNudged" aria-label="Send nudge" style={{background: "var(--ink)",color: "var(--on-ink)"} as CSSProperties}><i className="ph-bold ph-check " aria-hidden="true" /></a>
        </div>
        <div className="s2-scroll" style={{gap: "12px"} as CSSProperties}>
          <div className="s2-nudge" role="group" aria-label="Nudge Jonah">
            <div className="s2-nudge__top">
              <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "56px",height: "56px",fontSize: "19px",flex: "none"} as CSSProperties}><img src="/scooch/a-jonah.webp" alt="" /></span>
              <span className="cr-col"><span className="s2-ask__h">Jonah hasn't answered</span><span className="s2-sub" style={{textAlign: "left"} as CSSProperties}>Invited Mon</span></span>
            </div>
            <div className="s2-chips">
              <button className="cr-chip cr-press s2-chip" aria-pressed="false">are you in?</button>
              <button className="cr-chip cr-press s2-chip" aria-pressed="true">we're saving you a seat</button>
              <button className="cr-chip cr-press s2-chip" aria-pressed="false">the vote opens Thu 7 PM</button>
            </div>
            <div className="s2-push" aria-label="Jonah gets this push">
              <span className="s2-push__ic" aria-hidden="true"><i className="ph-fill ph-fork-knife " aria-hidden="true" /></span>
              <span className="cr-col cr-grow" style={{minWidth: "0",gap: "1px"} as CSSProperties}>
                <span className="cr-row" style={{gap: "6px"} as CSSProperties}><span className="cr-t-sub-em cr-grow">Friday birria</span><span className="cr-t-cap">now</span></span>
                <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>Dani: we're saving you a seat</span>
              </span>
            </div>
          </div>
          <div className="s2-list s2-g" style={{padding: "12px 14px"} as CSSProperties}>
            <span className="cr-avatar s2-face " style={{background: "var(--fill-2)",color: "var(--label)",width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties} aria-hidden="true">PS</span>
            <span className="s2-g__c"><span className="s2-g__n">Priya</span><span className="s2-g__note" style={{color: "var(--label-2)"} as CSSProperties}>web link only</span></span>
          </div>
        </div>
      </div></div>
  </div>),

  HostUpdate: (<div className="sc sc--stacked mx pb" data-theme="light">
    <div className="sc__stack" style={{background: "var(--mt-bg, var(--bg-grouped))"} as CSSProperties}>
      <i className="mtk mtk--birria" aria-hidden="true" hidden />
      {shared.PartCrNav}
      <div className="sc__scroll" style={{paddingTop: "104px",gap: "14px"} as CSSProperties}>
        <div className="cr-col">
          <span className="cr-wordmark" style={{fontSize: "30px",color: "var(--label)",textShadow: "none"} as CSSProperties}>Friday birria</span>
          <span className="cr-t-foot">Fri 7:30 PM</span>
        </div>
        {shared.PartCrCardTheGroup2}
        <div className="cr-row">
          <a className="cr-btn cr-grow" href="/scooch/Directions" data-go="Directions"><i className="ph ph-navigation-arrow cr-ico--sm" aria-hidden="true" />Directions</a>
          <button className="cr-btn cr-grow"><i className="ph ph-calendar-plus cr-ico--sm" aria-hidden="true" />Calendar</button>
          <a className="cr-btn cr-btn--primary cr-grow" href="/scooch/ShareSheet" data-go="ShareSheet"><i className="ph-bold ph-export cr-ico--sm" aria-hidden="true" />Share</a>
        </div>
        <div className="cr-card" style={{padding: "12px 14px",display: "flex",flexDirection: "column",gap: "10px"} as CSSProperties}>
          {shared.PartCrRowMayaSee}
          <a className="cr-col bn-link" href="/scooch/Guests" data-go="Guests">
            <div className="bn " role="img" aria-label="5 at the table: you, Krittika, Matthew, Maya and Priya. Jonah can't go. Opens guests" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 300.0 223.0" width="300.0" height="223.0" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
                <defs>
                  <filter id="g3d214b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                  <filter id="g3d214b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                  <filter id="g3d214b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                  <filter id="g3d214b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                  <filter id="g3d214b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                  <filter id="g3d214b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                  <filter id="g3d214b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                  <filter id="g3d214b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                  <filter id="g3d214mute"><feColorMatrix type="saturate" values=".1" /></filter>
                  <filter id="g3d214tone"><feColorMatrix type="saturate" values=".92" /></filter>
                  <filter id="g3d214eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                  <clipPath id="g3c215"><circle cx="150.0" cy="106.2" r="54.1" /></clipPath>
                  <clipPath id="g3c216"><circle cx="238.0" cy="95.2" r="23.7" /></clipPath>
                  <clipPath id="g3c217"><circle cx="68.8" cy="98.0" r="22.6" /></clipPath>
                  <clipPath id="g3c218"><circle cx="203.7" cy="188.2" r="22.8" /></clipPath>
                  <clipPath id="g3c219"><circle cx="106.8" cy="178.4" r="24.3" /></clipPath>
                </defs>
                <g data-dish="main0">
                  <circle cx="150.0" cy="112.1" r="66.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d214b7)" />
                  <circle cx="150.0" cy="106.2" r="66.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                  <path d="M95.9 78.4A61.4 61.4 0 0 1 204.1 78.4" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="3.3" strokeLinecap="round" />
                  <g>
                    <image href="/scooch/tacos-dark.webp" x="68.8" y="20.7" width="162.4" height="162.4" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c215)" />
                    <circle cx="150.0" cy="106.2" r="54.1" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                  </g>
                </g>
                <g data-person="priya" data-status="going" aria-label="Priya, going.">
                  <circle cx="187.5" cy="36.9" r="24.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d214b3)" />
                  <circle cx="187.5" cy="34.5" r="25.3" fill="var(--g-ring,#f5eee2)" />
                  <circle cx="187.5" cy="34.5" r="23.5" fill="var(--g-t-crema,#f2ebdf)" />
                  <text x="187.5" y="40.3" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.0" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
                </g>
                <g data-person="maya" data-status="going" aria-label="Maya, going.">
                  <circle cx="238.0" cy="97.6" r="24.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d214b3)" />
                  <circle cx="238.0" cy="95.2" r="25.4" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c216)"><image href="/scooch/a-maya.webp" x="213.4" y="72.1" width="49.2" height="49.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d214tone)" transform="rotate(-3.0 238.0 95.2)" /></g>
                </g>
                <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                  <circle cx="68.8" cy="100.3" r="23.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d214b3)" />
                  <circle cx="68.8" cy="98.0" r="24.3" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c217)"><image href="/scooch/a-matt.webp" x="45.3" y="75.9" width="47.1" height="47.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d214tone)" transform="rotate(2.8 68.8 98.0)" /></g>
                </g>
                <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                  <circle cx="203.7" cy="190.5" r="23.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d214b3)" />
                  <circle cx="203.7" cy="188.2" r="24.5" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c218)"><image href="/scooch/a-krit.webp" x="180.0" y="165.9" width="47.4" height="47.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d214tone)" transform="rotate(2.0 203.7 188.2)" /></g>
                </g>
                <g data-person="dani" data-status="going" aria-label="You, host, going.">
                  <circle cx="106.8" cy="180.8" r="25.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d214b3)" />
                  <circle cx="106.8" cy="178.4" r="26.1" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c219)"><image href="/scooch/a-dani.webp" x="81.5" y="154.6" width="50.5" height="50.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d214tone)" transform="rotate(-4.3 106.8 178.4)" /></g>
                </g>
              </svg></div>
            <span className="cr-row" style={{gap: "8px",width: "100%"} as CSSProperties}>
              <span className="cr-t-sub-em cr-grow">5 at the table</span>
              <span className="cr-t-foot">Jonah can't go</span>
              <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
            </span>
          </a>
        </div>
        {shared.PartCrCardDirections2}
      </div>
    </div>
    <div className="sc__sheet sc__sheet--large"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/HostMenu" data-go="HostMenu" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Send an update</span>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealDecided" data-go="MealDecided" aria-label="Done" style={{background: "var(--ink)",color: "var(--on-ink)"} as CSSProperties}><i className="ph-bold ph-check " aria-hidden="true" /></a>
        </div>
        <div className="cr-col" style={{gap: "14px",padding: "0 4px 12px"} as CSSProperties}>
          <label className="cr-field" style={{margin: "0"} as CSSProperties}>
            <span className="cr-field__label">Note to everyone going</span>
            <textarea className="cr-field__input" style={{height: "96px",paddingTop: "10px",resize: "none",font: "inherit",fontSize: "17px"} as CSSProperties} defaultValue={"street parking is rough, take the F to 2nd Ave"} />
          </label>
          <div className="cr-card" style={{padding: "12px 14px",display: "flex",gap: "10px",alignItems: "flex-start",background: "var(--surface-2)",boxShadow: "none"} as CSSProperties}>
            <span aria-hidden="true" style={{width: "34px",height: "34px",borderRadius: "9px",flex: "none",display: "grid",placeItems: "center",background: "var(--label)",color: "var(--bg)"} as CSSProperties}><i className="ph-fill ph-fork-knife cr-ico--sm" aria-hidden="true" /></span>
            <span className="cr-col cr-grow" style={{minWidth: "0",gap: "1px"} as CSSProperties}>
              <span className="cr-row" style={{gap: "6px"} as CSSProperties}><span className="cr-t-sub-em cr-grow">Friday birria</span><span className="cr-t-cap">now</span></span>
              <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>Dani: street parking is rough, take the F to 2nd Ave</span>
            </span>
          </div>
          <div className="cr-list">
            <div className="cr-row-item">
              <span className="cr-row-item__icon"><i className="ph ph-bell " aria-hidden="true" /></span>
              <span className="cr-col cr-grow"><span>Push</span><span className="cr-t-foot">Krittika, Maya and Matthew</span></span>
            </div>
            <div className="cr-row-item">
              <span className="cr-row-item__icon"><i className="ph ph-push-pin " aria-hidden="true" /></span>
              <span className="cr-col cr-grow"><span>Pinned in the meal</span><span className="cr-t-foot">Everyone, including Priya</span></span>
            </div>
          </div>
        </div>
      </div></div>
  </div>),

  HostVote: (<div className="sc mx pb qp-hostvote" data-theme="light">
    <i className="mtk mtk--birria" aria-hidden="true" hidden />
    {shared.PartCrNav}
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "14px"} as CSSProperties}>
      <div className="cr-col" style={{gap: "3px"} as CSSProperties}>
        <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
          <span className="cr-t-title2 cr-grow">Friday birria</span>
          <a className="mx-info" href="/scooch/HowVotingWorks" data-go="HowVotingWorks"><i className="ph ph-info cr-ico--sm" aria-hidden="true" />How voting works</a>
        </div>
        <span className="cr-t-foot" style={{display: "inline-flex",alignItems: "center",gap: "5px"} as CSSProperties}><i className="ph ph-clock cr-ico--sm" aria-hidden="true" />Closes Fri 5:30 PM</span>
      </div>
      {PartCrCardBirriaLandiaYou}
      {PartCrCardPSWaitingOn}
    </div>
    <div className="sc__bottom qp-foot">
      <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/VoteClosedLive" data-go="VoteClosedLive">Close vote now</a>
      <a className="cr-btn cr-btn--lg" href="/scooch/HandPick" data-go="HandPick"><i className="ph ph-hand-pointing cr-ico--sm" aria-hidden="true" />Pick the place myself</a>
    </div>
  </div>),

  HowVotingWorks: (<div className="sc mx pb" data-theme="light">
    {shared.PartCrNav}
    {shared.PartScScrollPickPlaceHow}
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealVote" data-go="MealVote" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>How voting works</span>
          <span style={{width: "44px"} as CSSProperties} />
        </div>
        <div className="cr-col" style={{gap: "14px",padding: "0 4px 12px"} as CSSProperties}>
          <div className="cr-row" style={{alignItems: "flex-start",gap: "12px"} as CSSProperties}>
            <span className="cr-row-item__icon"><i className="ph-bold ph-check " aria-hidden="true" /></span>
            <span className="cr-t-sub cr-grow" style={{color: "var(--label)",paddingTop: "5px"} as CSSProperties}>Approve as many places as you like.</span>
          </div>
          <div className="cr-row" style={{alignItems: "flex-start",gap: "12px"} as CSSProperties}>
            <span className="cr-row-item__icon"><i className="ph-bold ph-x " aria-hidden="true" /></span>
            <span className="cr-t-sub cr-grow" style={{color: "var(--label)",paddingTop: "5px"} as CSSProperties}>You get one veto. Two vetoes put a place out.</span>
          </div>
          <div className="cr-row" style={{alignItems: "flex-start",gap: "12px"} as CSSProperties}>
            <span className="cr-row-item__icon"><i className="ph-bold ph-equals " aria-hidden="true" /></span>
            <span className="cr-t-sub cr-grow" style={{color: "var(--label)",paddingTop: "5px"} as CSSProperties}>On a tie, the better fit for the group wins. Still tied, the host picks.</span>
          </div>
          <div className="cr-row" style={{alignItems: "flex-start",gap: "12px"} as CSSProperties}>
            <span className="cr-row-item__icon"><i className="ph-bold ph-shuffle " aria-hidden="true" /></span>
            <span className="cr-t-sub cr-grow" style={{color: "var(--label)",paddingTop: "5px"} as CSSProperties}>The wildcard is something outside your usual.</span>
          </div>
          <div className="cr-row" style={{alignItems: "flex-start",gap: "12px"} as CSSProperties}>
            <span className="cr-row-item__icon"><i className="ph-bold ph-arrows-left-right " aria-hidden="true" /></span>
            <span className="cr-t-sub cr-grow" style={{color: "var(--label)",paddingTop: "5px"} as CSSProperties}>Whose taste leads takes turns from meal to meal.</span>
          </div>
        </div>
      </div></div>
  </div>),

  NoMatch: (<div className="sc sc--plain mx pb qp-photohead" data-theme="light">
    <i className="mtk mtk--tacos" aria-hidden="true" hidden />
    {shared.PartCrNav}
    <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      <div style={{position: "relative",height: "280px",margin: "0 -16px",flex: "none"} as CSSProperties}>
        <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/halal.webp" alt="Chicken over rice from a halal cart" /></div>
        <div className="cr-scrim cr-scrim--top" style={{zIndex: "2"} as CSSProperties} />
        <div className="cr-photo__over" style={{left: "16px",right: "16px",bottom: "16px",display: "flex",flexDirection: "column",alignItems: "flex-start",gap: "6px"} as CSSProperties}>
          <span className="cr-badge cr-badge--over">Host</span>
          <span className="cr-wordmark" style={{fontSize: "34px"} as CSSProperties}>Late night eats</span>
          <span style={{fontSize: "15px",fontWeight: "600"} as CSSProperties}>Tonight, 11:30 PM</span>
          <span style={{fontSize: "13px",opacity: ".92"} as CSSProperties}>8 guests</span>
        </div>
      </div>
      <div className="cr-banner cr-banner--nomatch cr-banner--stack">
        <span className="cr-banner__icon"><i className="ph-fill ph-magnifying-glass-minus cr-ico" aria-hidden="true" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub-em">Nothing within 5 min fits everyone</span>
          <div className="cr-banner__actions">
            <a className="cr-btn cr-btn--sm cr-btn--primary" href="/scooch/WhyPickStretched" data-go="WhyPickStretched">Widen to 20 min</a>
            <button className="cr-btn cr-btn--sm">Make it 10:30 PM</button>
            <a className="cr-btn cr-btn--sm" href="/scooch/HandPick" data-go="HandPick">I'll pick</a>
          </div>
        </span>
      </div>
      <a className="cr-card" href="/scooch/WhyPickStretched" data-go="WhyPickStretched" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "center"} as CSSProperties}>
        <div className="cr-photo " style={{width: "56px",height: "56px",aspectRatio: "1",borderRadius: "12px",flex: "none"} as CSSProperties}><img src="/scooch/r-diana.webp" alt="Taqueria Diana storefront on 2nd Ave" /></div>
        <span className="cr-col cr-grow"><span className="cr-t-sub-em">Taqueria Diana</span><span className="cr-t-foot">Till 2 AM</span></span>
        <span className="mx-walk" role="text" aria-label="13 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />13 min</span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </a>
    </div>
  </div>),

  NoTable: (<div className="sc sc--plain mx pb" data-theme="light">
    <i className="mtk mtk--tacos" aria-hidden="true" hidden />
    {shared.PartCrNav}
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "14px"} as CSSProperties}>
      <div className="cr-col">
        <span className="cr-wordmark" style={{fontSize: "30px",color: "var(--label)",textShadow: "none"} as CSSProperties}>Friday dinner</span>
        <span className="cr-t-foot">Fri 7:30 PM</span>
      </div>
      {shared.PartCrCardTheGroup}
      <div className="cr-row">
        <a className="cr-btn cr-grow" href="/scooch/Directions" data-go="Directions"><i className="ph ph-navigation-arrow cr-ico--sm" aria-hidden="true" />Directions</a>
        <button className="cr-btn cr-grow"><i className="ph ph-calendar-plus cr-ico--sm" aria-hidden="true" />Calendar</button>
        <a className="cr-btn cr-grow" href="/scooch/ShareSheet" data-go="ShareSheet"><i className="ph ph-export cr-ico--sm" aria-hidden="true" />Share</a>
      </div>
      {shared.PartFlBookGetTableTable}
      <div className="cr-card" style={{padding: "12px 14px"} as CSSProperties}><a className="cr-col bn-link" href="/scooch/Guests" data-go="Guests">
          <div className="bn " role="img" aria-label="5 at the table: you, Krittika, Matthew, Maya and Priya. Opens guests" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 300.0 223.0" width="300.0" height="223.0" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
              <defs>
                <filter id="g3d232b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d232b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d232b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d232b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d232b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d232b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d232b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d232b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d232mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d232tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d232eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c233"><circle cx="150.0" cy="106.2" r="54.1" /></clipPath>
                <clipPath id="g3c234"><circle cx="238.0" cy="95.2" r="23.7" /></clipPath>
                <clipPath id="g3c235"><circle cx="68.8" cy="98.0" r="22.6" /></clipPath>
                <clipPath id="g3c236"><circle cx="203.7" cy="188.2" r="22.8" /></clipPath>
                <clipPath id="g3c237"><circle cx="106.8" cy="178.4" r="24.3" /></clipPath>
              </defs>
              <g data-dish="main0">
                <circle cx="150.0" cy="112.1" r="66.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d232b7)" />
                <circle cx="150.0" cy="106.2" r="66.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M95.9 78.4A61.4 61.4 0 0 1 204.1 78.4" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="3.3" strokeLinecap="round" />
                <g>
                  <image href="/scooch/birria-dip.webp" x="68.8" y="29.3" width="162.4" height="162.4" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c233)" />
                  <circle cx="150.0" cy="106.2" r="54.1" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                </g>
              </g>
              <g data-person="priya" data-status="going" aria-label="Priya, going.">
                <circle cx="187.5" cy="36.9" r="24.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d232b3)" />
                <circle cx="187.5" cy="34.5" r="25.3" fill="var(--g-ring,#f5eee2)" />
                <circle cx="187.5" cy="34.5" r="23.5" fill="var(--g-t-crema,#f2ebdf)" />
                <text x="187.5" y="40.3" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.0" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
              </g>
              <g data-person="maya" data-status="going" aria-label="Maya, going.">
                <circle cx="238.0" cy="97.6" r="24.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d232b3)" />
                <circle cx="238.0" cy="95.2" r="25.4" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c234)"><image href="/scooch/a-maya.webp" x="213.4" y="72.1" width="49.2" height="49.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d232tone)" transform="rotate(-3.0 238.0 95.2)" /></g>
              </g>
              <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                <circle cx="68.8" cy="100.3" r="23.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d232b3)" />
                <circle cx="68.8" cy="98.0" r="24.3" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c235)"><image href="/scooch/a-matt.webp" x="45.3" y="75.9" width="47.1" height="47.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d232tone)" transform="rotate(2.8 68.8 98.0)" /></g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                <circle cx="203.7" cy="190.5" r="23.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d232b3)" />
                <circle cx="203.7" cy="188.2" r="24.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c236)"><image href="/scooch/a-krit.webp" x="180.0" y="165.9" width="47.4" height="47.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d232tone)" transform="rotate(2.0 203.7 188.2)" /></g>
              </g>
              <g data-person="dani" data-status="going" aria-label="You, host, going.">
                <circle cx="106.8" cy="180.8" r="25.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d232b3)" />
                <circle cx="106.8" cy="178.4" r="26.1" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c237)"><image href="/scooch/a-dani.webp" x="81.5" y="154.6" width="50.5" height="50.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d232tone)" transform="rotate(-4.3 106.8 178.4)" /></g>
              </g>
            </svg></div>
          <span className="cr-row" style={{gap: "8px",width: "100%"} as CSSProperties}><span className="cr-t-sub-em cr-grow">5 at the table</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></span>
        </a></div>
      {shared.PartCrCardDirections}
    </div>
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealDecidedBook" data-go="MealDecidedBook" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>No table at 7:30 PM</span>
          <span style={{width: "44px"} as CSSProperties} />
        </div>
        <div className="cr-col" style={{gap: "12px",paddingBottom: "14px"} as CSSProperties}><div className="cr-list" style={{background: "var(--surface-2)"} as CSSProperties}>
            <a className="cr-row-item" href="/scooch/EditMeal" data-go="EditMeal" style={{gap: "12px",padding: "10px 16px"} as CSSProperties}>
              <span className="cr-row-item__icon"><i className="ph ph-clock " aria-hidden="true" /></span>
              <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="cr-t-sub-em">Try 8:15 PM</span></span>
              <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
            </a>
            <a className="cr-row-item" href="/scooch/NoTableMoved" data-go="NoTableMoved" style={{gap: "12px",padding: "10px 16px"} as CSSProperties}>
              <div className="cr-photo " style={{width: "40px",height: "40px",aspectRatio: "1",borderRadius: "10px",flex: "none"} as CSSProperties}><img src="/scooch/r-prince.webp" alt="Prince Street Pizza square slice" /></div>
              <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="cr-t-sub-em">Go to Prince Street Pizza</span><span className="cr-t-foot">{PartMxvPileYes}</span></span>
              <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
            </a>
            <a className="cr-row-item" href="/scooch/MealDecidedBook" data-go="MealDecidedBook" style={{gap: "12px",padding: "10px 16px"} as CSSProperties}>
              <span className="cr-row-item__icon"><i className="ph ph-person-simple-walk " aria-hidden="true" /></span>
              <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="cr-t-sub-em">Walk in anyway</span></span>
              <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
            </a>
          </div></div>
      </div></div>
  </div>),

  NoTableMoved: (<div className="sc sc--plain mx pb" data-theme="light">
    <i className="mtk mtk--pizza" aria-hidden="true" hidden />
    {shared.PartCrNav}
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "14px"} as CSSProperties}>
      <div className="cr-col">
        <span className="cr-wordmark" style={{fontSize: "30px",color: "var(--label)",textShadow: "none"} as CSSProperties}>Friday dinner</span>
        <span className="cr-t-foot">Fri 7:30 PM</span>
      </div>
      <div className="cr-card" style={{position: "relative",padding: "0",overflow: "visible"} as CSSProperties}><a href="/scooch/Place" data-go="Place" style={{display: "block",position: "relative",borderRadius: "inherit",overflow: "hidden"} as CSSProperties}>
          <div className="cr-photo " style={{aspectRatio: "16/10",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-prince.webp" alt="Prince Street Pizza square slice" /></div>
          <div className="cr-scrim" style={{zIndex: "2"} as CSSProperties} />
          <div className="hero-over">
            <span className="cr-t-cap2" style={{color: "#fff",fontWeight: "600"} as CSSProperties}>Moved to</span>
            <span className="sco-title" style={{color: "#fff",fontSize: "32px",lineHeight: "36px"} as CSSProperties}>Prince Street Pizza</span>
            <span style={{fontSize: "13px"} as CSSProperties}>Pizza</span>
          </div>
        </a></div>
      <div className="cr-row">
        <a className="cr-btn cr-grow" href="/scooch/Directions" data-go="Directions"><i className="ph ph-navigation-arrow cr-ico--sm" aria-hidden="true" />Directions</a>
        <button className="cr-btn cr-grow"><i className="ph ph-calendar-plus cr-ico--sm" aria-hidden="true" />Calendar</button>
        <a className="cr-btn cr-grow" href="/scooch/ShareSheet" data-go="ShareSheet"><i className="ph ph-export cr-ico--sm" aria-hidden="true" />Share</a>
      </div>
      <div className="fl-book">
        <span className="fl-book__ic"><i className="ph ph-person-simple-walk " aria-hidden="true" /></span>
        <span className="cr-col cr-grow" style={{gap: "2px",minWidth: "0"} as CSSProperties}><span className="cr-t-sub-em">Walk-in</span><span className="cr-t-foot">Everyone was notified</span></span>
      </div>
      {shared.PartCrCardPSAt2}
      <a className="cr-card" href="/scooch/Directions" data-go="Directions" style={{position: "relative",display: "block",height: "112px",overflow: "hidden",padding: "0"} as CSSProperties}>
        {shared.PartMapF2MapbgHoustonStBleecker}
        <span style={{position: "absolute",left: "50%",top: "42%",transform: "translate(-50%,-50%)",width: "34px",height: "34px",borderRadius: "50%",background: "var(--label)",color: "var(--bg)",display: "grid",placeItems: "center",boxShadow: "0 0 0 3px #fff"} as CSSProperties}><i className="ph-fill ph-fork-knife cr-ico--sm" aria-hidden="true" /></span>
        <span className="pl-maplabel" style={{position: "absolute",left: "10px",bottom: "10px",borderRadius: "999px",padding: "6px 12px",fontSize: "13px",fontWeight: "600",display: "inline-flex",gap: "10px",alignItems: "center"} as CSSProperties}>
          Prince St
          <span className="mx-walk" role="text" aria-label="14 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />14 min</span>
        </span>
      </a>
    </div>
  </div>),

  NoTime: (<div className="sc sc--stacked mx ct pb nm" data-theme="light">
    {shared.PartScStackForYouFollowing}
    <div className="sc__sheet sc__sheet--large nm-sh"><div className="cr-sheet nm-sheet">
        <span className="cr-sheet__grabber" />
        <div className="nm-head">
          <a className="nm-flat" href="/scooch/Discard" data-go="Discard" aria-label="Close"><i className="ph-bold ph-x" aria-hidden="true" /></a>
          <span className="nm-head__t">New meal</span>
          <span className="nm-head__sp" />
        </div>
        <div className="nm-scroll">
          {shared.PartNmSumWhoMayaKrittika2}
          <h2 className="nm-q">When?</h2>
          <div className="nm-seg" role="tablist">
            <a role="tab" className="nm-seg__t" href="/scooch/When" data-go="When" aria-selected="false">Pick a time</a>
            <a role="tab" className="nm-seg__t" href="/scooch/WhenPoll" data-go="WhenPoll" aria-selected="true">Let them vote</a>
          </div>
          <div className="nm-month">
            <b>December</b>
            <button className="nm-flat nm-flat--sm" aria-label="Pick another date"><i className="ph ph-calendar-dots" aria-hidden="true" /></button>
          </div>
          <div className="nm-dates" role="group" data-multi="1" aria-label="Date">
            <button className="nm-date is-word" aria-pressed="false" aria-label="Wed, Dec 10, today"><small>Today</small><b>10</b></button>
            <button className="nm-date is-word" aria-pressed="false" aria-label="Thu, Dec 11, tomorrow"><small>Tmrw</small><b>11</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Fri, Dec 12"><small>FRI</small><b>12</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Sat, Dec 13"><small>SAT</small><b>13</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Sun, Dec 14"><small>SUN</small><b>14</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Mon, Dec 15"><small>MON</small><b>15</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Tue, Dec 16"><small>TUE</small><b>16</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Wed, Dec 17"><small>WED</small><b>17</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Thu, Dec 18"><small>THU</small><b>18</b></button>
            <button className="nm-date" aria-pressed="true" aria-label="Fri, Dec 19" data-initial="1"><small>FRI</small><b>19</b><span className="nm-date__dot" /></button>
            <button className="nm-date" aria-pressed="false" aria-label="Sat, Dec 20"><small>SAT</small><b>20</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Sun, Dec 21"><small>SUN</small><b>21</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Mon, Dec 22"><small>MON</small><b>22</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Tue, Dec 23"><small>TUE</small><b>23</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Wed, Dec 24"><small>WED</small><b>24</b></button>
          </div>
          <div className="nm-times" role="group" data-multi="1" aria-label="Time">
            <button className="nm-time" aria-pressed="false">6 PM</button>
            <button className="nm-time" aria-pressed="false">6:30 PM</button>
            <button className="nm-time" aria-pressed="false">7 PM</button>
            <button className="nm-time" aria-pressed="true">7:30 PM</button>
            <button className="nm-time" aria-pressed="false">8 PM</button>
            <button className="nm-time" aria-pressed="false">8:30 PM</button>
            <button className="nm-time" aria-pressed="false">9 PM</button>
            <button className="nm-time nm-time--other" aria-label="Other time"><i className="ph ph-clock" aria-hidden="true" />Other</button>
          </div>
          <div className="nm-h nm-h--row"><span>Times to vote on</span><span className="nm-h__r">1 of 3</span></div>
          <div className="nm-opts"><div className="nm-opt">
              <span className="nm-opt__n">1</span>
              <span className="nm-opt__t">Fri, Dec 19, 7:30 PM</span>
              <button className="nm-flat nm-flat--sm" aria-label="Remove Fri, Dec 19, 7:30 PM"><i className="ph ph-x" aria-hidden="true" /></button>
            </div></div>
          <p className="nm-note-line">Add one more time to start a vote.</p>
          <div className="nm-card"><a className="nm-line" href="/scooch/WhenPoll" data-go="WhenPoll" aria-label="Vote closes Fri 5:30 PM">
              <span className="nm-line__ic"><i className="ph ph-clock" aria-hidden="true" /></span>
              <span className="nm-line__t">Vote closes</span>
              <span className="nm-line__v">Fri 5:30 PM</span>
              <i className="ph-bold ph-caret-right" aria-hidden="true" />
            </a></div>
        </div>
        <div className="nm-foot"><span className="nm-cta is-off" role="button" aria-disabled="true">Choose a place</span></div>
      </div></div>
  </div>),

  NotForMe: (<div className="sc mx pa" data-theme="light">
    {shared.PartScScrollListsSearch2}
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote4}
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/ForYou" data-go="ForYou" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Not for me</span>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/NotForMeToast" data-go="NotForMeToast" aria-label="Done" style={{background: "var(--ink)",color: "var(--on-ink)"} as CSSProperties}><i className="ph-bold ph-check " aria-hidden="true" /></a>
        </div>
        <span className="cr-t-sub" style={{textAlign: "center",display: "inline-flex",alignItems: "center",justifyContent: "center",gap: "6px"} as CSSProperties}><i className="ph-fill ph-lock-simple cr-ico--sm" aria-hidden="true" />What's off with Taqueria Diana?</span>
        <div className="cr-chips" style={{justifyContent: "center"} as CSSProperties}>
          <button className="cr-chip cr-press" aria-pressed="false"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />Too far</button>
          <button className="cr-chip cr-press" aria-pressed="false"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />Too pricey</button>
          <button className="cr-chip cr-press" aria-pressed="true"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />Not in the mood</button>
          <button className="cr-chip cr-press" aria-pressed="false"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />Been recently</button>
          <button className="cr-chip cr-press" aria-pressed="false"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />Don't like this cuisine</button>
          <button className="cr-chip cr-press" aria-pressed="false"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />Bad experience here</button>
        </div>
      </div></div>
  </div>),

  NotForMeToast: (<div className="sc mx pa" data-theme="light">
    {shared.PartScScrollListsSearch2}
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote4}
    <div className="cr-toast cr-glass" role="status" style={{position: "absolute",left: "16px",right: "16px",bottom: "120px",zIndex: "40",display: "flex",alignItems: "center",gap: "10px",padding: "12px 16px",borderRadius: "22px"} as CSSProperties}>
      <i className="ph-fill ph-check-circle cr-ico" aria-hidden="true" />
      <span className="cr-t-sub-em">Hidden till Dec 24</span>
      <a href="#" style={{color: "var(--label)",fontWeight: "600",textDecoration: "underline",marginLeft: "auto"} as CSSProperties}>Undo</a>
    </div>
  </div>),

  PassThePlate: (<div className="sc sc--plain mx pb" data-theme="light">
    <i className="mtk mtk--birria" aria-hidden="true" hidden />
    {shared.PartCrNav11}
    <div className="sc__scroll ct" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      <div className="ct-hero">
        <span className="cr-badge" style={{alignSelf: "flex-start",background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Inviting</span>
        <div className="ct-card__title">Friday birria</div>
        <div className="ct-card__meta" style={{fontSize: "15px",color: "var(--label)"} as CSSProperties}>
          <span><i className="ph ph-calendar-blank cr-ico--sm" aria-hidden="true" />Fri Dec 12, 7:30 PM</span>
          <span><i className="ph ph-map-pin cr-ico--sm" aria-hidden="true" />Near Washington Sq</span>
        </div>
        <div style={{display: "flex",justifyContent: "center",marginTop: "6px"} as CSSProperties}><div className="gx-heroslot"><div className="bn bn--xl" role="group" aria-label="At the table: you, Krittika, Matthew and Maya going. Jonah and Priya invited. One seat open" data-t3="hero"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 340.0 216.7" width="340.0" height="216.7" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
                <defs>
                  <filter id="g3d795b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                  <filter id="g3d795b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                  <filter id="g3d795b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                  <filter id="g3d795b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                  <filter id="g3d795b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                  <filter id="g3d795b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                  <filter id="g3d795b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                  <filter id="g3d795b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                  <filter id="g3d795mute"><feColorMatrix type="saturate" values=".1" /></filter>
                  <filter id="g3d795tone"><feColorMatrix type="saturate" values=".92" /></filter>
                  <filter id="g3d795eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                  <clipPath id="g3c796"><circle cx="170.0" cy="100.7" r="37.3" /></clipPath>
                  <clipPath id="g3c797"><circle cx="140.7" cy="37.1" r="24.1" /></clipPath>
                  <clipPath id="g3c798"><circle cx="240.8" cy="93.1" r="26.8" /></clipPath>
                  <clipPath id="g3c799"><circle cx="98.5" cy="94.3" r="25.6" /></clipPath>
                  <clipPath id="g3c800"><circle cx="129.6" cy="163.5" r="27.5" /></clipPath>
                  <clipPath id="g3c801"><circle cx="224.5" cy="152.5" r="29.4" /></clipPath>
                </defs>
                <a href="/scooch/Crew" data-go="Crew" aria-label="Open the crew"><g data-dish="empty0">
                    <circle cx="170.0" cy="105.4" r="51.7" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d795b6)" />
                    <circle cx="170.0" cy="100.7" r="51.7" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                    <path d="M127.6 79.0A48.1 48.1 0 0 1 212.4 79.0" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="2.6" strokeLinecap="round" />
                    <circle cx="170.0" cy="100.7" r="37.3" fill="var(--g-well,#f4efe8)" />
                    <g clipPath="url(#g3c796)"><circle cx="170.0" cy="97.0" r="38.8" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="6.0" filter="url(#g3d795b3)" /></g>
                    <circle cx="170.0" cy="100.7" r="37.3" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                    <path d="M165.4 97.5V112.3M162.8 89.2V95.4Q162.8 97.5 165.4 97.5Q167.9 97.5 167.9 95.4V89.2M165.4 89.2V96.1M174.6 112.3V101.2M174.6 101.2V89.2Q177.9 92.0 177.4 100.3L174.6 101.2" fill="none" stroke="var(--g-etch,rgba(60,45,30,.17))" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" data-etch="1" />
                  </g></a>
                <a href="/scooch/PersonCardJonah" data-go="PersonCardJonah" aria-label="Jonah, invited, no answer yet."><g data-person="jonah" data-status="invited" aria-label="Jonah, invited, no answer yet.">
                    <circle className="hit" cx="140.7" cy="37.1" r="28.1" fill="transparent" />
                    <g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d795mute)">
                        <circle cx="140.7" cy="39.5" r="25.0" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d795b3)" />
                        <circle cx="140.7" cy="37.1" r="25.9" fill="var(--g-ring,#f5eee2)" />
                        <g clipPath="url(#g3c797)"><image href="/scooch/a-jonah.webp" x="115.6" y="13.5" width="50.1" height="50.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d795tone)" transform="rotate(2.6 140.7 37.1)" /></g>
                      </g></g>
                  </g></a>
                <a href="/scooch/PersonCardPriya" data-go="PersonCardPriya" aria-label="Priya, invited, no answer yet."><g data-person="priya" data-status="invited" aria-label="Priya, invited, no answer yet.">
                    <circle className="hit" cx="200.1" cy="44.4" r="28.5" fill="transparent" />
                    <g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d795mute)">
                        <circle cx="200.1" cy="46.8" r="25.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d795b3)" />
                        <circle cx="200.1" cy="44.4" r="26.3" fill="var(--g-ring,#f5eee2)" />
                        <circle cx="200.1" cy="44.4" r="24.5" fill="var(--g-t-crema,#f2ebdf)" />
                        <text x="200.1" y="50.4" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.7" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
                      </g></g>
                  </g></a>
                <a href="/scooch/PersonCard" data-go="PersonCard" aria-label="Maya, going."><g data-person="maya" data-status="going" aria-label="Maya, going.">
                    <circle className="hit" cx="240.8" cy="93.1" r="30.8" fill="transparent" />
                    <circle cx="240.8" cy="95.8" r="27.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d795b3)" />
                    <circle cx="240.8" cy="93.1" r="28.8" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c798)"><image href="/scooch/a-maya.webp" x="213.0" y="66.9" width="55.7" height="55.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d795tone)" transform="rotate(-3.0 240.8 93.1)" /></g>
                  </g></a>
                <a href="/scooch/Crew" data-go="Crew" aria-label="Matthew, going."><g data-person="matt" data-status="going" aria-label="Matthew, going.">
                    <circle className="hit" cx="98.5" cy="94.3" r="29.6" fill="transparent" />
                    <circle cx="98.5" cy="96.9" r="26.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d795b3)" />
                    <circle cx="98.5" cy="94.3" r="27.5" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c799)"><image href="/scooch/a-matt.webp" x="72.0" y="69.3" width="53.2" height="53.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d795tone)" transform="rotate(2.8 98.5 94.3)" /></g>
                  </g></a>
                {shared.PartGOpenSpot}
                <a href="/scooch/PersonCardYou" data-go="PersonCardYou" aria-label="You, host, going."><g data-person="dani" data-status="going" aria-label="You, host, going.">
                    <circle className="hit" cx="129.6" cy="163.5" r="31.5" fill="transparent" />
                    <circle cx="129.6" cy="166.2" r="28.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d795b4)" />
                    <circle cx="129.6" cy="163.5" r="29.5" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c800)"><image href="/scooch/a-dani.webp" x="101.0" y="136.6" width="57.1" height="57.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d795tone)" transform="rotate(-4.3 129.6 163.5)" /></g>
                  </g></a>
                <a href="/scooch/Crew" data-go="Crew" aria-label="Krittika, going."><g data-person="krit" data-status="going" aria-label="Krittika, going.">
                    <circle className="hit" cx="224.5" cy="152.5" r="29.6" fill="transparent" />
                    <circle cx="224.5" cy="155.4" r="30.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d795b4)" />
                    <circle cx="224.5" cy="152.5" r="31.4" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c801)"><image href="/scooch/a-krit.webp" x="193.9" y="123.7" width="61.1" height="61.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d795tone)" transform="rotate(2.0 224.5 152.5)" /></g>
                    <circle cx="224.5" cy="152.5" r="32.6" fill="none" stroke="var(--g-accent,#3552a0)" strokeWidth="2.2" />
                  </g></a>
                <g className="gx-tag">
                  <rect x="191.1" y="96.1" width="66.8" height="22" rx="11" fill="var(--g-ink,#1c1c1e)" />
                  <text x="224.5" y="111.1" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="600" fontSize="12" fill="var(--g-tagink,#ffffff)">Krittika</text>
                </g>
              </svg></div></div></div>
      </div>
      <span className="s2-wait">
        <span className="cr-col f2-status cr-grow" style={{gap: "1px"} as CSSProperties}><span className="cr-t-sub-em">Waiting on Jonah and Priya</span><span className="cr-t-foot">Vote opens Thu 7 PM</span></span>
        <a className="cr-btn cr-press cr-glass s2-nbtn" href="/scooch/HostRemind" data-go="HostRemind"><i className="ph ph-hand-waving cr-ico--sm" aria-hidden="true" />Nudge</a>
      </span>
      {shared.PartCrCardInThe2}
      <a className="cr-row" href="/scooch/Guests" data-go="Guests" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Maya</b>{" i'm in, saving room for the consomé"}</span>
          <span className="cr-t-cap">12 min</span>
        </span>
      </a>
      <a className="cr-btn cr-press cr-btn--lg" href="/scooch/VoteShuffle" data-go="VoteShuffle" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Open vote now</a>
    </div>
  </div>),

  Recheck: (<div className="sc sc--plain mx pb" data-theme="light">
    <i className="mtk mtk--sushi" aria-hidden="true" hidden />
    {shared.PartCrNav10}
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "14px"} as CSSProperties}>
      <div className="cr-col">
        <span className="cr-wordmark" style={{fontSize: "30px",color: "var(--label)",textShadow: "none"} as CSSProperties}>Sushi Saturday</span>
        <span className="cr-t-foot">Sat Dec 13, 8 PM</span>
      </div>
      <div className="cr-banner cr-banner--pulled cr-banner--stack">
        <span className="cr-banner__icon"><i className="ph-bold ph-arrows-clockwise cr-ico" aria-hidden="true" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub-em">KazuNori no longer works for everyone</span>
          <span className="cr-t-foot">Vote reopened</span>
          <div className="cr-banner__actions"><a className="cr-btn cr-btn--sm" href="/scooch/WhyPick" data-go="WhyPick">Why?</a></div>
        </span>
      </div>
      <div className="cr-card" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "center"} as CSSProperties}>
        <div className="cr-photo " style={{width: "56px",height: "56px",aspectRatio: "1",borderRadius: "12px",flex: "none",filter: "grayscale(.7) brightness(.8)"} as CSSProperties}><img src="/scooch/r-kazunori.webp" alt="Hand roll held over a dish of soy" /></div>
        <span className="cr-col cr-grow"><span className="cr-t-sub-em" style={{textDecoration: "line-through"} as CSSProperties}>KazuNori</span><span className="cr-t-foot">Was the pick</span></span>
      </div>
      <a className="cr-row" href="/scooch/Guests" data-go="Guests" style={{gap: "10px"} as CSSProperties}>
        <span className="cr-pile">
          <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
          <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-sihan.webp" alt="" /></span>
          <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-jonah.webp" alt="" /></span>
          <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
        </span>
        <span className="cr-col cr-grow"><span className="cr-t-sub-em">4 going</span></span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </a>
      <div className="cr-card" style={{padding: "12px",display: "flex",flexDirection: "column",gap: "10px"} as CSSProperties}>
        <div className="cr-row"><span className="cr-t-sub-em cr-grow">New picks</span><span className="cr-t-foot">Closes Sat 6 PM</span></div>
        <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
          <span className="cr-col" style={{flex: "1",gap: "4px",minWidth: "0"} as CSSProperties}>
            <div className="cr-photo " style={{aspectRatio: "4/3",borderRadius: "12px"} as CSSProperties}><img src="/scooch/r-diana.webp" alt="Taqueria Diana storefront on 2nd Ave" /></div>
            <span className="cr-t-cap2 cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}>Taqueria Diana</span>
          </span>
          <span className="cr-col" style={{flex: "1",gap: "4px",minWidth: "0"} as CSSProperties}>
            <div className="cr-photo " style={{aspectRatio: "4/3",borderRadius: "12px"} as CSSProperties}><img src="/scooch/r-joes.webp" alt="A cheese slice at Joe's Pizza" /></div>
            <span className="cr-t-cap2 cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}>Joe's Pizza</span>
          </span>
          <span className="cr-col" style={{flex: "1",gap: "4px",minWidth: "0"} as CSSProperties}>
            <div className="cr-photo " style={{aspectRatio: "4/3",borderRadius: "12px"} as CSSProperties}><img src="/scooch/r-7thst.webp" alt="7th Street Burger sign" /></div>
            <span className="cr-t-cap2 cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}>7th Street Burger</span>
          </span>
        </div>
      </div>
    </div>
    <div className="sc__bottom f2-bottom"><a className="cr-btn cr-btn--primary cr-btn--lg" href="/scooch/MealVote" data-go="MealVote">Vote now</a></div>
  </div>),

  VoteAfterDrop: (<div className="sc mx pb" data-theme="light">
    <i className="mtk mtk--birria" aria-hidden="true" hidden />
    {shared.PartCrNav}
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "14px"} as CSSProperties}>
      <div className="cr-col" style={{gap: "3px"} as CSSProperties}>
        <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
          <span className="cr-t-title2 cr-grow">Friday birria</span>
          <a className="mx-info" href="/scooch/HowVotingWorks" data-go="HowVotingWorks"><i className="ph ph-info cr-ico--sm" aria-hidden="true" />How voting works</a>
        </div>
        <span className="cr-t-foot" style={{display: "inline-flex",alignItems: "center",gap: "5px"} as CSSProperties}><i className="ph ph-clock cr-ico--sm" aria-hidden="true" />Closes Fri 5:30 PM</span>
      </div>
      {PartCrCardBirriaLandiaYou}
      <div className="cr-card" style={{padding: "12px",display: "flex",alignItems: "center",gap: "10px"} as CSSProperties}>
        <span className="po-voted" role="img" aria-label="You, Maya, Krittika and Matthew voted">
          <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
          <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
          <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
          <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
        </span>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true" hidden><img src="/scooch/a-jonah.webp" alt="" /></span>
        <span className="cr-t-sub-em cr-grow">Waiting on Jonah</span>
        <button className="cr-btn cr-btn--sm"><i className="ph ph-bell-ringing cr-ico--sm" aria-hidden="true" />Nudge</button>
      </div>
      <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/VoteClosedLive" data-go="VoteClosedLive">Close vote now</a>
      <a className="cr-btn cr-btn--lg" href="/scooch/HandPick" data-go="HandPick"><i className="ph ph-hand-pointing cr-ico--sm" aria-hidden="true" />Pick the place myself</a>
      <div className="cr-card" style={{padding: "12px 14px"} as CSSProperties}><a className="cr-row" href="/scooch/Guests" data-go="Guests" style={{gap: "10px"} as CSSProperties}>
          <span className="cr-pile">
            <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
            <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
            <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
            <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
          </span>
          <span className="cr-col cr-grow"><span className="cr-t-sub-em">4 going</span></span>
          <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
        </a></div>
    </div>
    <div className="cr-toast cr-glass" role="status" style={{position: "absolute",left: "16px",right: "16px",bottom: "40px",zIndex: "40",display: "flex",alignItems: "center",gap: "10px",padding: "12px 16px",borderRadius: "22px",height: "auto"} as CSSProperties}><i className="ph-fill ph-user-minus cr-ico" aria-hidden="true" /><span className="cr-t-sub-em">Priya's votes were removed</span></div>
  </div>),

  VoteAllVetoed: (<div className="sc mx pb" data-theme="light">
    {shared.PartCrNav}
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "10px"} as CSSProperties}>
      <i className="mtk mtk--birria" aria-hidden="true" hidden />
      <div className="cr-col" style={{gap: "3px"} as CSSProperties}>
        <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
          <span className="cr-t-title2 cr-grow">Pick a place</span>
          <a className="mx-info" href="/scooch/HowVotingWorks" data-go="HowVotingWorks"><i className="ph ph-info cr-ico--sm" aria-hidden="true" />How voting works</a>
        </div>
        <span className="cr-t-foot" style={{display: "inline-flex",alignItems: "center",gap: "5px"} as CSSProperties}><i className="ph ph-clock cr-ico--sm" aria-hidden="true" />Vote closed</span>
      </div>
      <div className="cr-banner cr-banner--pulled cr-banner--stack">
        <span className="cr-banner__icon"><i className="ph-bold ph-hand-pointing cr-ico" aria-hidden="true" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub-em">All 3 are out</span>
          <div className="cr-banner__actions"><a className="cr-btn cr-btn--sm cr-btn--primary" href="/scooch/HandPick" data-go="HandPick"><i className="ph-bold ph-hand-pointing cr-ico--sm" aria-hidden="true" />Pick the place</a></div>
        </span>
      </div>
      <article className="cr-card " role="group" aria-label="Birria-Landia" aria-roledescription="vote card" data-actions="Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch",opacity: ".62"} as CSSProperties}>
        <span className="cr-sr">Birria-Landia, out. Mexican, 13 min walk. For Maya, you and Matthew. Actions: Why.</span>
        <a href="/scooch/Place" data-go="Place" style={{position: "relative",width: "96px",flex: "none",borderRadius: "14px",overflow: "hidden",filter: "grayscale(.7) brightness(.75)"} as CSSProperties} aria-hidden="true" tabIndex={-1}>
          <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
          <span className="cr-badge" style={{position: "absolute",top: "6px",left: "6px",zIndex: "5",fontSize: "11px",background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Out</span>
        </a>
        <div className="cr-col cr-grow" style={{gap: "4px",minWidth: "0"} as CSSProperties}>
          <div className="cr-row" style={{gap: "6px"} as CSSProperties}><span className="cr-t-headline cr-grow cr-ellipsis" style={{textDecoration: "line-through"} as CSSProperties}>Birria-Landia</span></div>
          <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
            <span className="cr-t-foot cr-grow cr-ellipsis">Mexican<span className="f1-price" aria-label="Price $">$</span></span>
            <span className="mx-walk" role="text" aria-label="13 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />13 min</span>
          </div>
          <div className="cr-row" style={{marginTop: "auto",gap: "8px",minHeight: "44px"} as CSSProperties}><span className="cr-grow"><span className="mxv-pile" role="img" aria-label="3 yes, 2 no">
                <span className="mxv">
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
                  <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
                </span>
                <span className="mxv">
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
                  <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
                </span>
                <span className="mxv">
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
                  <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
                </span>
                <span className="mxv">
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-jonah.webp" alt="" /></span>
                  <i className="mxv__b mxv__b--no" aria-hidden="true"><i className="ph-bold ph-x " aria-hidden="true" /></i>
                </span>
                <span className="mxv">
                  <span className="cr-avatar" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties} aria-hidden="true">PS</span>
                  <i className="mxv__b mxv__b--no" aria-hidden="true"><i className="ph-bold ph-x " aria-hidden="true" /></i>
                </span>
              </span></span></div>
        </div>
      </article>
      <article className="cr-card " role="group" aria-label="Taqueria Diana" aria-roledescription="vote card" data-actions="Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch",opacity: ".62"} as CSSProperties}>
        <span className="cr-sr">Taqueria Diana, out. Mexican, 13 min walk. Krittika ranks it top 5. Actions: Why.</span>
        <a href="/scooch/Place" data-go="Place" style={{position: "relative",width: "96px",flex: "none",borderRadius: "14px",overflow: "hidden",filter: "grayscale(.7) brightness(.75)"} as CSSProperties} aria-hidden="true" tabIndex={-1}>
          <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-diana.webp" alt="Taqueria Diana storefront on 2nd Ave" /></div>
          <span className="cr-badge" style={{position: "absolute",top: "6px",left: "6px",zIndex: "5",fontSize: "11px",background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Out</span>
        </a>
        <div className="cr-col cr-grow" style={{gap: "4px",minWidth: "0"} as CSSProperties}>
          <div className="cr-row" style={{gap: "6px"} as CSSProperties}><span className="cr-t-headline cr-grow cr-ellipsis" style={{textDecoration: "line-through"} as CSSProperties}>Taqueria Diana</span></div>
          <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
            <span className="cr-t-foot cr-grow cr-ellipsis">Mexican<span className="f1-price" aria-label="Price $">$</span></span>
            <span className="mx-walk" role="text" aria-label="13 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />13 min</span>
          </div>
          <div className="cr-row" style={{marginTop: "auto",gap: "8px",minHeight: "44px"} as CSSProperties}><span className="cr-grow"><span className="mxv-pile" role="img" aria-label="2 yes, 2 no">
                <span className="mxv">
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
                  <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
                </span>
                <span className="mxv">
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
                  <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
                </span>
                <span className="mxv">
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
                  <i className="mxv__b mxv__b--no" aria-hidden="true"><i className="ph-bold ph-x " aria-hidden="true" /></i>
                </span>
                <span className="mxv">
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
                  <i className="mxv__b mxv__b--no" aria-hidden="true"><i className="ph-bold ph-x " aria-hidden="true" /></i>
                </span>
              </span></span></div>
        </div>
      </article>
      <article className="cr-card " role="group" aria-label="7th Street Burger" aria-roledescription="vote card" data-actions="Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch",opacity: ".62"} as CSSProperties}>
        <span className="cr-sr">7th Street Burger, out. Burgers, 17 min walk. Krittika and Matthew love it. Actions: Why.</span>
        {PartAPlace}
        <div className="cr-col cr-grow" style={{gap: "4px",minWidth: "0"} as CSSProperties}>
          <div className="cr-row" style={{gap: "6px"} as CSSProperties}><span className="cr-t-headline cr-grow cr-ellipsis" style={{textDecoration: "line-through"} as CSSProperties}>7th Street Burger</span></div>
          <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
            <span className="cr-t-foot cr-grow cr-ellipsis">Burgers<span className="f1-price" aria-label="Price $">$</span></span>
            <span className="mx-walk" role="text" aria-label="17 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />17 min</span>
          </div>
          <div className="cr-row" style={{marginTop: "auto",gap: "8px",minHeight: "44px"} as CSSProperties}><span className="cr-grow"><span className="mxv-pile" role="img" aria-label="1 yes, 2 no">
                <span className="mxv">
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
                  <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
                </span>
                <span className="mxv">
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
                  <i className="mxv__b mxv__b--no" aria-hidden="true"><i className="ph-bold ph-x " aria-hidden="true" /></i>
                </span>
                <span className="mxv">
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
                  <i className="mxv__b mxv__b--no" aria-hidden="true"><i className="ph-bold ph-x " aria-hidden="true" /></i>
                </span>
              </span></span></div>
        </div>
      </article>
    </div>
  </div>),

  VoteClosedLive: (<div className="sc mx pb" data-theme="light">
    {shared.PartCrNav}
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "10px"} as CSSProperties}>
      <i className="mtk mtk--birria" aria-hidden="true" hidden />
      <div className="cr-col" style={{gap: "3px"} as CSSProperties}>
        <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
          <span className="cr-t-title2 cr-grow">Pick a place</span>
          <a className="mx-info" href="/scooch/HowVotingWorks" data-go="HowVotingWorks"><i className="ph ph-info cr-ico--sm" aria-hidden="true" />How voting works</a>
        </div>
        <span className="cr-t-foot" style={{display: "inline-flex",alignItems: "center",gap: "5px"} as CSSProperties}><i className="ph ph-clock cr-ico--sm" aria-hidden="true" />Closed Fri 5:30 PM</span>
        <span className="cr-t-foot" style={{display: "inline-flex",alignItems: "center",gap: "5px",color: "var(--label)"} as CSSProperties}><i className="ph ph-fork-knife cr-ico--sm" aria-hidden="true" />You asked for birria</span>
      </div>
      <article className="cr-card gb-lockcard" role="group" aria-label="Birria-Landia" aria-roledescription="vote card" data-actions="Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch"} as CSSProperties}>
        <span className="cr-sr">Birria-Landia. Mexican, 13 min walk. For Maya, you and Matthew. Actions: Why.</span>
        <a href="/scooch/Place" data-go="Place" style={{position: "relative",width: "96px",flex: "none",borderRadius: "14px",overflow: "hidden"} as CSSProperties} aria-hidden="true" tabIndex={-1}><div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div></a>
        <div className="cr-col cr-grow" style={{gap: "4px",minWidth: "0"} as CSSProperties}>
          <div className="cr-row" style={{gap: "6px"} as CSSProperties}>
            <span className="cr-t-headline cr-grow cr-ellipsis">Birria-Landia</span>
            <a className="cr-btn cr-btn--plain" href="/scooch/WhyPick" data-go="WhyPick" style={{height: "24px",fontSize: "13px",padding: "0",color: "var(--label-2)"} as CSSProperties}>Why?</a>
          </div>
          <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
            <span className="cr-t-foot cr-grow cr-ellipsis">Mexican<span className="f1-price" aria-label="Price $">$</span></span>
            <span className="mx-walk" role="text" aria-label="13 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />13 min</span>
          </div>
          <span className="cr-t-foot cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}>For Maya, you and Matthew</span>
          {shared.PartMxAllergyMxShellfishAllergy}
          <div className="cr-row" style={{marginTop: "auto",gap: "8px",minHeight: "44px"} as CSSProperties}><span className="cr-grow"><span className="mxv-pile" role="img" aria-label="5 yes">
                <span className="mxv">
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
                  <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
                </span>
                <span className="mxv">
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
                  <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
                </span>
                <span className="mxv">
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
                  <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
                </span>
                <span className="mxv">
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
                  <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
                </span>
                <span className="mxv">
                  <span className="cr-avatar" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties} aria-hidden="true">PS</span>
                  <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
                </span>
              </span></span></div>
        </div>
      </article>
      <article className="cr-card gb-lockcard" role="group" aria-label="Taqueria Diana" aria-roledescription="vote card" data-actions="Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch"} as CSSProperties}>
        <span className="cr-sr">Taqueria Diana. Mexican, 13 min walk. Krittika ranks it top 5. Actions: Why.</span>
        <a href="/scooch/Place" data-go="Place" style={{position: "relative",width: "96px",flex: "none",borderRadius: "14px",overflow: "hidden"} as CSSProperties} aria-hidden="true" tabIndex={-1}><div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-diana.webp" alt="Taqueria Diana storefront on 2nd Ave" /></div></a>
        <div className="cr-col cr-grow" style={{gap: "4px",minWidth: "0"} as CSSProperties}>
          <div className="cr-row" style={{gap: "6px"} as CSSProperties}>
            <span className="cr-t-headline cr-grow cr-ellipsis">Taqueria Diana</span>
            <a className="cr-btn cr-btn--plain" href="/scooch/WhyPick" data-go="WhyPick" style={{height: "24px",fontSize: "13px",padding: "0",color: "var(--label-2)"} as CSSProperties}>Why?</a>
          </div>
          <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
            <span className="cr-t-foot cr-grow cr-ellipsis">Mexican<span className="f1-price" aria-label="Price $">$</span></span>
            <span className="mx-walk" role="text" aria-label="13 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />13 min</span>
          </div>
          <span className="cr-t-foot cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}>Krittika ranks it top 5</span>
          <div className="cr-row" style={{marginTop: "auto",gap: "8px",minHeight: "44px"} as CSSProperties}><span className="cr-grow">{PartMxvPileYes}</span></div>
        </div>
      </article>
      <article className="cr-card " role="group" aria-label="7th Street Burger" aria-roledescription="vote card" data-actions="Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch",opacity: ".62"} as CSSProperties}>
        <span className="cr-sr">7th Street Burger, out. Burgers, 17 min walk. Krittika and Matthew love it. Actions: Why.</span>
        {PartAPlace}
        <div className="cr-col cr-grow" style={{gap: "4px",minWidth: "0"} as CSSProperties}>
          <div className="cr-row" style={{gap: "6px"} as CSSProperties}><span className="cr-t-headline cr-grow cr-ellipsis" style={{textDecoration: "line-through"} as CSSProperties}>7th Street Burger</span></div>
          <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
            <span className="cr-t-foot cr-grow cr-ellipsis">Burgers<span className="f1-price" aria-label="Price $">$</span></span>
            <span className="mx-walk" role="text" aria-label="17 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />17 min</span>
          </div>
          <div className="cr-row" style={{marginTop: "auto",gap: "8px",minHeight: "44px"} as CSSProperties}><span className="cr-grow"><span className="mxv-pile" role="img" aria-label="2 yes, 2 no">
                <span className="mxv">
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
                  <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
                </span>
                <span className="mxv">
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
                  <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
                </span>
                <span className="mxv">
                  <span className="cr-avatar" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties} aria-hidden="true">PS</span>
                  <i className="mxv__b mxv__b--no" aria-hidden="true"><i className="ph-bold ph-x " aria-hidden="true" /></i>
                </span>
                <span className="mxv">
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
                  <i className="mxv__b mxv__b--no" aria-hidden="true"><i className="ph-bold ph-x " aria-hidden="true" /></i>
                </span>
              </span></span></div>
        </div>
      </article>
    </div>
    <div className="cr-toast cr-glass" role="status" style={{position: "absolute",left: "16px",right: "16px",bottom: "40px",zIndex: "40",display: "flex",alignItems: "center",gap: "10px",padding: "12px 16px",borderRadius: "22px",height: "auto"} as CSSProperties}>
      <i className="ph-fill ph-lock-simple cr-ico" aria-hidden="true" />
      <span className="cr-t-sub-em">Vote closed</span>
      <a href="/scooch/MealDecided" data-go="MealDecided" style={{color: "var(--label)",fontWeight: "600",textDecoration: "underline",marginLeft: "auto"} as CSSProperties}>See the pick</a>
    </div>
  </div>),

  VoteDone: (<div className="sc mx pb sc--stacked sz-voted" data-theme="light">
    <div className="sc__stack" aria-hidden="true" inert>
      <i className="mtk mtk--birria" aria-hidden="true" hidden />
      {shared.PartCrNav}
      <div className="sc__scroll" style={{paddingTop: "104px",gap: "14px"} as CSSProperties}>
        <div className="cr-col" style={{gap: "3px"} as CSSProperties}>
          <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
            <span className="cr-t-title2 cr-grow">Friday birria</span>
            <a className="mx-info" href="/scooch/HowVotingWorks" data-go="HowVotingWorks"><i className="ph ph-info cr-ico--sm" aria-hidden="true" />How voting works</a>
          </div>
          <span className="cr-t-foot" style={{display: "inline-flex",alignItems: "center",gap: "5px"} as CSSProperties}><i className="ph ph-clock cr-ico--sm" aria-hidden="true" />Closes Fri 5:30 PM</span>
        </div>
        {PartCrCardBirriaLandiaYou}
        {PartCrCardPSWaitingOn}
        <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/VoteClosedLive" data-go="VoteClosedLive">Close vote now</a>
        <a className="cr-btn cr-btn--lg" href="/scooch/HandPick" data-go="HandPick"><i className="ph ph-hand-pointing cr-ico--sm" aria-hidden="true" />Pick the place myself</a>
      </div>
    </div>
    <div className="sc__sheet sc__sheet--large"><div className="cr-sheet sz-voted__sheet" role="dialog" aria-modal="true" aria-labelledby="sz-voted-h">
        <div className="sz-voted__moment" role="status">
          <span className="sz-moment sz-moment--lg" aria-hidden="true"><i className="ph ph-check" /></span>
          <h1 className="sz-voted__h" id="sz-voted-h">Your vote's in</h1>
          <p className="sz-voted__sub">Sealed till Fri 5:30 PM. Waiting on Jonah.</p>
        </div>
        <div className="sz-voted__actions">
          <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/HostVote" data-go="HostVote">Done</a>
          <a className="cr-btn cr-btn--plain cr-btn--lg sz-voted__alt" href="/scooch/MealVote" data-go="MealVote">Change votes</a>
        </div>
      </div></div>
  </div>),

  VoteDuo: (<div className="sc mx pb" data-theme="light">
    <i className="mtk mtk--rolls" aria-hidden="true" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Meals" data-go="Meals" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">Saturday rolls</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    {PartScScrollItMatch}
    <div className="sc__bottom"><div className="cr-glass" style={{borderRadius: "30px",padding: "6px 6px 6px 18px",display: "flex",alignItems: "center",gap: "10px"} as CSSProperties}>
        <span className="cr-t-foot cr-grow" style={{color: "var(--label)",display: "inline-flex",alignItems: "center",gap: "5px"} as CSSProperties}><i className="ph ph-clock cr-ico--sm" aria-hidden="true" />Sat 7:30 PM</span>
        <a className="cr-btn cr-btn--primary" href="/scooch/VoteDuoLocked" data-go="VoteDuoLocked" style={{height: "44px",padding: "0 22px"} as CSSProperties}>Lock it in</a>
      </div></div>
  </div>),

  VoteDuoLocked: (<div className="sc mx pb" data-theme="light">
    <i className="mtk mtk--rolls" aria-hidden="true" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Meals" data-go="Meals" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">Saturday rolls</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    {PartScScrollItMatch}
    <div className="sc__bottom"><div className="cr-glass" style={{borderRadius: "30px",padding: "6px 6px 6px 18px",display: "flex",alignItems: "center",gap: "10px"} as CSSProperties}>
        <span className="cr-t-foot cr-grow" style={{color: "var(--label)",display: "inline-flex",alignItems: "center",gap: "5px"} as CSSProperties}><i className="ph ph-clock cr-ico--sm" aria-hidden="true" />Sat 7:30 PM</span>
        <a className="cr-btn cr-btn--primary" href="/scooch/Meals" data-go="Meals" style={{height: "44px",padding: "0 22px"} as CSSProperties}>Done</a>
      </div></div>
    <div className="cr-toast cr-glass" role="status" style={{position: "absolute",left: "16px",right: "16px",bottom: "120px",zIndex: "40",display: "flex",alignItems: "center",gap: "10px",padding: "12px 16px",borderRadius: "22px"} as CSSProperties}>
      <i className="ph-fill ph-check-circle cr-ico" aria-hidden="true" />
      <span className="cr-t-sub-em">Prince Street Pizza it is</span>
      <a href="#" style={{color: "var(--label)",fontWeight: "600",textDecoration: "underline",marginLeft: "auto"} as CSSProperties}>Undo</a>
    </div>
  </div>),

  VoteHostPicking: (<div className="sc mx pb" data-theme="light">
    <i className="mtk mtk--dumplings" aria-hidden="true" hidden />
    {shared.PartCrNav8}
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "10px"} as CSSProperties}>
      <div className="cr-col" style={{gap: "3px"} as CSSProperties}>
        <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
          <span className="cr-t-title2 cr-grow">Pick a place</span>
          <a className="mx-info" href="/scooch/HowVotingWorks" data-go="HowVotingWorks"><i className="ph ph-info cr-ico--sm" aria-hidden="true" />How voting works</a>
        </div>
        <span className="cr-t-foot" style={{display: "inline-flex",alignItems: "center",gap: "5px"} as CSSProperties}><i className="ph ph-clock cr-ico--sm" aria-hidden="true" />Vote closed</span>
      </div>
      <article className="cr-card gb-lockcard" role="group" aria-label="Vanessa's" aria-roledescription="vote card" data-actions="Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch"} as CSSProperties}>
        <span className="cr-sr">Vanessa's. Dumplings, 23 min walk. Krittika's pick. Actions: Why.</span>
        <a href="/scooch/Place" data-go="Place" style={{position: "relative",width: "96px",flex: "none",borderRadius: "14px",overflow: "hidden"} as CSSProperties} aria-hidden="true" tabIndex={-1}><div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-vanessas.webp" alt="Cooks at the Vanessa's Dumpling House stoves" /></div></a>
        <div className="cr-col cr-grow" style={{gap: "4px",minWidth: "0"} as CSSProperties}>
          <div className="cr-row" style={{gap: "6px"} as CSSProperties}>
            <span className="cr-t-headline cr-grow cr-ellipsis">Vanessa's</span>
            <a className="cr-btn cr-btn--plain" href="/scooch/WhyPick" data-go="WhyPick" style={{height: "24px",fontSize: "13px",padding: "0",color: "var(--label-2)"} as CSSProperties}>Why?</a>
          </div>
          <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
            <span className="cr-t-foot cr-grow cr-ellipsis">Dumplings<span className="f1-price" aria-label="Price $">$</span></span>
            <span className="mx-walk" role="text" aria-label="23 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />23 min</span>
          </div>
          <span className="cr-t-foot cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}>Krittika's pick</span>
          {shared.PartMxAllergyMxShellfishAllergy3}
          <div className="cr-row" style={{marginTop: "auto",gap: "8px",minHeight: "44px"} as CSSProperties}><span className="cr-grow" /></div>
        </div>
      </article>
      <article className="cr-card gb-lockcard" role="group" aria-label="Kati Roll Company" aria-roledescription="vote card" data-actions="Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch"} as CSSProperties}>
        <span className="cr-sr">Kati Roll Company. Indian, 4 min walk. New to the whole table. Actions: Why.</span>
        <a href="/scooch/Place" data-go="Place" style={{position: "relative",width: "96px",flex: "none",borderRadius: "14px",overflow: "hidden"} as CSSProperties} aria-hidden="true" tabIndex={-1}><div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-kati.webp" alt="Chicken kati roll" /></div></a>
        <div className="cr-col cr-grow" style={{gap: "4px",minWidth: "0"} as CSSProperties}>
          <div className="cr-row" style={{gap: "6px"} as CSSProperties}>
            <span className="cr-t-headline cr-grow cr-ellipsis">Kati Roll Company</span>
            <a className="cr-btn cr-btn--plain" href="/scooch/WhyPick" data-go="WhyPick" style={{height: "24px",fontSize: "13px",padding: "0",color: "var(--label-2)"} as CSSProperties}>Why?</a>
          </div>
          <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
            <span className="cr-t-foot cr-grow cr-ellipsis">Indian<span className="f1-price" aria-label="Price $">$</span></span>
            <span className="mx-walk" role="text" aria-label="4 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />4 min</span>
          </div>
          <span className="cr-t-foot cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}>New to the whole table</span>
          <div className="cr-row" style={{marginTop: "auto",gap: "8px",minHeight: "44px"} as CSSProperties}><span className="cr-grow" /></div>
        </div>
      </article>
      <article className="cr-card gb-lockcard" role="group" aria-label="Prince Street Pizza" aria-roledescription="vote card" data-actions="Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch"} as CSSProperties}>
        <span className="cr-sr">Prince Street Pizza. Pizza, 14 min walk. Your #7. Actions: Why.</span>
        <a href="/scooch/Place" data-go="Place" style={{position: "relative",width: "96px",flex: "none",borderRadius: "14px",overflow: "hidden"} as CSSProperties} aria-hidden="true" tabIndex={-1}><div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-prince.webp" alt="Prince Street Pizza square slice" /></div></a>
        <div className="cr-col cr-grow" style={{gap: "4px",minWidth: "0"} as CSSProperties}>
          <div className="cr-row" style={{gap: "6px"} as CSSProperties}>
            <span className="cr-t-headline cr-grow cr-ellipsis">Prince Street Pizza</span>
            <a className="cr-btn cr-btn--plain" href="/scooch/WhyPick" data-go="WhyPick" style={{height: "24px",fontSize: "13px",padding: "0",color: "var(--label-2)"} as CSSProperties}>Why?</a>
          </div>
          <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
            <span className="cr-t-foot cr-grow cr-ellipsis">Pizza<span className="f1-price" aria-label="Price $">$</span></span>
            <span className="mx-walk" role="text" aria-label="14 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />14 min</span>
          </div>
          <span className="cr-t-foot cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}>Your #7</span>
          <div className="cr-row" style={{marginTop: "auto",gap: "8px",minHeight: "44px"} as CSSProperties}><span className="cr-grow" /></div>
        </div>
      </article>
    </div>
    <div className="sc__bottom"><div className="cr-glass" style={{borderRadius: "30px",padding: "8px 18px 8px 8px",display: "flex",alignItems: "center",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
        <span className="cr-t-sub-em cr-grow">Waiting on Krittika to pick</span>
        <i className="ph ph-hourglass-medium cr-ico" aria-hidden="true" style={{color: "var(--label-2)"} as CSSProperties} />
      </div></div>
  </div>),

  VoteOpenDinner: (<div className="sc mx pb" data-theme="light">
    <i className="mtk mtk--tacos" aria-hidden="true" hidden />
    {PartCrNav12}
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "10px"} as CSSProperties}>
      <div className="cr-col" style={{gap: "3px"} as CSSProperties}>
        <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
          <span className="cr-t-title2 cr-grow">Pick a place</span>
          <a className="mx-info" href="/scooch/HowVotingWorks" data-go="HowVotingWorks"><i className="ph ph-info cr-ico--sm" aria-hidden="true" />How voting works</a>
        </div>
        <span className="cr-t-foot" style={{display: "inline-flex",alignItems: "center",gap: "5px"} as CSSProperties}><i className="ph ph-clock cr-ico--sm" aria-hidden="true" />Closes Fri 5:30 PM</span>
      </div>
      {shared.PartCrCardTaqueriaDiana}
      <article className="cr-card " role="group" aria-label="Kati Roll Company" aria-roledescription="vote card" data-actions="Approve, Veto, Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch"} as CSSProperties}>
        <span className="cr-sr">Kati Roll Company. Indian, 4 min walk. New to the whole table. Actions: Approve, Veto, Why.</span>
        <a href="/scooch/Place" data-go="Place" style={{position: "relative",width: "96px",flex: "none",borderRadius: "14px",overflow: "hidden"} as CSSProperties} aria-hidden="true" tabIndex={-1}><div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-kati.webp" alt="Chicken kati roll" /></div></a>
        {shared.PartCrColCrKatiRoll}
      </article>
      <article className="cr-card " role="group" aria-label="Prince Street Pizza" aria-roledescription="vote card" data-actions="Approve, Veto, Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch"} as CSSProperties}>
        <span className="cr-sr">Prince Street Pizza. Pizza, 14 min walk. You'd go back. Actions: Approve, Veto, Why.</span>
        <a href="/scooch/Place" data-go="Place" style={{position: "relative",width: "96px",flex: "none",borderRadius: "14px",overflow: "hidden"} as CSSProperties} aria-hidden="true" tabIndex={-1}><div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-prince.webp" alt="Prince Street Pizza square slice" /></div></a>
        <div className="cr-col cr-grow" style={{gap: "4px",minWidth: "0"} as CSSProperties}>
          <div className="cr-row" style={{gap: "6px"} as CSSProperties}>
            <span className="cr-t-headline cr-grow cr-ellipsis">Prince Street Pizza</span>
            <a className="cr-btn cr-btn--plain" href="/scooch/WhyPick" data-go="WhyPick" style={{height: "24px",fontSize: "13px",padding: "0",color: "var(--label-2)"} as CSSProperties}>Why?</a>
          </div>
          <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
            <span className="cr-t-foot cr-grow cr-ellipsis">Pizza<span className="f1-price" aria-label="Price $">$</span></span>
            <span className="mx-walk" role="text" aria-label="14 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />14 min</span>
          </div>
          <span className="cr-t-foot cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}>You'd go back</span>
          {shared.PartCrRow3}
        </div>
      </article>
    </div>
    <div className="cr-toast cr-glass" role="status" style={{position: "absolute",left: "16px",right: "16px",bottom: "100px",zIndex: "40",display: "flex",alignItems: "center",gap: "10px",padding: "12px 16px",borderRadius: "22px"} as CSSProperties}><i className="ph-fill ph-paper-plane-tilt cr-ico" aria-hidden="true" /><span className="cr-t-sub-em">Vote's open</span></div>
    <div className="sc__bottom"><div className="cr-glass" style={{borderRadius: "30px",padding: "6px 6px 6px 18px",display: "flex",alignItems: "center",gap: "10px"} as CSSProperties}>
        <span className="cr-t-foot cr-grow" style={{color: "var(--label)"} as CSSProperties}>Waiting on everyone</span>
        <a className="cr-btn cr-btn--primary" href="/scooch/HostNext" data-go="HostNext" style={{height: "44px",padding: "0 22px"} as CSSProperties}>Done</a>
      </div></div>
  </div>),

  VoteShuffle: (<div className="sc mx pb" data-theme="light">
    {shared.PartCrNav}
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "10px"} as CSSProperties}>
      <i className="mtk mtk--birria" aria-hidden="true" hidden />
      {shared.PartCrColPickPlaceHow}
      <article className="cr-card mx-deal mx-deal--1" role="group" aria-label="Birria-Landia" aria-roledescription="vote card" data-actions="Approve, Veto, Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch"} as CSSProperties}>
        <span className="cr-sr">Birria-Landia. Mexican, 13 min walk. For Maya, you and Matthew. Actions: Approve, Veto, Why.</span>
        <a href="/scooch/Place" data-go="Place" style={{position: "relative",width: "96px",flex: "none",borderRadius: "14px",overflow: "hidden"} as CSSProperties} aria-hidden="true" tabIndex={-1}><div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div></a>
        <div className="cr-col cr-grow" style={{gap: "4px",minWidth: "0"} as CSSProperties}>
          <div className="cr-row" style={{gap: "6px"} as CSSProperties}>
            <span className="cr-t-headline cr-grow cr-ellipsis">Birria-Landia</span>
            <a className="cr-btn cr-btn--plain" href="/scooch/WhyPick" data-go="WhyPick" style={{height: "24px",fontSize: "13px",padding: "0",color: "var(--label-2)"} as CSSProperties}>Why?</a>
          </div>
          <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
            <span className="cr-t-foot cr-grow cr-ellipsis">Mexican<span className="f1-price" aria-label="Price $">$</span></span>
            <span className="mx-walk" role="text" aria-label="13 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />13 min</span>
          </div>
          <span className="cr-t-foot cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}>For Maya, you and Matthew</span>
          {shared.PartMxAllergyMxShellfishAllergy}
          <div className="cr-row" style={{marginTop: "auto",gap: "8px",minHeight: "44px"} as CSSProperties}>
            <span className="cr-grow" />
            <a className="cr-vote__btn cr-vote__btn--veto" href="/scooch/VoteVetoed" data-go="VoteVetoed" style={{width: "44px",height: "44px",fontSize: "20px"} as CSSProperties} aria-label="Veto Birria-Landia"><i className="ph-bold ph-x " aria-hidden="true" /></a>
            <a className="cr-vote__btn cr-vote__btn--yes" href="/scooch/MealVote" data-go="MealVote" style={{width: "44px",height: "44px",fontSize: "20px"} as CSSProperties} aria-label="Approve Birria-Landia" aria-pressed="false"><i className="ph-bold ph-check " aria-hidden="true" /></a>
          </div>
        </div>
      </article>
      <article className="cr-card mx-deal mx-deal--2" role="group" aria-label="Taqueria Diana" aria-roledescription="vote card" data-actions="Approve, Veto, Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch"} as CSSProperties}>
        <span className="cr-sr">Taqueria Diana. Mexican, 13 min walk. Krittika ranks it top 5. Actions: Approve, Veto, Why.</span>
        <a href="/scooch/Place" data-go="Place" style={{position: "relative",width: "96px",flex: "none",borderRadius: "14px",overflow: "hidden"} as CSSProperties} aria-hidden="true" tabIndex={-1}><div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-diana.webp" alt="Taqueria Diana storefront on 2nd Ave" /></div></a>
        {shared.PartCrColCrTaqueriaDianaWhy}
      </article>
      <article className="cr-card mx-deal mx-deal--3" role="group" aria-label="7th Street Burger" aria-roledescription="vote card" data-actions="Approve, Veto, Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch"} as CSSProperties}>
        <span className="cr-sr">7th Street Burger. Burgers, 17 min walk. Krittika and Matthew love it. Actions: Approve, Veto, Why.</span>
        <a href="/scooch/Place" data-go="Place" style={{position: "relative",width: "96px",flex: "none",borderRadius: "14px",overflow: "hidden"} as CSSProperties} aria-hidden="true" tabIndex={-1}>
          <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-7thst.webp" alt="7th Street Burger sign" /></div>
          <span className="cr-badge cr-badge--over" style={{position: "absolute",top: "6px",left: "6px",zIndex: "5",fontSize: "11px"} as CSSProperties}>Wildcard</span>
        </a>
        {shared.PartCrColCrThStreet}
      </article>
    </div>
    <div className="cr-toast cr-glass" role="status" style={{position: "absolute",left: "16px",right: "16px",bottom: "100px",zIndex: "40",display: "flex",alignItems: "center",gap: "10px",padding: "12px 16px",borderRadius: "22px"} as CSSProperties}><i className="ph-fill ph-paper-plane-tilt cr-ico" aria-hidden="true" /><span className="cr-t-sub-em">Vote's open</span></div>
    <div className="sc__bottom"><div className="cr-glass" style={{borderRadius: "30px",padding: "6px 6px 6px 18px",display: "flex",alignItems: "center",gap: "10px"} as CSSProperties}>
        <span className="cr-t-foot cr-grow" style={{color: "var(--label)"} as CSSProperties}>Waiting on you</span>
        <a className="cr-btn cr-btn--primary" href="/scooch/VoteDone" data-go="VoteDone" style={{height: "44px",padding: "0 22px"} as CSSProperties}>Done</a>
      </div></div>
  </div>),

  VoteTie: (<div className="sc mx pb" data-theme="light">
    <i className="mtk mtk--tacos" aria-hidden="true" hidden />
    {PartCrNav12}
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "10px"} as CSSProperties}>
      <div className="cr-col" style={{gap: "3px"} as CSSProperties}>
        <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
          <span className="cr-t-title2 cr-grow">Friday dinner</span>
          <a className="mx-info" href="/scooch/HowVotingWorks" data-go="HowVotingWorks"><i className="ph ph-info cr-ico--sm" aria-hidden="true" />How voting works</a>
        </div>
        <span className="cr-t-foot" style={{display: "inline-flex",alignItems: "center",gap: "5px"} as CSSProperties}><i className="ph ph-clock cr-ico--sm" aria-hidden="true" />Vote closed</span>
      </div>
      <div className="cr-banner cr-banner--pulled">
        <span className="cr-banner__icon"><i className="ph-bold ph-scales cr-ico" aria-hidden="true" /></span>
        <span className="cr-t-sub-em cr-grow">It's a tie. You pick.</span>
      </div>
      <article className="cr-card " role="group" aria-label="Taqueria Diana" aria-roledescription="vote card" data-actions="Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch"} as CSSProperties}>
        <span className="cr-sr">Taqueria Diana. Mexican, 13 min walk. Krittika ranks it top 5. Actions: Why.</span>
        <a href="/scooch/Place" data-go="Place" style={{position: "relative",width: "96px",flex: "none",borderRadius: "14px",overflow: "hidden"} as CSSProperties} aria-hidden="true" tabIndex={-1}><div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-diana.webp" alt="Taqueria Diana storefront on 2nd Ave" /></div></a>
        <div className="cr-col cr-grow" style={{gap: "4px",minWidth: "0"} as CSSProperties}>
          <div className="cr-row" style={{gap: "6px"} as CSSProperties}>
            <span className="cr-t-headline cr-grow cr-ellipsis">Taqueria Diana</span>
            <a className="cr-btn cr-btn--plain" href="/scooch/WhyPick" data-go="WhyPick" style={{height: "24px",fontSize: "13px",padding: "0",color: "var(--label-2)"} as CSSProperties}>Why?</a>
          </div>
          <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
            <span className="cr-t-foot cr-grow cr-ellipsis">Mexican<span className="f1-price" aria-label="Price $">$</span></span>
            <span className="mx-walk" role="text" aria-label="13 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />13 min</span>
          </div>
          <span className="cr-t-foot cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}>Krittika ranks it top 5</span>
          <div className="cr-row" style={{marginTop: "auto",gap: "8px",minHeight: "44px"} as CSSProperties}><span className="cr-grow"><span className="mxv-pile" role="img" aria-label="3 yes">
                <span className="mxv">
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
                  <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
                </span>
                <span className="mxv">
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
                  <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
                </span>
                <span className="mxv">
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
                  <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
                </span>
              </span></span></div>
        </div>
      </article>
      <article className="cr-card " role="group" aria-label="Prince Street Pizza" aria-roledescription="vote card" data-actions="Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch"} as CSSProperties}>
        <span className="cr-sr">Prince Street Pizza. Pizza, 14 min walk. You'd go back. Actions: Why.</span>
        <a href="/scooch/Place" data-go="Place" style={{position: "relative",width: "96px",flex: "none",borderRadius: "14px",overflow: "hidden"} as CSSProperties} aria-hidden="true" tabIndex={-1}><div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-prince.webp" alt="Prince Street Pizza square slice" /></div></a>
        <div className="cr-col cr-grow" style={{gap: "4px",minWidth: "0"} as CSSProperties}>
          <div className="cr-row" style={{gap: "6px"} as CSSProperties}>
            <span className="cr-t-headline cr-grow cr-ellipsis">Prince Street Pizza</span>
            <a className="cr-btn cr-btn--plain" href="/scooch/WhyPick" data-go="WhyPick" style={{height: "24px",fontSize: "13px",padding: "0",color: "var(--label-2)"} as CSSProperties}>Why?</a>
          </div>
          <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
            <span className="cr-t-foot cr-grow cr-ellipsis">Pizza<span className="f1-price" aria-label="Price $">$</span></span>
            <span className="mx-walk" role="text" aria-label="14 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />14 min</span>
          </div>
          <span className="cr-t-foot cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}>You'd go back</span>
          <div className="cr-row" style={{marginTop: "auto",gap: "8px",minHeight: "44px"} as CSSProperties}><span className="cr-grow"><span className="mxv-pile" role="img" aria-label="3 yes">
                <span className="mxv">
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
                  <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
                </span>
                <span className="mxv">
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
                  <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
                </span>
                <span className="mxv">
                  <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
                  <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
                </span>
              </span></span></div>
        </div>
      </article>
      <div className="cr-col" style={{gap: "10px"} as CSSProperties}>
        <a className="cr-btn cr-btn--lg" href="/scooch/MealDecidedBook" data-go="MealDecidedBook" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Pick Taqueria Diana</a>
        <button className="cr-btn cr-btn--lg" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Pick Prince Street Pizza</button>
      </div>
      <div className="cr-row" style={{gap: "10px",opacity: ".62",padding: "2px 4px"} as CSSProperties}>
        <div className="cr-photo " style={{width: "40px",height: "40px",aspectRatio: "1",borderRadius: "10px",flex: "none"} as CSSProperties}><img src="/scooch/r-kati.webp" alt="Chicken kati roll" /></div>
        <span className="cr-t-sub cr-grow">Kati Roll Company</span>
        <span className="mxv-pile" role="img" aria-label="1 yes"><span className="mxv">
            <span className="cr-avatar" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties} aria-hidden="true">PS</span>
            <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
          </span></span>
      </div>
      <div className="cr-card" style={{padding: "12px 14px"} as CSSProperties}><a className="cr-row" href="/scooch/Guests" data-go="Guests" style={{gap: "10px"} as CSSProperties}>
          {shared.PartCrPilePS}
          <span className="cr-col cr-grow"><span className="cr-t-sub-em">5 going</span></span>
          <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
        </a></div>
    </div>
  </div>),

  VoteVetoed: (<div className="sc mx pb" data-theme="light">
    {shared.PartCrNav}
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "10px"} as CSSProperties}>
      <i className="mtk mtk--birria" aria-hidden="true" hidden />
      {shared.PartCrColPickPlaceHow}
      <article className="cr-card " role="group" aria-label="Birria-Landia" aria-roledescription="vote card" data-actions="Approve, Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch"} as CSSProperties}>
        <span className="cr-sr">Birria-Landia. Mexican, 13 min walk. For Maya, you and Matthew. Actions: Approve, Why.</span>
        <a href="/scooch/Place" data-go="Place" style={{position: "relative",width: "96px",flex: "none",borderRadius: "14px",overflow: "hidden"} as CSSProperties} aria-hidden="true" tabIndex={-1}><div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div></a>
        <div className="cr-col cr-grow" style={{gap: "4px",minWidth: "0"} as CSSProperties}>
          <div className="cr-row" style={{gap: "6px"} as CSSProperties}>
            <span className="cr-t-headline cr-grow cr-ellipsis">Birria-Landia</span>
            <a className="cr-btn cr-btn--plain" href="/scooch/WhyPick" data-go="WhyPick" style={{height: "24px",fontSize: "13px",padding: "0",color: "var(--label-2)"} as CSSProperties}>Why?</a>
          </div>
          <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
            <span className="cr-t-foot cr-grow cr-ellipsis">Mexican<span className="f1-price" aria-label="Price $">$</span></span>
            <span className="mx-walk" role="text" aria-label="13 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />13 min</span>
          </div>
          <span className="cr-t-foot cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}>For Maya, you and Matthew</span>
          {shared.PartMxAllergyMxShellfishAllergy}
          <div className="cr-row" style={{marginTop: "auto",gap: "8px",minHeight: "44px"} as CSSProperties}>
            <span className="cr-grow" />
            <button className="cr-vote__btn cr-vote__btn--yes is-on" style={{width: "44px",height: "44px",fontSize: "20px"} as CSSProperties} aria-label="Approve Birria-Landia" aria-pressed="true"><i className="ph-bold ph-check " aria-hidden="true" /></button>
          </div>
        </div>
      </article>
      <article className="cr-card " role="group" aria-label="Taqueria Diana" aria-roledescription="vote card" data-actions="Approve, Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch"} as CSSProperties}>
        <span className="cr-sr">Taqueria Diana. Mexican, 13 min walk. Krittika ranks it top 5. Actions: Approve, Why.</span>
        <a href="/scooch/Place" data-go="Place" style={{position: "relative",width: "96px",flex: "none",borderRadius: "14px",overflow: "hidden"} as CSSProperties} aria-hidden="true" tabIndex={-1}><div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-diana.webp" alt="Taqueria Diana storefront on 2nd Ave" /></div></a>
        <div className="cr-col cr-grow" style={{gap: "4px",minWidth: "0"} as CSSProperties}>
          <div className="cr-row" style={{gap: "6px"} as CSSProperties}>
            <span className="cr-t-headline cr-grow cr-ellipsis">Taqueria Diana</span>
            <a className="cr-btn cr-btn--plain" href="/scooch/WhyPick" data-go="WhyPick" style={{height: "24px",fontSize: "13px",padding: "0",color: "var(--label-2)"} as CSSProperties}>Why?</a>
          </div>
          <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
            <span className="cr-t-foot cr-grow cr-ellipsis">Mexican<span className="f1-price" aria-label="Price $">$</span></span>
            <span className="mx-walk" role="text" aria-label="13 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />13 min</span>
          </div>
          <span className="cr-t-foot cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}>Krittika ranks it top 5</span>
          <div className="cr-row" style={{marginTop: "auto",gap: "8px",minHeight: "44px"} as CSSProperties}>
            <span className="cr-grow" />
            <button className="cr-vote__btn cr-vote__btn--yes" style={{width: "44px",height: "44px",fontSize: "20px"} as CSSProperties} aria-label="Approve Taqueria Diana" aria-pressed="false"><i className="ph-bold ph-check " aria-hidden="true" /></button>
          </div>
        </div>
      </article>
      <article className="cr-card " role="group" aria-label="7th Street Burger" aria-roledescription="vote card" data-actions="Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch"} as CSSProperties}>
        <span className="cr-sr">7th Street Burger, out. Burgers, 17 min walk. Krittika and Matthew love it. Actions: Why.</span>
        <a href="/scooch/Place" data-go="Place" style={{position: "relative",width: "96px",flex: "none",borderRadius: "14px",overflow: "hidden"} as CSSProperties} aria-hidden="true" tabIndex={-1}>
          <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-7thst.webp" alt="7th Street Burger sign" /></div>
          <span className="cr-badge" style={{position: "absolute",top: "6px",left: "6px",zIndex: "5",fontSize: "11px",background: "var(--label)",color: "var(--bg)"} as CSSProperties}>You vetoed</span>
        </a>
        <div className="cr-col cr-grow" style={{gap: "4px",minWidth: "0"} as CSSProperties}>
          <div className="cr-row" style={{gap: "6px"} as CSSProperties}><span className="cr-t-headline cr-grow cr-ellipsis">7th Street Burger</span></div>
          <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
            <span className="cr-t-foot cr-grow cr-ellipsis">Burgers<span className="f1-price" aria-label="Price $">$</span></span>
            <span className="mx-walk" role="text" aria-label="17 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />17 min</span>
          </div>
          <div className="cr-row" style={{marginTop: "auto",gap: "8px",minHeight: "44px"} as CSSProperties}><span className="cr-grow" /></div>
        </div>
      </article>
    </div>
    <div className="cr-toast cr-glass" role="status" style={{position: "absolute",left: "16px",right: "16px",bottom: "100px",zIndex: "40",display: "flex",alignItems: "center",gap: "10px",padding: "12px 16px",borderRadius: "22px"} as CSSProperties}>
      <i className="ph-fill ph-x-circle cr-ico" aria-hidden="true" />
      <span className="cr-t-sub-em">You vetoed 7th Street Burger</span>
      <a href="#" style={{color: "var(--label)",fontWeight: "600",textDecoration: "underline",marginLeft: "auto"} as CSSProperties}>Undo</a>
    </div>
    <div className="sc__bottom"><div className="cr-glass" style={{borderRadius: "30px",padding: "6px 6px 6px 18px",display: "flex",alignItems: "center",gap: "10px"} as CSSProperties}>
        {PartPoVotedYouMaya}
        <span className="cr-t-foot cr-grow" style={{color: "var(--label)"} as CSSProperties}>Waiting on Jonah</span>
        <a className="cr-btn cr-btn--primary" href="/scooch/VoteDone" data-go="VoteDone" style={{height: "44px",padding: "0 22px"} as CSSProperties}>Done</a>
      </div></div>
  </div>),

  WhyPick: (<div className="sc mx pb" data-theme="light">
    {shared.PartCrNav}
    {shared.PartScScrollPickPlaceHow}
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealVote" data-go="MealVote" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Why this place</span>
          <span style={{width: "44px"} as CSSProperties} />
        </div>
        <a className="cr-row-item qp-placerow" href="/scooch/Place" data-go="Place">
          <div className="cr-photo " style={{width: "48px",height: "48px",aspectRatio: "1",borderRadius: "12px",flex: "none"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
          <span className="cr-col cr-grow" style={{minWidth: "0",gap: "2px"} as CSSProperties}><span className="cr-t-sub-em cr-ellipsis">Birria-Landia</span><span className="cr-t-foot">Mexican</span></span>
          <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
        </a>
        <div className="cr-col" style={{gap: "12px"} as CSSProperties}>
          <div className="cr-row" style={{alignItems: "flex-start",gap: "12px"} as CSSProperties}>
            <span className="cr-row-item__icon"><i className="ph ph-heart " aria-hidden="true" /></span>
            <span className="cr-col cr-grow"><span className="cr-t-sub-em">4 of you rank Mexican top 3</span><span className="cr-t-foot">Maya ranks Birria-Landia #2</span></span>
          </div>
          <div className="cr-row" style={{alignItems: "flex-start",gap: "12px"} as CSSProperties}>
            <span className="cr-row-item__icon"><i className="ph ph-map-pin " aria-hidden="true" /></span>
            <span className="cr-col cr-grow"><span className="cr-t-sub-em">13 min from Washington Sq</span><span className="cr-t-foot">Inside your 15 min</span></span>
          </div>
          {shared.PartMxAllergyShellfishAllergy}
        </div>
      </div></div>
  </div>),

  WhyPickStretched: (<div className="sc mx pb" data-theme="light">
    <i className="mtk mtk--tacos" aria-hidden="true" hidden />
    {shared.PartCrNav}
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "10px"} as CSSProperties}>
      <div className="cr-col" style={{gap: "3px"} as CSSProperties}>
        <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
          <span className="cr-t-title2 cr-grow">Pick a place</span>
          <a className="mx-info" href="/scooch/HowVotingWorks" data-go="HowVotingWorks"><i className="ph ph-info cr-ico--sm" aria-hidden="true" />How voting works</a>
        </div>
        <span className="cr-t-foot" style={{display: "inline-flex",alignItems: "center",gap: "5px"} as CSSProperties}><i className="ph ph-clock cr-ico--sm" aria-hidden="true" />Closes 11 PM</span>
      </div>
      <article className="cr-card " role="group" aria-label="Taqueria Diana" aria-roledescription="vote card" data-actions="Approve, Veto, Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch"} as CSSProperties}>
        <span className="cr-sr">Taqueria Diana. Mexican, 13 min walk. Till 2 AM. Actions: Approve, Veto, Why.</span>
        <a href="/scooch/Place" data-go="Place" style={{position: "relative",width: "96px",flex: "none",borderRadius: "14px",overflow: "hidden"} as CSSProperties} aria-hidden="true" tabIndex={-1}><div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-diana.webp" alt="Taqueria Diana storefront on 2nd Ave" /></div></a>
        <div className="cr-col cr-grow" style={{gap: "4px",minWidth: "0"} as CSSProperties}>
          <div className="cr-row" style={{gap: "6px"} as CSSProperties}>
            <span className="cr-t-headline cr-grow cr-ellipsis">Taqueria Diana</span>
            <a className="cr-btn cr-btn--plain" href="/scooch/WhyPick" data-go="WhyPick" style={{height: "24px",fontSize: "13px",padding: "0",color: "var(--label-2)"} as CSSProperties}>Why?</a>
          </div>
          <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
            <span className="cr-t-foot cr-grow cr-ellipsis">Mexican<span className="f1-price" aria-label="Price $">$</span></span>
            <span className="mx-walk" role="text" aria-label="13 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />13 min</span>
          </div>
          <span className="cr-t-foot cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}>Till 2 AM</span>
          {shared.PartCrRow}
        </div>
      </article>
    </div>
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/NoMatch" data-go="NoMatch" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Why this place</span>
          <span style={{width: "44px"} as CSSProperties} />
        </div>
        {shared.PartCrRowItemPlace12}
        <div className="cr-col" style={{gap: "12px"} as CSSProperties}>
          <div className="cr-row" style={{alignItems: "flex-start",gap: "12px"} as CSSProperties}>
            <span className="cr-row-item__icon"><i className="ph ph-arrows-out-line-horizontal " aria-hidden="true" /></span>
            <span className="cr-col cr-grow"><span className="cr-t-sub-em">Stretched to 13 min</span><span className="cr-t-foot">Nothing within 5 min fit everyone</span></span>
          </div>
          <div className="cr-row" style={{alignItems: "flex-start",gap: "12px"} as CSSProperties}>
            <span className="cr-row-item__icon"><i className="ph ph-clock " aria-hidden="true" /></span>
            <span className="cr-col cr-grow"><span className="cr-t-sub-em">Till 2 AM</span></span>
          </div>
          <div className="cr-row" style={{alignItems: "flex-start",gap: "12px"} as CSSProperties}>
            <span className="cr-row-item__icon"><i className="ph ph-heart " aria-hidden="true" /></span>
            <span className="cr-col cr-grow"><span className="cr-t-sub-em">Jonah and Ren rank it top 5</span></span>
          </div>
        </div>
      </div></div>
  </div>),
};
