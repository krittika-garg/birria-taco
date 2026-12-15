import type { CSSProperties } from 'react';
import * as shared from './shared';

const PartCrRowVanessaSKrittika2 = (<div className="cr-row" style={{gap: "8px"} as CSSProperties}>
  <span className="cr-col" style={{flex: "1",gap: "4px",minWidth: "0"} as CSSProperties}>
    <div className="cr-photo " style={{aspectRatio: "4/3",borderRadius: "12px"} as CSSProperties}><img src="/scooch/r-vanessas.webp" alt="Cooks at the Vanessa's Dumpling House stoves" /></div>
    <span className="cr-t-cap2 cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}>Vanessa's</span>
    <span className="cr-t-cap2 cr-ellipsis">Krittika's pick</span>
  </span>
  <span className="cr-col" style={{flex: "1",gap: "4px",minWidth: "0"} as CSSProperties}>
    <div className="cr-photo " style={{aspectRatio: "4/3",borderRadius: "12px"} as CSSProperties}><img src="/scooch/r-kati.webp" alt="Chicken kati roll" /></div>
    <span className="cr-t-cap2 cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}>Kati Roll Company</span>
  </span>
  <span className="cr-col" style={{flex: "1",gap: "4px",minWidth: "0"} as CSSProperties}>
    <div className="cr-photo " style={{aspectRatio: "4/3",borderRadius: "12px"} as CSSProperties}><img src="/scooch/r-prince.webp" alt="Prince Street Pizza square slice" /></div>
    <span className="cr-t-cap2 cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}>Prince Street Pizza</span>
  </span>
</div>);
const PartCrCardInThe = (<div className="cr-card" style={{padding: "12px",display: "flex",flexDirection: "column",gap: "10px"} as CSSProperties}>
  <div className="cr-row"><span className="cr-t-sub-em cr-grow">In the running</span><span className="cr-t-foot">Vote after you RSVP</span></div>
  {PartCrRowVanessaSKrittika2}
  {shared.PartMxAllergyMxShellfishAllergy2}
</div>);
const PartScScrollInvitedSundayDumplingsSun = (<div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
  {shared.PartDivInvitedSundayDumplingsSun}
  <a className="cr-row" href="/scooch/Guests" data-go="Guests" style={{gap: "10px"} as CSSProperties}>
    <span className="cr-pile">
      <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
      <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-sihan.webp" alt="" /></span>
      <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
    </span>
    <span className="cr-col cr-grow"><span className="cr-t-sub-em">3 going</span><span className="cr-t-foot">2 seats left</span></span>
    <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
  </a>
  <div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
    <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
    <span className="cr-col">
      <span className="cr-row" style={{gap: "6px"} as CSSProperties}><span className="cr-t-sub-em">Krittika</span><span className="cr-tag">Host</span></span>
      <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}>round 2. vanessa's unless you outvote me</span>
    </span>
  </div>
  {PartCrCardInThe}
  {shared.PartCrRowShellfishAllergyEdit}
</div>);
const PartScScrollFullSushiSaturdaySat = (<div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
  {shared.PartDivFullSushiSaturdaySat}
  <div className="cr-banner cr-banner--wait cr-banner--stack">
    <span className="cr-banner__icon"><i className="ph-bold ph-hourglass-medium cr-ico" aria-hidden="true" /></span>
    <span className="cr-col cr-grow">
      <span className="cr-t-sub-em">You're #1 on the waitlist</span>
      <div className="cr-banner__actions"><button className="cr-btn cr-btn--sm">Leave waitlist</button></div>
    </span>
  </div>
  {shared.PartCrCardPlace4}
  {shared.PartMxAllergyShellfishAllergy4}
  <a className="cr-row" href="/scooch/Guests" data-go="Guests" style={{gap: "10px"} as CSSProperties}>
    <span className="cr-pile">
      <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
      <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-sihan.webp" alt="" /></span>
      <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-jonah.webp" alt="" /></span>
      <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
    </span>
    <span className="cr-col cr-grow"><span className="cr-t-sub-em">6 going</span></span>
    <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
  </a>
  <div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
    <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
    <span className="cr-col cr-grow">
      <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Matthew</b>{" hand rolls one at a time, bring an appetite"}</span>
      <span className="cr-t-cap">Host</span>
    </span>
  </div>
</div>);
const PartScScrollMovedThursdayTacosThu = (<div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
  {shared.PartDivMovedThursdayTacosThu}
  {shared.PartCrBannerCrMovedTo}
  {shared.PartCrCardPlace2}
  {shared.PartMxAllergyShellfishAllergy2}
  {shared.PartCrCardPlace3}
  <a className="cr-row" href="/scooch/Guests" data-go="Guests" style={{gap: "10px"} as CSSProperties}>
    <span className="cr-pile">
      <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
      <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
      <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
    </span>
    <span className="cr-col cr-grow"><span className="cr-t-sub-em">3 going</span></span>
    <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
  </a>
  <div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
    <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
    <span className="cr-col cr-grow">
      <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Krittika</b>{" change of plans, ramírez it is. same time"}</span>
      <span className="cr-t-cap">1 h</span>
    </span>
  </div>
</div>);
const PartScStackFridayBirriaFri = (<div className="sc__stack" style={{background: "var(--mt-bg, var(--bg-grouped))"} as CSSProperties}>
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
              <filter id="g3d184b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
              <filter id="g3d184b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
              <filter id="g3d184b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
              <filter id="g3d184b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
              <filter id="g3d184b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
              <filter id="g3d184b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
              <filter id="g3d184b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
              <filter id="g3d184b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
              <filter id="g3d184mute"><feColorMatrix type="saturate" values=".1" /></filter>
              <filter id="g3d184tone"><feColorMatrix type="saturate" values=".92" /></filter>
              <filter id="g3d184eaten"><feColorMatrix type="saturate" values=".88" /></filter>
              <clipPath id="g3c185"><circle cx="150.0" cy="106.2" r="54.1" /></clipPath>
              <clipPath id="g3c186"><circle cx="238.0" cy="95.2" r="23.7" /></clipPath>
              <clipPath id="g3c187"><circle cx="68.8" cy="98.0" r="22.6" /></clipPath>
              <clipPath id="g3c188"><circle cx="203.7" cy="188.2" r="22.8" /></clipPath>
              <clipPath id="g3c189"><circle cx="106.8" cy="178.4" r="24.3" /></clipPath>
            </defs>
            <g data-dish="main0">
              <circle cx="150.0" cy="112.1" r="66.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d184b7)" />
              <circle cx="150.0" cy="106.2" r="66.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              <path d="M95.9 78.4A61.4 61.4 0 0 1 204.1 78.4" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="3.3" strokeLinecap="round" />
              <g>
                <image href="/scooch/tacos-dark.webp" x="68.8" y="20.7" width="162.4" height="162.4" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c185)" />
                <circle cx="150.0" cy="106.2" r="54.1" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
              </g>
            </g>
            <g data-person="priya" data-status="going" aria-label="Priya, going.">
              <circle cx="187.5" cy="36.9" r="24.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d184b3)" />
              <circle cx="187.5" cy="34.5" r="25.3" fill="var(--g-ring,#f5eee2)" />
              <circle cx="187.5" cy="34.5" r="23.5" fill="var(--g-t-crema,#f2ebdf)" />
              <text x="187.5" y="40.3" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.0" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
            </g>
            <g data-person="maya" data-status="going" aria-label="Maya, going.">
              <circle cx="238.0" cy="97.6" r="24.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d184b3)" />
              <circle cx="238.0" cy="95.2" r="25.4" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c186)"><image href="/scooch/a-maya.webp" x="213.4" y="72.1" width="49.2" height="49.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d184tone)" transform="rotate(-3.0 238.0 95.2)" /></g>
            </g>
            <g data-person="matt" data-status="going" aria-label="Matthew, going.">
              <circle cx="68.8" cy="100.3" r="23.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d184b3)" />
              <circle cx="68.8" cy="98.0" r="24.3" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c187)"><image href="/scooch/a-matt.webp" x="45.3" y="75.9" width="47.1" height="47.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d184tone)" transform="rotate(2.8 68.8 98.0)" /></g>
            </g>
            <g data-person="krit" data-status="going" aria-label="Krittika, going.">
              <circle cx="203.7" cy="190.5" r="23.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d184b3)" />
              <circle cx="203.7" cy="188.2" r="24.5" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c188)"><image href="/scooch/a-krit.webp" x="180.0" y="165.9" width="47.4" height="47.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d184tone)" transform="rotate(2.0 203.7 188.2)" /></g>
            </g>
            <g data-person="dani" data-status="going" aria-label="You, host, going.">
              <circle cx="106.8" cy="180.8" r="25.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d184b3)" />
              <circle cx="106.8" cy="178.4" r="26.1" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c189)"><image href="/scooch/a-dani.webp" x="81.5" y="154.6" width="50.5" height="50.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d184tone)" transform="rotate(-4.3 106.8 178.4)" /></g>
            </g>
          </svg></div>
        <span className="cr-row" style={{gap: "8px",width: "100%"} as CSSProperties}>
          <span className="cr-t-sub-em cr-grow">5 at the table</span>
          <span className="cr-t-foot">Jonah can't go</span>
          <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
        </span>
      </a>
    </div>
    <a className="cr-card" href="/scooch/Directions" data-go="Directions" style={{position: "relative",display: "block",height: "112px",overflow: "hidden",padding: "0"} as CSSProperties}>
      {shared.PartMapF2MapbgHoustonStBleecker}
      <span style={{position: "absolute",left: "50%",top: "42%",transform: "translate(-50%,-50%)",width: "34px",height: "34px",borderRadius: "50%",background: "var(--label)",color: "var(--bg)",display: "grid",placeItems: "center",boxShadow: "0 0 0 3px #fff"} as CSSProperties}><i className="ph-fill ph-fork-knife cr-ico--sm" aria-hidden="true" /></span>
      <span className="pl-maplabel s2-maplabel" style={{position: "absolute",left: "10px",bottom: "10px",borderRadius: "999px",padding: "6px 12px",fontSize: "13px",fontWeight: "600",display: "inline-flex",gap: "10px",alignItems: "center"} as CSSProperties}>
        {"Houston St & Bowery"}
        <span className="mx-walk" role="text" aria-label="13 min walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />13 min</span>
      </span>
    </a>
  </div>
</div>);
const PartS2AskSihanWants = (<div className="s2-ask" role="group" aria-label="Sihan wants the last seat">
  <div className="s2-ask__top">
    <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "44px",height: "44px",fontSize: "15px",flex: "none"} as CSSProperties}><img src="/scooch/a-sihan.webp" alt="" /></span>
    <span className="s2-ask__c">
      <span className="s2-ask__h">Sihan wants the last seat</span>
      <span className="s2-quote">“down if there's room!”</span>
      <span className="s2-mut">
        <span className="cr-pile s2-pile" style={{"--s":"22px"} as CSSProperties}>
          <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "22px",height: "22px",fontSize: "7px",flex: "none"} as CSSProperties}><img src="/scooch/a-maya.webp" alt="" /></span>
          <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "22px",height: "22px",fontSize: "7px",flex: "none"} as CSSProperties}><img src="/scooch/a-krit.webp" alt="" /></span>
        </span>
        <span>Maya and Krittika eat with him</span>
      </span>
    </span>
  </div>
  <div className="s2-ask__b">
    <a className="cr-btn cr-press s2-btn-grey" href="/scooch/MealDecided" data-go="MealDecided">Not this time</a>
    <a className="cr-btn cr-press cr-btn--primary" href="/scooch/GuestsSeated" data-go="GuestsSeated">Seat Sihan</a>
  </div>
</div>);
const PartS2SecAtThe = (<div className="s2-sec">
  <div className="s2-h">At the table</div>
  <div className="s2-list">
    <div className="s2-g">
      <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties}><img src="/scooch/a-dani.webp" alt="" /></span>
      <span className="s2-g__c"><span className="s2-g__n">You<span className="cr-tag">Host</span></span><span className="s2-g__note">friday birria, finally</span></span>
    </div>
    <div className="s2-g">
      <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties}><img src="/scooch/a-maya.webp" alt="" /></span>
      <span className="s2-g__c"><span className="s2-g__n">Maya</span><span className="s2-g__note">i'm in, saving room for the consomé</span></span>
      <span className="s2-g__t">12 min</span>
    </div>
    <div className="s2-g">
      <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties}><img src="/scooch/a-krit.webp" alt="" /></span>
      <span className="s2-g__c"><span className="s2-g__n">Krittika</span><span className="s2-g__note">bringing extra napkins this time</span></span>
      <span className="s2-g__t">1 h</span>
    </div>
    <div className="s2-g" aria-label="Matthew, going">
      <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties}><img src="/scooch/a-matt.webp" alt="" /></span>
      <span className="s2-g__c"><span className="s2-g__n">Matthew</span><span className="s2-g__note">Going</span></span>
      <span className="s2-g__t">2 h</span>
    </div>
    <div className="s2-g">
      <span className="cr-avatar s2-face " style={{background: "var(--fill-2)",color: "var(--label)",width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties} aria-hidden="true">PS</span>
      <span className="s2-g__c"><span className="s2-g__n">Priya</span><span className="s2-g__note">Going, answered on the web</span></span>
      <span className="s2-g__t">3 h</span>
    </div>
  </div>
</div>);
const PartS2SecSittingThis = (<div className="s2-sec">
  <div className="s2-h">Sitting this one out</div>
  <div className="s2-list"><div className="s2-g s2-g--out">
      <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties}><img src="/scooch/a-jonah.webp" alt="" /></span>
      <span className="s2-g__c"><span className="s2-g__n">Jonah</span><span className="s2-g__note">family thing, next one for sure</span></span>
      <span className="s2-g__t">Yesterday</span>
    </div></div>
</div>);
const PartDivGoingSunday = (<div style={{position: "relative",height: "300px",margin: "0 -16px",flex: "none"} as CSSProperties}>
  <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/dumplings.webp" alt="Hands folding dumplings" /></div>
  <div className="cr-scrim cr-scrim--top" style={{zIndex: "2"} as CSSProperties} />
  <div className="cr-photo__over" style={{left: "16px",right: "16px",bottom: "16px",display: "flex",flexDirection: "column",alignItems: "flex-start",gap: "6px"} as CSSProperties}>
    <span className="cr-badge cr-badge--going">Going +1</span>
    <span className="cr-wordmark" style={{fontSize: "34px"} as CSSProperties}>Sunday dumplings</span>
    <span style={{fontSize: "15px",fontWeight: "600"} as CSSProperties}>Sun Dec 14, 1 PM</span>
    <span style={{fontSize: "13px",opacity: ".92"} as CSSProperties}>Lower East Side</span>
  </div>
</div>);
const PartCrPile = (<span className="cr-pile">
  <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
  <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-sihan.webp" alt="" /></span>
  <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
  <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
</span>);
const PartCrRowGuests = (<a className="cr-row" href="/scooch/Guests" data-go="Guests" style={{gap: "10px"} as CSSProperties}>
  {PartCrPile}
  <span className="cr-col cr-grow"><span className="cr-t-sub-em">4 going</span><span className="cr-t-foot">Full</span></span>
  <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
</a>);
const PartCrCardInThe3 = (<div className="cr-card" style={{padding: "12px",display: "flex",flexDirection: "column",gap: "10px"} as CSSProperties}>
  <div className="cr-row"><span className="cr-t-sub-em cr-grow">In the running</span><span className="cr-t-foot">Closes Sat 6 PM</span></div>
  {PartCrRowVanessaSKrittika2}
  {shared.PartMxAllergyMxShellfishAllergy2}
</div>);
const PartScBottomGoingBringing = (<div className="sc__bottom"><div className="cr-glass" style={{borderRadius: "28px",padding: "6px",display: "flex",alignItems: "center",gap: "10px"} as CSSProperties}>
    <a className="cr-btn" href="/scooch/RSVPChange" data-go="RSVPChange" style={{background: "var(--label)",color: "var(--bg)",height: "44px"} as CSSProperties}><i className="ph-bold ph-check cr-ico--sm" aria-hidden="true" />{"Going +1 "}<i className="ph-bold ph-caret-down cr-ico--sm" aria-hidden="true" /></a>
    <span className="cr-t-sub-em cr-grow cr-ellipsis" style={{minWidth: "0"} as CSSProperties}>“bringing the chili oil”</span>
  </div></div>);
const PartDivGoingSundayDumplingsSun = (<div style={{position: "relative",height: "300px",margin: "0 -16px",flex: "none"} as CSSProperties}>
  <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/dumplings.webp" alt="Hands folding dumplings" /></div>
  <div className="cr-scrim cr-scrim--top" style={{zIndex: "2"} as CSSProperties} />
  <div className="cr-photo__over" style={{left: "16px",right: "16px",bottom: "16px",display: "flex",flexDirection: "column",alignItems: "flex-start",gap: "6px"} as CSSProperties}>
    <span className="cr-badge cr-badge--going">Going</span>
    <span className="cr-wordmark" style={{fontSize: "34px"} as CSSProperties}>Sunday dumplings</span>
    <span style={{fontSize: "15px",fontWeight: "600"} as CSSProperties}>Sun Dec 14, 1 PM</span>
    <span style={{fontSize: "13px",opacity: ".92"} as CSSProperties}>Lower East Side</span>
  </div>
</div>);

export default {

  AskToJoin: (<div className="sc mx pb" data-theme="light">
    <i className="mtk mtk--sushi" aria-hidden="true" hidden />
    <div className="sc__scroll" style={{gap: "14px"} as CSSProperties}>
      {shared.PartScTop2}
      <nav className="feed-tabs" role="tablist" aria-label="Feed" style={{marginTop: "-6px"} as CSSProperties}>
        <a href="/scooch/Main" data-go="Main" role="tab" aria-selected="false">For you</a>
        <a href="/scooch/FeedFollowing" data-go="FeedFollowing" role="tab" aria-selected="true" aria-current="page">Following</a>
      </nav>
      {shared.PartPostRamenNight}
      {shared.PartCrCardMatthewIs}
      {shared.PartPostSihanMade}
    </div>
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote3}
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/FeedFollowing" data-go="FeedFollowing" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Ask to join</span>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/AskToJoinPending" data-go="AskToJoinPending" aria-label="Done" style={{background: "var(--ink)",color: "var(--on-ink)"} as CSSProperties}><i className="ph-bold ph-check " aria-hidden="true" /></a>
        </div>
        <div className="cr-col" style={{gap: "14px",padding: "0 4px 12px"} as CSSProperties}>
          <div className="s2-ajm">
            <div className="cr-photo " style={{width: "44px",height: "44px",aspectRatio: "1",borderRadius: "12px",flex: "none"} as CSSProperties}><img src="/scooch/r-kazunori.webp" alt="Hand roll held over a dish of soy" /></div>
            <span className="cr-col cr-grow"><span className="cr-t-headline">Sushi Saturday</span><span className="cr-t-foot">KazuNori, Sat 8 PM</span></span>
          </div>
          <div className="s2-tb">
            <div className="bn bn--sm" role="img" aria-label="4 going: Matthew, Sihan, Jonah and Ren. The seat you'd take, and 1 more open" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 210.0 118.9" width="210.0" height="118.9" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
                <defs>
                  <filter id="g3d588b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                  <filter id="g3d588b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                  <filter id="g3d588b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                  <filter id="g3d588b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                  <filter id="g3d588b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                  <filter id="g3d588b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                  <filter id="g3d588b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                  <filter id="g3d588b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                  <filter id="g3d588mute"><feColorMatrix type="saturate" values=".1" /></filter>
                  <filter id="g3d588tone"><feColorMatrix type="saturate" values=".92" /></filter>
                  <filter id="g3d588eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                  <clipPath id="g3c589"><circle cx="105.0" cy="55.4" r="15.7" /></clipPath>
                  <clipPath id="g3c590"><circle cx="94.0" cy="29.5" r="19.8" /></clipPath>
                  <clipPath id="g3c591"><circle cx="135.2" cy="47.1" r="20.0" /></clipPath>
                  <clipPath id="g3c592"><circle cx="73.8" cy="56.2" r="20.0" /></clipPath>
                  <clipPath id="g3c593"><circle cx="85.1" cy="86.6" r="21.7" /></clipPath>
                  <clipPath id="g3c594"><circle cx="128.9" cy="89.1" r="14.8" /></clipPath>
                </defs>
                <g data-dish="empty0">
                  <circle cx="105.0" cy="57.3" r="21.8" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d588b2)" />
                  <circle cx="105.0" cy="55.4" r="21.8" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                  <path d="M87.1 46.2A20.3 20.3 0 0 1 122.9 46.2" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="1.1" strokeLinecap="round" />
                  <circle cx="105.0" cy="55.4" r="15.7" fill="var(--g-well,#f4efe8)" />
                  <g clipPath="url(#g3c589)"><circle cx="105.0" cy="53.8" r="16.3" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="2.5" filter="url(#g3d588b1)" /></g>
                  <circle cx="105.0" cy="55.4" r="15.7" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                </g>
                <g data-person="ren" data-status="going" aria-label="Ren, going.">
                  <circle cx="94.0" cy="31.5" r="20.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d588b3)" />
                  <circle cx="94.0" cy="29.5" r="21.2" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c590)"><image href="/scooch/a-ren.webp" x="73.5" y="10.1" width="41.1" height="41.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d588tone)" transform="rotate(4.4 94.0 29.5)" /></g>
                </g>
                <g data-person="jonah" data-status="going" aria-label="Jonah, going.">
                  <circle cx="135.2" cy="49.1" r="20.7" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d588b3)" />
                  <circle cx="135.2" cy="47.1" r="21.5" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c591)"><image href="/scooch/a-jonah.webp" x="114.5" y="27.6" width="41.5" height="41.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d588tone)" transform="rotate(3.4 135.2 47.1)" /></g>
                </g>
                <g data-person="sihan" data-status="going" aria-label="Sihan, going.">
                  <circle cx="73.8" cy="58.2" r="20.7" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d588b3)" />
                  <circle cx="73.8" cy="56.2" r="21.4" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c592)"><image href="/scooch/a-sihan.webp" x="53.1" y="36.7" width="41.5" height="41.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d588tone)" transform="rotate(-4.5 73.8 56.2)" /></g>
                </g>
                <g data-person="open1" data-status="open" aria-label="Open spot">
                  <circle cx="136.3" cy="67.8" r="16.3" fill="var(--g-ghostbg,#fbf8f4)" />
                  <circle cx="136.3" cy="67.8" r="16.3" fill="none" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.00" strokeDasharray="3.9 3.3" strokeLinecap="round" />
                  <path d="M131.8 67.8H140.9M136.3 63.3V72.4" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.30" strokeLinecap="round" />
                </g>
                <g data-person="matt" data-status="going" aria-label="Matthew, host, going.">
                  <circle cx="85.1" cy="88.7" r="22.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d588b3)" />
                  <circle cx="85.1" cy="86.6" r="23.3" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c593)"><image href="/scooch/a-matt.webp" x="62.5" y="65.3" width="45.1" height="45.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d588tone)" transform="rotate(0.1 85.1 86.6)" /></g>
                </g>
                <g data-person="dani" data-status="asking" aria-label="You, asking to join.">
                  <circle cx="128.9" cy="89.1" r="18.4" fill="var(--g-ghostbg,#fbf8f4)" />
                  <circle cx="128.9" cy="89.1" r="18.4" fill="none" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.11" strokeDasharray="4.4 3.7" strokeLinecap="round" />
                  <g opacity="0.35"><g clipPath="url(#g3c594)"><image href="/scooch/a-dani.webp" x="113.6" y="74.6" width="30.7" height="30.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d588tone)" /></g></g>
                </g>
              </svg></div>
            <span className="s2-mut s2-mut--c">
              <span className="cr-pile s2-pile" style={{"--s":"24px"} as CSSProperties}>
                <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "24px",height: "24px",fontSize: "8px",flex: "none"} as CSSProperties}><img src="/scooch/a-sihan.webp" alt="" /></span>
                <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "24px",height: "24px",fontSize: "8px",flex: "none"} as CSSProperties}><img src="/scooch/a-jonah.webp" alt="" /></span>
                <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "24px",height: "24px",fontSize: "8px",flex: "none"} as CSSProperties}><img src="/scooch/a-ren.webp" alt="" /></span>
              </span>
              <span>Sihan, Jonah and Ren are going</span>
            </span>
          </div>
          <label className="cr-field" style={{margin: "0"} as CSSProperties}><span className="cr-field__label">Note to Matthew</span><input className="cr-field__input" defaultValue="down if there's room!" /></label>
          {shared.PartMxAllergyShellfishAllergy4}
          <div className="cr-row" style={{gap: "10px",alignItems: "flex-start"} as CSSProperties}><i className="ph ph-shield-check cr-ico" aria-hidden="true" /><span className="cr-t-foot">Matthew sees your allergy, never your name</span></div>
        </div>
      </div></div>
  </div>),

  AskToJoinPending: (<div className="sc sc--plain mx pb qp-photohead" data-theme="light">
    <i className="mtk mtk--sushi" aria-hidden="true" hidden />
    {shared.PartCrNav10}
    <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      <div style={{position: "relative",height: "260px",margin: "0 -16px",flex: "none"} as CSSProperties}>
        <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/sushi.webp" alt="Nigiri on a wooden board" /></div>
        <div className="cr-scrim cr-scrim--top" style={{zIndex: "2"} as CSSProperties} />
        <div className="cr-photo__over" style={{left: "16px",right: "16px",bottom: "16px",display: "flex",flexDirection: "column",alignItems: "flex-start",gap: "6px"} as CSSProperties}>
          <span className="cr-badge cr-badge--over">Requested</span>
          <span className="cr-wordmark" style={{fontSize: "34px"} as CSSProperties}>Sushi Saturday</span>
          <span style={{fontSize: "15px",fontWeight: "600"} as CSSProperties}>Sat Dec 13, 8 PM</span>
          <span style={{fontSize: "13px",opacity: ".92"} as CSSProperties}>KazuNori</span>
        </div>
      </div>
      <div className="s2-sd"><div className="s2-tb">
          <div className="bn bn--sm" role="img" aria-label="4 going: Matthew, Sihan, Jonah and Ren. You're waiting for a seat. 2 seats left" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 210.0 118.9" width="210.0" height="118.9" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
              <defs>
                <filter id="g3d595b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d595b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d595b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d595b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d595b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d595b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d595b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d595b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d595mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d595tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d595eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c596"><circle cx="105.0" cy="55.4" r="15.7" /></clipPath>
                <clipPath id="g3c597"><circle cx="94.0" cy="29.5" r="19.8" /></clipPath>
                <clipPath id="g3c598"><circle cx="135.2" cy="47.1" r="20.0" /></clipPath>
                <clipPath id="g3c599"><circle cx="73.8" cy="56.2" r="20.0" /></clipPath>
                <clipPath id="g3c600"><circle cx="85.1" cy="86.6" r="21.7" /></clipPath>
                <clipPath id="g3c601"><circle cx="128.9" cy="89.1" r="14.8" /></clipPath>
              </defs>
              <g data-dish="empty0">
                <circle cx="105.0" cy="57.3" r="21.8" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d595b2)" />
                <circle cx="105.0" cy="55.4" r="21.8" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M87.1 46.2A20.3 20.3 0 0 1 122.9 46.2" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="1.1" strokeLinecap="round" />
                <circle cx="105.0" cy="55.4" r="15.7" fill="var(--g-well,#f4efe8)" />
                <g clipPath="url(#g3c596)"><circle cx="105.0" cy="53.8" r="16.3" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="2.5" filter="url(#g3d595b1)" /></g>
                <circle cx="105.0" cy="55.4" r="15.7" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              </g>
              <g data-person="ren" data-status="going" aria-label="Ren, going.">
                <circle cx="94.0" cy="31.5" r="20.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d595b3)" />
                <circle cx="94.0" cy="29.5" r="21.2" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c597)"><image href="/scooch/a-ren.webp" x="73.5" y="10.1" width="41.1" height="41.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d595tone)" transform="rotate(4.4 94.0 29.5)" /></g>
              </g>
              <g data-person="jonah" data-status="going" aria-label="Jonah, going.">
                <circle cx="135.2" cy="49.1" r="20.7" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d595b3)" />
                <circle cx="135.2" cy="47.1" r="21.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c598)"><image href="/scooch/a-jonah.webp" x="114.5" y="27.6" width="41.5" height="41.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d595tone)" transform="rotate(3.4 135.2 47.1)" /></g>
              </g>
              <g data-person="sihan" data-status="going" aria-label="Sihan, going.">
                <circle cx="73.8" cy="58.2" r="20.7" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d595b3)" />
                <circle cx="73.8" cy="56.2" r="21.4" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c599)"><image href="/scooch/a-sihan.webp" x="53.1" y="36.7" width="41.5" height="41.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d595tone)" transform="rotate(-4.5 73.8 56.2)" /></g>
              </g>
              <g data-person="open1" data-status="open" aria-label="Open spot">
                <circle cx="136.3" cy="67.8" r="16.3" fill="var(--g-ghostbg,#fbf8f4)" />
                <circle cx="136.3" cy="67.8" r="16.3" fill="none" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.00" strokeDasharray="3.9 3.3" strokeLinecap="round" />
                <path d="M131.8 67.8H140.9M136.3 63.3V72.4" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.30" strokeLinecap="round" />
              </g>
              <g data-person="matt" data-status="going" aria-label="Matthew, host, going.">
                <circle cx="85.1" cy="88.7" r="22.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d595b3)" />
                <circle cx="85.1" cy="86.6" r="23.3" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c600)"><image href="/scooch/a-matt.webp" x="62.5" y="65.3" width="45.1" height="45.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d595tone)" transform="rotate(0.1 85.1 86.6)" /></g>
              </g>
              <g data-person="dani" data-status="asking" aria-label="You, asking to join.">
                <circle cx="128.9" cy="89.1" r="18.4" fill="var(--g-ghostbg,#fbf8f4)" />
                <circle cx="128.9" cy="89.1" r="18.4" fill="none" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.11" strokeDasharray="4.4 3.7" strokeLinecap="round" />
                <g opacity="0.35"><g clipPath="url(#g3c601)"><image href="/scooch/a-dani.webp" x="113.6" y="74.6" width="30.7" height="30.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d595tone)" /></g></g>
              </g>
            </svg></div>
          <span className="s2-sum">Waiting on Matthew</span>
          <span className="s2-sub">Expires at 6 PM</span>
        </div></div>
      {shared.PartCrCardPlace4}
      {shared.PartMxAllergyShellfishAllergy4}
      <div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Matthew</b>{" hand rolls one at a time, bring an appetite"}</span>
          <span className="cr-t-cap">Host</span>
        </span>
      </div>
    </div>
    <div className="sc__bottom f2-bottom"><button className="cr-btn cr-btn--lg" style={{alignSelf: "flex-start"} as CSSProperties}>Withdraw request</button></div>
  </div>),

  BlockHost: (<div className="sc sc--plain mx f5-sheet pb qp-photohead" data-theme="light">
    <i className="mtk mtk--dumplings" aria-hidden="true" hidden />
    {shared.PartCrNav8}
    {PartScScrollInvitedSundayDumplingsSun}
    <div className="sc__bottom"><div className="qr-bar">
        <a className="cr-btn cr-btn--primary qr-in" href="/scooch/RSVPGoing" data-go="RSVPGoing">I'm in</a>
        <div className="qr-alt"><a href="/scooch/RSVPMaybe" data-go="RSVPMaybe">Maybe</a><a href="/scooch/RSVPCantGo" data-go="RSVPCantGo">Can't go</a></div>
      </div></div>
    <div className="sc__dim" />
    <div role="dialog" aria-label="Block Krittika" style={{position: "absolute",left: "8px",right: "8px",bottom: "30px",zIndex: "31",display: "flex",flexDirection: "column",gap: "8px"} as CSSProperties}>
      <div className="cr-glass" style={{background: "var(--glass-fallback)",borderRadius: "24px",overflow: "hidden"} as CSSProperties}>
        <div className="cr-t-foot" style={{textAlign: "center",padding: "14px 18px"} as CSSProperties}>Block Krittika and leave Sunday dumplings?</div>
        <a href="/scooch/Meals" data-go="Meals" style={{display: "block",padding: "16px",textAlign: "center",fontSize: "17px",color: "var(--label)",borderTop: ".5px solid var(--separator)"} as CSSProperties}>Block Krittika</a>
      </div>
      <a className="cr-glass" href="/scooch/MealInvite" data-go="MealInvite" style={{background: "var(--glass-fallback)",borderRadius: "24px",padding: "16px",textAlign: "center",fontSize: "17px",fontWeight: "600",color: "var(--label)"} as CSSProperties}>Cancel</a>
    </div>
  </div>),

  BlockHostSushi: (<div className="sc sc--plain mx f5-sheet pb qp-photohead" data-theme="light">
    <i className="mtk mtk--sushi" aria-hidden="true" hidden />
    {shared.PartCrNav10}
    {PartScScrollFullSushiSaturdaySat}
    <div className="sc__dim" />
    <div role="dialog" aria-label="Block Matthew" style={{position: "absolute",left: "8px",right: "8px",bottom: "30px",zIndex: "31",display: "flex",flexDirection: "column",gap: "8px"} as CSSProperties}>
      <div className="cr-glass" style={{background: "var(--glass-fallback)",borderRadius: "24px",overflow: "hidden"} as CSSProperties}>
        <div className="cr-t-foot" style={{textAlign: "center",padding: "14px 18px"} as CSSProperties}>Block Matthew and leave Sushi Saturday?</div>
        <a href="/scooch/Meals" data-go="Meals" style={{display: "block",padding: "16px",textAlign: "center",fontSize: "17px",color: "var(--label)",borderTop: ".5px solid var(--separator)"} as CSSProperties}>Block Matthew</a>
      </div>
      <a className="cr-glass" href="/scooch/MealWaitlist" data-go="MealWaitlist" style={{background: "var(--glass-fallback)",borderRadius: "24px",padding: "16px",textAlign: "center",fontSize: "17px",fontWeight: "600",color: "var(--label)"} as CSSProperties}>Cancel</a>
    </div>
  </div>),

  BlockHostTacos: (<div className="sc sc--plain mx f5-sheet pb qp-photohead" data-theme="light">
    <i className="mtk mtk--tacos" aria-hidden="true" hidden />
    {shared.PartCrNav9}
    {PartScScrollMovedThursdayTacosThu}
    <div className="sc__dim" />
    <div role="dialog" aria-label="Block Krittika" style={{position: "absolute",left: "8px",right: "8px",bottom: "30px",zIndex: "31",display: "flex",flexDirection: "column",gap: "8px"} as CSSProperties}>
      <div className="cr-glass" style={{background: "var(--glass-fallback)",borderRadius: "24px",overflow: "hidden"} as CSSProperties}>
        <div className="cr-t-foot" style={{textAlign: "center",padding: "14px 18px"} as CSSProperties}>Block Krittika and leave Thursday tacos?</div>
        <a href="/scooch/Meals" data-go="Meals" style={{display: "block",padding: "16px",textAlign: "center",fontSize: "17px",color: "var(--label)",borderTop: ".5px solid var(--separator)"} as CSSProperties}>Block Krittika</a>
      </div>
      <a className="cr-glass" href="/scooch/MealMoved" data-go="MealMoved" style={{background: "var(--glass-fallback)",borderRadius: "24px",padding: "16px",textAlign: "center",fontSize: "17px",fontWeight: "600",color: "var(--label)"} as CSSProperties}>Cancel</a>
    </div>
  </div>),

  Guests: (<div className="sc sc--stacked mx pb" data-theme="light">
    {PartScStackFridayBirriaFri}
    <div className="sc__sheet sc__sheet--large "><div className="cr-sheet" style={{background: "var(--bg-grouped)"} as CSSProperties}>
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealDecided" data-go="MealDecided" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Guests</span>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Invite" data-go="Invite" aria-label="Invite more"><i className="ph ph-user-plus " aria-hidden="true" /></a>
        </div>
        <div className="s2-scroll">
          <div className="s2-tb">
            <div className="bn bn--md" role="group" aria-label="5 at the table: you, Krittika, Matthew, Maya and Priya. 1 seat open" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 300.0 223.0" width="300.0" height="223.0" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
                <defs>
                  <filter id="g3d727b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                  <filter id="g3d727b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                  <filter id="g3d727b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                  <filter id="g3d727b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                  <filter id="g3d727b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                  <filter id="g3d727b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                  <filter id="g3d727b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                  <filter id="g3d727b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                  <filter id="g3d727mute"><feColorMatrix type="saturate" values=".1" /></filter>
                  <filter id="g3d727tone"><feColorMatrix type="saturate" values=".92" /></filter>
                  <filter id="g3d727eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                  <clipPath id="g3c728"><circle cx="150.0" cy="106.2" r="54.1" /></clipPath>
                  <clipPath id="g3c729"><circle cx="238.0" cy="95.2" r="23.7" /></clipPath>
                  <clipPath id="g3c730"><circle cx="68.8" cy="98.0" r="22.6" /></clipPath>
                  <clipPath id="g3c731"><circle cx="203.7" cy="188.2" r="22.8" /></clipPath>
                  <clipPath id="g3c732"><circle cx="106.8" cy="178.4" r="24.3" /></clipPath>
                </defs>
                <g data-dish="main0">
                  <circle cx="150.0" cy="112.1" r="66.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d727b7)" />
                  <circle cx="150.0" cy="106.2" r="66.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                  <path d="M95.9 78.4A61.4 61.4 0 0 1 204.1 78.4" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="3.3" strokeLinecap="round" />
                  <g>
                    <image href="/scooch/tacos-dark.webp" x="68.8" y="20.7" width="162.4" height="162.4" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c728)" />
                    <circle cx="150.0" cy="106.2" r="54.1" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                  </g>
                </g>
                <g data-person="priya" data-status="going" aria-label="Priya, going.">
                  <circle cx="187.5" cy="36.9" r="24.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d727b3)" />
                  <circle cx="187.5" cy="34.5" r="25.3" fill="var(--g-ring,#f5eee2)" />
                  <circle cx="187.5" cy="34.5" r="23.5" fill="var(--g-t-crema,#f2ebdf)" />
                  <text x="187.5" y="40.3" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.0" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
                </g>
                <g data-person="open1" data-status="open" aria-label="Open spot">
                  <circle cx="79.9" cy="53.6" r="18.9" fill="var(--g-ghostbg,#fbf8f4)" />
                  <circle cx="79.9" cy="53.6" r="18.9" fill="none" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.13" strokeDasharray="4.5 3.8" strokeLinecap="round" />
                  <path d="M74.6 53.6H85.2M79.9 48.3V58.9" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.42" strokeLinecap="round" />
                </g>
                <a href="/scooch/PersonCardGuests" data-go="PersonCardGuests" aria-label="Maya, going."><g data-person="maya" data-status="going" aria-label="Maya, going.">
                    <circle cx="238.0" cy="97.6" r="24.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d727b3)" />
                    <circle cx="238.0" cy="95.2" r="25.4" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c729)"><image href="/scooch/a-maya.webp" x="213.4" y="72.1" width="49.2" height="49.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d727tone)" transform="rotate(-3.0 238.0 95.2)" /></g>
                  </g></a>
                <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                  <circle cx="68.8" cy="100.3" r="23.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d727b3)" />
                  <circle cx="68.8" cy="98.0" r="24.3" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c730)"><image href="/scooch/a-matt.webp" x="45.3" y="75.9" width="47.1" height="47.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d727tone)" transform="rotate(2.8 68.8 98.0)" /></g>
                </g>
                <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                  <circle cx="203.7" cy="190.5" r="23.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d727b3)" />
                  <circle cx="203.7" cy="188.2" r="24.5" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c731)"><image href="/scooch/a-krit.webp" x="180.0" y="165.9" width="47.4" height="47.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d727tone)" transform="rotate(2.0 203.7 188.2)" /></g>
                </g>
                <g data-person="dani" data-status="going" aria-label="You, host, going.">
                  <circle cx="106.8" cy="180.8" r="25.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d727b3)" />
                  <circle cx="106.8" cy="178.4" r="26.1" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c732)"><image href="/scooch/a-dani.webp" x="81.5" y="154.6" width="50.5" height="50.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d727tone)" transform="rotate(-4.3 106.8 178.4)" /></g>
                </g>
              </svg></div>
            <span className="s2-sum">5 at the table, 1 seat open</span>
          </div>
          {PartS2AskSihanWants}
          {PartS2SecAtThe}
          {PartS2SecSittingThis}
          <div className="s2-sec">
            <div className="s2-h">What the group needs</div>
            <div className="s2-list s2-needs" role="group" aria-label="What the group needs. Visible only to you">
              <span className="s2-needs__ic" aria-hidden="true"><i className="ph-fill ph-lock-simple " aria-hidden="true" /></span>
              <span className="s2-needs__c"><span>You: shellfish, severe</span><span>1 guest: peanuts, severe</span><span>Max $25</span></span>
            </div>
          </div>
        </div>
      </div></div>
  </div>),

  GuestsSeated: (<div className="sc sc--stacked mx pb" data-theme="light">
    {PartScStackFridayBirriaFri}
    <div className="sc__sheet sc__sheet--large "><div className="cr-sheet" style={{background: "var(--bg-grouped)"} as CSSProperties}>
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealDecided" data-go="MealDecided" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Guests</span>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Invite" data-go="Invite" aria-label="Invite more"><i className="ph ph-user-plus " aria-hidden="true" /></a>
        </div>
        <div className="s2-scroll">
          <div className="s2-tb">
            <div className="bn bn--sm" role="img" aria-label="6 at the table: you, Krittika, Matthew, Maya, Priya and Sihan. Full. Opens guests" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 210.0 163.0" width="210.0" height="163.0" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
                <defs>
                  <filter id="g3d541b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                  <filter id="g3d541b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                  <filter id="g3d541b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                  <filter id="g3d541b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                  <filter id="g3d541b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                  <filter id="g3d541b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                  <filter id="g3d541b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                  <filter id="g3d541b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                  <filter id="g3d541mute"><feColorMatrix type="saturate" values=".1" /></filter>
                  <filter id="g3d541tone"><feColorMatrix type="saturate" values=".92" /></filter>
                  <filter id="g3d541eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                  <clipPath id="g3c542"><circle cx="105.0" cy="75.2" r="37.9" /></clipPath>
                  <clipPath id="g3c543"><circle cx="166.6" cy="67.6" r="16.6" /></clipPath>
                  <clipPath id="g3c544"><circle cx="48.2" cy="69.5" r="15.8" /></clipPath>
                  <clipPath id="g3c545"><circle cx="142.6" cy="132.7" r="16.0" /></clipPath>
                  <clipPath id="g3c546"><circle cx="103.7" cy="135.5" r="17.8" /></clipPath>
                  <clipPath id="g3c547"><circle cx="74.8" cy="125.8" r="17.0" /></clipPath>
                </defs>
                <g data-dish="main0">
                  <circle cx="105.0" cy="79.4" r="46.2" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d541b5)" />
                  <circle cx="105.0" cy="75.2" r="46.2" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                  <path d="M67.1 55.8A43.0 43.0 0 0 1 142.9 55.8" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="2.3" strokeLinecap="round" />
                  <g>
                    <image href="/scooch/tacos-dark.webp" x="48.2" y="15.4" width="113.7" height="113.7" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c542)" />
                    <circle cx="105.0" cy="75.2" r="37.9" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                  </g>
                </g>
                <g data-person="priya" data-status="going" aria-label="Priya, going.">
                  <circle cx="131.2" cy="26.7" r="17.1" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d541b2)" />
                  <circle cx="131.2" cy="25.1" r="17.7" fill="var(--g-ring,#f5eee2)" />
                  <circle cx="131.2" cy="25.1" r="16.5" fill="var(--g-t-crema,#f2ebdf)" />
                  <text x="131.2" y="29.1" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="11.2" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.2">PS</text>
                </g>
                <g data-person="maya" data-status="going" aria-label="Maya, going.">
                  <circle cx="166.6" cy="69.2" r="17.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d541b2)" />
                  <circle cx="166.6" cy="67.6" r="17.8" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c543)"><image href="/scooch/a-maya.webp" x="149.4" y="51.3" width="34.5" height="34.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d541tone)" transform="rotate(-3.0 166.6 67.6)" /></g>
                </g>
                <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                  <circle cx="48.2" cy="71.1" r="16.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d541b2)" />
                  <circle cx="48.2" cy="69.5" r="17.0" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c544)"><image href="/scooch/a-matt.webp" x="31.7" y="54.0" width="32.9" height="32.9" preserveAspectRatio="xMidYMid slice" filter="url(#g3d541tone)" transform="rotate(2.8 48.2 69.5)" /></g>
                </g>
                <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                  <circle cx="142.6" cy="134.3" r="16.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d541b2)" />
                  <circle cx="142.6" cy="132.7" r="17.1" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c545)"><image href="/scooch/a-krit.webp" x="126.0" y="117.0" width="33.2" height="33.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d541tone)" transform="rotate(2.0 142.6 132.7)" /></g>
                </g>
                <g data-person="sihan" data-status="going" aria-label="Sihan, going."><g opacity="0.92">
                    <circle cx="103.7" cy="137.3" r="18.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d541b2)" />
                    <circle cx="103.7" cy="135.5" r="19.2" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c546)"><image href="/scooch/a-sihan.webp" x="85.1" y="118.1" width="37.1" height="37.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d541tone)" transform="rotate(9.5 103.7 135.5)" /></g>
                  </g></g>
                <g data-person="dani" data-status="going" aria-label="You, host, going.">
                  <circle cx="74.8" cy="127.5" r="17.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d541b2)" />
                  <circle cx="74.8" cy="125.8" r="18.3" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c547)"><image href="/scooch/a-dani.webp" x="57.1" y="109.1" width="35.4" height="35.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d541tone)" transform="rotate(-4.3 74.8 125.8)" /></g>
                </g>
              </svg></div>
            <span className="s2-sum">6 at the table, full</span>
          </div>
          <div className="s2-sec">
            <div className="s2-h">At the table</div>
            <div className="s2-list">
              <div className="s2-g">
                <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties}><img src="/scooch/a-dani.webp" alt="" /></span>
                <span className="s2-g__c"><span className="s2-g__n">You<span className="cr-tag">Host</span></span><span className="s2-g__note">friday birria, finally</span></span>
              </div>
              <div className="s2-g">
                <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties}><img src="/scooch/a-maya.webp" alt="" /></span>
                <span className="s2-g__c"><span className="s2-g__n">Maya</span><span className="s2-g__note">i'm in, saving room for the consomé</span></span>
                <span className="s2-g__t">12 min</span>
              </div>
              <div className="s2-g">
                <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties}><img src="/scooch/a-krit.webp" alt="" /></span>
                <span className="s2-g__c"><span className="s2-g__n">Krittika</span><span className="s2-g__note">bringing extra napkins this time</span></span>
                <span className="s2-g__t">1 h</span>
              </div>
              <a className="s2-g" href="/scooch/RemoveGuestConfirm" data-go="RemoveGuestConfirm" aria-label="Matthew, going. Swipe to remove">
                <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties}><img src="/scooch/a-matt.webp" alt="" /></span>
                <span className="s2-g__c"><span className="s2-g__n">Matthew</span><span className="s2-g__note">Going</span></span>
                <span className="s2-g__t">2 h</span>
              </a>
              <div className="s2-g">
                <span className="cr-avatar s2-face " style={{background: "var(--fill-2)",color: "var(--label)",width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties} aria-hidden="true">PS</span>
                <span className="s2-g__c"><span className="s2-g__n">Priya</span><span className="s2-g__note">Going, answered on the web</span></span>
                <span className="s2-g__t">3 h</span>
              </div>
              <div className="s2-g">
                <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties}><img src="/scooch/a-sihan.webp" alt="" /></span>
                <span className="s2-g__c"><span className="s2-g__n">Sihan</span><span className="s2-g__note">down if there's room!</span></span>
                <span className="s2-g__t">now</span>
              </div>
            </div>
          </div>
          {PartS2SecSittingThis}
          <div className="s2-sec">
            <div className="s2-h">What the group needs</div>
            <div className="s2-list s2-needs" role="group" aria-label="What the group needs. Visible only to you">
              <span className="s2-needs__ic" aria-hidden="true"><i className="ph-fill ph-lock-simple " aria-hidden="true" /></span>
              <span className="s2-needs__c"><span>You: shellfish, severe</span><span>1 guest: peanuts, severe</span><span>Max $25</span></span>
            </div>
          </div>
        </div>
      </div></div>
    <div className="cr-toast cr-glass" role="status" style={{position: "absolute",left: "16px",right: "16px",bottom: "120px",zIndex: "40",display: "flex",alignItems: "center",gap: "10px",padding: "12px 16px",borderRadius: "22px"} as CSSProperties}>
      <i className="ph-fill ph-check-circle cr-ico" aria-hidden="true" />
      <span className="cr-t-sub-em">Sihan has the last seat</span>
      <a href="/scooch/Guests" data-go="Guests">Undo</a>
    </div>
  </div>),

  LeaveConfirm: (<div className="sc sc--plain mx f5-sheet pb qp-photohead" data-theme="light">
    <i className="mtk mtk--dumplings" aria-hidden="true" hidden />
    {shared.PartCrNav8}
    <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      {shared.PartDivInvitedSundayDumplingsSun}
      <a className="f2-benchrow" href="/scooch/Guests" data-go="Guests">
        <div className="bn bn--compact f5-compact" role="img" aria-label="3 going: Krittika, Sihan and Ren. 2 seats left" data-t3="compact"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 54.0 24.0" width="65.2" height="29.0" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
            <defs>
              <filter id="g3d389b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
              <filter id="g3d389b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
              <filter id="g3d389b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
              <filter id="g3d389b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
              <filter id="g3d389b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
              <filter id="g3d389b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
              <filter id="g3d389b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
              <filter id="g3d389b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
              <filter id="g3d389mute"><feColorMatrix type="saturate" values=".1" /></filter>
              <filter id="g3d389tone"><feColorMatrix type="saturate" values=".92" /></filter>
              <filter id="g3d389eaten"><feColorMatrix type="saturate" values=".88" /></filter>
              <clipPath id="g3c390"><circle cx="41.5" cy="12.0" r="10.0" /></clipPath>
              <clipPath id="g3c391"><circle cx="26.5" cy="12.0" r="10.0" /></clipPath>
              <clipPath id="g3c392"><circle cx="11.5" cy="12.0" r="10.0" /></clipPath>
            </defs>
            <circle cx="41.5" cy="12" r="11.5" fill="var(--g-ring,#f5eee2)" />
            <g clipPath="url(#g3c390)"><image href="/scooch/a-ren.webp" x="31.1" y="2.2" width="20.8" height="20.8" preserveAspectRatio="xMidYMid slice" filter="url(#g3d389tone)" /></g>
            <circle cx="26.5" cy="12" r="11.5" fill="var(--g-ring,#f5eee2)" />
            <g clipPath="url(#g3c391)"><image href="/scooch/a-sihan.webp" x="16.1" y="2.2" width="20.8" height="20.8" preserveAspectRatio="xMidYMid slice" filter="url(#g3d389tone)" /></g>
            <circle cx="11.5" cy="12" r="11.5" fill="var(--g-ring,#f5eee2)" />
            <g clipPath="url(#g3c392)"><image href="/scooch/a-krit.webp" x="1.1" y="2.2" width="20.8" height="20.8" preserveAspectRatio="xMidYMid slice" filter="url(#g3d389tone)" /></g>
          </svg></div>
        <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="cr-t-sub-em">2 seats left</span></span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </a>
      <div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
        <span className="cr-col">
          <span className="cr-row" style={{gap: "6px"} as CSSProperties}><span className="cr-t-sub-em">Krittika</span><span className="cr-tag">Host</span></span>
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}>round 2. vanessa's unless you outvote me</span>
        </span>
      </div>
      {PartCrCardInThe}
      {shared.PartCrRowShellfishAllergyEdit}
    </div>
    <div className="sc__bottom"><div className="qr-bar">
        <a className="cr-btn cr-btn--primary qr-in" href="/scooch/RSVPGoing" data-go="RSVPGoing">I'm in</a>
        <div className="qr-alt"><a href="/scooch/RSVPMaybe" data-go="RSVPMaybe">Maybe</a><a href="/scooch/RSVPCantGo" data-go="RSVPCantGo">Can't go</a></div>
      </div></div>
    <div className="sc__dim" />
    <div role="dialog" aria-label="Leave meal" style={{position: "absolute",left: "8px",right: "8px",bottom: "30px",zIndex: "31",display: "flex",flexDirection: "column",gap: "8px"} as CSSProperties}>
      <div className="cr-glass" style={{background: "var(--glass-fallback)",borderRadius: "24px",overflow: "hidden"} as CSSProperties}>
        <div className="cr-t-foot" style={{textAlign: "center",padding: "14px 18px"} as CSSProperties}>Leave Sunday dumplings?</div>
        <a href="/scooch/Meals" data-go="Meals" style={{display: "block",padding: "16px",textAlign: "center",fontSize: "17px",color: "var(--label)",borderTop: ".5px solid var(--separator)"} as CSSProperties}>Leave meal</a>
      </div>
      <a className="cr-glass" href="/scooch/MealInvite" data-go="MealInvite" style={{background: "var(--glass-fallback)",borderRadius: "24px",padding: "16px",textAlign: "center",fontSize: "17px",fontWeight: "600",color: "var(--label)"} as CSSProperties}>Cancel</a>
    </div>
  </div>),

  LeaveConfirmSushi: (<div className="sc sc--plain mx f5-sheet pb qp-photohead" data-theme="light">
    <i className="mtk mtk--sushi" aria-hidden="true" hidden />
    {shared.PartCrNav10}
    {PartScScrollFullSushiSaturdaySat}
    <div className="sc__dim" />
    <div role="dialog" aria-label="Leave meal" style={{position: "absolute",left: "8px",right: "8px",bottom: "30px",zIndex: "31",display: "flex",flexDirection: "column",gap: "8px"} as CSSProperties}>
      <div className="cr-glass" style={{background: "var(--glass-fallback)",borderRadius: "24px",overflow: "hidden"} as CSSProperties}>
        <div className="cr-t-foot" style={{textAlign: "center",padding: "14px 18px"} as CSSProperties}>Leave Sushi Saturday?</div>
        <a href="/scooch/Meals" data-go="Meals" style={{display: "block",padding: "16px",textAlign: "center",fontSize: "17px",color: "var(--label)",borderTop: ".5px solid var(--separator)"} as CSSProperties}>Leave meal</a>
      </div>
      <a className="cr-glass" href="/scooch/MealWaitlist" data-go="MealWaitlist" style={{background: "var(--glass-fallback)",borderRadius: "24px",padding: "16px",textAlign: "center",fontSize: "17px",fontWeight: "600",color: "var(--label)"} as CSSProperties}>Cancel</a>
    </div>
  </div>),

  LeaveConfirmTacos: (<div className="sc sc--plain mx f5-sheet pb qp-photohead" data-theme="light">
    <i className="mtk mtk--tacos" aria-hidden="true" hidden />
    {shared.PartCrNav9}
    {PartScScrollMovedThursdayTacosThu}
    <div className="sc__dim" />
    <div role="dialog" aria-label="Leave meal" style={{position: "absolute",left: "8px",right: "8px",bottom: "30px",zIndex: "31",display: "flex",flexDirection: "column",gap: "8px"} as CSSProperties}>
      <div className="cr-glass" style={{background: "var(--glass-fallback)",borderRadius: "24px",overflow: "hidden"} as CSSProperties}>
        <div className="cr-t-foot" style={{textAlign: "center",padding: "14px 18px"} as CSSProperties}>Leave Thursday tacos?</div>
        <a href="/scooch/Meals" data-go="Meals" style={{display: "block",padding: "16px",textAlign: "center",fontSize: "17px",color: "var(--label)",borderTop: ".5px solid var(--separator)"} as CSSProperties}>Leave meal</a>
      </div>
      <a className="cr-glass" href="/scooch/MealMoved" data-go="MealMoved" style={{background: "var(--glass-fallback)",borderRadius: "24px",padding: "16px",textAlign: "center",fontSize: "17px",fontWeight: "600",color: "var(--label)"} as CSSProperties}>Cancel</a>
    </div>
  </div>),

  PersonCard: (<div className="sc sc--plain mx gx-carded pb" data-theme="light">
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
                  <filter id="g3d754b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                  <filter id="g3d754b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                  <filter id="g3d754b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                  <filter id="g3d754b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                  <filter id="g3d754b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                  <filter id="g3d754b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                  <filter id="g3d754b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                  <filter id="g3d754b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                  <filter id="g3d754mute"><feColorMatrix type="saturate" values=".1" /></filter>
                  <filter id="g3d754tone"><feColorMatrix type="saturate" values=".92" /></filter>
                  <filter id="g3d754eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                  <clipPath id="g3c755"><circle cx="170.0" cy="100.7" r="37.3" /></clipPath>
                  <clipPath id="g3c756"><circle cx="140.7" cy="37.1" r="24.1" /></clipPath>
                  <clipPath id="g3c757"><circle cx="240.8" cy="93.1" r="26.8" /></clipPath>
                  <clipPath id="g3c758"><circle cx="98.5" cy="94.3" r="25.6" /></clipPath>
                  <clipPath id="g3c759"><circle cx="224.5" cy="158.5" r="25.6" /></clipPath>
                  <clipPath id="g3c760"><circle cx="129.6" cy="163.5" r="27.5" /></clipPath>
                </defs>
                <a href="/scooch/Crew" data-go="Crew" aria-label="Open the crew"><g data-dish="empty0">
                    <circle cx="170.0" cy="105.4" r="51.7" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d754b6)" />
                    <circle cx="170.0" cy="100.7" r="51.7" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                    <path d="M127.6 79.0A48.1 48.1 0 0 1 212.4 79.0" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="2.6" strokeLinecap="round" />
                    <circle cx="170.0" cy="100.7" r="37.3" fill="var(--g-well,#f4efe8)" />
                    <g clipPath="url(#g3c755)"><circle cx="170.0" cy="97.0" r="38.8" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="6.0" filter="url(#g3d754b3)" /></g>
                    <circle cx="170.0" cy="100.7" r="37.3" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                    <path d="M165.4 97.5V112.3M162.8 89.2V95.4Q162.8 97.5 165.4 97.5Q167.9 97.5 167.9 95.4V89.2M165.4 89.2V96.1M174.6 112.3V101.2M174.6 101.2V89.2Q177.9 92.0 177.4 100.3L174.6 101.2" fill="none" stroke="var(--g-etch,rgba(60,45,30,.17))" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" data-etch="1" />
                  </g></a>
                <a href="/scooch/PersonCardJonah" data-go="PersonCardJonah" aria-label="Jonah, invited, no answer yet."><g data-person="jonah" data-status="invited" aria-label="Jonah, invited, no answer yet.">
                    <circle className="hit" cx="140.7" cy="37.1" r="28.1" fill="transparent" />
                    <g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d754mute)">
                        <circle cx="140.7" cy="39.5" r="25.0" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d754b3)" />
                        <circle cx="140.7" cy="37.1" r="25.9" fill="var(--g-ring,#f5eee2)" />
                        <g clipPath="url(#g3c756)"><image href="/scooch/a-jonah.webp" x="115.6" y="13.5" width="50.1" height="50.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d754tone)" transform="rotate(2.6 140.7 37.1)" /></g>
                      </g></g>
                  </g></a>
                <a href="/scooch/PersonCardPriya" data-go="PersonCardPriya" aria-label="Priya, invited, no answer yet."><g data-person="priya" data-status="invited" aria-label="Priya, invited, no answer yet.">
                    <circle className="hit" cx="200.1" cy="44.4" r="28.5" fill="transparent" />
                    <g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d754mute)">
                        <circle cx="200.1" cy="46.8" r="25.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d754b3)" />
                        <circle cx="200.1" cy="44.4" r="26.3" fill="var(--g-ring,#f5eee2)" />
                        <circle cx="200.1" cy="44.4" r="24.5" fill="var(--g-t-crema,#f2ebdf)" />
                        <text x="200.1" y="50.4" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.7" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
                      </g></g>
                  </g></a>
                <a href="/scooch/PersonCard" data-go="PersonCard" aria-label="Maya, going."><g data-person="maya" data-status="going" aria-label="Maya, going.">
                    <circle className="hit" cx="240.8" cy="93.1" r="30.8" fill="transparent" />
                    <circle cx="240.8" cy="95.8" r="27.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d754b3)" />
                    <circle cx="240.8" cy="93.1" r="28.8" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c757)"><image href="/scooch/a-maya.webp" x="213.0" y="66.9" width="55.7" height="55.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d754tone)" transform="rotate(-3.0 240.8 93.1)" /></g>
                    <circle cx="240.8" cy="93.1" r="30.0" fill="none" stroke="var(--g-accent,#3552a0)" strokeWidth="2.2" />
                  </g></a>
                <a href="/scooch/Crew" data-go="Crew" aria-label="Matthew, going."><g data-person="matt" data-status="going" aria-label="Matthew, going.">
                    <circle className="hit" cx="98.5" cy="94.3" r="29.6" fill="transparent" />
                    <circle cx="98.5" cy="96.9" r="26.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d754b3)" />
                    <circle cx="98.5" cy="94.3" r="27.5" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c758)"><image href="/scooch/a-matt.webp" x="72.0" y="69.3" width="53.2" height="53.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d754tone)" transform="rotate(2.8 98.5 94.3)" /></g>
                  </g></a>
                <a href="/scooch/Crew" data-go="Crew" aria-label="Krittika, going."><g data-person="krit" data-status="going" aria-label="Krittika, going.">
                    <circle className="hit" cx="224.5" cy="158.5" r="29.6" fill="transparent" />
                    <circle cx="224.5" cy="161.0" r="26.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d754b3)" />
                    <circle cx="224.5" cy="158.5" r="27.5" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c759)"><image href="/scooch/a-krit.webp" x="197.9" y="133.4" width="53.2" height="53.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d754tone)" transform="rotate(2.0 224.5 158.5)" /></g>
                  </g></a>
                {shared.PartGOpenSpot}
                <a href="/scooch/PersonCardYou" data-go="PersonCardYou" aria-label="You, host, going."><g data-person="dani" data-status="going" aria-label="You, host, going.">
                    <circle className="hit" cx="129.6" cy="163.5" r="31.5" fill="transparent" />
                    <circle cx="129.6" cy="166.2" r="28.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d754b4)" />
                    <circle cx="129.6" cy="163.5" r="29.5" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c760)"><image href="/scooch/a-dani.webp" x="101.0" y="136.6" width="57.1" height="57.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d754tone)" transform="rotate(-4.3 129.6 163.5)" /></g>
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
    <a className="sc__dim gx-scrim" href="/scooch/HostInviting" data-go="HostInviting" aria-label="Close" />
    <div className="sc__sheet gx-sheet"><div className="gx-card" role="dialog" aria-label="Maya">
        <span className="cr-sheet__grabber" />
        <div className="gx-card__head">
          <a className="gx-card__face qp-facelink" href="/scooch/FriendProfile" data-go="FriendProfile" aria-label="Maya\'s profile"><img src="/scooch/a-maya.webp" alt="" /></a>
          <span className="cr-col cr-grow" style={{minWidth: "0",gap: "2px"} as CSSProperties}>
            <a className="gx-card__name qp-namelink" href="/scooch/FriendProfile" data-go="FriendProfile">Maya</a>
            <span className="gx-card__sub">@maya</span>
            <span className="gx-chips"><span className="sz-tag qp-going">Going</span></span>
          </span>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/HostInviting" data-go="HostInviting" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
        </div>
        <p className="gx-note">i'm in, saving room for the consomé</p>
        <div className="gx-facts"><div className="gx-fact">
            <i className="ph ph-fork-knife gx-fact__ic" aria-hidden="true" />
            <span className="cr-col"><span className="gx-fact__t">You've eaten together 9 times</span><span className="gx-fact__s">Last time at Ippudo</span></span>
          </div></div>
        <div className="gx-actions"><a className="cr-btn cr-press cr-grow" href="/scooch/HostNext" data-go="HostNext" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Invite Maya</a></div>
        <span className="gx-dots" aria-hidden="true"><i /><i /><i /><i className="on" /><i /><i /></span>
      </div></div>
  </div>),

  PersonCardGuests: (<div className="sc sc--stacked mx gx-guestcard pb" data-theme="light">
    {PartScStackFridayBirriaFri}
    <div className="sc__sheet sc__sheet--large "><div className="cr-sheet" style={{background: "var(--bg-grouped)"} as CSSProperties}>
        <a className="gx-inscrim" href="/scooch/Guests" data-go="Guests" aria-label="Close" />
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealDecided" data-go="MealDecided" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Guests</span>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Invite" data-go="Invite" aria-label="Invite more"><i className="ph ph-user-plus " aria-hidden="true" /></a>
        </div>
        <div className="s2-scroll">
          <div className="s2-tb">
            <div className="bn bn--md" role="group" aria-label="5 at the table: you, Krittika, Matthew, Maya and Priya. 1 seat open" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 300.0 223.0" width="300.0" height="223.0" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
                <defs>
                  <filter id="g3d782b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                  <filter id="g3d782b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                  <filter id="g3d782b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                  <filter id="g3d782b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                  <filter id="g3d782b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                  <filter id="g3d782b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                  <filter id="g3d782b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                  <filter id="g3d782b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                  <filter id="g3d782mute"><feColorMatrix type="saturate" values=".1" /></filter>
                  <filter id="g3d782tone"><feColorMatrix type="saturate" values=".92" /></filter>
                  <filter id="g3d782eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                  <clipPath id="g3c783"><circle cx="150.0" cy="106.2" r="54.1" /></clipPath>
                  <clipPath id="g3c784"><circle cx="238.0" cy="95.2" r="23.7" /></clipPath>
                  <clipPath id="g3c785"><circle cx="68.8" cy="98.0" r="22.6" /></clipPath>
                  <clipPath id="g3c786"><circle cx="203.7" cy="188.2" r="22.8" /></clipPath>
                  <clipPath id="g3c787"><circle cx="106.8" cy="178.4" r="24.3" /></clipPath>
                </defs>
                <g data-dish="main0">
                  <circle cx="150.0" cy="112.1" r="66.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d782b7)" />
                  <circle cx="150.0" cy="106.2" r="66.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                  <path d="M95.9 78.4A61.4 61.4 0 0 1 204.1 78.4" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="3.3" strokeLinecap="round" />
                  <g>
                    <image href="/scooch/tacos-dark.webp" x="68.8" y="20.7" width="162.4" height="162.4" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c783)" />
                    <circle cx="150.0" cy="106.2" r="54.1" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                  </g>
                </g>
                <g data-person="priya" data-status="going" aria-label="Priya, going.">
                  <circle cx="187.5" cy="36.9" r="24.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d782b3)" />
                  <circle cx="187.5" cy="34.5" r="25.3" fill="var(--g-ring,#f5eee2)" />
                  <circle cx="187.5" cy="34.5" r="23.5" fill="var(--g-t-crema,#f2ebdf)" />
                  <text x="187.5" y="40.3" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.0" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
                </g>
                <g data-person="open1" data-status="open" aria-label="Open spot">
                  <circle cx="79.9" cy="53.6" r="18.9" fill="var(--g-ghostbg,#fbf8f4)" />
                  <circle cx="79.9" cy="53.6" r="18.9" fill="none" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.13" strokeDasharray="4.5 3.8" strokeLinecap="round" />
                  <path d="M74.6 53.6H85.2M79.9 48.3V58.9" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.42" strokeLinecap="round" />
                </g>
                <a href="/scooch/PersonCardGuests" data-go="PersonCardGuests" aria-label="Maya, going."><g data-person="maya" data-status="going" aria-label="Maya, going.">
                    <circle cx="238.0" cy="97.6" r="24.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d782b3)" />
                    <circle cx="238.0" cy="95.2" r="25.4" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c784)"><image href="/scooch/a-maya.webp" x="213.4" y="72.1" width="49.2" height="49.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d782tone)" transform="rotate(-3.0 238.0 95.2)" /></g>
                    <circle cx="238.0" cy="95.2" r="26.9" fill="none" stroke="var(--g-accent,#3552a0)" strokeWidth="2.2" />
                  </g></a>
                <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                  <circle cx="68.8" cy="100.3" r="23.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d782b3)" />
                  <circle cx="68.8" cy="98.0" r="24.3" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c785)"><image href="/scooch/a-matt.webp" x="45.3" y="75.9" width="47.1" height="47.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d782tone)" transform="rotate(2.8 68.8 98.0)" /></g>
                </g>
                <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                  <circle cx="203.7" cy="190.5" r="23.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d782b3)" />
                  <circle cx="203.7" cy="188.2" r="24.5" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c786)"><image href="/scooch/a-krit.webp" x="180.0" y="165.9" width="47.4" height="47.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d782tone)" transform="rotate(2.0 203.7 188.2)" /></g>
                </g>
                <g data-person="dani" data-status="going" aria-label="You, host, going.">
                  <circle cx="106.8" cy="180.8" r="25.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d782b3)" />
                  <circle cx="106.8" cy="178.4" r="26.1" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c787)"><image href="/scooch/a-dani.webp" x="81.5" y="154.6" width="50.5" height="50.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d782tone)" transform="rotate(-4.3 106.8 178.4)" /></g>
                </g>
              </svg></div>
            <span className="s2-sum">5 at the table, 1 seat open</span>
          </div>
          {PartS2AskSihanWants}
          {PartS2SecAtThe}
          {PartS2SecSittingThis}
          <div className="s2-sec">
            <div className="s2-h">What the group needs</div>
            <div className="s2-list s2-needs" role="group" aria-label="What the group needs. Visible only to you">
              <span className="s2-needs__ic" aria-hidden="true"><i className="ph-fill ph-lock-simple " aria-hidden="true" /></span>
              <span className="s2-needs__c"><span>You: shellfish, severe</span><span>1 guest: peanuts, severe</span><span>Max $25</span></span>
            </div>
          </div>
        </div>
      </div></div>
    <a className="sc__dim gx-scrim" href="/scooch/Guests" data-go="Guests" aria-label="Close" />
    <div className="sc__sheet gx-sheet" style={{zIndex: "41"} as CSSProperties}><div className="gx-card" role="dialog" aria-label="Maya">
        <span className="cr-sheet__grabber" />
        <div className="gx-card__head">
          <a className="gx-card__face qp-facelink" href="/scooch/FriendProfile" data-go="FriendProfile" aria-label="Maya\'s profile"><img src="/scooch/a-maya.webp" alt="" /></a>
          <span className="cr-col cr-grow" style={{minWidth: "0",gap: "2px"} as CSSProperties}>
            <a className="gx-card__name qp-namelink" href="/scooch/FriendProfile" data-go="FriendProfile">Maya</a>
            <span className="gx-card__sub">@maya</span>
            <span className="gx-chips"><span className="sz-tag qp-going">Going</span></span>
          </span>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Guests" data-go="Guests" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
        </div>
        <p className="gx-note">i'm in, saving room for the consomé</p>
        <div className="gx-facts"><div className="gx-fact">
            <i className="ph ph-fork-knife gx-fact__ic" aria-hidden="true" />
            <span className="cr-col"><span className="gx-fact__t">You've eaten together 9 times</span><span className="gx-fact__s">Last time at Ippudo</span></span>
          </div></div>
        <div className="gx-actions"><a className="cr-btn cr-press cr-grow" href="/scooch/HostNext" data-go="HostNext" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Invite Maya</a></div>
        <span className="gx-dots" aria-hidden="true"><i /><i /><i /><i className="on" /><i /></span>
      </div></div>
  </div>),

  PersonCardJonah: (<div className="sc sc--plain mx gx-carded pb" data-theme="light">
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
                  <filter id="g3d761b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                  <filter id="g3d761b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                  <filter id="g3d761b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                  <filter id="g3d761b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                  <filter id="g3d761b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                  <filter id="g3d761b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                  <filter id="g3d761b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                  <filter id="g3d761b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                  <filter id="g3d761mute"><feColorMatrix type="saturate" values=".1" /></filter>
                  <filter id="g3d761tone"><feColorMatrix type="saturate" values=".92" /></filter>
                  <filter id="g3d761eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                  <clipPath id="g3c762"><circle cx="170.0" cy="100.7" r="37.3" /></clipPath>
                  <clipPath id="g3c763"><circle cx="140.7" cy="37.1" r="24.1" /></clipPath>
                  <clipPath id="g3c764"><circle cx="240.8" cy="93.1" r="26.8" /></clipPath>
                  <clipPath id="g3c765"><circle cx="98.5" cy="94.3" r="25.6" /></clipPath>
                  <clipPath id="g3c766"><circle cx="224.5" cy="158.5" r="25.6" /></clipPath>
                  <clipPath id="g3c767"><circle cx="129.6" cy="163.5" r="27.5" /></clipPath>
                </defs>
                <a href="/scooch/Crew" data-go="Crew" aria-label="Open the crew"><g data-dish="empty0">
                    <circle cx="170.0" cy="105.4" r="51.7" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d761b6)" />
                    <circle cx="170.0" cy="100.7" r="51.7" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                    <path d="M127.6 79.0A48.1 48.1 0 0 1 212.4 79.0" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="2.6" strokeLinecap="round" />
                    <circle cx="170.0" cy="100.7" r="37.3" fill="var(--g-well,#f4efe8)" />
                    <g clipPath="url(#g3c762)"><circle cx="170.0" cy="97.0" r="38.8" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="6.0" filter="url(#g3d761b3)" /></g>
                    <circle cx="170.0" cy="100.7" r="37.3" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                    <path d="M165.4 97.5V112.3M162.8 89.2V95.4Q162.8 97.5 165.4 97.5Q167.9 97.5 167.9 95.4V89.2M165.4 89.2V96.1M174.6 112.3V101.2M174.6 101.2V89.2Q177.9 92.0 177.4 100.3L174.6 101.2" fill="none" stroke="var(--g-etch,rgba(60,45,30,.17))" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" data-etch="1" />
                  </g></a>
                <a href="/scooch/PersonCardJonah" data-go="PersonCardJonah" aria-label="Jonah, invited, no answer yet."><g data-person="jonah" data-status="invited" aria-label="Jonah, invited, no answer yet.">
                    <circle className="hit" cx="140.7" cy="37.1" r="28.1" fill="transparent" />
                    <g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d761mute)">
                        <circle cx="140.7" cy="39.5" r="25.0" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d761b3)" />
                        <circle cx="140.7" cy="37.1" r="25.9" fill="var(--g-ring,#f5eee2)" />
                        <g clipPath="url(#g3c763)"><image href="/scooch/a-jonah.webp" x="115.6" y="13.5" width="50.1" height="50.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d761tone)" transform="rotate(2.6 140.7 37.1)" /></g>
                      </g></g>
                    <circle cx="140.7" cy="37.1" r="27.3" fill="none" stroke="var(--g-accent,#3552a0)" strokeWidth="2.2" />
                  </g></a>
                <a href="/scooch/PersonCardPriya" data-go="PersonCardPriya" aria-label="Priya, invited, no answer yet."><g data-person="priya" data-status="invited" aria-label="Priya, invited, no answer yet.">
                    <circle className="hit" cx="200.1" cy="44.4" r="28.5" fill="transparent" />
                    <g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d761mute)">
                        <circle cx="200.1" cy="46.8" r="25.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d761b3)" />
                        <circle cx="200.1" cy="44.4" r="26.3" fill="var(--g-ring,#f5eee2)" />
                        <circle cx="200.1" cy="44.4" r="24.5" fill="var(--g-t-crema,#f2ebdf)" />
                        <text x="200.1" y="50.4" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.7" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
                      </g></g>
                  </g></a>
                <a href="/scooch/PersonCard" data-go="PersonCard" aria-label="Maya, going."><g data-person="maya" data-status="going" aria-label="Maya, going.">
                    <circle className="hit" cx="240.8" cy="93.1" r="30.8" fill="transparent" />
                    <circle cx="240.8" cy="95.8" r="27.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d761b3)" />
                    <circle cx="240.8" cy="93.1" r="28.8" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c764)"><image href="/scooch/a-maya.webp" x="213.0" y="66.9" width="55.7" height="55.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d761tone)" transform="rotate(-3.0 240.8 93.1)" /></g>
                  </g></a>
                <a href="/scooch/Crew" data-go="Crew" aria-label="Matthew, going."><g data-person="matt" data-status="going" aria-label="Matthew, going.">
                    <circle className="hit" cx="98.5" cy="94.3" r="29.6" fill="transparent" />
                    <circle cx="98.5" cy="96.9" r="26.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d761b3)" />
                    <circle cx="98.5" cy="94.3" r="27.5" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c765)"><image href="/scooch/a-matt.webp" x="72.0" y="69.3" width="53.2" height="53.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d761tone)" transform="rotate(2.8 98.5 94.3)" /></g>
                  </g></a>
                <a href="/scooch/Crew" data-go="Crew" aria-label="Krittika, going."><g data-person="krit" data-status="going" aria-label="Krittika, going.">
                    <circle className="hit" cx="224.5" cy="158.5" r="29.6" fill="transparent" />
                    <circle cx="224.5" cy="161.0" r="26.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d761b3)" />
                    <circle cx="224.5" cy="158.5" r="27.5" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c766)"><image href="/scooch/a-krit.webp" x="197.9" y="133.4" width="53.2" height="53.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d761tone)" transform="rotate(2.0 224.5 158.5)" /></g>
                  </g></a>
                {shared.PartGOpenSpot}
                <a href="/scooch/PersonCardYou" data-go="PersonCardYou" aria-label="You, host, going."><g data-person="dani" data-status="going" aria-label="You, host, going.">
                    <circle className="hit" cx="129.6" cy="163.5" r="31.5" fill="transparent" />
                    <circle cx="129.6" cy="166.2" r="28.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d761b4)" />
                    <circle cx="129.6" cy="163.5" r="29.5" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c767)"><image href="/scooch/a-dani.webp" x="101.0" y="136.6" width="57.1" height="57.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d761tone)" transform="rotate(-4.3 129.6 163.5)" /></g>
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
    <a className="sc__dim gx-scrim" href="/scooch/HostInviting" data-go="HostInviting" aria-label="Close" />
    <div className="sc__sheet gx-sheet"><div className="gx-card" role="dialog" aria-label="Jonah">
        <span className="cr-sheet__grabber" />
        <div className="gx-card__head">
          <span className="gx-card__face"><img src="/scooch/a-jonah.webp" alt="" /></span>
          <span className="cr-col cr-grow" style={{minWidth: "0",gap: "2px"} as CSSProperties}>
            <span className="gx-card__name">Jonah</span>
            <span className="gx-card__sub">@jonah</span>
            <span className="gx-chips"><span className="gx-chip gx-chip--quiet">No answer yet</span></span>
          </span>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/HostInviting" data-go="HostInviting" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
        </div>
        <div className="gx-facts"><div className="gx-fact">
            <i className="ph ph-fork-knife gx-fact__ic" aria-hidden="true" />
            <span className="cr-col"><span className="gx-fact__t">You've eaten together 3 times</span><span className="gx-fact__s">Last time at Vanessa's</span></span>
          </div></div>
        <div className="gx-actions">
          <a className="cr-btn cr-press cr-grow" href="/scooch/HostNext" data-go="HostNext" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Invite Jonah</a>
          <a className="cr-btn cr-press cr-grow" href="/scooch/HostRemind" data-go="HostRemind" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Nudge</a>
        </div>
        <span className="gx-dots" aria-hidden="true"><i /><i /><i /><i /><i className="on" /><i /></span>
      </div></div>
  </div>),

  PersonCardPriya: (<div className="sc sc--plain mx gx-carded pb" data-theme="light">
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
                  <filter id="g3d768b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                  <filter id="g3d768b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                  <filter id="g3d768b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                  <filter id="g3d768b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                  <filter id="g3d768b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                  <filter id="g3d768b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                  <filter id="g3d768b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                  <filter id="g3d768b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                  <filter id="g3d768mute"><feColorMatrix type="saturate" values=".1" /></filter>
                  <filter id="g3d768tone"><feColorMatrix type="saturate" values=".92" /></filter>
                  <filter id="g3d768eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                  <clipPath id="g3c769"><circle cx="170.0" cy="100.7" r="37.3" /></clipPath>
                  <clipPath id="g3c770"><circle cx="140.7" cy="37.1" r="24.1" /></clipPath>
                  <clipPath id="g3c771"><circle cx="240.8" cy="93.1" r="26.8" /></clipPath>
                  <clipPath id="g3c772"><circle cx="98.5" cy="94.3" r="25.6" /></clipPath>
                  <clipPath id="g3c773"><circle cx="224.5" cy="158.5" r="25.6" /></clipPath>
                  <clipPath id="g3c774"><circle cx="129.6" cy="163.5" r="27.5" /></clipPath>
                </defs>
                <a href="/scooch/Crew" data-go="Crew" aria-label="Open the crew"><g data-dish="empty0">
                    <circle cx="170.0" cy="105.4" r="51.7" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d768b6)" />
                    <circle cx="170.0" cy="100.7" r="51.7" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                    <path d="M127.6 79.0A48.1 48.1 0 0 1 212.4 79.0" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="2.6" strokeLinecap="round" />
                    <circle cx="170.0" cy="100.7" r="37.3" fill="var(--g-well,#f4efe8)" />
                    <g clipPath="url(#g3c769)"><circle cx="170.0" cy="97.0" r="38.8" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="6.0" filter="url(#g3d768b3)" /></g>
                    <circle cx="170.0" cy="100.7" r="37.3" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                    <path d="M165.4 97.5V112.3M162.8 89.2V95.4Q162.8 97.5 165.4 97.5Q167.9 97.5 167.9 95.4V89.2M165.4 89.2V96.1M174.6 112.3V101.2M174.6 101.2V89.2Q177.9 92.0 177.4 100.3L174.6 101.2" fill="none" stroke="var(--g-etch,rgba(60,45,30,.17))" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" data-etch="1" />
                  </g></a>
                <a href="/scooch/PersonCardJonah" data-go="PersonCardJonah" aria-label="Jonah, invited, no answer yet."><g data-person="jonah" data-status="invited" aria-label="Jonah, invited, no answer yet.">
                    <circle className="hit" cx="140.7" cy="37.1" r="28.1" fill="transparent" />
                    <g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d768mute)">
                        <circle cx="140.7" cy="39.5" r="25.0" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d768b3)" />
                        <circle cx="140.7" cy="37.1" r="25.9" fill="var(--g-ring,#f5eee2)" />
                        <g clipPath="url(#g3c770)"><image href="/scooch/a-jonah.webp" x="115.6" y="13.5" width="50.1" height="50.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d768tone)" transform="rotate(2.6 140.7 37.1)" /></g>
                      </g></g>
                  </g></a>
                <a href="/scooch/PersonCardPriya" data-go="PersonCardPriya" aria-label="Priya, invited, no answer yet."><g data-person="priya" data-status="invited" aria-label="Priya, invited, no answer yet.">
                    <circle className="hit" cx="200.1" cy="44.4" r="28.5" fill="transparent" />
                    <g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d768mute)">
                        <circle cx="200.1" cy="46.8" r="25.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d768b3)" />
                        <circle cx="200.1" cy="44.4" r="26.3" fill="var(--g-ring,#f5eee2)" />
                        <circle cx="200.1" cy="44.4" r="24.5" fill="var(--g-t-crema,#f2ebdf)" />
                        <text x="200.1" y="50.4" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.7" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
                      </g></g>
                    <circle cx="200.1" cy="44.4" r="27.7" fill="none" stroke="var(--g-accent,#3552a0)" strokeWidth="2.2" />
                  </g></a>
                <a href="/scooch/PersonCard" data-go="PersonCard" aria-label="Maya, going."><g data-person="maya" data-status="going" aria-label="Maya, going.">
                    <circle className="hit" cx="240.8" cy="93.1" r="30.8" fill="transparent" />
                    <circle cx="240.8" cy="95.8" r="27.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d768b3)" />
                    <circle cx="240.8" cy="93.1" r="28.8" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c771)"><image href="/scooch/a-maya.webp" x="213.0" y="66.9" width="55.7" height="55.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d768tone)" transform="rotate(-3.0 240.8 93.1)" /></g>
                  </g></a>
                <a href="/scooch/Crew" data-go="Crew" aria-label="Matthew, going."><g data-person="matt" data-status="going" aria-label="Matthew, going.">
                    <circle className="hit" cx="98.5" cy="94.3" r="29.6" fill="transparent" />
                    <circle cx="98.5" cy="96.9" r="26.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d768b3)" />
                    <circle cx="98.5" cy="94.3" r="27.5" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c772)"><image href="/scooch/a-matt.webp" x="72.0" y="69.3" width="53.2" height="53.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d768tone)" transform="rotate(2.8 98.5 94.3)" /></g>
                  </g></a>
                <a href="/scooch/Crew" data-go="Crew" aria-label="Krittika, going."><g data-person="krit" data-status="going" aria-label="Krittika, going.">
                    <circle className="hit" cx="224.5" cy="158.5" r="29.6" fill="transparent" />
                    <circle cx="224.5" cy="161.0" r="26.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d768b3)" />
                    <circle cx="224.5" cy="158.5" r="27.5" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c773)"><image href="/scooch/a-krit.webp" x="197.9" y="133.4" width="53.2" height="53.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d768tone)" transform="rotate(2.0 224.5 158.5)" /></g>
                  </g></a>
                {shared.PartGOpenSpot}
                <a href="/scooch/PersonCardYou" data-go="PersonCardYou" aria-label="You, host, going."><g data-person="dani" data-status="going" aria-label="You, host, going.">
                    <circle className="hit" cx="129.6" cy="163.5" r="31.5" fill="transparent" />
                    <circle cx="129.6" cy="166.2" r="28.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d768b4)" />
                    <circle cx="129.6" cy="163.5" r="29.5" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c774)"><image href="/scooch/a-dani.webp" x="101.0" y="136.6" width="57.1" height="57.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d768tone)" transform="rotate(-4.3 129.6 163.5)" /></g>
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
    <a className="sc__dim gx-scrim" href="/scooch/HostInviting" data-go="HostInviting" aria-label="Close" />
    <div className="sc__sheet gx-sheet"><div className="gx-card" role="dialog" aria-label="Priya">
        <span className="cr-sheet__grabber" />
        <div className="gx-card__head">
          <span className="gx-card__face gx-card__face--mono" style={{"--mono":"var(--g-t-crema,#f2ebdf)","--mono-ink":"var(--g-ti-crema,#7a6a52)"} as CSSProperties}>PS</span>
          <span className="cr-col cr-grow" style={{minWidth: "0",gap: "2px"} as CSSProperties}>
            <span className="gx-card__name">Priya</span>
            <span className="gx-card__sub">Joins on the web</span>
            <span className="gx-chips"><span className="gx-chip gx-chip--quiet">No answer yet</span></span>
          </span>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/HostInviting" data-go="HostInviting" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
        </div>
        <div className="gx-facts"><div className="gx-fact">
            <i className="ph ph-fork-knife gx-fact__ic" aria-hidden="true" />
            <span className="cr-col"><span className="gx-fact__t">You've eaten together 4 times</span><span className="gx-fact__s">Last time at Tacombi</span></span>
          </div></div>
        <div className="gx-actions">
          <a className="cr-btn cr-press cr-grow" href="/scooch/HostNext" data-go="HostNext" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Share link</a>
          <a className="cr-btn cr-press cr-grow" href="/scooch/HostRemind" data-go="HostRemind" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Nudge</a>
        </div>
        <span className="gx-dots" aria-hidden="true"><i /><i /><i /><i /><i /><i className="on" /></span>
      </div></div>
  </div>),

  PersonCardYou: (<div className="sc sc--plain mx gx-carded pb" data-theme="light">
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
                  <filter id="g3d775b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                  <filter id="g3d775b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                  <filter id="g3d775b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                  <filter id="g3d775b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                  <filter id="g3d775b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                  <filter id="g3d775b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                  <filter id="g3d775b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                  <filter id="g3d775b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                  <filter id="g3d775mute"><feColorMatrix type="saturate" values=".1" /></filter>
                  <filter id="g3d775tone"><feColorMatrix type="saturate" values=".92" /></filter>
                  <filter id="g3d775eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                  <clipPath id="g3c776"><circle cx="170.0" cy="100.7" r="37.3" /></clipPath>
                  <clipPath id="g3c777"><circle cx="140.7" cy="37.1" r="24.1" /></clipPath>
                  <clipPath id="g3c778"><circle cx="240.8" cy="93.1" r="26.8" /></clipPath>
                  <clipPath id="g3c779"><circle cx="98.5" cy="94.3" r="25.6" /></clipPath>
                  <clipPath id="g3c780"><circle cx="224.5" cy="158.5" r="25.6" /></clipPath>
                  <clipPath id="g3c781"><circle cx="129.6" cy="163.5" r="27.5" /></clipPath>
                </defs>
                <a href="/scooch/Crew" data-go="Crew" aria-label="Open the crew"><g data-dish="empty0">
                    <circle cx="170.0" cy="105.4" r="51.7" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d775b6)" />
                    <circle cx="170.0" cy="100.7" r="51.7" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                    <path d="M127.6 79.0A48.1 48.1 0 0 1 212.4 79.0" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="2.6" strokeLinecap="round" />
                    <circle cx="170.0" cy="100.7" r="37.3" fill="var(--g-well,#f4efe8)" />
                    <g clipPath="url(#g3c776)"><circle cx="170.0" cy="97.0" r="38.8" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="6.0" filter="url(#g3d775b3)" /></g>
                    <circle cx="170.0" cy="100.7" r="37.3" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                    <path d="M165.4 97.5V112.3M162.8 89.2V95.4Q162.8 97.5 165.4 97.5Q167.9 97.5 167.9 95.4V89.2M165.4 89.2V96.1M174.6 112.3V101.2M174.6 101.2V89.2Q177.9 92.0 177.4 100.3L174.6 101.2" fill="none" stroke="var(--g-etch,rgba(60,45,30,.17))" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" data-etch="1" />
                  </g></a>
                <a href="/scooch/PersonCardJonah" data-go="PersonCardJonah" aria-label="Jonah, invited, no answer yet."><g data-person="jonah" data-status="invited" aria-label="Jonah, invited, no answer yet.">
                    <circle className="hit" cx="140.7" cy="37.1" r="28.1" fill="transparent" />
                    <g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d775mute)">
                        <circle cx="140.7" cy="39.5" r="25.0" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d775b3)" />
                        <circle cx="140.7" cy="37.1" r="25.9" fill="var(--g-ring,#f5eee2)" />
                        <g clipPath="url(#g3c777)"><image href="/scooch/a-jonah.webp" x="115.6" y="13.5" width="50.1" height="50.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d775tone)" transform="rotate(2.6 140.7 37.1)" /></g>
                      </g></g>
                  </g></a>
                <a href="/scooch/PersonCardPriya" data-go="PersonCardPriya" aria-label="Priya, invited, no answer yet."><g data-person="priya" data-status="invited" aria-label="Priya, invited, no answer yet.">
                    <circle className="hit" cx="200.1" cy="44.4" r="28.5" fill="transparent" />
                    <g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d775mute)">
                        <circle cx="200.1" cy="46.8" r="25.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d775b3)" />
                        <circle cx="200.1" cy="44.4" r="26.3" fill="var(--g-ring,#f5eee2)" />
                        <circle cx="200.1" cy="44.4" r="24.5" fill="var(--g-t-crema,#f2ebdf)" />
                        <text x="200.1" y="50.4" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.7" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
                      </g></g>
                  </g></a>
                <a href="/scooch/PersonCard" data-go="PersonCard" aria-label="Maya, going."><g data-person="maya" data-status="going" aria-label="Maya, going.">
                    <circle className="hit" cx="240.8" cy="93.1" r="30.8" fill="transparent" />
                    <circle cx="240.8" cy="95.8" r="27.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d775b3)" />
                    <circle cx="240.8" cy="93.1" r="28.8" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c778)"><image href="/scooch/a-maya.webp" x="213.0" y="66.9" width="55.7" height="55.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d775tone)" transform="rotate(-3.0 240.8 93.1)" /></g>
                  </g></a>
                <a href="/scooch/Crew" data-go="Crew" aria-label="Matthew, going."><g data-person="matt" data-status="going" aria-label="Matthew, going.">
                    <circle className="hit" cx="98.5" cy="94.3" r="29.6" fill="transparent" />
                    <circle cx="98.5" cy="96.9" r="26.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d775b3)" />
                    <circle cx="98.5" cy="94.3" r="27.5" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c779)"><image href="/scooch/a-matt.webp" x="72.0" y="69.3" width="53.2" height="53.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d775tone)" transform="rotate(2.8 98.5 94.3)" /></g>
                  </g></a>
                <a href="/scooch/Crew" data-go="Crew" aria-label="Krittika, going."><g data-person="krit" data-status="going" aria-label="Krittika, going.">
                    <circle className="hit" cx="224.5" cy="158.5" r="29.6" fill="transparent" />
                    <circle cx="224.5" cy="161.0" r="26.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d775b3)" />
                    <circle cx="224.5" cy="158.5" r="27.5" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c780)"><image href="/scooch/a-krit.webp" x="197.9" y="133.4" width="53.2" height="53.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d775tone)" transform="rotate(2.0 224.5 158.5)" /></g>
                  </g></a>
                {shared.PartGOpenSpot}
                <a href="/scooch/PersonCardYou" data-go="PersonCardYou" aria-label="You, host, going."><g data-person="dani" data-status="going" aria-label="You, host, going.">
                    <circle className="hit" cx="129.6" cy="163.5" r="31.5" fill="transparent" />
                    <circle cx="129.6" cy="166.2" r="28.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d775b4)" />
                    <circle cx="129.6" cy="163.5" r="29.5" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c781)"><image href="/scooch/a-dani.webp" x="101.0" y="136.6" width="57.1" height="57.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d775tone)" transform="rotate(-4.3 129.6 163.5)" /></g>
                    <circle cx="129.6" cy="163.5" r="30.7" fill="none" stroke="var(--g-accent,#3552a0)" strokeWidth="2.2" />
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
    <a className="sc__dim gx-scrim" href="/scooch/HostInviting" data-go="HostInviting" aria-label="Close" />
    <div className="sc__sheet gx-sheet"><div className="gx-card" role="dialog" aria-label="Dani">
        <span className="cr-sheet__grabber" />
        <div className="gx-card__head">
          <a className="gx-card__face qp-facelink" href="/scooch/Profile" data-go="Profile" aria-label="Dani\'s profile"><img src="/scooch/a-dani.webp" alt="" /></a>
          <span className="cr-col cr-grow" style={{minWidth: "0",gap: "2px"} as CSSProperties}>
            <a className="gx-card__name qp-namelink" href="/scooch/Profile" data-go="Profile">Dani</a>
            <span className="gx-card__sub">This is you</span>
            <span className="gx-chips"><span className="gx-chip">Host</span><span className="sz-tag qp-going">Going</span></span>
          </span>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/HostInviting" data-go="HostInviting" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
        </div>
        <div className="gx-facts"><div className="gx-fact">
            <i className="ph ph-lock-simple gx-fact__ic" aria-hidden="true" />
            <span className="cr-col"><span className="gx-fact__t">Allergic to shellfish</span><span className="gx-fact__s">Only you see this</span></span>
          </div></div>
        <div className="gx-actions"><a className="cr-btn cr-press cr-grow" href="/scooch/EditAfterSend" data-go="EditAfterSend" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Edit meal</a></div>
        <span className="gx-dots" aria-hidden="true"><i className="on" /><i /><i /><i /><i /><i /></span>
      </div></div>
  </div>),

  PlusOnePending: (<div className="sc sc--plain mx pb qp-photohead" data-theme="light">
    <i className="mtk mtk--dumplings" aria-hidden="true" hidden />
    {shared.PartCrNav8}
    <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      {PartDivGoingSunday}
      {PartCrRowGuests}
      <div className="cr-card" style={{padding: "14px",display: "flex",flexDirection: "column",gap: "12px"} as CSSProperties}>
        <div className="cr-row" style={{gap: "12px"} as CSSProperties}>
          <span className="cr-avatar cr-avatar--md" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties} aria-hidden="true">AL</span>
          <span className="cr-col cr-grow">
            <span className="cr-row" style={{gap: "6px"} as CSSProperties}><span className="cr-t-sub-em">Alex</span><span className="cr-tag">+1</span></span>
            <span className="cr-t-foot">Not opened</span>
          </span>
          <span className="cr-badge cr-badge--noreply">Until Sat 1 PM</span>
        </div>
        <div className="cr-row">
          <button className="cr-btn cr-grow"><i className="ph ph-paper-plane-tilt cr-ico--sm" aria-hidden="true" />Resend link</button>
          <button className="cr-btn cr-grow" style={{color: "var(--label)"} as CSSProperties}>Remove +1</button>
        </div>
      </div>
      {PartCrCardInThe3}
    </div>
    {PartScBottomGoingBringing}
  </div>),

  RSVPCantGo: (<div className="sc sc--plain mx pb qp-photohead" data-theme="light">
    <i className="mtk mtk--dumplings" aria-hidden="true" hidden />
    {shared.PartCrNav8}
    <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      <div style={{position: "relative",height: "300px",margin: "0 -16px",flex: "none"} as CSSProperties}>
        <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/dumplings.webp" alt="Hands folding dumplings" /></div>
        <div className="cr-scrim cr-scrim--top" style={{zIndex: "2"} as CSSProperties} />
        <div className="cr-photo__over" style={{left: "16px",right: "16px",bottom: "16px",display: "flex",flexDirection: "column",alignItems: "flex-start",gap: "6px"} as CSSProperties}>
          <span className="cr-badge cr-badge--over">Can't go</span>
          <span className="cr-wordmark" style={{fontSize: "34px"} as CSSProperties}>Sunday dumplings</span>
          <span style={{fontSize: "15px",fontWeight: "600"} as CSSProperties}>Sun Dec 14, 1 PM</span>
          <span style={{fontSize: "13px",opacity: ".92"} as CSSProperties}>Lower East Side</span>
        </div>
      </div>
      <div className="s2-sd"><div className="s2-tb">
          <div className="bn bn--sm" role="img" aria-label="3 going: Krittika, Sihan and Ren. 2 seats left" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 210.0 90.4" width="210.0" height="90.4" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
              <defs>
                <filter id="g3d583b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d583b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d583b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d583b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d583b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d583b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d583b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d583b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d583mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d583tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d583eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c584"><circle cx="105.0" cy="29.4" r="12.5" /></clipPath>
                <clipPath id="g3c585"><circle cx="133.0" cy="29.7" r="20.0" /></clipPath>
                <clipPath id="g3c586"><circle cx="120.9" cy="56.4" r="20.2" /></clipPath>
                <clipPath id="g3c587"><circle cx="93.1" cy="58.2" r="21.5" /></clipPath>
              </defs>
              <g data-dish="empty0">
                <circle cx="105.0" cy="31.0" r="17.4" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d583b2)" />
                <circle cx="105.0" cy="29.4" r="17.4" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M90.7 22.1A16.2 16.2 0 0 1 119.3 22.1" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="0.9" strokeLinecap="round" />
                <circle cx="105.0" cy="29.4" r="12.5" fill="var(--g-well,#f4efe8)" />
                <g clipPath="url(#g3c584)"><circle cx="105.0" cy="28.2" r="13.0" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="2.0" filter="url(#g3d583b1)" /></g>
                <circle cx="105.0" cy="29.4" r="12.5" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              </g>
              <g data-person="ren" data-status="going" aria-label="Ren, going.">
                <circle cx="133.0" cy="31.7" r="20.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d583b3)" />
                <circle cx="133.0" cy="29.7" r="21.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c585)"><image href="/scooch/a-ren.webp" x="112.2" y="10.1" width="41.6" height="41.6" preserveAspectRatio="xMidYMid slice" filter="url(#g3d583tone)" transform="rotate(-1.0 133.0 29.7)" /></g>
              </g>
              <g data-person="open1" data-status="open" aria-label="Open spot">
                <circle cx="79.3" cy="42.1" r="16.5" fill="var(--g-ghostbg,#fbf8f4)" />
                <circle cx="79.3" cy="42.1" r="16.5" fill="none" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.00" strokeDasharray="4.0 3.3" strokeLinecap="round" />
                <path d="M74.6 42.1H83.9M79.3 37.4V46.7" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.30" strokeLinecap="round" />
              </g>
              <g data-person="sihan" data-status="going" aria-label="Sihan, going.">
                <circle cx="120.9" cy="58.4" r="21.0" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d583b3)" />
                <circle cx="120.9" cy="56.4" r="21.7" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c586)"><image href="/scooch/a-sihan.webp" x="99.9" y="36.6" width="42.0" height="42.0" preserveAspectRatio="xMidYMid slice" filter="url(#g3d583tone)" transform="rotate(-3.3 120.9 56.4)" /></g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, host, going.">
                <circle cx="93.1" cy="60.4" r="22.3" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d583b3)" />
                <circle cx="93.1" cy="58.2" r="23.1" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c587)"><image href="/scooch/a-krit.webp" x="70.8" y="37.2" width="44.7" height="44.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d583tone)" transform="rotate(-5.0 93.1 58.2)" /></g>
              </g>
            </svg></div>
          <span className="s2-sum">3 going, 2 seats left</span>
        </div></div>
      <div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
        <span className="cr-col">
          <span className="cr-row" style={{gap: "6px"} as CSSProperties}><span className="cr-t-sub-em">Krittika</span><span className="cr-tag">Host</span></span>
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}>round 2. vanessa's unless you outvote me</span>
        </span>
      </div>
      <div className="cr-card" style={{padding: "12px",display: "flex",flexDirection: "column",gap: "10px"} as CSSProperties}>
        <div className="cr-row"><span className="cr-t-sub-em cr-grow">In the running</span><span className="cr-t-foot">You're out of this vote</span></div>
        {PartCrRowVanessaSKrittika2}
        {shared.PartMxAllergyMxShellfishAllergy2}
      </div>
    </div>
    <div className="sc__bottom"><div className="s2-panel s2-leave" style={{borderRadius: "28px",padding: "12px",display: "flex",flexDirection: "column",alignItems: "stretch",gap: "10px"} as CSSProperties}>
        <span className="s2-leave__h">
          <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "28px",height: "28px",fontSize: "10px",flex: "none"} as CSSProperties}><img src="/scooch/a-krit.webp" alt="" /></span>
          Leave Krittika a note
        </span>
        <div className="s2-chips">
          <button className="cr-chip cr-press s2-chip" aria-pressed="true">next one for sure</button>
          <button className="cr-chip cr-press s2-chip" aria-pressed="false">rain check?</button>
        </div>
        <span className="s2-send">
          <input className="cr-field__input" defaultValue="next one for sure" aria-label="Note to Krittika" />
          <button className="cr-btn cr-press cr-btn--primary">Send</button>
        </span>
        <a className="cr-btn" href="/scooch/RSVPChange" data-go="RSVPChange" style={{background: "var(--fill-2)",color: "var(--label)",height: "44px",flex: "none"} as CSSProperties}><i className="ph-bold ph-x cr-ico--sm" aria-hidden="true" />{"Can't go "}<i className="ph-bold ph-caret-down cr-ico--sm" aria-hidden="true" /></a>
      </div></div>
  </div>),

  RSVPChange: (<div className="sc sc--plain mx pb qp-photohead" data-theme="light">
    <i className="mtk mtk--dumplings" aria-hidden="true" hidden />
    {shared.PartCrNav8}
    <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      {PartDivGoingSunday}
      {PartCrRowGuests}
      <div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
        <span className="cr-col">
          <span className="cr-row" style={{gap: "6px"} as CSSProperties}><span className="cr-t-sub-em">Krittika</span><span className="cr-tag">Host</span></span>
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}>round 2. vanessa's unless you outvote me</span>
        </span>
      </div>
      {PartCrCardInThe3}
    </div>
    <div style={{position: "absolute",left: "16px",bottom: "88px",zIndex: "32",transformOrigin: "bottom left"} as CSSProperties}><div className="cr-menu cr-glass" role="menu" style={{width: "260px"} as CSSProperties}>
        <a role="menuitem" href="/scooch/RSVPNote" data-go="RSVPNote" className="" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}>
          <i className="ph-bold ph-check cr-ico--sm" aria-hidden="true" />
          <span className="cr-grow">Going</span>
          <i className="ph ph-user cr-ico" aria-hidden="true" />
        </a>
        <a role="menuitem" href="/scooch/RSVPMaybe" data-go="RSVPMaybe" className="" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}><span className="cr-grow" style={{paddingLeft: "0"} as CSSProperties}>Maybe</span><i className="ph ph-question cr-ico" aria-hidden="true" /></a>
        <a role="menuitem" href="/scooch/RSVPCantGo" data-go="RSVPCantGo" className="" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}><span className="cr-grow" style={{paddingLeft: "0"} as CSSProperties}>Can't go</span><i className="ph ph-x-circle cr-ico" aria-hidden="true" /></a>
        <hr />
        <a role="menuitem" href="/scooch/RSVPNote" data-go="RSVPNote" className="" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}>
          <span className="cr-grow" style={{paddingLeft: "0"} as CSSProperties}>Edit note or +1</span>
          <i className="ph ph-pencil-simple cr-ico" aria-hidden="true" />
        </a>
        <a role="menuitem" href="#" className="" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}>
          <span className="cr-grow" style={{paddingLeft: "0"} as CSSProperties}>Add to calendar</span>
          <i className="ph ph-calendar-plus cr-ico" aria-hidden="true" />
        </a>
      </div></div>
    {PartScBottomGoingBringing}
  </div>),

  RSVPGoing: (<div className="sc sc--plain mx pb qp-photohead qr-going" data-theme="light">
    <i className="mtk mtk--dumplings" aria-hidden="true" hidden />
    {shared.PartCrNav8}
    <div className="sc__scroll" style={{paddingTop: "0",gap: "12px"} as CSSProperties}>
      <div style={{position: "relative",height: "300px",margin: "0 -16px",flex: "none"} as CSSProperties}>
        <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/dumplings.webp" alt="Hands folding dumplings" /></div>
        <div className="cr-scrim cr-scrim--top" style={{zIndex: "2"} as CSSProperties} />
        <div className="cr-photo__over" style={{left: "16px",right: "16px",bottom: "16px",display: "flex",flexDirection: "column",alignItems: "flex-start",gap: "6px"} as CSSProperties}>
          <span className="cr-badge cr-badge--over">Going</span>
          <span className="cr-wordmark" style={{fontSize: "34px"} as CSSProperties}>Sunday dumplings</span>
          <span style={{fontSize: "15px",fontWeight: "600"} as CSSProperties}>Sun Dec 14, 1 PM</span>
          <span style={{fontSize: "13px",opacity: ".92"} as CSSProperties}>Lower East Side</span>
        </div>
      </div>
      <div className="s2-sd"><div className="s2-tb qr-tb">
          <span className="qr-burst" aria-hidden="true">
            <i className="qr-crumb qr-crumb--ink" style={{"--x":"-42px","--y":"-5px","--r":"-45deg"} as CSSProperties} />
            <i className="qr-crumb qr-crumb--cream" style={{"--x":"-45px","--y":"-21px","--r":"-8deg"} as CSSProperties} />
            <i className="qr-crumb qr-crumb--blue" style={{"--x":"-35px","--y":"-40px","--r":"29deg"} as CSSProperties} />
            <i className="qr-crumb qr-crumb--cream" style={{"--x":"-6px","--y":"-30px","--r":"-24deg"} as CSSProperties} />
            <i className="qr-crumb qr-crumb--ink" style={{"--x":"15px","--y":"-37px","--r":"13deg"} as CSSProperties} />
            <i className="qr-crumb qr-crumb--cream" style={{"--x":"43px","--y":"-35px","--r":"-40deg"} as CSSProperties} />
            <i className="qr-crumb qr-crumb--blue" style={{"--x":"39px","--y":"-13px","--r":"-3deg"} as CSSProperties} />
            <i className="qr-crumb qr-crumb--ink" style={{"--x":"54px","--y":"0px","--r":"34deg"} as CSSProperties} />
            <i className="qr-crumb qr-crumb--cream" style={{"--x":"59px","--y":"19px","--r":"-19deg"} as CSSProperties} />
            <i className="qr-crumb qr-crumb--cream" style={{"--x":"28px","--y":"23px","--r":"18deg"} as CSSProperties} />
            <i className="qr-crumb qr-crumb--ink" style={{"--x":"15px","--y":"37px","--r":"-35deg"} as CSSProperties} />
            <i className="qr-crumb qr-crumb--blue" style={{"--x":"-9px","--y":"46px","--r":"2deg"} as CSSProperties} />
            <i className="qr-crumb qr-crumb--cream" style={{"--x":"-23px","--y":"26px","--r":"39deg"} as CSSProperties} />
            <i className="qr-crumb qr-crumb--ink" style={{"--x":"-45px","--y":"21px","--r":"-14deg"} as CSSProperties} />
          </span>
          <div className="bn bn--sm" role="img" aria-label="4 going: Krittika, Sihan, Ren and you. 1 seat left" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 210.0 104.1" width="210.0" height="104.1" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
              <defs>
                <filter id="g3d812b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d812b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d812b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d812b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d812b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d812b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d812b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d812b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d812mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d812tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d812eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c813"><circle cx="105.0" cy="41.7" r="14.0" /></clipPath>
                <clipPath id="g3c814"><circle cx="135.4" cy="41.6" r="20.0" /></clipPath>
                <clipPath id="g3c815"><circle cx="75.8" cy="44.0" r="19.4" /></clipPath>
                <clipPath id="g3c816"><circle cx="91.1" cy="71.9" r="21.5" /></clipPath>
                <clipPath id="g3c817"><circle cx="124.7" cy="69.4" r="20.7" /></clipPath>
              </defs>
              <g data-dish="empty0">
                <circle cx="105.0" cy="43.4" r="19.5" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d812b2)" />
                <circle cx="105.0" cy="41.7" r="19.5" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M89.0 33.5A18.1 18.1 0 0 1 121.0 33.5" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="1.0" strokeLinecap="round" />
                <circle cx="105.0" cy="41.7" r="14.0" fill="var(--g-well,#f4efe8)" />
                <g clipPath="url(#g3c813)"><circle cx="105.0" cy="40.2" r="14.6" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="2.2" filter="url(#g3d812b1)" /></g>
                <circle cx="105.0" cy="41.7" r="14.0" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              </g>
              <g data-person="open1" data-status="open" aria-label="Open spot">
                <circle cx="85.1" cy="25.5" r="15.8" fill="var(--g-ghostbg,#fbf8f4)" />
                <circle cx="85.1" cy="25.5" r="15.8" fill="none" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.00" strokeDasharray="3.8 3.2" strokeLinecap="round" />
                <path d="M80.7 25.5H89.5M85.1 21.1V29.9" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.30" strokeLinecap="round" />
              </g>
              <g data-person="ren" data-status="going" aria-label="Ren, going.">
                <circle cx="135.4" cy="43.6" r="20.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d812b3)" />
                <circle cx="135.4" cy="41.6" r="21.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c814)"><image href="/scooch/a-ren.webp" x="114.5" y="22.0" width="41.6" height="41.6" preserveAspectRatio="xMidYMid slice" filter="url(#g3d812tone)" transform="rotate(-1.0 135.4 41.6)" /></g>
              </g>
              <g data-person="sihan" data-status="going" aria-label="Sihan, going.">
                <circle cx="75.8" cy="45.9" r="20.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d812b3)" />
                <circle cx="75.8" cy="44.0" r="20.9" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c815)"><image href="/scooch/a-sihan.webp" x="55.6" y="24.9" width="40.4" height="40.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d812tone)" transform="rotate(-3.3 75.8 44.0)" /></g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, host, going.">
                <circle cx="91.1" cy="74.0" r="22.3" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d812b3)" />
                <circle cx="91.1" cy="71.9" r="23.1" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c816)"><image href="/scooch/a-krit.webp" x="68.8" y="50.9" width="44.6" height="44.6" preserveAspectRatio="xMidYMid slice" filter="url(#g3d812tone)" transform="rotate(-5.0 91.1 71.9)" /></g>
              </g>
              <g data-person="dani" data-status="going" aria-label="You, going."><g opacity="0.92">
                  <circle cx="124.7" cy="71.4" r="21.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d812b3)" />
                  <circle cx="124.7" cy="69.4" r="22.3" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c817)"><image href="/scooch/a-dani.webp" x="103.1" y="49.1" width="43.1" height="43.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d812tone)" transform="rotate(4.9 124.7 69.4)" /></g>
                </g></g>
            </svg></div>
          <span className="qr-yay">Seat saved.</span>
          <span className="s2-sum qr-sub">You, Krittika, Sihan and Ren. See you Sunday.</span>
        </div></div>
      <div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
        <span className="cr-col">
          <span className="cr-row" style={{gap: "6px"} as CSSProperties}><span className="cr-t-sub-em">Krittika</span><span className="cr-tag">Host</span></span>
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}>round 2. vanessa's unless you outvote me</span>
        </span>
      </div>
      <div className="cr-card" style={{padding: "12px",display: "flex",flexDirection: "column",gap: "10px"} as CSSProperties}>
        <div className="cr-row">
          <span className="cr-t-sub-em cr-grow">In the running</span>
          <a className="qr-vote" href="/scooch/RSVPVoteUnlocked" data-go="RSVPVoteUnlocked">Your vote is open</a>
        </div>
        {shared.PartCrRowVanessaSKrittika}
        {shared.PartMxAllergyMxShellfishAllergy2}
      </div>
      {shared.PartCrRowShellfishAllergyEdit}
    </div>
    <div className="sc__bottom"><div className="qr-bar">
        <button className="cr-btn cr-btn--primary qr-next">Add to calendar</button>
        <div className="qr-alt"><a href="/scooch/RSVPNote" data-go="RSVPNote">Add a note</a><a href="/scooch/RSVPChange" data-go="RSVPChange">Change reply</a></div>
      </div></div>
  </div>),

  RSVPLateDecided: (<div className="sc sc--plain mx pb" data-theme="light">
    <i className="mtk mtk--dumplings" aria-hidden="true" hidden />
    {shared.PartCrNav8}
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "14px"} as CSSProperties}>
      <div className="cr-col">
        <span className="cr-wordmark" style={{fontSize: "30px",color: "var(--label)",textShadow: "none"} as CSSProperties}>Sunday dumplings</span>
        <span className="cr-t-foot">Sun 1 PM</span>
      </div>
      <div className="cr-card" style={{position: "relative",padding: "0",overflow: "hidden"} as CSSProperties}><a href="/scooch/Place" data-go="Place" style={{display: "block",position: "relative"} as CSSProperties}>
          <div className="cr-photo " style={{aspectRatio: "16/10",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-vanessas.webp" alt="Cooks at the Vanessa's Dumpling House stoves" /></div>
          <div className="cr-scrim" style={{zIndex: "2"} as CSSProperties} />
          <div className="hero-over">
            <span className="cr-t-cap2" style={{color: "#fff",fontWeight: "600"} as CSSProperties}>The group picked</span>
            <span className="sco-title" style={{color: "#fff",fontSize: "32px",lineHeight: "36px"} as CSSProperties}>Vanessa's</span>
            <span style={{fontSize: "13px"} as CSSProperties}>Dumplings</span>
          </div>
        </a></div>
      <div className="cr-row">
        <a className="cr-btn cr-grow" href="/scooch/Directions" data-go="Directions"><i className="ph ph-navigation-arrow cr-ico--sm" aria-hidden="true" />Directions</a>
        <button className="cr-btn cr-grow"><i className="ph ph-calendar-plus cr-ico--sm" aria-hidden="true" />Calendar</button>
        <a className="cr-btn cr-btn--primary cr-grow" href="/scooch/ShareSheet" data-go="ShareSheet"><i className="ph-bold ph-export cr-ico--sm" aria-hidden="true" />Share</a>
      </div>
      {shared.PartMxAllergyMxShellfishAllergy3}
      <div className="cr-card" style={{padding: "12px 14px"} as CSSProperties}><a className="cr-col bn-link" href="/scooch/Guests" data-go="Guests">
          <div className="bn " role="img" aria-label="4 at the table: you, Krittika, Sihan and Ren. Opens guests" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 300.0 216.5" width="300.0" height="216.5" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
              <defs>
                <filter id="g3d268b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d268b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d268b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d268b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d268b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d268b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d268b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d268b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d268mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d268tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d268eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c269"><circle cx="150.0" cy="105.4" r="54.1" /></clipPath>
                <clipPath id="g3c270"><circle cx="119.7" cy="34.2" r="23.2" /></clipPath>
                <clipPath id="g3c271"><circle cx="237.1" cy="83.5" r="21.6" /></clipPath>
                <clipPath id="g3c272"><circle cx="207.0" cy="180.1" r="23.0" /></clipPath>
                <clipPath id="g3c273"><circle cx="102.2" cy="180.2" r="24.3" /></clipPath>
              </defs>
              <g data-dish="main0">
                <circle cx="150.0" cy="111.3" r="66.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d268b7)" />
                <circle cx="150.0" cy="105.4" r="66.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M95.9 77.6A61.4 61.4 0 0 1 204.1 77.6" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="3.3" strokeLinecap="round" />
                <g>
                  <image href="/scooch/dumplings.webp" x="71.5" y="37.7" width="146.1" height="146.1" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c269)" />
                  <circle cx="150.0" cy="105.4" r="54.1" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                </g>
              </g>
              <g data-person="ren" data-status="going" aria-label="Ren, going.">
                <circle cx="119.7" cy="36.6" r="24.1" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d268b3)" />
                <circle cx="119.7" cy="34.2" r="25.0" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c270)"><image href="/scooch/a-ren.webp" x="95.5" y="11.5" width="48.3" height="48.3" preserveAspectRatio="xMidYMid slice" filter="url(#g3d268tone)" transform="rotate(2.8 119.7 34.2)" /></g>
              </g>
              <g data-person="sihan" data-status="going" aria-label="Sihan, going.">
                <circle cx="237.1" cy="85.7" r="22.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d268b3)" />
                <circle cx="237.1" cy="83.5" r="23.2" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c271)"><image href="/scooch/a-sihan.webp" x="214.7" y="62.4" width="44.9" height="44.9" preserveAspectRatio="xMidYMid slice" filter="url(#g3d268tone)" transform="rotate(1.4 237.1 83.5)" /></g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                <circle cx="207.0" cy="182.4" r="23.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d268b3)" />
                <circle cx="207.0" cy="180.1" r="24.7" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c272)"><image href="/scooch/a-krit.webp" x="183.1" y="157.6" width="47.8" height="47.8" preserveAspectRatio="xMidYMid slice" filter="url(#g3d268tone)" transform="rotate(1.2 207.0 180.1)" /></g>
              </g>
              <g data-person="dani" data-status="going" aria-label="You, host, going.">
                <circle cx="102.2" cy="182.6" r="25.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d268b3)" />
                <circle cx="102.2" cy="180.2" r="26.1" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c273)"><image href="/scooch/a-dani.webp" x="76.9" y="156.4" width="50.6" height="50.6" preserveAspectRatio="xMidYMid slice" filter="url(#g3d268tone)" transform="rotate(3.4 102.2 180.2)" /></g>
              </g>
            </svg></div>
          <span className="cr-row" style={{gap: "8px",width: "100%"} as CSSProperties}><span className="cr-t-sub-em cr-grow">4 at the table</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></span>
        </a></div>
    </div>
    <div className="cr-toast cr-glass" role="status" style={{position: "absolute",left: "16px",right: "16px",bottom: "40px",zIndex: "40",display: "flex",alignItems: "center",gap: "10px",padding: "12px 16px",borderRadius: "22px",height: "auto"} as CSSProperties}><i className="ph-fill ph-check-circle cr-ico" aria-hidden="true" /><span className="cr-t-sub-em">You're in. It's Vanessa's</span></div>
  </div>),

  RSVPLateRecheck: (<div className="sc sc--plain mx pb qp-photohead" data-theme="light">
    <i className="mtk mtk--tacos" aria-hidden="true" hidden />
    {shared.PartCrNav9}
    <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      <div style={{position: "relative",height: "260px",margin: "0 -16px",flex: "none"} as CSSProperties}>
        <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-ramirez.webp" alt="Suadero tacos" /></div>
        <div className="cr-scrim cr-scrim--top" style={{zIndex: "2"} as CSSProperties} />
        <div className="cr-photo__over" style={{left: "16px",right: "16px",bottom: "16px",display: "flex",flexDirection: "column",alignItems: "flex-start",gap: "6px"} as CSSProperties}>
          <span className="cr-badge cr-badge--going">Going</span>
          <span className="cr-wordmark" style={{fontSize: "34px"} as CSSProperties}>Thursday tacos</span>
          <span style={{fontSize: "15px",fontWeight: "600"} as CSSProperties}>Thu Dec 11, 8 PM</span>
          <span style={{fontSize: "13px",opacity: ".92"} as CSSProperties}>Finding a new spot</span>
        </div>
      </div>
      <a className="cr-banner cr-banner--wait cr-banner--stack" href="/scooch/MealMoved" data-go="MealMoved" style={{color: "var(--label)"} as CSSProperties}>
        <span className="cr-banner__icon"><i className="ph-bold ph-hourglass-medium cr-ico" aria-hidden="true" /></span>
        <span className="cr-col cr-grow"><span className="cr-t-sub-em">Krittika is finding a new spot</span><span className="cr-t-foot">Same time</span></span>
      </a>
      <a className="cr-col bn-link f5-benchcard" href="/scooch/Guests" data-go="Guests">
        <div className="bn " role="img" aria-label="3 going: Krittika, Ren and you. 2 seats left" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 247.0 118.5" width="247.0" height="118.5" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
            <defs>
              <filter id="g3d463b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
              <filter id="g3d463b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
              <filter id="g3d463b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
              <filter id="g3d463b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
              <filter id="g3d463b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
              <filter id="g3d463b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
              <filter id="g3d463b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
              <filter id="g3d463b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
              <filter id="g3d463mute"><feColorMatrix type="saturate" values=".1" /></filter>
              <filter id="g3d463tone"><feColorMatrix type="saturate" values=".92" /></filter>
              <filter id="g3d463eaten"><feColorMatrix type="saturate" values=".88" /></filter>
              <clipPath id="g3c464"><circle cx="123.5" cy="48.1" r="14.7" /></clipPath>
              <clipPath id="g3c465"><circle cx="90.4" cy="49.5" r="23.6" /></clipPath>
              <clipPath id="g3c466"><circle cx="108.4" cy="81.4" r="25.2" /></clipPath>
              <clipPath id="g3c467"><circle cx="144.9" cy="78.7" r="24.0" /></clipPath>
            </defs>
            <g data-dish="empty0">
              <circle cx="123.5" cy="49.9" r="20.5" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d463b2)" />
              <circle cx="123.5" cy="48.1" r="20.5" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              <path d="M106.7 39.5A19.0 19.0 0 0 1 140.3 39.5" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="1.0" strokeLinecap="round" />
              <circle cx="123.5" cy="48.1" r="14.7" fill="var(--g-well,#f4efe8)" />
              <g clipPath="url(#g3c464)"><circle cx="123.5" cy="46.6" r="15.3" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="2.4" filter="url(#g3d463b1)" /></g>
              <circle cx="123.5" cy="48.1" r="14.7" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
            </g>
            <g data-person="open1" data-status="open" aria-label="Open spot">
              <circle cx="103.7" cy="29.4" r="18.5" fill="var(--g-ghostbg,#fbf8f4)" />
              <circle cx="103.7" cy="29.4" r="18.5" fill="none" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.11" strokeDasharray="4.4 3.7" strokeLinecap="round" />
              <path d="M98.5 29.4H108.9M103.7 24.2V34.6" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.39" strokeLinecap="round" />
            </g>
            <g data-person="ren" data-status="going" aria-label="Ren, going.">
              <circle cx="90.4" cy="51.9" r="24.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d463b3)" />
              <circle cx="90.4" cy="49.5" r="25.4" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c465)"><image href="/scooch/a-ren.webp" x="65.9" y="26.4" width="49.0" height="49.0" preserveAspectRatio="xMidYMid slice" filter="url(#g3d463tone)" transform="rotate(-1.0 90.4 49.5)" /></g>
            </g>
            <g data-person="krit" data-status="going" aria-label="Krittika, host, going.">
              <circle cx="108.4" cy="83.9" r="26.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d463b3)" />
              <circle cx="108.4" cy="81.4" r="27.1" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c466)"><image href="/scooch/a-krit.webp" x="82.1" y="56.7" width="52.5" height="52.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d463tone)" transform="rotate(-5.0 108.4 81.4)" /></g>
            </g>
            <g data-person="dani" data-status="going" aria-label="You, going.">
              <circle cx="144.9" cy="81.1" r="24.9" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d463b3)" />
              <circle cx="144.9" cy="78.7" r="25.8" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c467)"><image href="/scooch/a-dani.webp" x="119.9" y="55.2" width="49.8" height="49.8" preserveAspectRatio="xMidYMid slice" filter="url(#g3d463tone)" transform="rotate(-2.0 144.9 78.7)" /></g>
            </g>
          </svg></div>
        <span className="cr-row" style={{gap: "8px",width: "100%"} as CSSProperties}>
          <span className="cr-t-sub-em cr-grow">3 going</span>
          <span className="cr-t-foot">2 seats left</span>
          <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
        </span>
      </a>
      <a className="cr-card" href="/scooch/Place" data-go="Place" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "center"} as CSSProperties}>
        <div className="cr-photo " style={{width: "56px",height: "56px",aspectRatio: "1",borderRadius: "12px",flex: "none",filter: "grayscale(.7) brightness(.8)"} as CSSProperties}><img src="/scooch/r-ramirez.webp" alt="Suadero tacos" /></div>
        <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}>
          <span className="cr-t-sub-em" style={{textDecoration: "line-through"} as CSSProperties}>Taqueria Ramírez</span>
          <span className="cr-t-foot cr-ellipsis">Was the pick</span>
        </span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </a>
      <div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Krittika</b>{" taco thursday!! who's in"}</span>
          <span className="cr-t-cap">Mon</span>
        </span>
      </div>
      <div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
        <span className="cr-col cr-grow"><span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Ren</b>{" in. 8 works"}</span><span className="cr-t-cap">Mon</span></span>
      </div>
    </div>
    <div className="sc__bottom"><div className="cr-glass" style={{borderRadius: "28px",padding: "6px",display: "flex",alignItems: "center",gap: "10px"} as CSSProperties}>
        <a className="cr-btn" href="/scooch/RSVPChange" data-go="RSVPChange" style={{background: "var(--label)",color: "var(--bg)",height: "44px"} as CSSProperties}><i className="ph-bold ph-check cr-ico--sm" aria-hidden="true" />{"Going "}<i className="ph-bold ph-caret-down cr-ico--sm" aria-hidden="true" /></a>
        <span className="cr-t-sub-em cr-grow cr-ellipsis" style={{minWidth: "0"} as CSSProperties}>You're in</span>
      </div></div>
  </div>),

  RSVPMaybe: (<div className="sc sc--plain mx pb qp-photohead" data-theme="light">
    <i className="mtk mtk--dumplings" aria-hidden="true" hidden />
    {shared.PartCrNav8}
    <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      <div style={{position: "relative",height: "300px",margin: "0 -16px",flex: "none"} as CSSProperties}>
        <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/dumplings.webp" alt="Hands folding dumplings" /></div>
        <div className="cr-scrim cr-scrim--top" style={{zIndex: "2"} as CSSProperties} />
        <div className="cr-photo__over" style={{left: "16px",right: "16px",bottom: "16px",display: "flex",flexDirection: "column",alignItems: "flex-start",gap: "6px"} as CSSProperties}>
          <span className="cr-badge cr-badge--over">Maybe</span>
          <span className="cr-wordmark" style={{fontSize: "34px"} as CSSProperties}>Sunday dumplings</span>
          <span style={{fontSize: "15px",fontWeight: "600"} as CSSProperties}>Sun Dec 14, 1 PM</span>
          <span style={{fontSize: "13px",opacity: ".92"} as CSSProperties}>Lower East Side</span>
        </div>
      </div>
      <div className="s2-sd">
        <div className="s2-tb">
          <div className="bn bn--sm" role="img" aria-label="3 going: Krittika, Sihan and Ren. 2 seats left" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 210.0 90.4" width="210.0" height="90.4" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
              <defs>
                <filter id="g3d578b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d578b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d578b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d578b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d578b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d578b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d578b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d578b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d578mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d578tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d578eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c579"><circle cx="105.0" cy="29.4" r="12.5" /></clipPath>
                <clipPath id="g3c580"><circle cx="133.0" cy="29.7" r="20.0" /></clipPath>
                <clipPath id="g3c581"><circle cx="120.9" cy="56.4" r="20.2" /></clipPath>
                <clipPath id="g3c582"><circle cx="93.1" cy="58.2" r="21.5" /></clipPath>
              </defs>
              <g data-dish="empty0">
                <circle cx="105.0" cy="31.0" r="17.4" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d578b2)" />
                <circle cx="105.0" cy="29.4" r="17.4" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M90.7 22.1A16.2 16.2 0 0 1 119.3 22.1" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="0.9" strokeLinecap="round" />
                <circle cx="105.0" cy="29.4" r="12.5" fill="var(--g-well,#f4efe8)" />
                <g clipPath="url(#g3c579)"><circle cx="105.0" cy="28.2" r="13.0" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="2.0" filter="url(#g3d578b1)" /></g>
                <circle cx="105.0" cy="29.4" r="12.5" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              </g>
              <g data-person="ren" data-status="going" aria-label="Ren, going.">
                <circle cx="133.0" cy="31.7" r="20.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d578b3)" />
                <circle cx="133.0" cy="29.7" r="21.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c580)"><image href="/scooch/a-ren.webp" x="112.2" y="10.1" width="41.6" height="41.6" preserveAspectRatio="xMidYMid slice" filter="url(#g3d578tone)" transform="rotate(-1.0 133.0 29.7)" /></g>
              </g>
              <g data-person="open1" data-status="open" aria-label="Open spot">
                <circle cx="79.3" cy="42.1" r="16.5" fill="var(--g-ghostbg,#fbf8f4)" />
                <circle cx="79.3" cy="42.1" r="16.5" fill="none" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.00" strokeDasharray="4.0 3.3" strokeLinecap="round" />
                <path d="M74.6 42.1H83.9M79.3 37.4V46.7" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.30" strokeLinecap="round" />
              </g>
              <g data-person="sihan" data-status="going" aria-label="Sihan, going.">
                <circle cx="120.9" cy="58.4" r="21.0" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d578b3)" />
                <circle cx="120.9" cy="56.4" r="21.7" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c581)"><image href="/scooch/a-sihan.webp" x="99.9" y="36.6" width="42.0" height="42.0" preserveAspectRatio="xMidYMid slice" filter="url(#g3d578tone)" transform="rotate(-3.3 120.9 56.4)" /></g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, host, going.">
                <circle cx="93.1" cy="60.4" r="22.3" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d578b3)" />
                <circle cx="93.1" cy="58.2" r="23.1" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c582)"><image href="/scooch/a-krit.webp" x="70.8" y="37.2" width="44.7" height="44.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d578tone)" transform="rotate(-5.0 93.1 58.2)" /></g>
              </g>
            </svg></div>
          <span className="s2-sum">2 seats left</span>
        </div>
        {shared.PartS2NotesSihanSaving}
      </div>
      <div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
        <span className="cr-col">
          <span className="cr-row" style={{gap: "6px"} as CSSProperties}><span className="cr-t-sub-em">Krittika</span><span className="cr-tag">Host</span></span>
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}>round 2. vanessa's unless you outvote me</span>
        </span>
      </div>
      <div className="cr-card" style={{padding: "12px",display: "flex",flexDirection: "column",gap: "10px"} as CSSProperties}>
        <div className="cr-row"><span className="cr-t-sub-em cr-grow">In the running</span><span className="cr-t-foot">Vote if you're going</span></div>
        {PartCrRowVanessaSKrittika2}
        {shared.PartMxAllergyMxShellfishAllergy2}
      </div>
    </div>
    <div className="sc__bottom"><div className="cr-glass" style={{borderRadius: "28px",padding: "6px",display: "flex",alignItems: "center",gap: "10px"} as CSSProperties}>
        <a className="cr-btn" href="/scooch/RSVPChange" data-go="RSVPChange" style={{background: "var(--fill-2)",color: "var(--label)",height: "44px"} as CSSProperties}><i className="ph-bold ph-question cr-ico--sm" aria-hidden="true" />{"Maybe "}<i className="ph-bold ph-caret-down cr-ico--sm" aria-hidden="true" /></a>
        <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="cr-t-sub-em cr-ellipsis">Vote closes Sat 6 PM</span></span>
      </div></div>
  </div>),

  RSVPNote: (<div className="sc sc--plain mx pb qp-photohead" data-theme="light">
    <i className="mtk mtk--dumplings" aria-hidden="true" hidden />
    {shared.PartCrNav8}
    <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      {PartDivGoingSundayDumplingsSun}
      <div className="s2-sd"><div className="s2-tb">
          <div className="bn bn--sm" role="img" aria-label="4 going: Krittika, Sihan, Ren and you. 1 seat left" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 210.0 104.1" width="210.0" height="104.1" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
              <defs>
                <filter id="g3d572b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d572b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d572b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d572b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d572b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d572b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d572b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d572b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d572mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d572tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d572eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c573"><circle cx="105.0" cy="41.7" r="14.0" /></clipPath>
                <clipPath id="g3c574"><circle cx="135.4" cy="41.6" r="20.0" /></clipPath>
                <clipPath id="g3c575"><circle cx="75.8" cy="44.0" r="19.4" /></clipPath>
                <clipPath id="g3c576"><circle cx="91.1" cy="71.9" r="21.5" /></clipPath>
                <clipPath id="g3c577"><circle cx="124.7" cy="69.4" r="20.7" /></clipPath>
              </defs>
              <g data-dish="empty0">
                <circle cx="105.0" cy="43.4" r="19.5" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d572b2)" />
                <circle cx="105.0" cy="41.7" r="19.5" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M89.0 33.5A18.1 18.1 0 0 1 121.0 33.5" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="1.0" strokeLinecap="round" />
                <circle cx="105.0" cy="41.7" r="14.0" fill="var(--g-well,#f4efe8)" />
                <g clipPath="url(#g3c573)"><circle cx="105.0" cy="40.2" r="14.6" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="2.2" filter="url(#g3d572b1)" /></g>
                <circle cx="105.0" cy="41.7" r="14.0" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              </g>
              <g data-person="open1" data-status="open" aria-label="Open spot">
                <circle cx="85.1" cy="25.5" r="15.8" fill="var(--g-ghostbg,#fbf8f4)" />
                <circle cx="85.1" cy="25.5" r="15.8" fill="none" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.00" strokeDasharray="3.8 3.2" strokeLinecap="round" />
                <path d="M80.7 25.5H89.5M85.1 21.1V29.9" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.30" strokeLinecap="round" />
              </g>
              <g data-person="ren" data-status="going" aria-label="Ren, going.">
                <circle cx="135.4" cy="43.6" r="20.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d572b3)" />
                <circle cx="135.4" cy="41.6" r="21.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c574)"><image href="/scooch/a-ren.webp" x="114.5" y="22.0" width="41.6" height="41.6" preserveAspectRatio="xMidYMid slice" filter="url(#g3d572tone)" transform="rotate(-1.0 135.4 41.6)" /></g>
              </g>
              <g data-person="sihan" data-status="going" aria-label="Sihan, going.">
                <circle cx="75.8" cy="45.9" r="20.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d572b3)" />
                <circle cx="75.8" cy="44.0" r="20.9" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c575)"><image href="/scooch/a-sihan.webp" x="55.6" y="24.9" width="40.4" height="40.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d572tone)" transform="rotate(-3.3 75.8 44.0)" /></g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, host, going.">
                <circle cx="91.1" cy="74.0" r="22.3" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d572b3)" />
                <circle cx="91.1" cy="71.9" r="23.1" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c576)"><image href="/scooch/a-krit.webp" x="68.8" y="50.9" width="44.6" height="44.6" preserveAspectRatio="xMidYMid slice" filter="url(#g3d572tone)" transform="rotate(-5.0 91.1 71.9)" /></g>
              </g>
              <g data-person="dani" data-status="going" aria-label="You, going."><g opacity="0.92">
                  <circle cx="124.7" cy="71.4" r="21.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d572b3)" />
                  <circle cx="124.7" cy="69.4" r="22.3" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c577)"><image href="/scooch/a-dani.webp" x="103.1" y="49.1" width="43.1" height="43.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d572tone)" transform="rotate(4.9 124.7 69.4)" /></g>
                </g></g>
            </svg></div>
          <span className="s2-sum">4 going, 1 seat left</span>
        </div></div>
      <div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
        <span className="cr-col">
          <span className="cr-row" style={{gap: "6px"} as CSSProperties}><span className="cr-t-sub-em">Krittika</span><span className="cr-tag">Host</span></span>
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}>round 2. vanessa's unless you outvote me</span>
        </span>
      </div>
      <div className="cr-card" style={{padding: "12px",display: "flex",flexDirection: "column",gap: "10px"} as CSSProperties}>
        <div className="cr-row">
          <span className="cr-t-sub-em cr-grow">In the running</span>
          <span className="cr-t-foot">Closes Sat 6 PM</span>
          <a className="cr-btn cr-btn--sm" href="/scooch/RSVPVoteUnlocked" data-go="RSVPVoteUnlocked" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Vote</a>
        </div>
        {PartCrRowVanessaSKrittika2}
        {shared.PartMxAllergyMxShellfishAllergy2}
      </div>
    </div>
    <div className="sc__bottom"><div className="s2-panel" style={{borderRadius: "28px",padding: "12px",display: "flex",flexDirection: "column",gap: "12px"} as CSSProperties}>
        <div className="cr-row" style={{gap: "10px"} as CSSProperties}><a className="cr-btn" href="/scooch/RSVPChange" data-go="RSVPChange" style={{background: "var(--label)",color: "var(--bg)",height: "44px"} as CSSProperties}><i className="ph-bold ph-check cr-ico--sm" aria-hidden="true" />{"Going "}<i className="ph-bold ph-caret-down cr-ico--sm" aria-hidden="true" /></a></div>
        <div className="s2-line">
          <span className="s2-line__h">Add a note</span>
          <input className="cr-field__input" defaultValue="bringing the chili oil" aria-label="Add a note" />
          <div className="s2-chips">
            <button className="cr-chip cr-press s2-chip" aria-pressed="false">saving room</button>
            <button className="cr-chip cr-press s2-chip" aria-pressed="false">running a bit late</button>
            <button className="cr-chip cr-press s2-chip" aria-pressed="false">bringing dessert</button>
          </div>
          <div className="s2-list s2-prev" role="group" aria-label="How your row looks in Guests"><div className="s2-g">
              <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties}><img src="/scooch/a-dani.webp" alt="" /></span>
              <span className="s2-g__c"><span className="s2-g__n">You</span><span className="s2-g__note">bringing the chili oil</span></span>
              <span className="s2-g__t">now</span>
            </div></div>
        </div>
        <div className="cr-row">
          <span className="cr-t-sub-em cr-grow">Bringing someone</span>
          <div className="cr-row" style={{gap: "0",background: "var(--fill-2)",borderRadius: "999px"} as CSSProperties}>
            <button className="cr-icon-btn" aria-label="Fewer guests"><i className="ph-bold ph-minus cr-ico--sm" aria-hidden="true" /></button>
            <span style={{width: "28px",textAlign: "center",fontWeight: "600",fontVariantNumeric: "tabular-nums"} as CSSProperties}>+1</span>
            <a className="cr-icon-btn" href="/scooch/PlusOnePending" data-go="PlusOnePending" aria-label="More guests"><i className="ph-bold ph-plus cr-ico--sm" aria-hidden="true" /></a>
          </div>
        </div>
        <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/Meals" data-go="Meals">Done</a>
      </div></div>
  </div>),

  RSVPNoteNew: (<div className="sc sc--plain mx pb qp-photohead" data-theme="light">
    <i className="mtk mtk--dumplings" aria-hidden="true" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealInviteNew" data-go="MealInviteNew" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis" />
      <span className="cr-nav__group cr-glass">
        <a className="cr-icon-btn" href="/scooch/RSVPNoteNew" data-go="RSVPNoteNew" aria-label="Share"><i className="ph ph-export cr-ico" aria-hidden="true" /></a>
        <a className="cr-icon-btn " href="/scooch/ReportInvite" data-go="ReportInvite" aria-label="Meal options"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></a>
      </span>
    </div>
    <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      {PartDivGoingSundayDumplingsSun}
      <div className="s2-sd"><div className="s2-tb">
          <div className="bn bn--sm" role="img" aria-label="4 going: Krittika, Sihan, Ren and you. 1 seat left" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 210.0 104.1" width="210.0" height="104.1" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
              <defs>
                <filter id="g3d640b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d640b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d640b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d640b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d640b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d640b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d640b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d640b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d640mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d640tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d640eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c641"><circle cx="105.0" cy="41.7" r="14.0" /></clipPath>
                <clipPath id="g3c642"><circle cx="135.4" cy="41.6" r="20.0" /></clipPath>
                <clipPath id="g3c643"><circle cx="75.8" cy="44.0" r="19.4" /></clipPath>
                <clipPath id="g3c644"><circle cx="91.1" cy="71.9" r="21.5" /></clipPath>
              </defs>
              <g data-dish="empty0">
                <circle cx="105.0" cy="43.4" r="19.5" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d640b2)" />
                <circle cx="105.0" cy="41.7" r="19.5" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M89.0 33.5A18.1 18.1 0 0 1 121.0 33.5" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="1.0" strokeLinecap="round" />
                <circle cx="105.0" cy="41.7" r="14.0" fill="var(--g-well,#f4efe8)" />
                <g clipPath="url(#g3c641)"><circle cx="105.0" cy="40.2" r="14.6" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="2.2" filter="url(#g3d640b1)" /></g>
                <circle cx="105.0" cy="41.7" r="14.0" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              </g>
              <g data-person="open1" data-status="open" aria-label="Open spot">
                <circle cx="85.1" cy="25.5" r="15.8" fill="var(--g-ghostbg,#fbf8f4)" />
                <circle cx="85.1" cy="25.5" r="15.8" fill="none" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.00" strokeDasharray="3.8 3.2" strokeLinecap="round" />
                <path d="M80.7 25.5H89.5M85.1 21.1V29.9" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.30" strokeLinecap="round" />
              </g>
              <g data-person="ren" data-status="going" aria-label="Ren, going.">
                <circle cx="135.4" cy="43.6" r="20.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d640b3)" />
                <circle cx="135.4" cy="41.6" r="21.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c642)"><image href="/scooch/a-ren.webp" x="114.5" y="22.0" width="41.6" height="41.6" preserveAspectRatio="xMidYMid slice" filter="url(#g3d640tone)" transform="rotate(-1.0 135.4 41.6)" /></g>
              </g>
              <g data-person="sihan" data-status="going" aria-label="Sihan, going.">
                <circle cx="75.8" cy="45.9" r="20.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d640b3)" />
                <circle cx="75.8" cy="44.0" r="20.9" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c643)"><image href="/scooch/a-sihan.webp" x="55.6" y="24.9" width="40.4" height="40.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d640tone)" transform="rotate(-3.3 75.8 44.0)" /></g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, host, going.">
                <circle cx="91.1" cy="74.0" r="22.3" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d640b3)" />
                <circle cx="91.1" cy="71.9" r="23.1" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c644)"><image href="/scooch/a-krit.webp" x="68.8" y="50.9" width="44.6" height="44.6" preserveAspectRatio="xMidYMid slice" filter="url(#g3d640tone)" transform="rotate(-5.0 91.1 71.9)" /></g>
              </g>
              <g data-person="SO" data-status="going" aria-label="You, going."><g opacity="0.92">
                  <circle cx="120.9" cy="73.0" r="21.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d640b3)" />
                  <circle cx="120.9" cy="70.9" r="22.3" fill="var(--g-ring,#f5eee2)" />
                  <circle cx="120.9" cy="70.9" r="20.8" fill="var(--g-t-agave,#dce7ea)" />
                  <text x="120.9" y="76.0" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="14.1" fill="var(--g-ti-agave,#3f626c)" letterSpacing="0.3">SO</text>
                </g></g>
            </svg></div>
          <span className="s2-sum">4 going, 1 seat left</span>
        </div></div>
      <div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
        <span className="cr-col">
          <span className="cr-row" style={{gap: "6px"} as CSSProperties}><span className="cr-t-sub-em">Krittika</span><span className="cr-tag">Host</span></span>
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}>round 2. vanessa's unless you outvote me</span>
        </span>
      </div>
      <div className="cr-card" style={{padding: "12px",display: "flex",flexDirection: "column",gap: "10px"} as CSSProperties}>
        <div className="cr-row">
          <span className="cr-t-sub-em cr-grow">In the running</span>
          <span className="cr-t-foot">Closes Sat 6 PM</span>
          <a className="cr-btn cr-btn--sm" href="/scooch/MealsNew" data-go="MealsNew" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Vote</a>
        </div>
        {PartCrRowVanessaSKrittika2}
      </div>
    </div>
    <div className="sc__bottom"><div className="s2-panel" style={{borderRadius: "28px",padding: "12px",display: "flex",flexDirection: "column",gap: "12px"} as CSSProperties}>
        <div className="cr-row" style={{gap: "10px"} as CSSProperties}><a className="cr-btn" href="/scooch/RSVPNoteNew" data-go="RSVPNoteNew" style={{background: "var(--label)",color: "var(--bg)",height: "44px"} as CSSProperties}><i className="ph-bold ph-check cr-ico--sm" aria-hidden="true" />{"Going "}<i className="ph-bold ph-caret-down cr-ico--sm" aria-hidden="true" /></a></div>
        <div className="s2-line">
          <span className="s2-line__h">Add a note</span>
          <input className="cr-field__input" defaultValue="saving room" aria-label="Add a note" />
          <div className="s2-chips">
            <button className="cr-chip cr-press s2-chip" aria-pressed="true">saving room</button>
            <button className="cr-chip cr-press s2-chip" aria-pressed="false">running a bit late</button>
            <button className="cr-chip cr-press s2-chip" aria-pressed="false">bringing dessert</button>
          </div>
          <div className="s2-list s2-prev" role="group" aria-label="How your row looks in Guests"><div className="s2-g">
              <span className="cr-avatar s2-face " style={{background: "var(--fill-2)",color: "var(--label)",width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties} aria-hidden="true">SO</span>
              <span className="s2-g__c"><span className="s2-g__n">You</span><span className="s2-g__note">saving room</span></span>
              <span className="s2-g__t">now</span>
            </div></div>
        </div>
        <div className="cr-row">
          <span className="cr-t-sub-em cr-grow">Bringing someone</span>
          <div className="cr-row" style={{gap: "0",background: "var(--fill-2)",borderRadius: "999px"} as CSSProperties}>
            <button className="cr-icon-btn" aria-label="Fewer guests"><i className="ph-bold ph-minus cr-ico--sm" aria-hidden="true" /></button>
            <span style={{width: "28px",textAlign: "center",fontWeight: "600",fontVariantNumeric: "tabular-nums"} as CSSProperties}>0</span>
            <a className="cr-icon-btn" href="/scooch/RSVPNoteNew" data-go="RSVPNoteNew" aria-label="More guests"><i className="ph-bold ph-plus cr-ico--sm" aria-hidden="true" /></a>
          </div>
        </div>
        <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/OnbNotifNew" data-go="OnbNotifNew">Done</a>
      </div></div>
  </div>),

  RSVPVoteUnlocked: (<div className="sc sc--plain mx pb" data-theme="light">
    <i className="mtk mtk--dumplings" aria-hidden="true" hidden />
    {shared.PartCrNav8}
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "10px",paddingBottom: "120px"} as CSSProperties}>
      <div className="cr-col" style={{gap: "2px"} as CSSProperties}>
        <span className="cr-wordmark" style={{fontSize: "28px",color: "var(--label)",textShadow: "none"} as CSSProperties}>Sunday dumplings</span>
        <span className="cr-t-foot">Sun Dec 14, 1 PM</span>
      </div>
      <a className="cr-row" href="/scooch/Guests" data-go="Guests" style={{gap: "10px"} as CSSProperties}>
        {PartCrPile}
        <span className="cr-col cr-grow"><span className="cr-t-sub-em">4 going</span><span className="cr-t-foot">1 seat left</span></span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </a>
      <div className="cr-col" style={{gap: "3px"} as CSSProperties}>
        <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
          <span className="cr-t-title2 cr-grow">Pick a place</span>
          <a className="mx-info" href="/scooch/HowVotingWorks" data-go="HowVotingWorks"><i className="ph ph-info cr-ico--sm" aria-hidden="true" />How voting works</a>
        </div>
        <span className="cr-t-foot" style={{display: "inline-flex",alignItems: "center",gap: "5px"} as CSSProperties}><i className="ph ph-clock cr-ico--sm" aria-hidden="true" />Closes Sat 6 PM</span>
        <span className="po-voted-line">
          <span className="po-voted" role="img" aria-label="Krittika and Ren voted">
            <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
            <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
          </span>
          <span className="cr-t-foot">Waiting on you and Sihan</span>
        </span>
      </div>
      <article className="cr-card mx-deal mx-deal--1" role="group" aria-label="Vanessa's" aria-roledescription="vote card" data-actions="Approve, Veto, Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch"} as CSSProperties}>
        <span className="cr-sr">Vanessa's. Dumplings, 23 min walk. Krittika's pick. Actions: Approve, Veto, Why.</span>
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
          <div className="cr-row" style={{marginTop: "auto",gap: "8px",minHeight: "44px"} as CSSProperties}>
            <span className="cr-grow" />
            <a className="cr-vote__btn cr-vote__btn--veto" href="/scooch/VoteVetoed" data-go="VoteVetoed" style={{width: "44px",height: "44px",fontSize: "20px"} as CSSProperties} aria-label="Veto Vanessa's"><i className="ph-bold ph-x " aria-hidden="true" /></a>
            <button className="cr-vote__btn cr-vote__btn--yes" style={{width: "44px",height: "44px",fontSize: "20px"} as CSSProperties} aria-label="Approve Vanessa's" aria-pressed="false"><i className="ph-bold ph-check " aria-hidden="true" /></button>
          </div>
        </div>
      </article>
      <article className="cr-card mx-deal mx-deal--2" role="group" aria-label="Kati Roll Company" aria-roledescription="vote card" data-actions="Approve, Veto, Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch"} as CSSProperties}>
        <span className="cr-sr">Kati Roll Company. Indian, 4 min walk. New to the whole table. Actions: Approve, Veto, Why.</span>
        <a href="/scooch/Place" data-go="Place" style={{position: "relative",width: "96px",flex: "none",borderRadius: "14px",overflow: "hidden"} as CSSProperties} aria-hidden="true" tabIndex={-1}><div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-kati.webp" alt="Chicken kati roll" /></div></a>
        {shared.PartCrColCrKatiRoll}
      </article>
      <article className="cr-card mx-deal mx-deal--3" role="group" aria-label="Prince Street Pizza" aria-roledescription="vote card" data-actions="Approve, Veto, Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch"} as CSSProperties}>
        <span className="cr-sr">Prince Street Pizza. Pizza, 14 min walk. Your #7. Actions: Approve, Veto, Why.</span>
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
          {shared.PartCrRow3}
        </div>
      </article>
    </div>
    <div className="sc__bottom"><div className="cr-glass" style={{borderRadius: "28px",padding: "6px",display: "flex",alignItems: "center",gap: "10px"} as CSSProperties}>
        <a className="cr-btn" href="/scooch/RSVPChange" data-go="RSVPChange" style={{background: "var(--label)",color: "var(--bg)",height: "44px"} as CSSProperties}><i className="ph-bold ph-check cr-ico--sm" aria-hidden="true" />{"Going "}<i className="ph-bold ph-caret-down cr-ico--sm" aria-hidden="true" /></a>
        <span className="cr-t-sub-em cr-grow cr-ellipsis" style={{minWidth: "0"} as CSSProperties}>“bringing the chili oil”</span>
      </div></div>
  </div>),

  RemoveGuestConfirm: (<div className="sc sc--stacked mx pb" data-theme="light">
    {PartScStackFridayBirriaFri}
    <div className="sc__sheet sc__sheet--large "><div className="cr-sheet" style={{background: "var(--bg-grouped)"} as CSSProperties}>
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealDecided" data-go="MealDecided" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Guests</span>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Invite" data-go="Invite" aria-label="Invite more"><i className="ph ph-user-plus " aria-hidden="true" /></a>
        </div>
        <div className="s2-scroll">
          <div className="s2-tb">
            <div className="bn bn--sm" role="img" aria-label="6 at the table: you, Krittika, Matthew, Maya, Priya and Sihan. Full. Opens guests" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 210.0 163.0" width="210.0" height="163.0" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
                <defs>
                  <filter id="g3d548b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                  <filter id="g3d548b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                  <filter id="g3d548b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                  <filter id="g3d548b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                  <filter id="g3d548b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                  <filter id="g3d548b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                  <filter id="g3d548b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                  <filter id="g3d548b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                  <filter id="g3d548mute"><feColorMatrix type="saturate" values=".1" /></filter>
                  <filter id="g3d548tone"><feColorMatrix type="saturate" values=".92" /></filter>
                  <filter id="g3d548eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                  <clipPath id="g3c549"><circle cx="105.0" cy="75.2" r="37.9" /></clipPath>
                  <clipPath id="g3c550"><circle cx="166.6" cy="67.6" r="16.6" /></clipPath>
                  <clipPath id="g3c551"><circle cx="48.2" cy="69.5" r="15.8" /></clipPath>
                  <clipPath id="g3c552"><circle cx="142.6" cy="132.7" r="16.0" /></clipPath>
                  <clipPath id="g3c553"><circle cx="103.7" cy="135.5" r="17.8" /></clipPath>
                  <clipPath id="g3c554"><circle cx="74.8" cy="125.8" r="17.0" /></clipPath>
                </defs>
                <g data-dish="main0">
                  <circle cx="105.0" cy="79.4" r="46.2" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d548b5)" />
                  <circle cx="105.0" cy="75.2" r="46.2" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                  <path d="M67.1 55.8A43.0 43.0 0 0 1 142.9 55.8" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="2.3" strokeLinecap="round" />
                  <g>
                    <image href="/scooch/tacos-dark.webp" x="48.2" y="15.4" width="113.7" height="113.7" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c549)" />
                    <circle cx="105.0" cy="75.2" r="37.9" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                  </g>
                </g>
                <g data-person="priya" data-status="going" aria-label="Priya, going.">
                  <circle cx="131.2" cy="26.7" r="17.1" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d548b2)" />
                  <circle cx="131.2" cy="25.1" r="17.7" fill="var(--g-ring,#f5eee2)" />
                  <circle cx="131.2" cy="25.1" r="16.5" fill="var(--g-t-crema,#f2ebdf)" />
                  <text x="131.2" y="29.1" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="11.2" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.2">PS</text>
                </g>
                <g data-person="maya" data-status="going" aria-label="Maya, going.">
                  <circle cx="166.6" cy="69.2" r="17.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d548b2)" />
                  <circle cx="166.6" cy="67.6" r="17.8" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c550)"><image href="/scooch/a-maya.webp" x="149.4" y="51.3" width="34.5" height="34.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d548tone)" transform="rotate(-3.0 166.6 67.6)" /></g>
                </g>
                <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                  <circle cx="48.2" cy="71.1" r="16.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d548b2)" />
                  <circle cx="48.2" cy="69.5" r="17.0" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c551)"><image href="/scooch/a-matt.webp" x="31.7" y="54.0" width="32.9" height="32.9" preserveAspectRatio="xMidYMid slice" filter="url(#g3d548tone)" transform="rotate(2.8 48.2 69.5)" /></g>
                </g>
                <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                  <circle cx="142.6" cy="134.3" r="16.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d548b2)" />
                  <circle cx="142.6" cy="132.7" r="17.1" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c552)"><image href="/scooch/a-krit.webp" x="126.0" y="117.0" width="33.2" height="33.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d548tone)" transform="rotate(2.0 142.6 132.7)" /></g>
                </g>
                <g data-person="sihan" data-status="going" aria-label="Sihan, going."><g opacity="0.92">
                    <circle cx="103.7" cy="137.3" r="18.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d548b2)" />
                    <circle cx="103.7" cy="135.5" r="19.2" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c553)"><image href="/scooch/a-sihan.webp" x="85.1" y="118.1" width="37.1" height="37.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d548tone)" transform="rotate(9.5 103.7 135.5)" /></g>
                  </g></g>
                <g data-person="dani" data-status="going" aria-label="You, host, going.">
                  <circle cx="74.8" cy="127.5" r="17.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d548b2)" />
                  <circle cx="74.8" cy="125.8" r="18.3" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c554)"><image href="/scooch/a-dani.webp" x="57.1" y="109.1" width="35.4" height="35.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d548tone)" transform="rotate(-4.3 74.8 125.8)" /></g>
                </g>
              </svg></div>
            <span className="s2-sum">6 at the table, full</span>
          </div>
          <div className="s2-sec">
            <div className="s2-h">At the table</div>
            <div className="s2-list">
              <div className="s2-g">
                <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties}><img src="/scooch/a-dani.webp" alt="" /></span>
                <span className="s2-g__c"><span className="s2-g__n">You<span className="cr-tag">Host</span></span><span className="s2-g__note">friday birria, finally</span></span>
              </div>
              <div className="s2-g">
                <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties}><img src="/scooch/a-maya.webp" alt="" /></span>
                <span className="s2-g__c"><span className="s2-g__n">Maya</span><span className="s2-g__note">i'm in, saving room for the consomé</span></span>
                <span className="s2-g__t">12 min</span>
              </div>
              <div className="s2-g">
                <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties}><img src="/scooch/a-krit.webp" alt="" /></span>
                <span className="s2-g__c"><span className="s2-g__n">Krittika</span><span className="s2-g__note">bringing extra napkins this time</span></span>
                <span className="s2-g__t">1 h</span>
              </div>
              <a className="s2-g s2-g--swiped" href="/scooch/RemoveGuestConfirm" data-go="RemoveGuestConfirm" aria-label="Matthew, going. Remove">
                <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties}><img src="/scooch/a-matt.webp" alt="" /></span>
                <span className="s2-g__c"><span className="s2-g__n">Matthew</span><span className="s2-g__note">Going</span></span>
                <span className="s2-g__t">2 h</span>
                <span className="s2-swipe"><i className="ph ph-user-minus " aria-hidden="true" />Remove</span>
              </a>
              <div className="s2-g">
                <span className="cr-avatar s2-face " style={{background: "var(--fill-2)",color: "var(--label)",width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties} aria-hidden="true">PS</span>
                <span className="s2-g__c"><span className="s2-g__n">Priya</span><span className="s2-g__note">Going, answered on the web</span></span>
                <span className="s2-g__t">3 h</span>
              </div>
              <div className="s2-g">
                <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties}><img src="/scooch/a-sihan.webp" alt="" /></span>
                <span className="s2-g__c"><span className="s2-g__n">Sihan</span><span className="s2-g__note">down if there's room!</span></span>
                <span className="s2-g__t">now</span>
              </div>
            </div>
          </div>
          {PartS2SecSittingThis}
          <div className="s2-sec">
            <div className="s2-h">What the group needs</div>
            <div className="s2-list s2-needs" role="group" aria-label="What the group needs. Visible only to you">
              <span className="s2-needs__ic" aria-hidden="true"><i className="ph-fill ph-lock-simple " aria-hidden="true" /></span>
              <span className="s2-needs__c"><span>You: shellfish, severe</span><span>1 guest: peanuts, severe</span><span>Max $25</span></span>
            </div>
          </div>
        </div>
      </div></div>
    <div className="sc__dim" style={{zIndex: "44"} as CSSProperties} />
    <div role="dialog" aria-label="Remove Matthew" style={{position: "absolute",left: "8px",right: "8px",bottom: "30px",zIndex: "45",display: "flex",flexDirection: "column",gap: "8px"} as CSSProperties}>
      <div className="cr-glass" style={{background: "var(--glass-fallback)",borderRadius: "24px",overflow: "hidden"} as CSSProperties}>
        <div className="cr-t-foot" style={{textAlign: "center",padding: "14px 18px"} as CSSProperties}>Remove Matthew from Friday birria? He'll be told.</div>
        <a href="/scooch/Guests" data-go="Guests" style={{display: "block",padding: "16px",textAlign: "center",fontSize: "17px",color: "var(--label)",borderTop: ".5px solid var(--separator)"} as CSSProperties}>Remove Matthew</a>
      </div>
      <a className="cr-glass" href="/scooch/Guests" data-go="Guests" style={{background: "var(--glass-fallback)",borderRadius: "24px",padding: "16px",textAlign: "center",fontSize: "17px",fontWeight: "600",color: "var(--label)"} as CSSProperties}>Cancel</a>
    </div>
  </div>),

  ReportInvite: (<div className="sc sc--plain mx f5-report pb qp-photohead" data-theme="light">
    <i className="mtk mtk--dumplings" aria-hidden="true" hidden />
    {shared.PartCrNav8}
    {PartScScrollInvitedSundayDumplingsSun}
    <div className="sc__bottom"><div className="qr-bar">
        <a className="cr-btn cr-btn--primary qr-in" href="/scooch/RSVPGoing" data-go="RSVPGoing">I'm in</a>
        <div className="qr-alt"><a href="/scooch/RSVPMaybe" data-go="RSVPMaybe">Maybe</a><a href="/scooch/RSVPCantGo" data-go="RSVPCantGo">Can't go</a></div>
      </div></div>
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealInvite" data-go="MealInvite" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Report</span>
          <span style={{width: "44px"} as CSSProperties} />
        </div>
        <div className="cr-col" style={{gap: "12px",padding: "0 4px 12px"} as CSSProperties}>
          <span className="cr-t-headline" style={{textAlign: "center"} as CSSProperties}>What's wrong with this invite?</span>
          <span className="cr-t-foot qp-told">Krittika won't know it was you.</span>
          <div className="cr-list" style={{background: "var(--surface-2)"} as CSSProperties}>
            <a className="cr-row-item" href="/scooch/ReportInviteSent" data-go="ReportInviteSent"><span className="cr-grow">Spam or a scam</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
            <a className="cr-row-item" href="/scooch/ReportInviteSent" data-go="ReportInviteSent"><span className="cr-grow">Harassment or bullying</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
            <a className="cr-row-item" href="/scooch/ReportInviteSent" data-go="ReportInviteSent"><span className="cr-grow">Hateful or offensive</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
            <a className="cr-row-item" href="/scooch/ReportInviteSent" data-go="ReportInviteSent"><span className="cr-grow">Pretending to be someone</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
            <a className="cr-row-item" href="/scooch/ReportInviteSent" data-go="ReportInviteSent"><span className="cr-grow">Something else</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          </div>
          <div className="cr-row">
            <a className="cr-btn cr-grow" href="/scooch/LeaveConfirm" data-go="LeaveConfirm"><i className="ph ph-sign-out cr-ico--sm" aria-hidden="true" />Leave meal</a>
            <a className="cr-btn cr-grow" href="/scooch/ReportInviteSent" data-go="ReportInviteSent"><i className="ph ph-bell-slash cr-ico--sm" aria-hidden="true" />Mute Krittika</a>
          </div>
        </div>
      </div></div>
  </div>),

  ReportInviteSent: (<div className="sc sc--plain mx f5-report pb qp-photohead" data-theme="light">
    <i className="mtk mtk--dumplings" aria-hidden="true" hidden />
    {shared.PartCrNav8}
    {PartScScrollInvitedSundayDumplingsSun}
    <div className="sc__bottom"><div className="qr-bar">
        <a className="cr-btn cr-btn--primary qr-in" href="/scooch/RSVPGoing" data-go="RSVPGoing">I'm in</a>
        <div className="qr-alt"><a href="/scooch/RSVPMaybe" data-go="RSVPMaybe">Maybe</a><a href="/scooch/RSVPCantGo" data-go="RSVPCantGo">Can't go</a></div>
      </div></div>
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        {shared.PartCrColReportSent2}
        <div className="cr-col" style={{gap: "12px",padding: "0 4px 12px",alignItems: "center",textAlign: "center"} as CSSProperties}>
          <div className="cr-list" style={{width: "100%",textAlign: "left",background: "var(--surface-2)"} as CSSProperties}>
            <a className="cr-row-item cr-row-item--icon" href="/scooch/LeaveConfirm" data-go="LeaveConfirm">
              <span className="cr-row-item__icon"><i className="ph ph-sign-out " aria-hidden="true" /></span>
              <span className="cr-grow">Leave meal</span>
              <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
            </a>
            <a className="cr-row-item cr-row-item--icon" href="/scooch/MealInvite" data-go="MealInvite">
              <span className="cr-row-item__icon"><i className="ph ph-bell-slash " aria-hidden="true" /></span>
              <span className="cr-grow">Mute Krittika</span>
              <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
            </a>
            <a className="cr-row-item cr-row-item--icon" href="/scooch/BlockHost" data-go="BlockHost">
              <span className="cr-row-item__icon"><i className="ph ph-prohibit " aria-hidden="true" /></span>
              <span className="cr-grow">Block Krittika</span>
              <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
            </a>
          </div>
          <a className="cr-btn cr-btn--lg" href="/scooch/MealInvite" data-go="MealInvite" style={{width: "100%",background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Done</a>
        </div>
      </div></div>
  </div>),

  ReportInviteSentSushi: (<div className="sc sc--plain mx f5-report pb qp-photohead" data-theme="light">
    <i className="mtk mtk--sushi" aria-hidden="true" hidden />
    {shared.PartCrNav10}
    {PartScScrollFullSushiSaturdaySat}
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-col" style={{alignItems: "center",gap: "10px",textAlign: "center",padding: "8px 8px 4px"} as CSSProperties}>
          <span style={{width: "56px",height: "56px",borderRadius: "50%",background: "var(--fill-2)",display: "grid",placeItems: "center"} as CSSProperties}><i className="ph-bold ph-check cr-ico" aria-hidden="true" style={{fontSize: "26px",color: "var(--label)"} as CSSProperties} /></span>
          <span className="cr-t-title3">Report sent</span>
          <span className="cr-t-foot" style={{maxWidth: "290px"} as CSSProperties}>You'll hear back in Activity.<br />Matthew won't know it was you.</span>
        </div>
        <div className="cr-col" style={{gap: "12px",padding: "0 4px 12px",alignItems: "center",textAlign: "center"} as CSSProperties}>
          <div className="cr-list" style={{width: "100%",textAlign: "left",background: "var(--surface-2)"} as CSSProperties}>
            <a className="cr-row-item cr-row-item--icon" href="/scooch/LeaveConfirmSushi" data-go="LeaveConfirmSushi">
              <span className="cr-row-item__icon"><i className="ph ph-sign-out " aria-hidden="true" /></span>
              <span className="cr-grow">Leave meal</span>
              <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
            </a>
            <a className="cr-row-item cr-row-item--icon" href="/scooch/MealWaitlist" data-go="MealWaitlist">
              <span className="cr-row-item__icon"><i className="ph ph-bell-slash " aria-hidden="true" /></span>
              <span className="cr-grow">Mute Matthew</span>
              <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
            </a>
            <a className="cr-row-item cr-row-item--icon" href="/scooch/BlockHostSushi" data-go="BlockHostSushi">
              <span className="cr-row-item__icon"><i className="ph ph-prohibit " aria-hidden="true" /></span>
              <span className="cr-grow">Block Matthew</span>
              <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
            </a>
          </div>
          <a className="cr-btn cr-btn--lg" href="/scooch/MealWaitlist" data-go="MealWaitlist" style={{width: "100%",background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Done</a>
        </div>
      </div></div>
  </div>),

  ReportInviteSentTacos: (<div className="sc sc--plain mx f5-report pb qp-photohead" data-theme="light">
    <i className="mtk mtk--tacos" aria-hidden="true" hidden />
    {shared.PartCrNav9}
    {PartScScrollMovedThursdayTacosThu}
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        {shared.PartCrColReportSent2}
        <div className="cr-col" style={{gap: "12px",padding: "0 4px 12px",alignItems: "center",textAlign: "center"} as CSSProperties}>
          <div className="cr-list" style={{width: "100%",textAlign: "left",background: "var(--surface-2)"} as CSSProperties}>
            <a className="cr-row-item cr-row-item--icon" href="/scooch/LeaveConfirmTacos" data-go="LeaveConfirmTacos">
              <span className="cr-row-item__icon"><i className="ph ph-sign-out " aria-hidden="true" /></span>
              <span className="cr-grow">Leave meal</span>
              <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
            </a>
            <a className="cr-row-item cr-row-item--icon" href="/scooch/MealMoved" data-go="MealMoved">
              <span className="cr-row-item__icon"><i className="ph ph-bell-slash " aria-hidden="true" /></span>
              <span className="cr-grow">Mute Krittika</span>
              <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
            </a>
            <a className="cr-row-item cr-row-item--icon" href="/scooch/BlockHostTacos" data-go="BlockHostTacos">
              <span className="cr-row-item__icon"><i className="ph ph-prohibit " aria-hidden="true" /></span>
              <span className="cr-grow">Block Krittika</span>
              <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
            </a>
          </div>
          <a className="cr-btn cr-btn--lg" href="/scooch/MealMoved" data-go="MealMoved" style={{width: "100%",background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Done</a>
        </div>
      </div></div>
  </div>),

  ReportInviteSushi: (<div className="sc sc--plain mx f5-report pb qp-photohead" data-theme="light">
    <i className="mtk mtk--sushi" aria-hidden="true" hidden />
    {shared.PartCrNav10}
    {PartScScrollFullSushiSaturdaySat}
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealWaitlist" data-go="MealWaitlist" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Report</span>
          <span style={{width: "44px"} as CSSProperties} />
        </div>
        <div className="cr-col" style={{gap: "12px",padding: "0 4px 12px"} as CSSProperties}>
          <span className="cr-t-headline" style={{textAlign: "center"} as CSSProperties}>What's wrong with this invite?</span>
          <span className="cr-t-foot qp-told">Matthew won't know it was you.</span>
          <div className="cr-list" style={{background: "var(--surface-2)"} as CSSProperties}>
            <a className="cr-row-item" href="/scooch/ReportInviteSentSushi" data-go="ReportInviteSentSushi"><span className="cr-grow">Spam or a scam</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
            <a className="cr-row-item" href="/scooch/ReportInviteSentSushi" data-go="ReportInviteSentSushi"><span className="cr-grow">Harassment or bullying</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
            <a className="cr-row-item" href="/scooch/ReportInviteSentSushi" data-go="ReportInviteSentSushi"><span className="cr-grow">Hateful or offensive</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
            <a className="cr-row-item" href="/scooch/ReportInviteSentSushi" data-go="ReportInviteSentSushi"><span className="cr-grow">Pretending to be someone</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
            <a className="cr-row-item" href="/scooch/ReportInviteSentSushi" data-go="ReportInviteSentSushi"><span className="cr-grow">Something else</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          </div>
          <div className="cr-row">
            <a className="cr-btn cr-grow" href="/scooch/LeaveConfirmSushi" data-go="LeaveConfirmSushi"><i className="ph ph-sign-out cr-ico--sm" aria-hidden="true" />Leave meal</a>
            <a className="cr-btn cr-grow" href="/scooch/ReportInviteSentSushi" data-go="ReportInviteSentSushi"><i className="ph ph-bell-slash cr-ico--sm" aria-hidden="true" />Mute Matthew</a>
          </div>
        </div>
      </div></div>
  </div>),

  ReportInviteTacos: (<div className="sc sc--plain mx f5-report pb qp-photohead" data-theme="light">
    <i className="mtk mtk--tacos" aria-hidden="true" hidden />
    {shared.PartCrNav9}
    {PartScScrollMovedThursdayTacosThu}
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealMoved" data-go="MealMoved" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Report</span>
          <span style={{width: "44px"} as CSSProperties} />
        </div>
        <div className="cr-col" style={{gap: "12px",padding: "0 4px 12px"} as CSSProperties}>
          <span className="cr-t-headline" style={{textAlign: "center"} as CSSProperties}>What's wrong with this invite?</span>
          <span className="cr-t-foot qp-told">Krittika won't know it was you.</span>
          <div className="cr-list" style={{background: "var(--surface-2)"} as CSSProperties}>
            <a className="cr-row-item" href="/scooch/ReportInviteSentTacos" data-go="ReportInviteSentTacos"><span className="cr-grow">Spam or a scam</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
            <a className="cr-row-item" href="/scooch/ReportInviteSentTacos" data-go="ReportInviteSentTacos"><span className="cr-grow">Harassment or bullying</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
            <a className="cr-row-item" href="/scooch/ReportInviteSentTacos" data-go="ReportInviteSentTacos"><span className="cr-grow">Hateful or offensive</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
            <a className="cr-row-item" href="/scooch/ReportInviteSentTacos" data-go="ReportInviteSentTacos"><span className="cr-grow">Pretending to be someone</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
            <a className="cr-row-item" href="/scooch/ReportInviteSentTacos" data-go="ReportInviteSentTacos"><span className="cr-grow">Something else</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          </div>
          <div className="cr-row">
            <a className="cr-btn cr-grow" href="/scooch/LeaveConfirmTacos" data-go="LeaveConfirmTacos"><i className="ph ph-sign-out cr-ico--sm" aria-hidden="true" />Leave meal</a>
            <a className="cr-btn cr-grow" href="/scooch/ReportInviteSentTacos" data-go="ReportInviteSentTacos"><i className="ph ph-bell-slash cr-ico--sm" aria-hidden="true" />Mute Krittika</a>
          </div>
        </div>
      </div></div>
  </div>),

  RunningLate: (<div className="sc sc--plain mx pb qp-photohead" data-theme="dark">
    <i className="mtk mtk--birria" aria-hidden="true" hidden />
    {shared.PartCrNav}
    <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      {shared.PartDivNowFridayBirriaStarted2}
      <div className="cr-card" style={{padding: "14px",display: "flex",flexDirection: "column",gap: "10px"} as CSSProperties}>
        <div className="cr-row"><span className="cr-t-sub-em cr-grow">Krittika, Maya and Matthew are here</span></div>
        <div className="bn bn--md" role="img" aria-label="Krittika, Maya and Matthew are here. At the table: Krittika, Maya, Matthew, you and Priya" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 240.0 179.8" width="240.0" height="179.8" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
            <defs>
              <filter id="g3d492b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
              <filter id="g3d492b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
              <filter id="g3d492b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
              <filter id="g3d492b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
              <filter id="g3d492b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
              <filter id="g3d492b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
              <filter id="g3d492b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
              <filter id="g3d492b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
              <filter id="g3d492mute"><feColorMatrix type="saturate" values=".1" /></filter>
              <filter id="g3d492tone"><feColorMatrix type="saturate" values=".92" /></filter>
              <filter id="g3d492eaten"><feColorMatrix type="saturate" values=".88" /></filter>
              <clipPath id="g3c493"><circle cx="93.5" cy="33.9" r="15.6" /></clipPath>
              <clipPath id="g3c494"><circle cx="121.0" cy="142.8" r="14.3" /></clipPath>
              <clipPath id="g3c495"><circle cx="120.0" cy="85.5" r="39.8" /></clipPath>
              <clipPath id="g3c496"><circle cx="190.4" cy="76.8" r="18.9" /></clipPath>
              <clipPath id="g3c497"><circle cx="55.0" cy="79.0" r="18.1" /></clipPath>
              <clipPath id="g3c498"><circle cx="163.0" cy="151.2" r="18.2" /></clipPath>
              <clipPath id="g3c499"><circle cx="85.4" cy="143.3" r="19.4" /></clipPath>
            </defs>
            <g data-dish="side1">
              <circle cx="93.5" cy="35.6" r="19.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d492b2)" />
              <circle cx="93.5" cy="33.9" r="19.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              <path d="M77.9 25.9A17.7 17.7 0 0 1 109.0 25.9" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="1.0" strokeLinecap="round" />
              <g>
                <g clipPath="url(#g3c493)"><image href="/scooch/taco-lime.webp" x="68.5" y="-28.8" width="71.7" height="71.7" preserveAspectRatio="xMidYMid slice" transform="rotate(-14 93.5 33.9)" /></g>
                <circle cx="93.5" cy="33.9" r="15.6" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
              </g>
            </g>
            <g data-dish="side2">
              <circle cx="121.0" cy="144.4" r="17.4" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d492b2)" />
              <circle cx="121.0" cy="142.8" r="17.4" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              <path d="M106.8 135.5A16.2 16.2 0 0 1 135.3 135.5" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="0.9" strokeLinecap="round" />
              <g>
                <g clipPath="url(#g3c494)"><image href="/scooch/birria-dip.webp" x="88.2" y="106.5" width="60.0" height="60.0" preserveAspectRatio="xMidYMid slice" transform="rotate(18 121.0 142.8)" /></g>
                <circle cx="121.0" cy="142.8" r="14.3" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
              </g>
            </g>
            <g data-dish="main0">
              <circle cx="120.0" cy="89.9" r="48.6" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d492b5)" />
              <circle cx="120.0" cy="85.5" r="48.6" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              <path d="M80.2 65.1A45.2 45.2 0 0 1 159.8 65.1" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="2.4" strokeLinecap="round" />
              <g>
                <image href="/scooch/tacos-dark.webp" x="60.3" y="22.6" width="119.5" height="119.5" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c495)" />
                <circle cx="120.0" cy="85.5" r="39.8" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
              </g>
            </g>
            <g data-person="priya" data-status="going" aria-label="Priya, going.">
              <circle cx="150.0" cy="30.1" r="19.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d492b2)" />
              <circle cx="150.0" cy="28.2" r="20.2" fill="var(--g-ring,#f5eee2)" />
              <circle cx="150.0" cy="28.2" r="18.8" fill="var(--g-t-crema,#f2ebdf)" />
              <text x="150.0" y="32.8" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="12.8" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
            </g>
            <g data-person="maya" data-status="going" aria-label="Maya, going.">
              <circle cx="190.4" cy="78.7" r="19.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d492b2)" />
              <circle cx="190.4" cy="76.8" r="20.4" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c496)"><image href="/scooch/a-maya.webp" x="170.7" y="58.2" width="39.4" height="39.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d492tone)" transform="rotate(-3.0 190.4 76.8)" /></g>
            </g>
            <g data-person="matt" data-status="going" aria-label="Matthew, going.">
              <circle cx="55.0" cy="80.8" r="18.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d492b2)" />
              <circle cx="55.0" cy="79.0" r="19.5" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c497)"><image href="/scooch/a-matt.webp" x="36.2" y="61.3" width="37.7" height="37.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d492tone)" transform="rotate(2.8 55.0 79.0)" /></g>
            </g>
            <g data-person="krit" data-status="going" aria-label="Krittika, going.">
              <circle cx="163.0" cy="153.0" r="18.9" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d492b2)" />
              <circle cx="163.0" cy="151.2" r="19.6" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c498)"><image href="/scooch/a-krit.webp" x="144.0" y="133.3" width="37.9" height="37.9" preserveAspectRatio="xMidYMid slice" filter="url(#g3d492tone)" transform="rotate(2.0 163.0 151.2)" /></g>
            </g>
            <g data-person="dani" data-status="going" aria-label="You, host, going.">
              <circle cx="85.4" cy="145.2" r="20.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d492b3)" />
              <circle cx="85.4" cy="143.3" r="20.9" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c499)"><image href="/scooch/a-dani.webp" x="65.2" y="124.3" width="40.4" height="40.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d492tone)" transform="rotate(-4.3 85.4 143.3)" /></g>
            </g>
          </svg></div>
      </div>
      <div className="cr-row">
        <button className="cr-btn cr-grow" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}><i className="ph-fill ph-map-pin cr-ico--sm" aria-hidden="true" />I'm here</button>
        <a className="cr-btn cr-grow" href="/scooch/RunningLate" data-go="RunningLate"><i className="ph ph-clock cr-ico--sm" aria-hidden="true" />Running late</a>
      </div>
      <div className="sec-h"><b>Friday's album</b><a href="/scooch/AlbumDrop" data-go="AlbumDrop"><i className="ph ph-camera cr-ico--sm" aria-hidden="true" />{" Add"}</a></div>
      <div className="mini-grid">
        <div className="cr-photo "><img src="/scooch/friends-overhead.webp" alt="Friends sharing dishes at a table" /></div>
        <div className="cr-photo "><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consomé" /></div>
        <div className="cr-photo "><img src="/scooch/handplate.webp" alt="Hands passing plates across a table" /></div>
      </div>
      <a className="cr-row" href="/scooch/MealDone" data-go="MealDone" style={{gap: "10px"} as CSSProperties}>
        <span className="cr-row-item__icon"><i className="ph ph-sun-horizon " aria-hidden="true" /></span>
        <span className="cr-t-sub-em cr-grow">Rank it tomorrow</span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </a>
    </div>
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealHappening" data-go="MealHappening" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Running late</span>
          <span style={{width: "44px"} as CSSProperties} />
        </div>
        <div className="cr-col" style={{gap: "16px",padding: "4px 0 14px"} as CSSProperties}>
          <div className="cr-row" style={{gap: "8px",justifyContent: "center"} as CSSProperties}>
            <span className="fl-chip" style={{flex: "1",justifyContent: "center",height: "44px"} as CSSProperties}>5 min</span>
            <span className="fl-chip is-on" style={{flex: "1",justifyContent: "center",height: "44px"} as CSSProperties}>15 min</span>
            <span className="fl-chip" style={{flex: "1",justifyContent: "center",height: "44px"} as CSSProperties}>30 min</span>
          </div>
          <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/MealHappeningLate" data-go="MealHappeningLate">Send</a>
        </div>
      </div></div>
  </div>),

  WaitlistMissed: (<div className="sc sc--plain mx pb qp-photohead" data-theme="light">
    <i className="mtk mtk--sushi" aria-hidden="true" hidden />
    {shared.PartCrNav10}
    <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      {shared.PartDivFullSushiSaturdaySat}
      <div className="cr-banner cr-banner--wait cr-banner--stack">
        <span className="cr-banner__icon"><i className="ph-bold ph-hourglass-medium cr-ico" aria-hidden="true" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub-em">The seat went to the next person</span>
          <span className="cr-t-foot">You're still on the waitlist</span>
          <div className="cr-banner__actions" />
        </span>
      </div>
      {shared.PartCrCardPlace4}
      {shared.PartMxAllergyShellfishAllergy4}
      <a className="cr-col bn-link f5-benchcard" href="/scooch/Guests" data-go="Guests">
        <div className="bn " role="img" aria-label="6 at the table, full. You're on the waitlist" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 247.0 195.0" width="247.0" height="195.0" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
            <defs>
              <filter id="g3d475b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
              <filter id="g3d475b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
              <filter id="g3d475b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
              <filter id="g3d475b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
              <filter id="g3d475b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
              <filter id="g3d475b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
              <filter id="g3d475b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
              <filter id="g3d475b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
              <filter id="g3d475mute"><feColorMatrix type="saturate" values=".1" /></filter>
              <filter id="g3d475tone"><feColorMatrix type="saturate" values=".92" /></filter>
              <filter id="g3d475eaten"><feColorMatrix type="saturate" values=".88" /></filter>
              <clipPath id="g3c476"><circle cx="123.5" cy="89.7" r="44.6" /></clipPath>
              <clipPath id="g3c477"><circle cx="160.4" cy="27.8" r="18.2" /></clipPath>
              <clipPath id="g3c478"><circle cx="103.8" cy="31.5" r="17.1" /></clipPath>
              <clipPath id="g3c479"><circle cx="195.3" cy="71.4" r="19.6" /></clipPath>
              <clipPath id="g3c480"><circle cx="81.8" cy="149.3" r="21.2" /></clipPath>
              <clipPath id="g3c481"><circle cx="169.2" cy="150.3" r="20.4" /></clipPath>
              <clipPath id="g3c482"><circle cx="122.9" cy="163.3" r="21.1" /></clipPath>
            </defs>
            <g data-dish="main0">
              <circle cx="123.5" cy="94.6" r="54.3" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d475b6)" />
              <circle cx="123.5" cy="89.7" r="54.3" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              <path d="M78.9 66.8A50.5 50.5 0 0 1 168.1 66.8" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="2.7" strokeLinecap="round" />
              <g>
                <image href="/scooch/r-kazunori.webp" x="65.6" y="31.7" width="115.9" height="115.9" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c476)" />
                <circle cx="123.5" cy="89.7" r="44.6" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
              </g>
            </g>
            <g data-person="krit" data-status="going" aria-label="Krittika, going.">
              <circle cx="160.4" cy="29.6" r="18.9" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d475b2)" />
              <circle cx="160.4" cy="27.8" r="19.6" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c477)"><image href="/scooch/a-krit.webp" x="141.5" y="10.0" width="37.9" height="37.9" preserveAspectRatio="xMidYMid slice" filter="url(#g3d475tone)" transform="rotate(-4.8 160.4 27.8)" /></g>
            </g>
            <g data-person="maya" data-status="going" aria-label="Maya, going.">
              <circle cx="103.8" cy="33.2" r="17.7" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d475b2)" />
              <circle cx="103.8" cy="31.5" r="18.3" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c478)"><image href="/scooch/a-maya.webp" x="86.1" y="14.8" width="35.5" height="35.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d475tone)" transform="rotate(-3.0 103.8 31.5)" /></g>
            </g>
            <g data-person="jonah" data-status="going" aria-label="Jonah, going.">
              <circle cx="195.3" cy="73.4" r="20.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d475b3)" />
              <circle cx="195.3" cy="71.4" r="21.1" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c479)"><image href="/scooch/a-jonah.webp" x="174.8" y="52.2" width="40.8" height="40.8" preserveAspectRatio="xMidYMid slice" filter="url(#g3d475tone)" transform="rotate(3.4 195.3 71.4)" /></g>
            </g>
            <g data-person="matt" data-status="going" aria-label="Matthew, host, going.">
              <circle cx="81.8" cy="151.4" r="22.0" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d475b3)" />
              <circle cx="81.8" cy="149.3" r="22.8" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c480)"><image href="/scooch/a-matt.webp" x="59.7" y="128.5" width="44.1" height="44.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d475tone)" transform="rotate(0.1 81.8 149.3)" /></g>
            </g>
            <g data-person="sihan" data-status="going" aria-label="Sihan, going.">
              <circle cx="169.2" cy="152.4" r="21.1" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d475b3)" />
              <circle cx="169.2" cy="150.3" r="21.9" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c481)"><image href="/scooch/a-sihan.webp" x="148.0" y="130.4" width="42.4" height="42.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d475tone)" transform="rotate(-4.5 169.2 150.3)" /></g>
            </g>
            <g data-person="ren" data-status="going" aria-label="Ren, going.">
              <circle cx="122.9" cy="165.4" r="21.9" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d475b3)" />
              <circle cx="122.9" cy="163.3" r="22.7" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c482)"><image href="/scooch/a-ren.webp" x="101.0" y="142.6" width="44.0" height="44.0" preserveAspectRatio="xMidYMid slice" filter="url(#g3d475tone)" transform="rotate(4.4 122.9 163.3)" /></g>
            </g>
          </svg></div>
        <span className="cr-row" style={{gap: "8px",width: "100%"} as CSSProperties}>
          <span className="cr-t-sub-em cr-grow">6 at the table</span>
          <span className="cr-t-foot">Full</span>
          <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
        </span>
      </a>
      <div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Matthew</b>{" hand rolls one at a time, bring an appetite"}</span>
          <span className="cr-t-cap">Host</span>
        </span>
      </div>
    </div>
    <div className="sc__bottom f2-bottom"><a className="cr-btn cr-btn--lg" href="/scooch/Meals" data-go="Meals" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Leave waitlist</a></div>
  </div>),

  WaitlistOffer: (<div className="sc sc--plain mx pb qp-photohead" data-theme="light">
    <i className="mtk mtk--sushi" aria-hidden="true" hidden />
    {shared.PartCrNav10}
    <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      <div style={{position: "relative",height: "260px",margin: "0 -16px",flex: "none"} as CSSProperties}>
        <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/sushi.webp" alt="Nigiri on a wooden board" /></div>
        <div className="cr-scrim cr-scrim--top" style={{zIndex: "2"} as CSSProperties} />
        <div className="cr-photo__over" style={{left: "16px",right: "16px",bottom: "16px",display: "flex",flexDirection: "column",alignItems: "flex-start",gap: "6px"} as CSSProperties}>
          <span className="cr-badge cr-badge--over">Seat open</span>
          <span className="cr-wordmark" style={{fontSize: "34px"} as CSSProperties}>Sushi Saturday</span>
          <span style={{fontSize: "15px",fontWeight: "600"} as CSSProperties}>Sat Dec 13, 8 PM</span>
          <span style={{fontSize: "13px",opacity: ".92"} as CSSProperties}>KazuNori</span>
        </div>
      </div>
      <div className="s2-sd"><div className="s2-tb">
          <div className="bn bn--sm" role="img" aria-label="5 going, 1 seat open. You're next" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 210.0 116.6" width="210.0" height="116.6" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
              <defs>
                <filter id="g3d611b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d611b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d611b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d611b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d611b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d611b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d611b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d611b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d611mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d611tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d611eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c612"><circle cx="105.0" cy="52.6" r="15.7" /></clipPath>
                <clipPath id="g3c613"><circle cx="95.6" cy="27.5" r="17.4" /></clipPath>
                <clipPath id="g3c614"><circle cx="121.2" cy="28.4" r="18.7" /></clipPath>
                <clipPath id="g3c615"><circle cx="136.4" cy="47.5" r="20.0" /></clipPath>
                <clipPath id="g3c616"><circle cx="125.0" cy="82.0" r="20.7" /></clipPath>
                <clipPath id="g3c617"><circle cx="85.6" cy="84.2" r="21.7" /></clipPath>
                <clipPath id="g3c618"><circle cx="151.1" cy="79.1" r="13.9" /></clipPath>
              </defs>
              <g data-dish="empty0">
                <circle cx="105.0" cy="54.6" r="21.8" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d611b2)" />
                <circle cx="105.0" cy="52.6" r="21.8" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M87.1 43.4A20.3 20.3 0 0 1 122.9 43.4" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="1.1" strokeLinecap="round" />
                <circle cx="105.0" cy="52.6" r="15.7" fill="var(--g-well,#f4efe8)" />
                <g clipPath="url(#g3c612)"><circle cx="105.0" cy="51.0" r="16.3" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="2.5" filter="url(#g3d611b1)" /></g>
                <circle cx="105.0" cy="52.6" r="15.7" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              </g>
              <g data-person="maya" data-status="going" aria-label="Maya, going.">
                <circle cx="95.6" cy="29.2" r="18.0" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d611b2)" />
                <circle cx="95.6" cy="27.5" r="18.7" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c613)"><image href="/scooch/a-maya.webp" x="77.5" y="10.4" width="36.2" height="36.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d611tone)" transform="rotate(-3.0 95.6 27.5)" /></g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                <circle cx="121.2" cy="30.2" r="19.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d611b2)" />
                <circle cx="121.2" cy="28.4" r="20.1" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c614)"><image href="/scooch/a-krit.webp" x="101.8" y="10.1" width="38.8" height="38.8" preserveAspectRatio="xMidYMid slice" filter="url(#g3d611tone)" transform="rotate(-4.8 121.2 28.4)" /></g>
              </g>
              <g data-person="jonah" data-status="going" aria-label="Jonah, going.">
                <circle cx="136.4" cy="49.5" r="20.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d611b3)" />
                <circle cx="136.4" cy="47.5" r="21.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c615)"><image href="/scooch/a-jonah.webp" x="115.6" y="27.8" width="41.7" height="41.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d611tone)" transform="rotate(3.4 136.4 47.5)" /></g>
              </g>
              <g data-person="open1" data-status="open" aria-label="Open spot">
                <circle cx="74.0" cy="66.2" r="16.3" fill="var(--g-ghostbg,#fbf8f4)" />
                <circle cx="74.0" cy="66.2" r="16.3" fill="none" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.00" strokeDasharray="3.9 3.3" strokeLinecap="round" />
                <path d="M69.4 66.2H78.5M74.0 61.7V70.8" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.30" strokeLinecap="round" />
              </g>
              <g data-person="sihan" data-status="going" aria-label="Sihan, going.">
                <circle cx="125.0" cy="84.1" r="21.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d611b3)" />
                <circle cx="125.0" cy="82.0" r="22.3" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c616)"><image href="/scooch/a-sihan.webp" x="103.4" y="61.7" width="43.2" height="43.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d611tone)" transform="rotate(-4.5 125.0 82.0)" /></g>
              </g>
              <g data-person="matt" data-status="going" aria-label="Matthew, host, going.">
                <circle cx="85.6" cy="86.4" r="22.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d611b3)" />
                <circle cx="85.6" cy="84.2" r="23.3" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c617)"><image href="/scooch/a-matt.webp" x="63.1" y="62.9" width="45.1" height="45.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d611tone)" transform="rotate(0.1 85.6 84.2)" /></g>
              </g>
              <g data-person="dani" data-status="waitlist" aria-label="You, on the waitlist."><g opacity="0.85">
                  <circle cx="151.1" cy="80.5" r="14.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d611b2)" />
                  <circle cx="151.1" cy="79.1" r="15.0" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c618)"><image href="/scooch/a-dani.webp" x="136.6" y="65.5" width="29.0" height="29.0" preserveAspectRatio="xMidYMid slice" filter="url(#g3d611tone)" transform="rotate(0.8 151.1 79.1)" /></g>
                </g></g>
            </svg></div>
          <span className="s2-sum">A seat opened</span>
          <span className="s2-sub">Claim it by 7:10 PM</span>
        </div></div>
      {shared.PartCrCardPlace4}
      {shared.PartMxAllergyShellfishAllergy4}
      <div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Matthew</b>{" hand rolls one at a time, bring an appetite"}</span>
          <span className="cr-t-cap">Host</span>
        </span>
      </div>
    </div>
    <div className="sc__bottom"><div className="cr-glass" style={{borderRadius: "30px",padding: "6px",display: "flex",alignItems: "center",gap: "8px"} as CSSProperties}>
        <span className="cr-grow" />
        <a className="cr-btn" href="/scooch/Meals" data-go="Meals" style={{background: "var(--fill-2)",color: "var(--label)",height: "44px"} as CSSProperties}>Pass</a>
        <a className="cr-btn cr-btn--primary" href="/scooch/Recheck" data-go="Recheck" style={{height: "44px",padding: "0 22px"} as CSSProperties}>Claim seat</a>
      </div></div>
  </div>),
};
