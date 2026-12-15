import type { CSSProperties } from 'react';
import * as shared from './shared';

const PartDivNowFridayBirriaStarted = (<div style={{position: "relative",height: "250px",margin: "0 -16px",flex: "none"} as CSSProperties}>
  <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consommé from above" /></div>
  <div className="cr-scrim cr-scrim--top" style={{zIndex: "2"} as CSSProperties} />
  <div className="cr-photo__over" style={{left: "16px",right: "16px",bottom: "16px",display: "flex",flexDirection: "column",alignItems: "flex-start",gap: "6px"} as CSSProperties}>
    <span className="cr-badge cr-badge--live">Now</span>
    <span className="cr-wordmark" style={{fontSize: "34px"} as CSSProperties}>Friday birria</span>
    <span style={{fontSize: "15px",fontWeight: "600"} as CSSProperties}>Started 7:30 PM</span>
    <span style={{fontSize: "13px",opacity: ".92"} as CSSProperties}>Birria-Landia</span>
  </div>
</div>);
const PartCrCardPSAt = (<div className="cr-card" style={{padding: "12px 14px"} as CSSProperties}><a className="cr-row" href="/scooch/Guests" data-go="Guests" style={{gap: "10px"} as CSSProperties}>
    {shared.PartCrPilePS}
    <span className="cr-col cr-grow"><span className="cr-t-sub-em">5 at the table</span></span>
    <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
  </a></div>);
const PartFlStrip = (<div className="fl-strip">
  <a className="fl-t " href="/scooch/AlbumPhoto" data-go="AlbumPhoto" aria-label="Photo from Krittika">
    <div className="cr-photo "><img src="/scooch/tacos-dark.webp" alt="Crispy tacos with onion and cilantro" /></div>
    <span className="fl-t__who"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span></span>
  </a>
  <a className="fl-t " href="/scooch/AlbumPhoto" data-go="AlbumPhoto" aria-label="Photo from Maya">
    <div className="cr-photo "><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consomé" /></div>
    <span className="fl-t__who"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span></span>
  </a>
</div>);
const PartScStackNowFridayBirriaStarted = (<div className="sc__stack" style={{background: "var(--mt-bg, var(--bg-grouped))"} as CSSProperties}>
  <i className="mtk mtk--birria" aria-hidden="true" hidden />
  {shared.PartCrNav}
  <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
    {PartDivNowFridayBirriaStarted}
    {PartCrCardPSAt}
    <div className="sec-h"><b>Friday's album</b></div>
    {PartFlStrip}
    <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/AlbumDrop" data-go="AlbumDrop"><i className="ph-bold ph-plus cr-ico--sm" aria-hidden="true" />Add photos</a>
    <a className="cr-row" href="/scooch/MealDone" data-go="MealDone" style={{gap: "10px"} as CSSProperties}>
      <span className="cr-row-item__icon"><i className="ph ph-sun-horizon " aria-hidden="true" /></span>
      <span className="cr-t-sub-em cr-grow">Rank it tomorrow</span>
      <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
    </a>
  </div>
</div>);
const PartFlViewerTopMayaPM = (<div className="fl-viewer__top">
  <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealAlbum" data-go="MealAlbum" aria-label="Close"><i className="ph-bold ph-x cr-ico" aria-hidden="true" /></a>
  <span className="cr-row cr-grow" style={{justifyContent: "center",gap: "8px"} as CSSProperties}>
    <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
    <span className="cr-col"><b style={{fontSize: "15px"} as CSSProperties}>Maya</b><span style={{fontSize: "13px",opacity: ".8"} as CSSProperties}>7:50 PM</span></span>
  </span>
  <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/AlbumPhotoMenu" data-go="AlbumPhotoMenu" aria-label="Photo options"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></a>
</div>);
const PartScScrollFridayBirriaFri = (<div className="sc__scroll" style={{paddingTop: "104px",gap: "14px"} as CSSProperties}>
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
  <div className="fl-book">
    <span className="fl-book__ic"><i className="ph ph-storefront " aria-hidden="true" /></span>
    <span className="cr-col cr-grow" style={{gap: "2px",minWidth: "0"} as CSSProperties}>
      <span className="cr-t-sub-em">Walk-in</span>
      <span className="fl-metas">
        <span className="fl-meta"><i className="ph ph-users cr-ico--sm" aria-hidden="true" />Table for 5</span>
        <span className="fl-meta"><i className="ph ph-clock cr-ico--sm" aria-hidden="true" />Fri 7:30 PM</span>
      </span>
    </span>
  </div>
  <div><div className="cr-list"><a className="cr-row-item cr-row-item--icon" href="/scooch/MealHappening" data-go="MealHappening">
        <span className="cr-row-item__icon "><i className="ph ph-person-simple-walk " aria-hidden="true" /></span>
        <span className="cr-grow">Leave by 7:15 PM</span>
        <span className="cr-row-item__value">13 min walk</span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </a></div></div>
  <div className="cr-card" style={{padding: "12px 14px",display: "flex",flexDirection: "column",gap: "10px"} as CSSProperties}>
    {shared.PartCrRowMayaSee}
    <a className="cr-col bn-link" href="/scooch/Guests" data-go="Guests">
      <div className="bn " role="img" aria-label="5 at the table: you, Krittika, Matthew, Maya and Priya. Jonah can't go. Opens guests" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 300.0 223.0" width="300.0" height="223.0" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
          <defs>
            <filter id="g3d178b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
            <filter id="g3d178b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
            <filter id="g3d178b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
            <filter id="g3d178b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
            <filter id="g3d178b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
            <filter id="g3d178b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
            <filter id="g3d178b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
            <filter id="g3d178b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
            <filter id="g3d178mute"><feColorMatrix type="saturate" values=".1" /></filter>
            <filter id="g3d178tone"><feColorMatrix type="saturate" values=".92" /></filter>
            <filter id="g3d178eaten"><feColorMatrix type="saturate" values=".88" /></filter>
            <clipPath id="g3c179"><circle cx="150.0" cy="106.2" r="54.1" /></clipPath>
            <clipPath id="g3c180"><circle cx="238.0" cy="95.2" r="23.7" /></clipPath>
            <clipPath id="g3c181"><circle cx="68.8" cy="98.0" r="22.6" /></clipPath>
            <clipPath id="g3c182"><circle cx="203.7" cy="188.2" r="22.8" /></clipPath>
            <clipPath id="g3c183"><circle cx="106.8" cy="178.4" r="24.3" /></clipPath>
          </defs>
          <g data-dish="main0">
            <circle cx="150.0" cy="112.1" r="66.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d178b7)" />
            <circle cx="150.0" cy="106.2" r="66.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
            <path d="M95.9 78.4A61.4 61.4 0 0 1 204.1 78.4" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="3.3" strokeLinecap="round" />
            <g>
              <image href="/scooch/tacos-dark.webp" x="68.8" y="20.7" width="162.4" height="162.4" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c179)" />
              <circle cx="150.0" cy="106.2" r="54.1" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
            </g>
          </g>
          <g data-person="priya" data-status="going" aria-label="Priya, going.">
            <circle cx="187.5" cy="36.9" r="24.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d178b3)" />
            <circle cx="187.5" cy="34.5" r="25.3" fill="var(--g-ring,#f5eee2)" />
            <circle cx="187.5" cy="34.5" r="23.5" fill="var(--g-t-crema,#f2ebdf)" />
            <text x="187.5" y="40.3" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.0" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
          </g>
          <g data-person="maya" data-status="going" aria-label="Maya, going.">
            <circle cx="238.0" cy="97.6" r="24.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d178b3)" />
            <circle cx="238.0" cy="95.2" r="25.4" fill="var(--g-ring,#f5eee2)" />
            <g clipPath="url(#g3c180)"><image href="/scooch/a-maya.webp" x="213.4" y="72.1" width="49.2" height="49.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d178tone)" transform="rotate(-3.0 238.0 95.2)" /></g>
          </g>
          <g data-person="matt" data-status="going" aria-label="Matthew, going.">
            <circle cx="68.8" cy="100.3" r="23.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d178b3)" />
            <circle cx="68.8" cy="98.0" r="24.3" fill="var(--g-ring,#f5eee2)" />
            <g clipPath="url(#g3c181)"><image href="/scooch/a-matt.webp" x="45.3" y="75.9" width="47.1" height="47.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d178tone)" transform="rotate(2.8 68.8 98.0)" /></g>
          </g>
          <g data-person="krit" data-status="going" aria-label="Krittika, going.">
            <circle cx="203.7" cy="190.5" r="23.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d178b3)" />
            <circle cx="203.7" cy="188.2" r="24.5" fill="var(--g-ring,#f5eee2)" />
            <g clipPath="url(#g3c182)"><image href="/scooch/a-krit.webp" x="180.0" y="165.9" width="47.4" height="47.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d178tone)" transform="rotate(2.0 203.7 188.2)" /></g>
          </g>
          <g data-person="dani" data-status="going" aria-label="You, host, going.">
            <circle cx="106.8" cy="180.8" r="25.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d178b3)" />
            <circle cx="106.8" cy="178.4" r="26.1" fill="var(--g-ring,#f5eee2)" />
            <g clipPath="url(#g3c183)"><image href="/scooch/a-dani.webp" x="81.5" y="154.6" width="50.5" height="50.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d178tone)" transform="rotate(-4.3 106.8 178.4)" /></g>
          </g>
        </svg></div>
      <span className="cr-row" style={{gap: "8px",width: "100%"} as CSSProperties}>
        <span className="cr-t-sub-em cr-grow">5 at the table</span>
        <span className="cr-t-foot">Jonah can't go</span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </span>
    </a>
  </div>
  <a className="cr-card pl-wcard" href="/scooch/OnbWidget" data-go="OnbWidget">
    <span className="pl-wcard__w" aria-hidden="true">
      <div className="cr-photo "><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
      <span className="pl-wcard__t">7:15 PM</span>
    </span>
    <span className="cr-col cr-grow"><span className="cr-t-sub-em">Add a Home Screen widget</span><span className="cr-t-foot">Leave-by time at a glance</span></span>
    <span className="cr-btn cr-btn--sm" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Add</span>
  </a>
  {shared.PartCrCardDirections2}
</div>);
const PartScScrollMealsNeeds2 = (<div className="sc__scroll" style={{gap: "10px",paddingBottom: "190px"} as CSSProperties}>
  <div className="sc__top">
    <h1 className="cr-t-large" style={{margin: "0"} as CSSProperties}>Meals</h1>
    <span className="cr-row" style={{gap: "8px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Activity" data-go="Activity" aria-label="Activity"><i className="ph ph-bell cr-ico" aria-hidden="true" /></a>
      <a className="ct-plan qp-plus" href="/scooch/Plan" data-go="Plan" aria-label="Plan a meal"><i className="ph-bold ph-plus" aria-hidden="true" /></a>
    </span>
  </div>
  <div className="sec-h"><b>Needs you</b></div>
  {shared.PartCrCardCrSundayDumplings}
  <div className="sec-h"><b>Coming up</b></div>
  <article className="cr-card cr-meal cr-press mxc" aria-label="Thursday tacos, Tomorrow, 8 PM">
    <a className="mxc__cover" href="/scooch/MealMoved" data-go="MealMoved">
      <div className="cr-photo cr-meal__cover"><img src="/scooch/r-ramirez.webp" alt="Suadero tacos" /></div>
      <div className="cr-scrim" style={{zIndex: "2"} as CSSProperties} />
      <div className="cr-meal__badges"><span className="cr-badge cr-badge--over">Moved</span></div>
      <div className="mxc__over"><span className="cr-wordmark" style={{fontSize: "26px"} as CSSProperties}>Thursday tacos</span><span className="mxc__when">Tomorrow, 8 PM</span></div>
    </a>
    <div className="cr-meal__foot mxc__foot">
      <span className="cr-pile">
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
      </span>
      <span className="cr-t-foot cr-grow cr-ellipsis">You're going</span>
      <a className="cr-icon-btn" href="/scooch/MealsContextMenu" data-go="MealsContextMenu" aria-label="Thursday tacos options" style={{width: "32px",height: "32px",background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}><i className="ph-bold ph-dots-three " aria-hidden="true" /></a>
    </div>
  </article>
  {shared.PartCrCardCrFridayBirria}
  <div className="sec-h"><b>Past</b><a href="/scooch/MealsScrolled" data-go="MealsScrolled">See all</a></div>
  {shared.PartCrCardPlace}
</div>);

export default {

  AlbumDrop: (<div className="sc sc--stacked mx pb qp-photohead" data-theme="dark">
    {PartScStackNowFridayBirriaStarted}
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealWrapping" data-go="MealWrapping" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Add photos</span>
          <span style={{width: "44px"} as CSSProperties} />
        </div>
        <div className="cr-col" style={{gap: "14px",flex: "1",paddingBottom: "22px"} as CSSProperties}>
          <div className="cr-seg" role="radiogroup" aria-label="Photo source">
            <button role="radio" aria-checked="true" aria-selected="true">From tonight</button>
            <button role="radio" aria-checked="false" aria-selected="false">All photos</button>
          </div>
          <div className="fl-grid">
            <span className="fl-t is-on " aria-label="Photo from you">
              <div className="cr-photo "><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
              <i className="fl-t__chk is-on"><i className="ph-bold ph-check " aria-hidden="true" /></i>
            </span>
            <span className="fl-t " aria-label="Photo from you">
              <div className="cr-photo " style={{transform: "scale(1.5)",transformOrigin: "25% 75%"} as CSSProperties}><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
              <i className="fl-t__chk" />
            </span>
            <span className="fl-t is-on " aria-label="Photo from you">
              <div className="cr-photo "><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
              <i className="fl-t__chk is-on"><i className="ph-bold ph-check " aria-hidden="true" /></i>
            </span>
            <span className="fl-t " aria-label="Photo from you">
              <div className="cr-photo " style={{transform: "scale(1.6) scaleX(-1)",transformOrigin: "40% 40%"} as CSSProperties}><img src="/scooch/taco-lime.webp" alt="Lime squeezed over tacos" /></div>
              <i className="fl-t__chk" />
            </span>
            <span className="fl-t is-on " aria-label="Photo from you">
              <div className="cr-photo "><img src="/scooch/taco-lime.webp" alt="Lime squeezed over tacos" /></div>
              <i className="fl-t__chk is-on"><i className="ph-bold ph-check " aria-hidden="true" /></i>
            </span>
            <span className="fl-t " aria-label="Photo from you">
              <div className="cr-photo " style={{transform: "scale(1.5) scaleX(-1)",transformOrigin: "60% 60%"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
              <i className="fl-t__chk" />
            </span>
          </div>
          <span className="cr-grow" />
          <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/AlbumDropped" data-go="AlbumDropped">Add 3</a>
        </div>
      </div></div>
  </div>),

  AlbumDropLimited: (<div className="sc sc--stacked mx pb qp-photohead" data-theme="dark">
    {PartScStackNowFridayBirriaStarted}
    <div className="sc__sheet sc__sheet--large"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealWrapping" data-go="MealWrapping" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Add photos</span>
          <span style={{width: "44px"} as CSSProperties} />
        </div>
        <div className="cr-col" style={{gap: "14px",flex: "1",paddingBottom: "22px"} as CSSProperties}>
          <div className="cr-search"><i className="ph ph-magnifying-glass cr-ico--sm" aria-hidden="true" /><span>Photos, People, Places</span></div>
          <div className="fl-grid">
            <span className="fl-t is-on " aria-label="Photo from you">
              <div className="cr-photo " style={{transform: "scale(1.3)"} as CSSProperties}><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
              <i className="fl-t__chk is-on"><i className="ph-bold ph-check " aria-hidden="true" /></i>
            </span>
            <span className="fl-t " aria-label="Photo from you"><div className="cr-photo "><img src="/scooch/pizza-slice.webp" alt="A slice of pizza" /></div><i className="fl-t__chk" /></span>
            <span className="fl-t is-on " aria-label="Photo from you">
              <div className="cr-photo "><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
              <i className="fl-t__chk is-on"><i className="ph-bold ph-check " aria-hidden="true" /></i>
            </span>
            <span className="fl-t " aria-label="Photo from you"><div className="cr-photo "><img src="/scooch/boba.webp" alt="Brown sugar boba tea" /></div><i className="fl-t__chk" /></span>
            <span className="fl-t " aria-label="Photo from you"><div className="cr-photo "><img src="/scooch/r-ramirez.webp" alt="Tacos with salsa roja on a paper-lined plate" /></div><i className="fl-t__chk" /></span>
            <span className="fl-t " aria-label="Photo from you"><div className="cr-photo "><img src="/scooch/bagel.webp" alt="Everything bagel with schmear" /></div><i className="fl-t__chk" /></span>
            <span className="fl-t " aria-label="Photo from you"><div className="cr-photo "><img src="/scooch/halal.webp" alt="Ordering at a street cart at night" /></div><i className="fl-t__chk" /></span>
            <span className="fl-t " aria-label="Photo from you"><div className="cr-photo "><img src="/scooch/ramen-lift.webp" alt="Ramen noodles lifted from a bowl" /></div><i className="fl-t__chk" /></span>
            <span className="fl-t " aria-label="Photo from you"><div className="cr-photo "><img src="/scooch/halal.webp" alt="Chicken over rice from a halal cart" /></div><i className="fl-t__chk" /></span>
          </div>
          <span className="cr-grow" />
          <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/AlbumDropped" data-go="AlbumDropped">Add 2</a>
        </div>
      </div></div>
  </div>),

  AlbumDropped: (<div className="sc sc--plain mx pb qp-photohead" data-theme="dark">
    <i className="mtk mtk--birria" aria-hidden="true" hidden />
    {shared.PartCrNav}
    <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      {PartDivNowFridayBirriaStarted}
      {PartCrCardPSAt}
      <div className="sec-h"><b>Friday's album</b></div>
      <div className="fl-strip">
        <span className="fl-t " aria-label="Photo from you">
          <div className="cr-photo "><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
          <span className="fl-t__who"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span></span>
          <span className="fl-t__ring" style={{"--p":"100%"} as CSSProperties} />
        </span>
        <span className="fl-t fl-t--new" aria-label="Photo from you">
          <div className="cr-photo "><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
          <span className="fl-t__who"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span></span>
          <span className="fl-t__ring" style={{"--p":"60%"} as CSSProperties} />
        </span>
        <span className="fl-t fl-t--new" aria-label="Photo from you">
          <div className="cr-photo "><img src="/scooch/taco-lime.webp" alt="Lime squeezed over tacos" /></div>
          <span className="fl-t__who"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span></span>
          <span className="fl-t__ring" style={{"--p":"20%"} as CSSProperties} />
        </span>
        <a className="fl-t " href="/scooch/AlbumPhoto" data-go="AlbumPhoto" aria-label="Photo from Krittika">
          <div className="cr-photo "><img src="/scooch/tacos-dark.webp" alt="Crispy tacos with onion and cilantro" /></div>
          <span className="fl-t__who"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span></span>
        </a>
        <a className="fl-t " href="/scooch/AlbumPhoto" data-go="AlbumPhoto" aria-label="Photo from Maya">
          <div className="cr-photo "><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consomé" /></div>
          <span className="fl-t__who"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span></span>
        </a>
      </div>
      <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/AlbumDrop" data-go="AlbumDrop"><i className="ph-bold ph-plus cr-ico--sm" aria-hidden="true" />Add photos</a>
      <a className="cr-row" href="/scooch/MealDone" data-go="MealDone" style={{gap: "10px"} as CSSProperties}>
        <span className="cr-row-item__icon"><i className="ph ph-sun-horizon " aria-hidden="true" /></span>
        <span className="cr-t-sub-em cr-grow">Rank it tomorrow</span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </a>
    </div>
    <div className="cr-toast cr-glass" role="status" style={{position: "absolute",left: "16px",right: "16px",bottom: "40px",zIndex: "40",display: "flex",alignItems: "center",gap: "10px",padding: "12px 16px",borderRadius: "22px",height: "auto"} as CSSProperties}>
      <i className="ph-fill ph-check-circle cr-ico" aria-hidden="true" />
      <span className="cr-t-sub-em">Added 3</span>
      <a href="/scooch/MealWrapping" data-go="MealWrapping" style={{color: "var(--label)",fontWeight: "600",textDecoration: "underline",marginLeft: "auto"} as CSSProperties}>Undo</a>
    </div>
  </div>),

  AlbumPhoto: (<div className="sc sc--ink pb" data-theme="dark">
    <div className="fl-viewer" />
    <div className="cr-photo " style={{position: "absolute",left: "0",right: "0",top: "170px",height: "500px",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consommé" /></div>
    {PartFlViewerTopMayaPM}
    <div className="fl-viewer__foot">
      <button className="cr-icon-btn cr-glass cr-glass--clear" aria-label="Mmm" style={{color: "#fff"} as CSSProperties}><i className="ph-fill ph-fork-knife " aria-hidden="true" /></button>
      <span style={{fontSize: "15px",opacity: ".9"} as CSSProperties}><b>Krittika</b>{" said mmm"}</span>
    </div>
  </div>),

  AlbumPhotoMenu: (<div className="sc sc--ink pb" data-theme="dark">
    <div className="fl-viewer" />
    <div className="cr-photo " style={{position: "absolute",left: "0",right: "0",top: "170px",height: "500px",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consommé" /></div>
    {PartFlViewerTopMayaPM}
    <div className="fl-viewer__foot">
      <button className="cr-icon-btn cr-glass cr-glass--clear" aria-label="Mmm" style={{color: "#fff"} as CSSProperties}><i className="ph-fill ph-fork-knife " aria-hidden="true" /></button>
      <span style={{fontSize: "15px",opacity: ".9"} as CSSProperties}><b>Krittika</b>{" said mmm"}</span>
    </div>
    <div className="cr-menu cr-glass" role="menu" aria-label="Photo options" style={{position: "absolute",top: "104px",right: "16px",zIndex: "32",background: "var(--glass-fallback)",color: "var(--label)"} as CSSProperties}>
      <a role="menuitem" href="/scooch/AlbumPhoto" data-go="AlbumPhoto" className="" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}><span className="cr-grow" style={{paddingLeft: "0"} as CSSProperties}>Save</span><i className="ph ph-download-simple cr-ico" aria-hidden="true" /></a>
      <a role="menuitem" href="/scooch/LogPickPhotos" data-go="LogPickPhotos" className="" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}><span className="cr-grow" style={{paddingLeft: "0"} as CSSProperties}>Use in my post</span><i className="ph ph-images cr-ico" aria-hidden="true" /></a>
      <hr />
      <a role="menuitem" href="/scooch/AlbumTakedown" data-go="AlbumTakedown" className="" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}><span className="cr-grow" style={{paddingLeft: "0"} as CSSProperties}>I'm in this</span><i className="ph ph-user-focus cr-ico" aria-hidden="true" /></a>
      <a role="menuitem" href="/scooch/ReportMeal" data-go="ReportMeal" className="is-danger" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}><span className="cr-grow" style={{paddingLeft: "0"} as CSSProperties}>Report</span><i className="ph ph-flag cr-ico" aria-hidden="true" /></a>
    </div>
  </div>),

  AlbumTakedown: (<div className="sc sc--ink pb" data-theme="dark">
    <div className="fl-viewer" />
    <div className="cr-photo " style={{position: "absolute",left: "0",right: "0",top: "170px",height: "500px",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consommé" /></div>
    {PartFlViewerTopMayaPM}
    <div className="fl-viewer__foot">
      <button className="cr-icon-btn cr-glass cr-glass--clear" aria-label="Mmm" style={{color: "#fff"} as CSSProperties}><i className="ph-fill ph-fork-knife " aria-hidden="true" /></button>
      <span style={{fontSize: "15px",opacity: ".9"} as CSSProperties}><b>Krittika</b>{" said mmm"}</span>
    </div>
    <div className="sc__dim" />
    <div className="sc__center"><div className="cr-alert cr-glass" role="alertdialog" style={{background: "var(--glass-fallback)"} as CSSProperties}>
        <div className="cr-alert__body" style={{display: "flex",flexDirection: "column"} as CSSProperties}>
          <span className="cr-t-headline">Take this photo down?</span>
          <span className="cr-t-foot" style={{marginTop: "4px"} as CSSProperties}>Maya won't be told it was you.</span>
        </div>
        <div className="cr-alert__actions">
          <a className="cr-btn" role="button" data-role="destructive" href="/scooch/MealAlbum" data-go="MealAlbum" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Take it down</a>
          <a className="cr-btn" role="button" data-role="cancel" href="/scooch/AlbumPhoto" data-go="AlbumPhoto" style={{background: "var(--fill-2)",fontWeight: "700"} as CSSProperties}>Cancel</a>
        </div>
      </div></div>
  </div>),

  BookReturn: (<div className="sc sc--plain mx pb" data-theme="light">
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
                <filter id="g3d226b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d226b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d226b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d226b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d226b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d226b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d226b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d226b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d226mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d226tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d226eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c227"><circle cx="150.0" cy="106.2" r="54.1" /></clipPath>
                <clipPath id="g3c228"><circle cx="238.0" cy="95.2" r="23.7" /></clipPath>
                <clipPath id="g3c229"><circle cx="68.8" cy="98.0" r="22.6" /></clipPath>
                <clipPath id="g3c230"><circle cx="203.7" cy="188.2" r="22.8" /></clipPath>
                <clipPath id="g3c231"><circle cx="106.8" cy="178.4" r="24.3" /></clipPath>
              </defs>
              <g data-dish="main0">
                <circle cx="150.0" cy="112.1" r="66.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d226b7)" />
                <circle cx="150.0" cy="106.2" r="66.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M95.9 78.4A61.4 61.4 0 0 1 204.1 78.4" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="3.3" strokeLinecap="round" />
                <g>
                  <image href="/scooch/birria-dip.webp" x="68.8" y="29.3" width="162.4" height="162.4" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c227)" />
                  <circle cx="150.0" cy="106.2" r="54.1" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                </g>
              </g>
              <g data-person="priya" data-status="going" aria-label="Priya, going.">
                <circle cx="187.5" cy="36.9" r="24.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d226b3)" />
                <circle cx="187.5" cy="34.5" r="25.3" fill="var(--g-ring,#f5eee2)" />
                <circle cx="187.5" cy="34.5" r="23.5" fill="var(--g-t-crema,#f2ebdf)" />
                <text x="187.5" y="40.3" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.0" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
              </g>
              <g data-person="maya" data-status="going" aria-label="Maya, going.">
                <circle cx="238.0" cy="97.6" r="24.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d226b3)" />
                <circle cx="238.0" cy="95.2" r="25.4" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c228)"><image href="/scooch/a-maya.webp" x="213.4" y="72.1" width="49.2" height="49.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d226tone)" transform="rotate(-3.0 238.0 95.2)" /></g>
              </g>
              <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                <circle cx="68.8" cy="100.3" r="23.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d226b3)" />
                <circle cx="68.8" cy="98.0" r="24.3" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c229)"><image href="/scooch/a-matt.webp" x="45.3" y="75.9" width="47.1" height="47.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d226tone)" transform="rotate(2.8 68.8 98.0)" /></g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                <circle cx="203.7" cy="190.5" r="23.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d226b3)" />
                <circle cx="203.7" cy="188.2" r="24.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c230)"><image href="/scooch/a-krit.webp" x="180.0" y="165.9" width="47.4" height="47.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d226tone)" transform="rotate(2.0 203.7 188.2)" /></g>
              </g>
              <g data-person="dani" data-status="going" aria-label="You, host, going.">
                <circle cx="106.8" cy="180.8" r="25.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d226b3)" />
                <circle cx="106.8" cy="178.4" r="26.1" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c231)"><image href="/scooch/a-dani.webp" x="81.5" y="154.6" width="50.5" height="50.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d226tone)" transform="rotate(-4.3 106.8 178.4)" /></g>
              </g>
            </svg></div>
          <span className="cr-row" style={{gap: "8px",width: "100%"} as CSSProperties}><span className="cr-t-sub-em cr-grow">5 at the table</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></span>
        </a></div>
      {shared.PartCrCardDirections}
    </div>
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-col" style={{gap: "16px",alignItems: "center",padding: "6px 4px 14px"} as CSSProperties}>
          <div className="cr-photo " style={{width: "64px",height: "64px",aspectRatio: "1",borderRadius: "16px"} as CSSProperties}><img src="/scooch/r-diana.webp" alt="Taqueria Diana storefront on 2nd Ave" /></div>
          <span className="cr-t-title2">Got a table?</span>
          <div className="cr-row" style={{gap: "10px",width: "100%"} as CSSProperties}>
            <a className="cr-btn cr-btn--lg" href="/scooch/MealDecidedBook" data-go="MealDecidedBook" style={{flex: "1",background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Yes</a>
            <a className="cr-btn cr-btn--lg" href="/scooch/NoTable" data-go="NoTable" style={{flex: "1",background: "var(--fill-2)"} as CSSProperties}>Not at 7:30 PM</a>
          </div>
        </div>
      </div></div>
  </div>),

  CancelAlert: (<div className="sc sc--plain mx f5-sheet f6-alert pb" data-theme="light">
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
                <filter id="g3d196b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d196b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d196b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d196b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d196b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d196b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d196b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d196b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d196mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d196tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d196eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c197"><circle cx="150.0" cy="106.2" r="54.1" /></clipPath>
                <clipPath id="g3c198"><circle cx="238.0" cy="95.2" r="23.7" /></clipPath>
                <clipPath id="g3c199"><circle cx="68.8" cy="98.0" r="22.6" /></clipPath>
                <clipPath id="g3c200"><circle cx="203.7" cy="188.2" r="22.8" /></clipPath>
                <clipPath id="g3c201"><circle cx="106.8" cy="178.4" r="24.3" /></clipPath>
              </defs>
              <g data-dish="main0">
                <circle cx="150.0" cy="112.1" r="66.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d196b7)" />
                <circle cx="150.0" cy="106.2" r="66.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M95.9 78.4A61.4 61.4 0 0 1 204.1 78.4" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="3.3" strokeLinecap="round" />
                <g>
                  <image href="/scooch/tacos-dark.webp" x="68.8" y="20.7" width="162.4" height="162.4" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c197)" />
                  <circle cx="150.0" cy="106.2" r="54.1" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                </g>
              </g>
              <g data-person="priya" data-status="going" aria-label="Priya, going.">
                <circle cx="187.5" cy="36.9" r="24.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d196b3)" />
                <circle cx="187.5" cy="34.5" r="25.3" fill="var(--g-ring,#f5eee2)" />
                <circle cx="187.5" cy="34.5" r="23.5" fill="var(--g-t-crema,#f2ebdf)" />
                <text x="187.5" y="40.3" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.0" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
              </g>
              <g data-person="maya" data-status="going" aria-label="Maya, going.">
                <circle cx="238.0" cy="97.6" r="24.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d196b3)" />
                <circle cx="238.0" cy="95.2" r="25.4" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c198)"><image href="/scooch/a-maya.webp" x="213.4" y="72.1" width="49.2" height="49.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d196tone)" transform="rotate(-3.0 238.0 95.2)" /></g>
              </g>
              <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                <circle cx="68.8" cy="100.3" r="23.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d196b3)" />
                <circle cx="68.8" cy="98.0" r="24.3" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c199)"><image href="/scooch/a-matt.webp" x="45.3" y="75.9" width="47.1" height="47.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d196tone)" transform="rotate(2.8 68.8 98.0)" /></g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                <circle cx="203.7" cy="190.5" r="23.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d196b3)" />
                <circle cx="203.7" cy="188.2" r="24.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c200)"><image href="/scooch/a-krit.webp" x="180.0" y="165.9" width="47.4" height="47.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d196tone)" transform="rotate(2.0 203.7 188.2)" /></g>
              </g>
              <g data-person="dani" data-status="going" aria-label="You, host, going.">
                <circle cx="106.8" cy="180.8" r="25.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d196b3)" />
                <circle cx="106.8" cy="178.4" r="26.1" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c201)"><image href="/scooch/a-dani.webp" x="81.5" y="154.6" width="50.5" height="50.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d196tone)" transform="rotate(-4.3 106.8 178.4)" /></g>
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
    <div className="sc__dim" />
    <div className="sc__center"><div className="cr-alert cr-glass" role="alertdialog" aria-labelledby="ca-t" style={{background: "var(--glass-fallback)"} as CSSProperties}>
        <div className="cr-alert__body">
          <span className="cr-t-headline" id="ca-t">Cancel Friday birria?</span>
          <input className="cr-field__input" style={{height: "40px",marginTop: "8px",fontSize: "15px"} as CSSProperties} placeholder="Optional note" aria-label="Optional note" />
        </div>
        <div className="cr-alert__actions">
          <a className="cr-btn" role="button" data-role="destructive" href="/scooch/MealCancelled" data-go="MealCancelled" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Cancel meal</a>
          <a className="cr-btn" role="button" data-role="cancel" href="/scooch/MealDecided" data-go="MealDecided" style={{background: "var(--fill-2)",fontWeight: "700"} as CSSProperties}>Keep it</a>
        </div>
      </div></div>
  </div>),

  LinkCopied: (<div className="sc sc--plain mx pb" data-theme="light">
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
      <div className="fl-book">
        <span className="fl-book__ic"><i className="ph ph-storefront " aria-hidden="true" /></span>
        <span className="cr-col cr-grow" style={{gap: "2px",minWidth: "0"} as CSSProperties}>
          <span className="cr-t-sub-em">Walk-in</span>
          <span className="fl-metas">
            <span className="fl-meta"><i className="ph ph-users cr-ico--sm" aria-hidden="true" />Table for 5</span>
            <span className="fl-meta"><i className="ph ph-clock cr-ico--sm" aria-hidden="true" />Fri 7:30 PM</span>
          </span>
        </span>
      </div>
      <div className="cr-card" style={{padding: "12px 14px",display: "flex",flexDirection: "column",gap: "10px"} as CSSProperties}>
        {shared.PartCrRowMayaSee}
        <a className="cr-col bn-link" href="/scooch/Guests" data-go="Guests">
          <div className="bn " role="img" aria-label="5 at the table: you, Krittika, Matthew, Maya and Priya. Jonah can't go. Opens guests" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 300.0 223.0" width="300.0" height="223.0" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
              <defs>
                <filter id="g3d244b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d244b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d244b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d244b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d244b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d244b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d244b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d244b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d244mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d244tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d244eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c245"><circle cx="150.0" cy="106.2" r="54.1" /></clipPath>
                <clipPath id="g3c246"><circle cx="238.0" cy="95.2" r="23.7" /></clipPath>
                <clipPath id="g3c247"><circle cx="68.8" cy="98.0" r="22.6" /></clipPath>
                <clipPath id="g3c248"><circle cx="203.7" cy="188.2" r="22.8" /></clipPath>
                <clipPath id="g3c249"><circle cx="106.8" cy="178.4" r="24.3" /></clipPath>
              </defs>
              <g data-dish="main0">
                <circle cx="150.0" cy="112.1" r="66.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d244b7)" />
                <circle cx="150.0" cy="106.2" r="66.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M95.9 78.4A61.4 61.4 0 0 1 204.1 78.4" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="3.3" strokeLinecap="round" />
                <g>
                  <image href="/scooch/tacos-dark.webp" x="68.8" y="20.7" width="162.4" height="162.4" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c245)" />
                  <circle cx="150.0" cy="106.2" r="54.1" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                </g>
              </g>
              <g data-person="priya" data-status="going" aria-label="Priya, going.">
                <circle cx="187.5" cy="36.9" r="24.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d244b3)" />
                <circle cx="187.5" cy="34.5" r="25.3" fill="var(--g-ring,#f5eee2)" />
                <circle cx="187.5" cy="34.5" r="23.5" fill="var(--g-t-crema,#f2ebdf)" />
                <text x="187.5" y="40.3" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.0" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
              </g>
              <g data-person="maya" data-status="going" aria-label="Maya, going.">
                <circle cx="238.0" cy="97.6" r="24.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d244b3)" />
                <circle cx="238.0" cy="95.2" r="25.4" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c246)"><image href="/scooch/a-maya.webp" x="213.4" y="72.1" width="49.2" height="49.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d244tone)" transform="rotate(-3.0 238.0 95.2)" /></g>
              </g>
              <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                <circle cx="68.8" cy="100.3" r="23.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d244b3)" />
                <circle cx="68.8" cy="98.0" r="24.3" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c247)"><image href="/scooch/a-matt.webp" x="45.3" y="75.9" width="47.1" height="47.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d244tone)" transform="rotate(2.8 68.8 98.0)" /></g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                <circle cx="203.7" cy="190.5" r="23.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d244b3)" />
                <circle cx="203.7" cy="188.2" r="24.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c248)"><image href="/scooch/a-krit.webp" x="180.0" y="165.9" width="47.4" height="47.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d244tone)" transform="rotate(2.0 203.7 188.2)" /></g>
              </g>
              <g data-person="dani" data-status="going" aria-label="You, host, going.">
                <circle cx="106.8" cy="180.8" r="25.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d244b3)" />
                <circle cx="106.8" cy="178.4" r="26.1" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c249)"><image href="/scooch/a-dani.webp" x="81.5" y="154.6" width="50.5" height="50.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d244tone)" transform="rotate(-4.3 106.8 178.4)" /></g>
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
    <div className="cr-toast cr-glass f2-toast-hi f5-toast-photo" role="status" style={{position: "absolute",left: "16px",right: "16px",bottom: "40px",zIndex: "40",display: "flex",alignItems: "center",gap: "10px",padding: "12px 16px",borderRadius: "22px",height: "auto"} as CSSProperties}><i className="ph-fill ph-link cr-ico" aria-hidden="true" /><span className="cr-t-sub-em">Link copied</span></div>
  </div>),

  MealAlbum: (<div className="sc sc--plain mx pb" data-theme="light">
    <i className="mtk mtk--birria" aria-hidden="true" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealDone" data-go="MealDone" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis" />
      <span className="cr-row" style={{gap: "8px"} as CSSProperties}>
        <button className="cr-btn cr-btn--sm cr-glass" style={{height: "44px",padding: "0 16px",color: "var(--label)"} as CSSProperties}>Select</button>
        <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/AlbumDrop" data-go="AlbumDrop" aria-label="Add photos" style={{background: "var(--ink)",color: "var(--on-ink)"} as CSSProperties}><i className="ph-bold ph-plus " aria-hidden="true" /></a>
      </span>
    </div>
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "12px"} as CSSProperties}>
      <div className="cr-col" style={{gap: "2px"} as CSSProperties}>
        <h1 className="cr-t-large" style={{margin: "0"} as CSSProperties}>Album</h1>
        <span className="fl-metas">
          <span className="cr-t-foot">Friday birria</span>
          <span className="fl-meta"><i className="ph ph-clock cr-ico--sm" aria-hidden="true" />Open till Fri</span>
        </span>
      </div>
      <div className="fl-filter" role="tablist" aria-label="Who added it">
        <button className="fl-filter__all is-on" aria-selected="true">{"All "}<b>5</b></button>
        <button><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>{"You "}<b>3</b></button>
        <button><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>{"Maya "}<b>1</b></button>
        <button><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>{"Krittika "}<b>1</b></button>
      </div>
      <div className="fl-grid">
        <a className="fl-t " href="/scooch/AlbumPhoto" data-go="AlbumPhoto" aria-label="Photo from you">
          <div className="cr-photo "><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
          <span className="fl-t__who"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span></span>
        </a>
        <a className="fl-t " href="/scooch/AlbumPhoto" data-go="AlbumPhoto" aria-label="Photo from you">
          <div className="cr-photo "><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
          <span className="fl-t__who"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span></span>
        </a>
        <a className="fl-t " href="/scooch/AlbumPhoto" data-go="AlbumPhoto" aria-label="Photo from Maya">
          <div className="cr-photo "><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consomé" /></div>
          <span className="fl-t__who"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span></span>
        </a>
        <a className="fl-t " href="/scooch/AlbumPhoto" data-go="AlbumPhoto" aria-label="Photo from you">
          <div className="cr-photo "><img src="/scooch/taco-lime.webp" alt="Lime squeezed over tacos" /></div>
          <span className="fl-t__who"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span></span>
        </a>
        <a className="fl-t " href="/scooch/AlbumPhoto" data-go="AlbumPhoto" aria-label="Photo from Krittika">
          <div className="cr-photo "><img src="/scooch/tacos-dark.webp" alt="Crispy tacos with onion and cilantro" /></div>
          <span className="fl-t__who"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span></span>
        </a>
      </div>
    </div>
    <div className="sc__bottom"><a className="cr-btn cr-btn--primary cr-btn--lg" href="/scooch/HostRecap" data-go="HostRecap" style={{width: "100%"} as CSSProperties}><i className="ph ph-pencil-simple cr-ico--sm" aria-hidden="true" />Post recap</a></div>
  </div>),

  MealCancelled: (<div className="sc sc--plain mx pb qp-photohead" data-theme="light">
    <i className="mtk mtk--birria" aria-hidden="true" hidden />
    {shared.PartCrNav}
    <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      <div style={{position: "relative",height: "260px",margin: "0 -16px",flex: "none"} as CSSProperties}>
        <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
        <div className="cr-scrim cr-scrim--top" style={{zIndex: "2"} as CSSProperties} />
        <div className="cr-photo__over" style={{left: "16px",right: "16px",bottom: "16px",display: "flex",flexDirection: "column",alignItems: "flex-start",gap: "6px"} as CSSProperties}>
          <span className="cr-badge cr-badge--over">Canceled</span>
          <span className="cr-wordmark" style={{fontSize: "34px"} as CSSProperties}>Friday birria</span>
          <span style={{fontSize: "15px",fontWeight: "600"} as CSSProperties}>Was Fri Dec 12, 7:30 PM</span>
          <span style={{fontSize: "13px",opacity: ".92"} as CSSProperties}>Birria-Landia</span>
        </div>
      </div>
      <div className="cr-banner cr-banner--cancelled cr-banner--stack">
        <span className="cr-banner__icon"><i className="ph-fill ph-x-circle cr-ico" aria-hidden="true" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub-em">“so sorry, family thing. rain check next week?”</span>
          <div className="cr-banner__actions">
            <a className="cr-btn cr-btn--sm cr-btn--primary" href="/scooch/Plan" data-go="Plan">Plan another</a>
            <a className="cr-btn cr-btn--sm" href="/scooch/Meals" data-go="Meals">Remove</a>
          </div>
        </span>
      </div>
      <a className="cr-card" href="/scooch/Place" data-go="Place" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "center"} as CSSProperties}>
        <div className="cr-photo " style={{width: "56px",height: "56px",aspectRatio: "1",borderRadius: "12px",flex: "none",filter: "grayscale(.7) brightness(.8)"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
        <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}>
          <span className="cr-t-sub-em" style={{textDecoration: "line-through"} as CSSProperties}>Birria-Landia</span>
          <span className="cr-t-foot cr-ellipsis">Was the pick</span>
        </span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </a>
      <a className="cr-col bn-link f5-benchcard" href="/scooch/Guests" data-go="Guests">
        <div className="bn " role="img" aria-label="Was 5 at the table: you, Krittika, Matthew, Maya and Priya" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 247.0 125.4" width="247.0" height="125.4" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
            <defs>
              <filter id="g3d431b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
              <filter id="g3d431b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
              <filter id="g3d431b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
              <filter id="g3d431b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
              <filter id="g3d431b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
              <filter id="g3d431b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
              <filter id="g3d431b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
              <filter id="g3d431b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
              <filter id="g3d431mute"><feColorMatrix type="saturate" values=".1" /></filter>
              <filter id="g3d431tone"><feColorMatrix type="saturate" values=".92" /></filter>
              <filter id="g3d431eaten"><feColorMatrix type="saturate" values=".88" /></filter>
              <clipPath id="g3c432"><circle cx="123.5" cy="56.9" r="16.5" /></clipPath>
              <clipPath id="g3c433"><circle cx="158.1" cy="56.1" r="21.5" /></clipPath>
              <clipPath id="g3c434"><circle cx="88.6" cy="56.7" r="20.6" /></clipPath>
              <clipPath id="g3c435"><circle cx="144.7" cy="92.8" r="20.7" /></clipPath>
              <clipPath id="g3c436"><circle cx="104.9" cy="91.3" r="22.1" /></clipPath>
            </defs>
            <g data-dish="empty0">
              <circle cx="123.5" cy="58.9" r="23.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d431b3)" />
              <circle cx="123.5" cy="56.9" r="23.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              <path d="M104.7 47.2A21.3 21.3 0 0 1 142.3 47.2" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="1.1" strokeLinecap="round" />
              <circle cx="123.5" cy="56.9" r="16.5" fill="var(--g-well,#f4efe8)" />
              <g clipPath="url(#g3c432)"><circle cx="123.5" cy="55.2" r="17.2" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="2.6" filter="url(#g3d431b1)" /></g>
              <circle cx="123.5" cy="56.9" r="16.5" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
            </g>
            <g data-person="priya" data-status="invited" aria-label="Priya, invited, no answer yet."><g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d431mute)">
                  <circle cx="138.2" cy="34.5" r="22.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d431b3)" />
                  <circle cx="138.2" cy="32.3" r="23.0" fill="var(--g-ring,#f5eee2)" />
                  <circle cx="138.2" cy="32.3" r="21.4" fill="var(--g-t-crema,#f2ebdf)" />
                  <text x="138.2" y="37.6" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="14.6" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
                </g></g></g>
            <g data-person="maya" data-status="invited" aria-label="Maya, invited, no answer yet."><g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d431mute)">
                  <circle cx="158.1" cy="58.3" r="22.3" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d431b3)" />
                  <circle cx="158.1" cy="56.1" r="23.1" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c433)"><image href="/scooch/a-maya.webp" x="135.7" y="35.1" width="44.8" height="44.8" preserveAspectRatio="xMidYMid slice" filter="url(#g3d431tone)" transform="rotate(-3.0 158.1 56.1)" /></g>
                </g></g></g>
            <g data-person="matt" data-status="invited" aria-label="Matthew, invited, no answer yet."><g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d431mute)">
                  <circle cx="88.6" cy="58.8" r="21.3" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d431b3)" />
                  <circle cx="88.6" cy="56.7" r="22.1" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c434)"><image href="/scooch/a-matt.webp" x="67.2" y="36.6" width="42.8" height="42.8" preserveAspectRatio="xMidYMid slice" filter="url(#g3d431tone)" transform="rotate(2.8 88.6 56.7)" /></g>
                </g></g></g>
            <g data-person="krit" data-status="invited" aria-label="Krittika, invited, no answer yet."><g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d431mute)">
                  <circle cx="144.7" cy="94.9" r="21.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d431b3)" />
                  <circle cx="144.7" cy="92.8" r="22.2" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c435)"><image href="/scooch/a-krit.webp" x="123.2" y="72.5" width="43.0" height="43.0" preserveAspectRatio="xMidYMid slice" filter="url(#g3d431tone)" transform="rotate(2.0 144.7 92.8)" /></g>
                </g></g></g>
            <g data-person="dani" data-status="invited" aria-label="You, host, invited, no answer yet.">
              <circle cx="104.9" cy="93.5" r="22.9" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d431b3)" />
              <circle cx="104.9" cy="91.3" r="23.8" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c436)"><image href="/scooch/a-dani.webp" x="81.9" y="69.6" width="46.0" height="46.0" preserveAspectRatio="xMidYMid slice" filter="url(#g3d431tone)" transform="rotate(-4.3 104.9 91.3)" /></g>
            </g>
          </svg></div>
        <span className="cr-row" style={{gap: "8px",width: "100%"} as CSSProperties}><span className="cr-t-sub-em cr-grow">Was 5 at the table</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></span>
      </a>
      <div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Maya</b>{" noooo. next week then, i'm holding you to it"}</span>
          <span className="cr-t-cap">4 min</span>
        </span>
      </div>
      <div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Krittika</b>{" rain check! same crew"}</span>
          <span className="cr-t-cap">2 min</span>
        </span>
      </div>
    </div>
  </div>),

  MealDecided: (<div className="sc sc--plain mx pb" data-theme="light"><i className="mtk mtk--birria" aria-hidden="true" hidden />{shared.PartCrNav}{PartScScrollFridayBirriaFri}</div>),

  MealDecidedBook: (<div className="sc sc--plain mx pb" data-theme="light">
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
      {shared.PartCrCardPSAt2}
      {shared.PartCrCardDirections}
    </div>
  </div>),

  MealDecided__dark: (<div className="sc sc--plain mx pb" data-theme="dark"><i className="mtk mtk--birria" aria-hidden="true" hidden />{shared.PartCrNav}{PartScScrollFridayBirriaFri}</div>),

  MealDecided__xl: (<div className="sc sc--plain mx pl-dtxl pb" data-theme="light"><i className="mtk mtk--birria" aria-hidden="true" hidden />{shared.PartCrNav}{PartScScrollFridayBirriaFri}</div>),

  MealDone: (<div className="sc sc--plain mx pb" data-theme="light">
    <i className="mtk mtk--birria" aria-hidden="true" hidden />
    {shared.PartCrNav}
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "14px"} as CSSProperties}>
      <div className="cr-row">
        <span className="cr-col cr-grow"><span className="cr-t-title2">Friday birria</span><span className="cr-t-foot">Birria-Landia</span></span>
        <span className="cr-badge cr-badge--done">Done</span>
      </div>
      <a className="cr-banner" href="/scooch/LogVisit" data-go="LogVisit" style={{background: "var(--ink)",color: "var(--on-ink)"} as CSSProperties}>
        <span className="cr-banner__icon" style={{color: "var(--on-ink)"} as CSSProperties}><i className="ph-bold ph-list-numbers cr-ico" aria-hidden="true" /></span>
        <span className="cr-t-sub-em cr-grow">How was Birria-Landia?</span>
        <i className="ph-bold ph-caret-right cr-ico" aria-hidden="true" />
      </a>
      <div className="cr-row" style={{gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Maya</b>{" ranked it #2 of 38"}</span>
          <span className="cr-t-cap">1 h</span>
        </span>
      </div>
      <div className="sec-h">
        <b>Album</b>
        <span className="fl-meta" style={{margin: "0 auto 0 10px",fontSize: "13px",color: "var(--label-2)"} as CSSProperties}><i className="ph ph-clock cr-ico--sm" aria-hidden="true" />Open till Fri</span>
        <a href="/scooch/AlbumDrop" data-go="AlbumDrop"><i className="ph-bold ph-plus cr-ico--sm" aria-hidden="true" />{" Add"}</a>
      </div>
      <div className="mini-grid" style={{gridTemplateColumns: "repeat(3,minmax(0,1fr))"} as CSSProperties}>
        <a href="/scooch/ReportMeal" data-go="ReportMeal" aria-label="Open photo from Krittika"><div className="cr-photo " style={{aspectRatio: "4/5"} as CSSProperties}><img src="/scooch/tacos-dark.webp" alt="Crispy tacos with onion and cilantro" /></div></a>
        <div className="cr-photo " style={{aspectRatio: "4/5"} as CSSProperties}><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consomé" /></div>
        <div className="cr-photo " style={{aspectRatio: "4/5"} as CSSProperties}><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
        <div className="cr-photo " style={{aspectRatio: "4/5"} as CSSProperties}><img src="/scooch/taco-lime.webp" alt="Lime squeezed over tacos" /></div>
        <a href="/scooch/MealAlbum" data-go="MealAlbum" aria-label="See all 5 photos"><div className="cr-photo " style={{aspectRatio: "4/5"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div></a>
      </div>
      <a className="cr-row" href="/scooch/HostRecap" data-go="HostRecap" style={{gap: "10px"} as CSSProperties}>
        <span className="cr-row-item__icon"><i className="ph ph-images " aria-hidden="true" /></span>
        <span className="cr-t-sub-em cr-grow">Post recap</span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </a>
      <a className="cr-row" href="/scooch/RunItBack" data-go="RunItBack" style={{gap: "10px"} as CSSProperties}>
        <span className="cr-row-item__icon"><i className="ph ph-arrow-counter-clockwise " aria-hidden="true" /></span>
        <span className="cr-t-sub-em cr-grow">Run it back</span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </a>
    </div>
  </div>),

  MealHappening: (<div className="sc sc--plain mx pb qp-photohead" data-theme="dark">
    <i className="mtk mtk--birria" aria-hidden="true" hidden />
    {shared.PartCrNav}
    <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      {shared.PartDivNowFridayBirriaStarted2}
      <div className="cr-card" style={{padding: "14px",display: "flex",flexDirection: "column",gap: "10px"} as CSSProperties}>
        <div className="cr-row"><span className="cr-t-sub-em cr-grow">Krittika, Maya and Matthew are here</span></div>
        <div className="bn bn--md" role="img" aria-label="Krittika, Maya and Matthew are here. At the table: Krittika, Maya, Matthew, you and Priya" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 240.0 179.8" width="240.0" height="179.8" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
            <defs>
              <filter id="g3d484b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
              <filter id="g3d484b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
              <filter id="g3d484b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
              <filter id="g3d484b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
              <filter id="g3d484b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
              <filter id="g3d484b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
              <filter id="g3d484b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
              <filter id="g3d484b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
              <filter id="g3d484mute"><feColorMatrix type="saturate" values=".1" /></filter>
              <filter id="g3d484tone"><feColorMatrix type="saturate" values=".92" /></filter>
              <filter id="g3d484eaten"><feColorMatrix type="saturate" values=".88" /></filter>
              <clipPath id="g3c485"><circle cx="93.5" cy="33.9" r="15.6" /></clipPath>
              <clipPath id="g3c486"><circle cx="121.0" cy="142.8" r="14.3" /></clipPath>
              <clipPath id="g3c487"><circle cx="120.0" cy="85.5" r="39.8" /></clipPath>
              <clipPath id="g3c488"><circle cx="190.4" cy="76.8" r="18.9" /></clipPath>
              <clipPath id="g3c489"><circle cx="55.0" cy="79.0" r="18.1" /></clipPath>
              <clipPath id="g3c490"><circle cx="163.0" cy="151.2" r="18.2" /></clipPath>
              <clipPath id="g3c491"><circle cx="85.4" cy="143.3" r="19.4" /></clipPath>
            </defs>
            <g data-dish="side1">
              <circle cx="93.5" cy="35.6" r="19.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d484b2)" />
              <circle cx="93.5" cy="33.9" r="19.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              <path d="M77.9 25.9A17.7 17.7 0 0 1 109.0 25.9" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="1.0" strokeLinecap="round" />
              <g>
                <g clipPath="url(#g3c485)"><image href="/scooch/taco-lime.webp" x="68.5" y="-28.8" width="71.7" height="71.7" preserveAspectRatio="xMidYMid slice" transform="rotate(-14 93.5 33.9)" /></g>
                <circle cx="93.5" cy="33.9" r="15.6" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
              </g>
            </g>
            <g data-dish="side2">
              <circle cx="121.0" cy="144.4" r="17.4" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d484b2)" />
              <circle cx="121.0" cy="142.8" r="17.4" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              <path d="M106.8 135.5A16.2 16.2 0 0 1 135.3 135.5" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="0.9" strokeLinecap="round" />
              <g>
                <g clipPath="url(#g3c486)"><image href="/scooch/birria-dip.webp" x="88.2" y="106.5" width="60.0" height="60.0" preserveAspectRatio="xMidYMid slice" transform="rotate(18 121.0 142.8)" /></g>
                <circle cx="121.0" cy="142.8" r="14.3" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
              </g>
            </g>
            <g data-dish="main0">
              <circle cx="120.0" cy="89.9" r="48.6" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d484b5)" />
              <circle cx="120.0" cy="85.5" r="48.6" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              <path d="M80.2 65.1A45.2 45.2 0 0 1 159.8 65.1" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="2.4" strokeLinecap="round" />
              <g>
                <image href="/scooch/tacos-dark.webp" x="60.3" y="22.6" width="119.5" height="119.5" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c487)" />
                <circle cx="120.0" cy="85.5" r="39.8" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
              </g>
            </g>
            <g data-person="priya" data-status="going" aria-label="Priya, going.">
              <circle cx="150.0" cy="30.1" r="19.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d484b2)" />
              <circle cx="150.0" cy="28.2" r="20.2" fill="var(--g-ring,#f5eee2)" />
              <circle cx="150.0" cy="28.2" r="18.8" fill="var(--g-t-crema,#f2ebdf)" />
              <text x="150.0" y="32.8" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="12.8" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
            </g>
            <g data-person="maya" data-status="going" aria-label="Maya, going.">
              <circle cx="190.4" cy="78.7" r="19.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d484b2)" />
              <circle cx="190.4" cy="76.8" r="20.4" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c488)"><image href="/scooch/a-maya.webp" x="170.7" y="58.2" width="39.4" height="39.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d484tone)" transform="rotate(-3.0 190.4 76.8)" /></g>
            </g>
            <g data-person="matt" data-status="going" aria-label="Matthew, going.">
              <circle cx="55.0" cy="80.8" r="18.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d484b2)" />
              <circle cx="55.0" cy="79.0" r="19.5" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c489)"><image href="/scooch/a-matt.webp" x="36.2" y="61.3" width="37.7" height="37.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d484tone)" transform="rotate(2.8 55.0 79.0)" /></g>
            </g>
            <g data-person="krit" data-status="going" aria-label="Krittika, going.">
              <circle cx="163.0" cy="153.0" r="18.9" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d484b2)" />
              <circle cx="163.0" cy="151.2" r="19.6" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c490)"><image href="/scooch/a-krit.webp" x="144.0" y="133.3" width="37.9" height="37.9" preserveAspectRatio="xMidYMid slice" filter="url(#g3d484tone)" transform="rotate(2.0 163.0 151.2)" /></g>
            </g>
            <g data-person="dani" data-status="going" aria-label="You, host, going.">
              <circle cx="85.4" cy="145.2" r="20.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d484b3)" />
              <circle cx="85.4" cy="143.3" r="20.9" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c491)"><image href="/scooch/a-dani.webp" x="65.2" y="124.3" width="40.4" height="40.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d484tone)" transform="rotate(-4.3 85.4 143.3)" /></g>
            </g>
          </svg></div>
      </div>
      <div className="cr-row">
        <button className="cr-btn cr-grow" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}><i className="ph-fill ph-map-pin cr-ico--sm" aria-hidden="true" />I'm here</button>
        <a className="cr-btn cr-grow" href="/scooch/RunningLate" data-go="RunningLate"><i className="ph ph-clock cr-ico--sm" aria-hidden="true" />Running late</a>
      </div>
      <div className="sec-h"><b>Friday's album</b><a href="/scooch/AlbumDrop" data-go="AlbumDrop"><i className="ph ph-camera cr-ico--sm" aria-hidden="true" />{" Add"}</a></div>
      <div className="mini-grid">
        <div className="cr-photo "><img src="/scooch/tacos-dark.webp" alt="Crispy tacos with onion and cilantro" /></div>
        <div className="cr-photo "><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
        <div className="cr-photo "><img src="/scooch/taco-lime.webp" alt="Lime squeezed over tacos" /></div>
      </div>
      <a className="cr-row" href="/scooch/MealDone" data-go="MealDone" style={{gap: "10px"} as CSSProperties}>
        <span className="cr-row-item__icon"><i className="ph ph-sun-horizon " aria-hidden="true" /></span>
        <span className="cr-t-sub-em cr-grow">Rank it tomorrow</span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </a>
    </div>
  </div>),

  MealHappeningLate: (<div className="sc sc--plain mx pb qp-photohead" data-theme="dark">
    <i className="mtk mtk--birria" aria-hidden="true" hidden />
    {shared.PartCrNav}
    <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      {shared.PartDivNowFridayBirriaStarted2}
      <div className="cr-card" style={{padding: "14px",display: "flex",flexDirection: "column",gap: "10px"} as CSSProperties}>
        <div className="cr-row"><span className="cr-t-sub-em cr-grow">Matthew is 15 min out</span></div>
        <div className="bn bn--md" role="img" aria-label="Matthew is 15 min out. At the table: Krittika, Maya, Matthew, you and Priya" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 240.0 179.8" width="240.0" height="179.8" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
            <defs>
              <filter id="g3d500b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
              <filter id="g3d500b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
              <filter id="g3d500b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
              <filter id="g3d500b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
              <filter id="g3d500b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
              <filter id="g3d500b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
              <filter id="g3d500b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
              <filter id="g3d500b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
              <filter id="g3d500mute"><feColorMatrix type="saturate" values=".1" /></filter>
              <filter id="g3d500tone"><feColorMatrix type="saturate" values=".92" /></filter>
              <filter id="g3d500eaten"><feColorMatrix type="saturate" values=".88" /></filter>
              <clipPath id="g3c501"><circle cx="93.5" cy="33.9" r="15.6" /></clipPath>
              <clipPath id="g3c502"><circle cx="121.0" cy="142.8" r="14.3" /></clipPath>
              <clipPath id="g3c503"><circle cx="120.0" cy="85.5" r="39.8" /></clipPath>
              <clipPath id="g3c504"><circle cx="190.4" cy="76.8" r="18.9" /></clipPath>
              <clipPath id="g3c505"><circle cx="55.0" cy="79.0" r="16.7" /></clipPath>
              <clipPath id="g3c506"><circle cx="163.0" cy="151.2" r="18.2" /></clipPath>
              <clipPath id="g3c507"><circle cx="85.4" cy="143.3" r="19.4" /></clipPath>
            </defs>
            <g data-dish="side1">
              <circle cx="93.5" cy="35.6" r="19.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d500b2)" />
              <circle cx="93.5" cy="33.9" r="19.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              <path d="M77.9 25.9A17.7 17.7 0 0 1 109.0 25.9" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="1.0" strokeLinecap="round" />
              <g>
                <g clipPath="url(#g3c501)"><image href="/scooch/taco-lime.webp" x="68.5" y="-28.8" width="71.7" height="71.7" preserveAspectRatio="xMidYMid slice" transform="rotate(-14 93.5 33.9)" /></g>
                <circle cx="93.5" cy="33.9" r="15.6" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
              </g>
            </g>
            <g data-dish="side2">
              <circle cx="121.0" cy="144.4" r="17.4" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d500b2)" />
              <circle cx="121.0" cy="142.8" r="17.4" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              <path d="M106.8 135.5A16.2 16.2 0 0 1 135.3 135.5" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="0.9" strokeLinecap="round" />
              <g>
                <g clipPath="url(#g3c502)"><image href="/scooch/birria-dip.webp" x="88.2" y="106.5" width="60.0" height="60.0" preserveAspectRatio="xMidYMid slice" transform="rotate(18 121.0 142.8)" /></g>
                <circle cx="121.0" cy="142.8" r="14.3" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
              </g>
            </g>
            <g data-dish="main0">
              <circle cx="120.0" cy="89.9" r="48.6" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d500b5)" />
              <circle cx="120.0" cy="85.5" r="48.6" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              <path d="M80.2 65.1A45.2 45.2 0 0 1 159.8 65.1" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="2.4" strokeLinecap="round" />
              <g>
                <image href="/scooch/tacos-dark.webp" x="60.3" y="22.6" width="119.5" height="119.5" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c503)" />
                <circle cx="120.0" cy="85.5" r="39.8" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
              </g>
            </g>
            <g data-person="priya" data-status="going" aria-label="Priya, going.">
              <circle cx="150.0" cy="30.1" r="19.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d500b2)" />
              <circle cx="150.0" cy="28.2" r="20.2" fill="var(--g-ring,#f5eee2)" />
              <circle cx="150.0" cy="28.2" r="18.8" fill="var(--g-t-crema,#f2ebdf)" />
              <text x="150.0" y="32.8" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="12.8" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
            </g>
            <g data-person="maya" data-status="going" aria-label="Maya, going.">
              <circle cx="190.4" cy="78.7" r="19.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d500b2)" />
              <circle cx="190.4" cy="76.8" r="20.4" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c504)"><image href="/scooch/a-maya.webp" x="170.7" y="58.2" width="39.4" height="39.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d500tone)" transform="rotate(-3.0 190.4 76.8)" /></g>
            </g>
            <g data-person="matt" data-status="invited" aria-label="Matthew, invited, no answer yet."><g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d500mute)">
                  <circle cx="55.0" cy="80.7" r="17.3" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d500b2)" />
                  <circle cx="55.0" cy="79.0" r="17.9" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c505)"><image href="/scooch/a-matt.webp" x="37.7" y="62.7" width="34.6" height="34.6" preserveAspectRatio="xMidYMid slice" filter="url(#g3d500tone)" transform="rotate(2.8 55.0 79.0)" /></g>
                </g></g></g>
            <g data-person="krit" data-status="going" aria-label="Krittika, going.">
              <circle cx="163.0" cy="153.0" r="18.9" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d500b2)" />
              <circle cx="163.0" cy="151.2" r="19.6" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c506)"><image href="/scooch/a-krit.webp" x="144.0" y="133.3" width="37.9" height="37.9" preserveAspectRatio="xMidYMid slice" filter="url(#g3d500tone)" transform="rotate(2.0 163.0 151.2)" /></g>
            </g>
            <g data-person="dani" data-status="going" aria-label="You, host, going.">
              <circle cx="85.4" cy="145.2" r="20.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d500b3)" />
              <circle cx="85.4" cy="143.3" r="20.9" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c507)"><image href="/scooch/a-dani.webp" x="65.2" y="124.3" width="40.4" height="40.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d500tone)" transform="rotate(-4.3 85.4 143.3)" /></g>
            </g>
          </svg></div>
      </div>
      <div className="cr-row">
        <button className="cr-btn cr-grow" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}><i className="ph-fill ph-map-pin cr-ico--sm" aria-hidden="true" />I'm here</button>
        <a className="cr-btn cr-grow" href="/scooch/RunningLate" data-go="RunningLate"><i className="ph ph-clock cr-ico--sm" aria-hidden="true" />Running late</a>
      </div>
      <div className="sec-h"><b>Friday's album</b><a href="/scooch/AlbumDrop" data-go="AlbumDrop"><i className="ph ph-camera cr-ico--sm" aria-hidden="true" />{" Add"}</a></div>
      <div className="mini-grid">
        <div className="cr-photo "><img src="/scooch/tacos-dark.webp" alt="Crispy tacos with onion and cilantro" /></div>
        <div className="cr-photo "><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
        <div className="cr-photo "><img src="/scooch/taco-lime.webp" alt="Lime squeezed over tacos" /></div>
      </div>
      <a className="cr-row" href="/scooch/MealDone" data-go="MealDone" style={{gap: "10px"} as CSSProperties}>
        <span className="cr-row-item__icon"><i className="ph ph-sun-horizon " aria-hidden="true" /></span>
        <span className="cr-t-sub-em cr-grow">Rank it tomorrow</span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </a>
    </div>
  </div>),

  MealInvite: (<div className="sc sc--plain mx pb qp-photohead" data-theme="light">
    <i className="mtk mtk--dumplings" aria-hidden="true" hidden />
    {shared.PartCrNav8}
    <div className="sc__scroll" style={{paddingTop: "0",gap: "12px"} as CSSProperties}>
      {shared.PartDivInvitedSundayDumplingsSun}
      <div className="s2-sd">
        <div className="s2-tb">
          <div className="bn bn--sm" role="img" aria-label="3 going: Krittika, Sihan and Ren. Krittika saved you a seat. 2 seats left" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 210.0 104.1" width="210.0" height="104.1" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
              <defs>
                <filter id="g3d566b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d566b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d566b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d566b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d566b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d566b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d566b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d566b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d566mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d566tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d566eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c567"><circle cx="105.0" cy="41.7" r="14.0" /></clipPath>
                <clipPath id="g3c568"><circle cx="135.4" cy="41.6" r="20.0" /></clipPath>
                <clipPath id="g3c569"><circle cx="75.8" cy="44.0" r="19.4" /></clipPath>
                <clipPath id="g3c570"><circle cx="91.1" cy="71.9" r="21.5" /></clipPath>
                <clipPath id="g3c571"><circle cx="124.7" cy="69.4" r="18.7" /></clipPath>
              </defs>
              <g data-dish="empty0">
                <circle cx="105.0" cy="43.4" r="19.5" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d566b2)" />
                <circle cx="105.0" cy="41.7" r="19.5" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M89.0 33.5A18.1 18.1 0 0 1 121.0 33.5" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="1.0" strokeLinecap="round" />
                <circle cx="105.0" cy="41.7" r="14.0" fill="var(--g-well,#f4efe8)" />
                <g clipPath="url(#g3c567)"><circle cx="105.0" cy="40.2" r="14.6" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="2.2" filter="url(#g3d566b1)" /></g>
                <circle cx="105.0" cy="41.7" r="14.0" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              </g>
              <g data-person="open1" data-status="open" aria-label="Open spot">
                <circle cx="85.1" cy="25.5" r="15.8" fill="var(--g-ghostbg,#fbf8f4)" />
                <circle cx="85.1" cy="25.5" r="15.8" fill="none" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.00" strokeDasharray="3.8 3.2" strokeLinecap="round" />
                <path d="M80.7 25.5H89.5M85.1 21.1V29.9" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.30" strokeLinecap="round" />
              </g>
              <g data-person="ren" data-status="going" aria-label="Ren, going.">
                <circle cx="135.4" cy="43.6" r="20.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d566b3)" />
                <circle cx="135.4" cy="41.6" r="21.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c568)"><image href="/scooch/a-ren.webp" x="114.5" y="22.0" width="41.6" height="41.6" preserveAspectRatio="xMidYMid slice" filter="url(#g3d566tone)" transform="rotate(-1.0 135.4 41.6)" /></g>
              </g>
              <g data-person="sihan" data-status="going" aria-label="Sihan, going.">
                <circle cx="75.8" cy="45.9" r="20.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d566b3)" />
                <circle cx="75.8" cy="44.0" r="20.9" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c569)"><image href="/scooch/a-sihan.webp" x="55.6" y="24.9" width="40.4" height="40.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d566tone)" transform="rotate(-3.3 75.8 44.0)" /></g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, host, going.">
                <circle cx="91.1" cy="74.0" r="22.3" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d566b3)" />
                <circle cx="91.1" cy="71.9" r="23.1" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c570)"><image href="/scooch/a-krit.webp" x="68.8" y="50.9" width="44.6" height="44.6" preserveAspectRatio="xMidYMid slice" filter="url(#g3d566tone)" transform="rotate(-5.0 91.1 71.9)" /></g>
              </g>
              <g data-person="dani" data-status="invited" aria-label="You, invited, no answer yet.">
                <circle cx="124.7" cy="71.2" r="19.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d566b2)" />
                <circle cx="124.7" cy="69.4" r="20.1" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c571)"><image href="/scooch/a-dani.webp" x="105.2" y="51.0" width="39.0" height="39.0" preserveAspectRatio="xMidYMid slice" filter="url(#g3d566tone)" transform="rotate(-2.0 124.7 69.4)" /></g>
              </g>
            </svg></div>
          <span className="s2-sum">Krittika saved you a seat</span>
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
        <div className="cr-row"><span className="cr-t-sub-em cr-grow">In the running</span><span className="cr-t-foot">Vote after you RSVP</span></div>
        {shared.PartCrRowVanessaSKrittika}
        {shared.PartMxAllergyMxShellfishAllergy2}
      </div>
      {shared.PartCrRowShellfishAllergyEdit}
    </div>
    <div className="sc__bottom"><div className="qr-bar">
        <a className="cr-btn cr-btn--primary qr-in" href="/scooch/RSVPGoing" data-go="RSVPGoing">I'm in</a>
        <div className="qr-alt"><a href="/scooch/RSVPMaybe" data-go="RSVPMaybe">Maybe</a><a href="/scooch/RSVPCantGo" data-go="RSVPCantGo">Can't go</a></div>
      </div></div>
  </div>),

  MealInviteNew: (<div className="sc sc--plain mx gx-fadebar pb qp-photohead" data-theme="light">
    <i className="mtk mtk--dumplings" aria-hidden="true" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/OnbAllergiesInvite" data-go="OnbAllergiesInvite" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis" />
      <span className="cr-nav__group cr-glass">
        <a className="cr-icon-btn" href="/scooch/ShareSheet" data-go="ShareSheet" aria-label="Share"><i className="ph ph-export cr-ico" aria-hidden="true" /></a>
        <a className="cr-icon-btn " href="/scooch/ReportInvite" data-go="ReportInvite" aria-label="Meal options"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></a>
      </span>
    </div>
    <div className="sc__scroll" style={{paddingTop: "0",gap: "12px"} as CSSProperties}>
      {shared.PartDivInvitedSundayDumplingsSun}
      <div className="s2-sd">
        <div className="s2-tb">
          <div className="bn bn--sm" role="img" aria-label="3 going: Krittika, Sihan and Ren. Krittika saved you a seat. 2 seats left" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 210.0 104.1" width="210.0" height="104.1" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
              <defs>
                <filter id="g3d635b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d635b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d635b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d635b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d635b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d635b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d635b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d635b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d635mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d635tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d635eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c636"><circle cx="105.0" cy="41.7" r="14.0" /></clipPath>
                <clipPath id="g3c637"><circle cx="135.4" cy="41.6" r="20.0" /></clipPath>
                <clipPath id="g3c638"><circle cx="75.8" cy="44.0" r="19.4" /></clipPath>
                <clipPath id="g3c639"><circle cx="91.1" cy="71.9" r="21.5" /></clipPath>
              </defs>
              <g data-dish="empty0">
                <circle cx="105.0" cy="43.4" r="19.5" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d635b2)" />
                <circle cx="105.0" cy="41.7" r="19.5" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M89.0 33.5A18.1 18.1 0 0 1 121.0 33.5" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="1.0" strokeLinecap="round" />
                <circle cx="105.0" cy="41.7" r="14.0" fill="var(--g-well,#f4efe8)" />
                <g clipPath="url(#g3c636)"><circle cx="105.0" cy="40.2" r="14.6" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="2.2" filter="url(#g3d635b1)" /></g>
                <circle cx="105.0" cy="41.7" r="14.0" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              </g>
              <g data-person="open1" data-status="open" aria-label="Open spot">
                <circle cx="85.1" cy="25.5" r="15.8" fill="var(--g-ghostbg,#fbf8f4)" />
                <circle cx="85.1" cy="25.5" r="15.8" fill="none" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.00" strokeDasharray="3.8 3.2" strokeLinecap="round" />
                <path d="M80.7 25.5H89.5M85.1 21.1V29.9" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.30" strokeLinecap="round" />
              </g>
              <g data-person="ren" data-status="going" aria-label="Ren, going.">
                <circle cx="135.4" cy="43.6" r="20.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d635b3)" />
                <circle cx="135.4" cy="41.6" r="21.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c637)"><image href="/scooch/a-ren.webp" x="114.5" y="22.0" width="41.6" height="41.6" preserveAspectRatio="xMidYMid slice" filter="url(#g3d635tone)" transform="rotate(-1.0 135.4 41.6)" /></g>
              </g>
              <g data-person="sihan" data-status="going" aria-label="Sihan, going.">
                <circle cx="75.8" cy="45.9" r="20.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d635b3)" />
                <circle cx="75.8" cy="44.0" r="20.9" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c638)"><image href="/scooch/a-sihan.webp" x="55.6" y="24.9" width="40.4" height="40.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d635tone)" transform="rotate(-3.3 75.8 44.0)" /></g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, host, going.">
                <circle cx="91.1" cy="74.0" r="22.3" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d635b3)" />
                <circle cx="91.1" cy="71.9" r="23.1" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c639)"><image href="/scooch/a-krit.webp" x="68.8" y="50.9" width="44.6" height="44.6" preserveAspectRatio="xMidYMid slice" filter="url(#g3d635tone)" transform="rotate(-5.0 91.1 71.9)" /></g>
              </g>
              <g data-person="SO" data-status="invited" aria-label="You, invited, no answer yet.">
                <circle cx="120.9" cy="72.8" r="19.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d635b2)" />
                <circle cx="120.9" cy="70.9" r="20.2" fill="var(--g-ring,#f5eee2)" />
                <circle cx="120.9" cy="70.9" r="18.8" fill="var(--g-t-agave,#dce7ea)" />
                <text x="120.9" y="75.5" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="12.8" fill="var(--g-ti-agave,#3f626c)" letterSpacing="0.3">SO</text>
              </g>
            </svg></div>
          <span className="s2-sum">Krittika saved you a seat</span>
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
        <div className="cr-row"><span className="cr-t-sub-em cr-grow">In the running</span><span className="cr-t-foot">Vote after you RSVP</span></div>
        {shared.PartCrRowVanessaSKrittika}
      </div>
    </div>
    <div className="sc__bottom"><div className="qr-bar">
        <a className="cr-btn cr-btn--primary qr-in" href="/scooch/RSVPNoteNew" data-go="RSVPNoteNew">I'm in</a>
        <div className="qr-alt"><a href="/scooch/RSVPMaybe" data-go="RSVPMaybe">Maybe</a><a href="/scooch/RSVPCantGo" data-go="RSVPCantGo">Can't go</a></div>
      </div></div>
  </div>),

  MealMoved: (<div className="sc sc--plain mx pb qp-photohead" data-theme="light">
    <i className="mtk mtk--tacos" aria-hidden="true" hidden />
    {shared.PartCrNav9}
    <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      {shared.PartDivMovedThursdayTacosThu}
      {shared.PartCrBannerCrMovedTo}
      {shared.PartCrCardPlace2}
      {shared.PartMxAllergyShellfishAllergy2}
      {shared.PartCrCardPlace3}
      <a className="f2-benchrow" href="/scooch/Guests" data-go="Guests">
        <div className="bn bn--compact f5-compact" role="img" aria-label="3 going: Krittika, Ren and you. Moved from Tacombi to Taqueria Ramírez" data-t3="compact"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 54.0 24.0" width="65.2" height="29.0" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
            <defs>
              <filter id="g3d377b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
              <filter id="g3d377b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
              <filter id="g3d377b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
              <filter id="g3d377b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
              <filter id="g3d377b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
              <filter id="g3d377b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
              <filter id="g3d377b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
              <filter id="g3d377b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
              <filter id="g3d377mute"><feColorMatrix type="saturate" values=".1" /></filter>
              <filter id="g3d377tone"><feColorMatrix type="saturate" values=".92" /></filter>
              <filter id="g3d377eaten"><feColorMatrix type="saturate" values=".88" /></filter>
              <clipPath id="g3c378"><circle cx="41.5" cy="12.0" r="10.0" /></clipPath>
              <clipPath id="g3c379"><circle cx="26.5" cy="12.0" r="10.0" /></clipPath>
              <clipPath id="g3c380"><circle cx="11.5" cy="12.0" r="10.0" /></clipPath>
            </defs>
            <circle cx="41.5" cy="12" r="11.5" fill="var(--g-ring,#f5eee2)" />
            <g clipPath="url(#g3c378)"><image href="/scooch/a-ren.webp" x="31.1" y="2.2" width="20.8" height="20.8" preserveAspectRatio="xMidYMid slice" filter="url(#g3d377tone)" /></g>
            <circle cx="26.5" cy="12" r="11.5" fill="var(--g-ring,#f5eee2)" />
            <g clipPath="url(#g3c379)"><image href="/scooch/a-dani.webp" x="16.1" y="2.2" width="20.8" height="20.8" preserveAspectRatio="xMidYMid slice" filter="url(#g3d377tone)" /></g>
            <circle cx="11.5" cy="12" r="11.5" fill="var(--g-ring,#f5eee2)" />
            <g clipPath="url(#g3c380)"><image href="/scooch/a-krit.webp" x="1.1" y="2.2" width="20.8" height="20.8" preserveAspectRatio="xMidYMid slice" filter="url(#g3d377tone)" /></g>
          </svg></div>
        <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="cr-t-sub-em">3 going</span></span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </a>
      <div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Krittika</b>{" change of plans, ramírez it is. same time"}</span>
          <span className="cr-t-cap">1 h</span>
        </span>
      </div>
    </div>
  </div>),

  MealMuted: (<div className="sc sc--plain mx pb" data-theme="light">
    <i className="mtk mtk--birria" aria-hidden="true" hidden />
    {shared.PartCrNav}
    {PartScScrollFridayBirriaFri}
    <div className="cr-toast cr-glass" role="status" style={{position: "absolute",left: "16px",right: "16px",bottom: "120px",zIndex: "40",display: "flex",alignItems: "center",gap: "10px",padding: "12px 16px",borderRadius: "22px"} as CSSProperties}>
      <i className="ph-fill ph-bell-slash cr-ico" aria-hidden="true" />
      <span className="cr-t-sub-em">Friday birria is muted</span>
      <a href="/scooch/MealDecided" data-go="MealDecided">Undo</a>
    </div>
  </div>),

  MealRescheduled: (<div className="sc sc--plain mx pb qp-photohead" data-theme="light">
    <i className="mtk mtk--birria" aria-hidden="true" hidden />
    {shared.PartCrNav}
    <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      <div style={{position: "relative",height: "260px",margin: "0 -16px",flex: "none"} as CSSProperties}>
        <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
        <div className="cr-scrim cr-scrim--top" style={{zIndex: "2"} as CSSProperties} />
        <div className="cr-photo__over" style={{left: "16px",right: "16px",bottom: "16px",display: "flex",flexDirection: "column",alignItems: "flex-start",gap: "6px"} as CSSProperties}>
          <span className="cr-badge cr-badge--over">New time</span>
          <span className="cr-wordmark" style={{fontSize: "34px"} as CSSProperties}>Friday birria</span>
          <span style={{fontSize: "15px",fontWeight: "600"} as CSSProperties}>Now Sat Dec 13, 7 PM</span>
          <span style={{fontSize: "13px",opacity: ".92"} as CSSProperties}>Near Washington Sq</span>
        </div>
      </div>
      <div className="cr-banner cr-banner--stack">
        <span className="cr-banner__icon"><i className="ph-bold ph-calendar-blank cr-ico" aria-hidden="true" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub-em">RSVPs and votes reset</span>
          <div className="cr-banner__actions"><a className="cr-btn cr-btn--sm" href="/scooch/EditMeal" data-go="EditMeal">Edit</a></div>
        </span>
      </div>
      <a className="f2-benchrow" href="/scooch/Guests" data-go="Guests">
        <div className="bn bn--compact f5-compact" role="img" aria-label="You at the table. Krittika, Matthew, Maya, Jonah and Priya haven't answered the new time" data-t3="compact"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 24.0 24.0" width="29.0" height="29.0" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
            <defs>
              <filter id="g3d393b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
              <filter id="g3d393b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
              <filter id="g3d393b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
              <filter id="g3d393b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
              <filter id="g3d393b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
              <filter id="g3d393b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
              <filter id="g3d393b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
              <filter id="g3d393b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
              <filter id="g3d393mute"><feColorMatrix type="saturate" values=".1" /></filter>
              <filter id="g3d393tone"><feColorMatrix type="saturate" values=".92" /></filter>
              <filter id="g3d393eaten"><feColorMatrix type="saturate" values=".88" /></filter>
              <clipPath id="g3c394"><circle cx="11.5" cy="12.0" r="10.0" /></clipPath>
            </defs>
            <circle cx="11.5" cy="12" r="11.5" fill="var(--g-ring,#f5eee2)" />
            <g clipPath="url(#g3c394)"><image href="/scooch/a-dani.webp" x="1.1" y="2.2" width="20.8" height="20.8" preserveAspectRatio="xMidYMid slice" filter="url(#g3d393tone)" /></g>
          </svg></div>
        <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="cr-t-sub-em">Waiting on 5</span></span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </a>
      <div className="cr-card" style={{padding: "12px",display: "flex",flexDirection: "column",gap: "10px"} as CSSProperties}>
        <span className="cr-t-foot">Vote closes Sat 5 PM</span>
        <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
          <span className="cr-col" style={{flex: "1",gap: "4px",minWidth: "0"} as CSSProperties}>
            <div className="cr-photo " style={{aspectRatio: "4/3",borderRadius: "12px"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
            <span className="cr-t-cap2 cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}>Birria-Landia</span>
          </span>
          <span className="cr-col" style={{flex: "1",gap: "4px",minWidth: "0"} as CSSProperties}>
            <div className="cr-photo " style={{aspectRatio: "4/3",borderRadius: "12px"} as CSSProperties}><img src="/scooch/r-diana.webp" alt="Taqueria Diana storefront on 2nd Ave" /></div>
            <span className="cr-t-cap2 cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}>Taqueria Diana</span>
          </span>
          <span className="cr-col" style={{flex: "1",gap: "4px",minWidth: "0"} as CSSProperties}>
            <div className="cr-photo " style={{aspectRatio: "4/3",borderRadius: "12px"} as CSSProperties}><img src="/scooch/r-joes.webp" alt="A cheese slice at Joe's Pizza" /></div>
            <span className="cr-t-cap2 cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}>Joe's Pizza</span>
          </span>
        </div>
      </div>
      <div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Matthew</b>{" sat works better tbh"}</span>
          <span className="cr-t-cap">5 min</span>
        </span>
      </div>
    </div>
    <div className="sc__bottom f2-bottom"><a className="cr-btn cr-btn--primary cr-btn--lg" href="/scooch/HostVote" data-go="HostVote">See the new picks</a></div>
  </div>),

  MealVote: (<div className="sc mx pb" data-theme="light">{shared.PartCrNav}{shared.PartScScrollPickPlaceHow}{shared.PartScBottomPSWaitingOn}</div>),

  MealWaitlist: (<div className="sc sc--plain mx gx-fadebar pb qp-photohead" data-theme="light">
    <i className="mtk mtk--sushi" aria-hidden="true" hidden />
    {shared.PartCrNav10}
    <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      {shared.PartDivFullSushiSaturdaySat}
      <div className="s2-sd">
        <div className="s2-tb">
          <div className="bn bn--md" role="img" aria-label="6 at the table, full. You're next for a seat" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 240.0 189.7" width="240.0" height="189.7" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
              <defs>
                <filter id="g3d745b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d745b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d745b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d745b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d745b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d745b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d745b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d745b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d745mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d745tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d745eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c746"><circle cx="120.0" cy="87.2" r="43.3" /></clipPath>
                <clipPath id="g3c747"><circle cx="155.9" cy="27.1" r="17.7" /></clipPath>
                <clipPath id="g3c748"><circle cx="100.9" cy="30.7" r="16.6" /></clipPath>
                <clipPath id="g3c749"><circle cx="189.7" cy="69.5" r="19.1" /></clipPath>
                <clipPath id="g3c750"><circle cx="79.5" cy="145.2" r="20.6" /></clipPath>
                <clipPath id="g3c751"><circle cx="164.4" cy="146.2" r="19.8" /></clipPath>
                <clipPath id="g3c752"><circle cx="119.5" cy="158.7" r="20.5" /></clipPath>
                <clipPath id="g3c753"><circle cx="197.5" cy="128.1" r="13.2" /></clipPath>
              </defs>
              <g data-dish="main0">
                <circle cx="120.0" cy="92.0" r="52.8" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d745b6)" />
                <circle cx="120.0" cy="87.2" r="52.8" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M76.7 65.0A49.1 49.1 0 0 1 163.3 65.0" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="2.6" strokeLinecap="round" />
                <g>
                  <image href="/scooch/r-kazunori.webp" x="63.7" y="30.9" width="112.6" height="112.6" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c746)" />
                  <circle cx="120.0" cy="87.2" r="43.3" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                </g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                <circle cx="155.9" cy="28.9" r="18.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d745b2)" />
                <circle cx="155.9" cy="27.1" r="19.0" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c747)"><image href="/scooch/a-krit.webp" x="137.5" y="9.8" width="36.9" height="36.9" preserveAspectRatio="xMidYMid slice" filter="url(#g3d745tone)" transform="rotate(-4.8 155.9 27.1)" /></g>
              </g>
              <g data-person="maya" data-status="going" aria-label="Maya, going.">
                <circle cx="100.9" cy="32.4" r="17.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d745b2)" />
                <circle cx="100.9" cy="30.7" r="17.8" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c748)"><image href="/scooch/a-maya.webp" x="83.6" y="14.5" width="34.5" height="34.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d745tone)" transform="rotate(-3.0 100.9 30.7)" /></g>
              </g>
              <g data-person="jonah" data-status="going" aria-label="Jonah, going.">
                <circle cx="189.7" cy="71.4" r="19.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d745b2)" />
                <circle cx="189.7" cy="69.5" r="20.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c749)"><image href="/scooch/a-jonah.webp" x="169.9" y="50.8" width="39.7" height="39.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d745tone)" transform="rotate(3.4 189.7 69.5)" /></g>
              </g>
              <g data-person="matt" data-status="going" aria-label="Matthew, host, going.">
                <circle cx="79.5" cy="147.2" r="21.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d745b3)" />
                <circle cx="79.5" cy="145.2" r="22.2" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c750)"><image href="/scooch/a-matt.webp" x="58.0" y="124.9" width="42.9" height="42.9" preserveAspectRatio="xMidYMid slice" filter="url(#g3d745tone)" transform="rotate(0.1 79.5 145.2)" /></g>
              </g>
              <g data-person="sihan" data-status="going" aria-label="Sihan, going.">
                <circle cx="164.4" cy="148.1" r="20.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d745b3)" />
                <circle cx="164.4" cy="146.2" r="21.3" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c751)"><image href="/scooch/a-sihan.webp" x="143.8" y="126.8" width="41.2" height="41.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d745tone)" transform="rotate(-4.5 164.4 146.2)" /></g>
              </g>
              <g data-person="ren" data-status="going" aria-label="Ren, going.">
                <circle cx="119.5" cy="160.8" r="21.3" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d745b3)" />
                <circle cx="119.5" cy="158.7" r="22.1" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c752)"><image href="/scooch/a-ren.webp" x="98.1" y="138.6" width="42.7" height="42.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d745tone)" transform="rotate(4.4 119.5 158.7)" /></g>
              </g>
              <g data-person="dani" data-status="waitlist" aria-label="You, on the waitlist."><g opacity="0.85">
                  <circle cx="197.5" cy="129.5" r="13.7" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d745b2)" />
                  <circle cx="197.5" cy="128.1" r="14.2" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c753)"><image href="/scooch/a-dani.webp" x="183.8" y="115.2" width="27.4" height="27.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d745tone)" transform="rotate(0.8 197.5 128.1)" /></g>
                </g></g>
            </svg></div>
          <span className="s2-sum">You're next for a seat</span>
          <span className="s2-sub">Matthew's table is full</span>
        </div>
        <span className="s2-send">
          <input className="cr-field__input" placeholder="Leave Matthew a note" aria-label="Leave Matthew a note" />
          <button className="cr-btn cr-press" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Send</button>
        </span>
      </div>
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
    <div className="sc__bottom f2-bottom"><button className="cr-btn cr-btn--lg">Leave waitlist</button></div>
  </div>),

  MealWrapping: (<div className="sc sc--plain mx pb qp-photohead" data-theme="dark">
    <i className="mtk mtk--birria" aria-hidden="true" hidden />
    {shared.PartCrNav}
    <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      {PartDivNowFridayBirriaStarted}
      {PartCrCardPSAt}
      <div className="sec-h"><b>Friday's album</b><a href="/scooch/MealAlbum" data-go="MealAlbum">See all</a></div>
      {PartFlStrip}
      <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/AlbumDrop" data-go="AlbumDrop"><i className="ph-bold ph-plus cr-ico--sm" aria-hidden="true" />Add photos</a>
      <a className="cr-row" href="/scooch/MealDone" data-go="MealDone" style={{gap: "10px"} as CSSProperties}>
        <span className="cr-row-item__icon"><i className="ph ph-sun-horizon " aria-hidden="true" /></span>
        <span className="cr-t-sub-em cr-grow">Rank it tomorrow</span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </a>
    </div>
  </div>),

  Meals: (<div className="sc mx pb" data-theme="light">{PartScScrollMealsNeeds2}<div className="sc__fade" />{shared.PartScBottomFridayBirriaVote}</div>),

  MealsContextMenu: (<div className="sc mx pb" data-theme="light">
    {shared.PartScScrollMealsNeeds}
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote}
    <div className="sc__dim ctx-dim" />
    <div className="ctx" role="dialog" aria-label="Thursday tacos preview" style={{top: "180px"} as CSSProperties}>
      <div className="gb-ctxcard">{shared.PartCrCardCrThursdayTacos}</div>
      <div className="cr-menu cr-glass" role="menu" style={{boxShadow: "var(--shadow-float)",width: "250px"} as CSSProperties}>
        <a role="menuitem" href="/scooch/Directions" data-go="Directions" className="" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}>
          <span className="cr-grow" style={{paddingLeft: "0"} as CSSProperties}>Directions</span>
          <i className="ph ph-navigation-arrow cr-ico" aria-hidden="true" />
        </a>
        <a role="menuitem" href="#" className="" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}>
          <span className="cr-grow" style={{paddingLeft: "0"} as CSSProperties}>Add to calendar</span>
          <i className="ph ph-calendar-plus cr-ico" aria-hidden="true" />
        </a>
        <a role="menuitem" href="/scooch/ShareSheet" data-go="ShareSheet" className="" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}><span className="cr-grow" style={{paddingLeft: "0"} as CSSProperties}>Share</span><i className="ph ph-export cr-ico" aria-hidden="true" /></a>
        <hr />
        <a role="menuitem" href="/scooch/MealsMuted" data-go="MealsMuted" className="" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}>
          <span className="cr-grow" style={{paddingLeft: "0"} as CSSProperties}>Mute this meal</span>
          <i className="ph ph-bell-slash cr-ico" aria-hidden="true" />
        </a>
      </div>
    </div>
  </div>),

  MealsDraft: (<div className="sc mx pb" data-theme="light">
    <div className="sc__scroll" style={{gap: "10px",paddingBottom: "190px"} as CSSProperties}>
      <div className="sc__top">
        <h1 className="cr-t-large" style={{margin: "0"} as CSSProperties}>Meals</h1>
        <span className="cr-row" style={{gap: "8px"} as CSSProperties}>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Activity" data-go="Activity" aria-label="Activity"><i className="ph ph-bell cr-ico" aria-hidden="true" /></a>
          <a className="ct-plan qp-plus" href="/scooch/Plan" data-go="Plan" aria-label="Plan a meal"><i className="ph-bold ph-plus" aria-hidden="true" /></a>
        </span>
      </div>
      <div className="sec-h"><b>Draft</b></div>
      <a className="cr-card gb-draft" href="/scooch/WhereVote" data-go="WhereVote" aria-label="Friday dinner, draft. Resume">
        <span className="gb-draft__table"><div className="bn bn--xs" role="img" aria-label="5 going, voting on 3 places: you, Krittika, Matthew, Maya and Priya. You are hosting. 1 spot open." data-t3="mini"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 150.0 115.0" width="150.0" height="115.0" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
              <defs>
                <filter id="g3d164b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d164b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d164b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d164b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d164b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d164b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d164b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d164b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d164mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d164tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d164eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c165"><circle cx="59.5" cy="48.0" r="13.5" /></clipPath>
                <clipPath id="g3c166"><circle cx="91.5" cy="50.0" r="13.5" /></clipPath>
                <clipPath id="g3c167"><circle cx="75.7" cy="70.4" r="13.5" /></clipPath>
                <clipPath id="g3c168"><circle cx="119.0" cy="49.1" r="11.8" /></clipPath>
                <clipPath id="g3c169"><circle cx="34.4" cy="50.5" r="11.3" /></clipPath>
                <clipPath id="g3c170"><circle cx="101.9" cy="95.6" r="11.4" /></clipPath>
                <clipPath id="g3c171"><circle cx="53.4" cy="90.7" r="12.1" /></clipPath>
              </defs>
              <g data-dish="pick0">
                <circle cx="59.5" cy="49.5" r="16.5" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d164b2)" />
                <circle cx="59.5" cy="48.0" r="16.5" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M46.0 41.1A15.3 15.3 0 0 1 73.0 41.1" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="0.8" strokeLinecap="round" />
                <g>
                  <image href="/scooch/birria-dip.webp" x="39.2" y="28.8" width="40.6" height="40.6" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c165)" />
                  <circle cx="59.5" cy="48.0" r="13.5" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                </g>
              </g>
              <g data-dish="pick1">
                <circle cx="91.5" cy="51.4" r="16.5" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d164b2)" />
                <circle cx="91.5" cy="50.0" r="16.5" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M78.0 43.0A15.3 15.3 0 0 1 105.0 43.0" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="0.8" strokeLinecap="round" />
                <g>
                  <image href="/scooch/r-kati.webp" x="73.2" y="31.7" width="36.5" height="36.5" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c166)" />
                  <circle cx="91.5" cy="50.0" r="13.5" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                </g>
              </g>
              <g data-dish="pick2">
                <circle cx="75.7" cy="71.9" r="16.5" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d164b2)" />
                <circle cx="75.7" cy="70.4" r="16.5" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M62.1 63.5A15.3 15.3 0 0 1 89.2 63.5" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="0.8" strokeLinecap="round" />
                <g>
                  <image href="/scooch/r-prince.webp" x="58.1" y="52.8" width="35.2" height="35.2" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c167)" />
                  <circle cx="75.7" cy="70.4" r="13.5" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                </g>
              </g>
              <g data-person="priya" data-status="going" aria-label="Priya, going.">
                <circle cx="93.7" cy="19.9" r="12.3" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d164b2)" />
                <circle cx="93.7" cy="18.8" r="12.8" fill="var(--g-ring,#f5eee2)" />
                <circle cx="93.7" cy="18.8" r="11.8" fill="var(--g-t-crema,#f2ebdf)" />
                <text x="93.7" y="21.6" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="8.0" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.2">PS</text>
              </g>
              <g data-person="open1" data-status="open" aria-label="Open spot">
                <circle cx="39.9" cy="28.3" r="9.4" fill="var(--g-ghostbg,#fbf8f4)" />
                <circle cx="39.9" cy="28.3" r="9.4" fill="none" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.00" strokeDasharray="2.3 1.9" strokeLinecap="round" />
                <path d="M37.3 28.3H42.6M39.9 25.7V30.9" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.30" strokeLinecap="round" />
              </g>
              <g data-person="maya" data-status="going" aria-label="Maya, going.">
                <circle cx="119.0" cy="50.3" r="12.3" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d164b2)" />
                <circle cx="119.0" cy="49.1" r="12.8" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c168)"><image href="/scooch/a-maya.webp" x="106.7" y="37.5" width="24.6" height="24.6" preserveAspectRatio="xMidYMid slice" filter="url(#g3d164tone)" transform="rotate(-3.0 119.0 49.1)" /></g>
              </g>
              <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                <circle cx="34.4" cy="51.7" r="11.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d164b1)" />
                <circle cx="34.4" cy="50.5" r="12.3" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c169)"><image href="/scooch/a-matt.webp" x="22.6" y="39.4" width="23.5" height="23.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d164tone)" transform="rotate(2.8 34.4 50.5)" /></g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                <circle cx="101.9" cy="96.8" r="11.9" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d164b1)" />
                <circle cx="101.9" cy="95.6" r="12.4" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c170)"><image href="/scooch/a-krit.webp" x="90.0" y="84.5" width="23.7" height="23.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d164tone)" transform="rotate(2.0 101.9 95.6)" /></g>
              </g>
              <g data-person="dani" data-status="going" aria-label="You, host, going.">
                <circle cx="53.4" cy="91.9" r="12.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d164b2)" />
                <circle cx="53.4" cy="90.7" r="13.1" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c171)"><image href="/scooch/a-dani.webp" x="40.8" y="78.8" width="25.3" height="25.3" preserveAspectRatio="xMidYMid slice" filter="url(#g3d164tone)" transform="rotate(-4.3 53.4 90.7)" /></g>
              </g>
            </svg></div></span>
        <span className="cr-col cr-grow" style={{minWidth: "0",gap: "2px"} as CSSProperties}><span className="cr-t-sub-em qp-draft__t">Friday dinner</span><span className="cr-t-foot">Not sent</span></span>
        <button className="cr-btn cr-btn--sm" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Resume</button>
      </a>
      <div className="sec-h"><b>Needs you</b></div>
      {shared.PartCrCardCrSundayDumplings}
      <div className="sec-h"><b>Coming up</b></div>
      {shared.PartCrCardCrThursdayTacos}
      {shared.PartCrCardCrFridayBirria}
      <div className="sec-h"><b>Past</b></div>
      {shared.PartCrCardPlace}
    </div>
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote}
  </div>),

  MealsEmpty: (<div className="sc mx pb" data-theme="light">
    <div className="sc__scroll">
      <div className="sc__top">
        <h1 className="cr-t-large" style={{margin: "0"} as CSSProperties}>Meals</h1>
        <span className="cr-row" style={{gap: "8px"} as CSSProperties}><a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Activity" data-go="Activity" aria-label="Activity"><i className="ph ph-bell cr-ico" aria-hidden="true" /></a></span>
      </div>
      <div className="empty f2-empty">
        <div className="bn " role="img" aria-label="You alone at the table, an empty plate, two open seats" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 312.0 110.8" width="312.0" height="110.8" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
            <defs>
              <filter id="g3d372b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
              <filter id="g3d372b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
              <filter id="g3d372b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
              <filter id="g3d372b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
              <filter id="g3d372b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
              <filter id="g3d372b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
              <filter id="g3d372b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
              <filter id="g3d372b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
              <filter id="g3d372mute"><feColorMatrix type="saturate" values=".1" /></filter>
              <filter id="g3d372tone"><feColorMatrix type="saturate" values=".92" /></filter>
              <filter id="g3d372eaten"><feColorMatrix type="saturate" values=".88" /></filter>
              <clipPath id="g3c373"><circle cx="137.1" cy="66.4" r="30.4" /></clipPath>
            </defs>
            <g data-person="open1" data-status="open" aria-label="Open spot">
              <circle cx="122.1" cy="38.8" r="25.8" fill="var(--g-ghostbg,#fbf8f4)" />
              <circle cx="122.1" cy="38.8" r="25.8" fill="none" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.55" strokeDasharray="6.2 5.2" strokeLinecap="round" />
              <path d="M114.9 38.8H129.3M122.1 31.5V46.0" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.93" strokeLinecap="round" />
            </g>
            <g data-person="dani" data-status="going" aria-label="You, host, going.">
              <circle cx="137.1" cy="69.5" r="31.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d372b4)" />
              <circle cx="137.1" cy="66.4" r="32.4" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c373)"><image href="/scooch/a-dani.webp" x="105.5" y="36.6" width="63.2" height="63.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d372tone)" transform="rotate(3.4 137.1 66.4)" /></g>
            </g>
          </svg></div>
        <span className="cr-t-title3">Your table's wide open</span>
        <a className="cr-btn cr-press cr-btn--primary" href="/scooch/Plan" data-go="Plan"><i className="ph-bold ph-plus cr-ico--sm" aria-hidden="true" />Plan a meal</a>
      </div>
      <div className="sec-h"><b>Ideas for this week</b></div>
      <a className="cr-card" href="/scooch/OneFriend" data-go="OneFriend" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "center"} as CSSProperties}>
        <div className="cr-photo " style={{width: "64px",height: "64px",aspectRatio: "1",borderRadius: "14px",flex: "none"} as CSSProperties}><img src="/scooch/r-kati.webp" alt="Chicken kati roll" /></div>
        <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="cr-t-sub-em cr-ellipsis">Kati Roll Company with Maya</span><span className="cr-t-foot">Maya saved it</span></span>
        <span className="cr-pile">
          <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
          <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
        </span>
      </a>
      <a className="cr-card" href="/scooch/Plan" data-go="Plan" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "center"} as CSSProperties}>
        <div className="cr-photo " style={{width: "64px",height: "64px",aspectRatio: "1",borderRadius: "14px",flex: "none"} as CSSProperties}><img src="/scooch/r-diana.webp" alt="Taqueria Diana storefront on 2nd Ave" /></div>
        <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="cr-t-sub-em cr-ellipsis">Tacos with Krittika</span><span className="cr-t-foot cr-ellipsis">Krittika ranks it top 5</span></span>
        <span className="cr-pile">
          <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
          <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-sihan.webp" alt="" /></span>
        </span>
      </a>
      <a className="cr-card" href="/scooch/FindFriends" data-go="FindFriends" style={{display: "flex",gap: "12px",padding: "12px",alignItems: "center"} as CSSProperties}>
        <span className="cr-row-item__icon"><i className="ph ph-user-plus " aria-hidden="true" /></span>
        <span className="cr-col cr-grow"><span className="cr-t-sub-em">Find friends to eat with</span><span className="cr-t-foot">3 of your contacts are on scooch</span></span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </a>
    </div>
    <div className="sc__fade" />
    {shared.PartScBottomFeedMealsListsYouSearch}
  </div>),

  MealsMuted: (<div className="sc mx pb" data-theme="light">
    {PartScScrollMealsNeeds2}
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote}
    <div className="cr-toast cr-glass" role="status" style={{position: "absolute",left: "16px",right: "16px",bottom: "120px",zIndex: "40",display: "flex",alignItems: "center",gap: "10px",padding: "12px 16px",borderRadius: "22px"} as CSSProperties}>
      <i className="ph-fill ph-bell-slash cr-ico" aria-hidden="true" />
      <span className="cr-t-sub-em">Thursday tacos is muted</span>
      <a href="/scooch/Meals" data-go="Meals">Undo</a>
    </div>
  </div>),

  MealsNew: (<div className="sc mx pb" data-theme="light">
    <div className="sc__scroll" style={{gap: "10px",paddingBottom: "190px"} as CSSProperties}>
      <div className="sc__top">
        <h1 className="cr-t-large" style={{margin: "0"} as CSSProperties}>Meals</h1>
        <span className="cr-row" style={{gap: "8px"} as CSSProperties}>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Activity" data-go="Activity" aria-label="Activity"><i className="ph ph-bell cr-ico" aria-hidden="true" /></a>
          <a className="ct-plan qp-plus" href="/scooch/Plan" data-go="Plan" aria-label="Plan a meal"><i className="ph-bold ph-plus" aria-hidden="true" /></a>
        </span>
      </div>
      <div className="sec-h"><b>Coming up</b></div>
      <article className="cr-card cr-meal cr-press mxc" aria-label="Sunday dumplings, Sun 1 PM">
        <a className="mxc__cover" href="/scooch/RSVPNoteNew" data-go="RSVPNoteNew">
          <div className="cr-photo cr-meal__cover"><img src="/scooch/dumplings.webp" alt="Hands folding dumplings" /></div>
          <div className="cr-scrim" style={{zIndex: "2"} as CSSProperties} />
          <div className="cr-meal__badges"><span className="cr-badge cr-badge--over">Krittika is hosting</span></div>
          <div className="mxc__over"><span className="cr-wordmark" style={{fontSize: "26px"} as CSSProperties}>Sunday dumplings</span><span className="mxc__when">Sun 1 PM</span></div>
        </a>
        <div className="cr-meal__foot mxc__foot">
          <span className="cr-pile">
            <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
            <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-sihan.webp" alt="" /></span>
            <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
          </span>
          <span className="cr-t-foot cr-grow cr-ellipsis">You're going</span>
        </div>
      </article>
      <a className="cr-card" href="/scooch/FindFriends" data-go="FindFriends" style={{display: "flex",gap: "12px",padding: "12px",alignItems: "center"} as CSSProperties}>
        <span className="cr-row-item__icon"><i className="ph ph-user-plus " aria-hidden="true" /></span>
        <span className="cr-col cr-grow"><span className="cr-t-sub-em">Find friends to eat with</span><span className="cr-t-foot">3 of your contacts are on scooch</span></span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </a>
    </div>
    <div className="sc__fade" />
    <div className="sc__bottom"><div className="cr-tabbar-wrap"><nav className="cr-tabbar cr-glass pl-tabbar" style={{"--n":"5","--sel":"1"} as CSSProperties} aria-label="Tabs">
          <span className="cr-tabbar__lens" />
          <a className="cr-tab" href="/scooch/FeedEmpty" data-go="FeedEmpty" aria-selected="false"><i className="ph ph-house cr-ico" aria-hidden="true" /><span>Feed</span></a>
          <a className="cr-tab" href="/scooch/MealsNew" data-go="MealsNew" aria-selected="true" aria-current="page"><i className="ph-fill ph-fork-knife cr-ico" aria-hidden="true" /><span>Meals</span></a>
          <a className="cr-tab" href="/scooch/ListsEmpty" data-go="ListsEmpty" aria-selected="false"><i className="ph ph-list-numbers cr-ico" aria-hidden="true" /><span>Lists</span></a>
          <a className="cr-tab" href="/scooch/Profile" data-go="Profile" aria-selected="false"><i className="ph ph-user-circle cr-ico" aria-hidden="true" /><span>You</span></a>
          <a className="cr-tab cr-tab--search" href="/scooch/Search" data-go="Search" aria-selected="false"><i className="ph ph-magnifying-glass cr-ico" aria-hidden="true" /><span>Search</span></a>
        </nav></div></div>
  </div>),

  MealsPastMenu: (<div className="sc mx pb" data-theme="light">
    <div className="sc__scroll" style={{gap: "10px",paddingBottom: "190px",top: "-560px"} as CSSProperties}>
      <div className="sc__top">
        <h1 className="cr-t-large" style={{margin: "0"} as CSSProperties}>Meals</h1>
        <span className="cr-row" style={{gap: "8px"} as CSSProperties}>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Activity" data-go="Activity" aria-label="Activity"><i className="ph ph-bell cr-ico" aria-hidden="true" /></a>
          <a className="ct-plan qp-plus" href="/scooch/Plan" data-go="Plan" aria-label="Plan a meal"><i className="ph-bold ph-plus" aria-hidden="true" /></a>
        </span>
      </div>
      <div className="sec-h"><b>Needs you</b></div>
      {shared.PartCrCardCrSundayDumplings}
      <div className="sec-h"><b>Coming up</b></div>
      {shared.PartCrCardCrThursdayTacos}
      {shared.PartCrCardCrFridayBirria}
      <div className="sec-h"><b>Past</b></div>
      {shared.PartCrCardPlace}
    </div>
    <div className="mxc-topedge" />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <span style={{width: "44px"} as CSSProperties} />
      <span className="cr-nav__title cr-ellipsis">Meals</span>
      <a className="ct-plan qp-plus" href="/scooch/Plan" data-go="Plan" aria-label="Plan a meal"><i className="ph-bold ph-plus" aria-hidden="true" /></a>
    </div>
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote}
    <div className="sc__dim ctx-dim" />
    <div className="ctx" role="dialog" aria-label="Friday birria preview" style={{top: "150px"} as CSSProperties}>
      <a className="ctx__preview cr-card" href="/scooch/HostRecap" data-go="HostRecap">
        <div className="cr-photo " style={{aspectRatio: "16/10",borderRadius: "0"} as CSSProperties}><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
        <span className="cr-row" style={{gap: "10px",padding: "12px 14px 14px"} as CSSProperties}>
          <span className="cr-col cr-grow" style={{gap: "2px"} as CSSProperties}><span className="cr-t-title3">Friday birria</span><span className="cr-t-foot">Birria-Landia</span></span>
          {shared.PartCrPilePS}
        </span>
      </a>
      <div className="cr-menu cr-glass" role="menu" style={{boxShadow: "var(--shadow-float)",width: "250px"} as CSSProperties}>
        <a role="menuitem" href="/scooch/RunItBack" data-go="RunItBack" className="" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}>
          <span className="cr-grow" style={{paddingLeft: "0"} as CSSProperties}>Run it back</span>
          <i className="ph ph-arrow-counter-clockwise cr-ico" aria-hidden="true" />
        </a>
        <a role="menuitem" href="/scooch/MealAlbum" data-go="MealAlbum" className="" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}><span className="cr-grow" style={{paddingLeft: "0"} as CSSProperties}>Album</span><i className="ph ph-images cr-ico" aria-hidden="true" /></a>
        <a role="menuitem" href="/scooch/ShareSheet" data-go="ShareSheet" className="" style={{display: "flex",alignItems: "center",justifyContent: "space-between",padding: "11px 16px",fontSize: "17px"} as CSSProperties}><span className="cr-grow" style={{paddingLeft: "0"} as CSSProperties}>Share</span><i className="ph ph-export cr-ico" aria-hidden="true" /></a>
      </div>
    </div>
  </div>),

  MealsScrolled: (<div className="sc mx pb" data-theme="light">
    <div className="sc__scroll" style={{gap: "10px",paddingBottom: "190px",top: "-488px"} as CSSProperties}>
      <div className="sc__top">
        <h1 className="cr-t-large" style={{margin: "0"} as CSSProperties}>Meals</h1>
        <span className="cr-row" style={{gap: "8px"} as CSSProperties}>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Activity" data-go="Activity" aria-label="Activity"><i className="ph ph-bell cr-ico" aria-hidden="true" /></a>
          <a className="ct-plan qp-plus" href="/scooch/Plan" data-go="Plan" aria-label="Plan a meal"><i className="ph-bold ph-plus" aria-hidden="true" /></a>
        </span>
      </div>
      <div className="sec-h"><b>Needs you</b></div>
      {shared.PartCrCardCrSundayDumplings}
      <div className="sec-h"><b>Coming up</b></div>
      {shared.PartCrCardCrThursdayTacos}
      {shared.PartCrCardCrFridayBirria}
      <div className="sec-h"><b>Past</b></div>
      <div className="cr-card" style={{display: "flex",gap: "12px",padding: "10px 12px",alignItems: "center",position: "relative"} as CSSProperties}>
        <a href="/scooch/Place" data-go="Place" aria-label="Ramen night" style={{position: "absolute",inset: "0",zIndex: "1"} as CSSProperties} />
        <div className="cr-photo " style={{width: "52px",height: "52px",aspectRatio: "1",borderRadius: "12px",flex: "none"} as CSSProperties}><img src="/scooch/ramen-lift.webp" alt="Ramen noodles lifted from a bowl" /></div>
        <span className="cr-col cr-grow" style={{minWidth: "0",gap: "2px"} as CSSProperties}><span className="cr-t-sub-em cr-ellipsis">Ramen night</span><span className="cr-t-foot cr-ellipsis">Last Thu</span></span>
        <span aria-label="You ranked it number 4"><span className="rk rk--sm" role="img" aria-label="Ranked 4"><span className="rk__n" aria-hidden="true">4</span></span></span>
        <a className="cr-icon-btn" href="/scooch/MealsPastMenu" data-go="MealsPastMenu" aria-label="Ramen night options" style={{position: "relative",zIndex: "2",width: "32px",height: "32px",background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}><i className="ph-bold ph-dots-three " aria-hidden="true" /></a>
      </div>
    </div>
    <div className="mxc-topedge" />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <span style={{width: "44px"} as CSSProperties} />
      <span className="cr-nav__title cr-ellipsis">Meals</span>
      <a className="ct-plan qp-plus" href="/scooch/Plan" data-go="Plan" aria-label="Plan a meal"><i className="ph-bold ph-plus" aria-hidden="true" /></a>
    </div>
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote}
  </div>),

  RecapCompose: (<div className="sc sc--stacked mx pb" data-theme="light">
    <div className="sc__stack" style={{background: "var(--mt-bg, var(--bg-grouped))"} as CSSProperties}>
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
                <filter id="g3d517b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d517b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d517b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d517b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d517b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d517b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d517b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d517b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d517mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d517tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d517eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c518"><circle cx="93.5" cy="33.9" r="15.6" /></clipPath>
                <clipPath id="g3c519"><circle cx="121.0" cy="142.8" r="14.3" /></clipPath>
                <clipPath id="g3c520"><circle cx="120.0" cy="85.5" r="39.8" /></clipPath>
                <mask id="g3m521" maskUnits="userSpaceOnUse" x="71.4" y="37.0" width="97.2" height="97.2">
                  <rect x="71.4" y="37.0" width="97.2" height="97.2" fill="#fff" />
                  <circle cx="155.7" cy="70.1" r="8.1" fill="#000" />
                  <circle cx="157.2" cy="80.3" r="9.2" fill="#000" />
                  <circle cx="158.6" cy="90.6" r="8.1" fill="#000" />
                </mask>
                <clipPath id="g3c522"><circle cx="190.4" cy="76.8" r="18.9" /></clipPath>
                <clipPath id="g3c523"><circle cx="55.0" cy="79.0" r="18.1" /></clipPath>
                <clipPath id="g3c524"><circle cx="163.0" cy="151.2" r="18.2" /></clipPath>
                <clipPath id="g3c525"><circle cx="85.4" cy="143.3" r="19.4" /></clipPath>
              </defs>
              <g data-dish="side1">
                <circle cx="93.5" cy="35.6" r="19.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d517b2)" />
                <circle cx="93.5" cy="33.9" r="19.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M77.9 25.9A17.7 17.7 0 0 1 109.0 25.9" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="1.0" strokeLinecap="round" />
                <g>
                  <g clipPath="url(#g3c518)"><image href="/scooch/taco-lime.webp" x="68.5" y="-28.8" width="71.7" height="71.7" preserveAspectRatio="xMidYMid slice" transform="rotate(-14 93.5 33.9)" /></g>
                  <circle cx="93.5" cy="33.9" r="15.6" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                </g>
              </g>
              <g data-dish="side2">
                <circle cx="121.0" cy="144.4" r="17.4" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d517b2)" />
                <circle cx="121.0" cy="142.8" r="17.4" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M106.8 135.5A16.2 16.2 0 0 1 135.3 135.5" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="0.9" strokeLinecap="round" />
                <g>
                  <g clipPath="url(#g3c519)"><image href="/scooch/birria-dip.webp" x="88.2" y="106.5" width="60.0" height="60.0" preserveAspectRatio="xMidYMid slice" transform="rotate(18 121.0 142.8)" /></g>
                  <circle cx="121.0" cy="142.8" r="14.3" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                </g>
              </g>
              <g data-dish="main0">
                <circle cx="120.0" cy="89.9" r="48.6" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d517b5)" />
                <circle cx="120.0" cy="85.5" r="48.6" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M80.2 65.1A45.2 45.2 0 0 1 159.8 65.1" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="2.4" strokeLinecap="round" />
                <g mask="url(#g3m521)">
                  <g clipPath="url(#g3c520)"><g filter="url(#g3d517eaten)"><image href="/scooch/tacos-dark.webp" x="60.3" y="22.6" width="119.5" height="119.5" preserveAspectRatio="xMidYMid slice" /></g></g>
                  <circle cx="120.0" cy="85.5" r="39.8" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                </g>
              </g>
              <g data-person="priya" data-status="going" aria-label="Priya, going.">
                <circle cx="150.0" cy="30.1" r="19.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d517b2)" />
                <circle cx="150.0" cy="28.2" r="20.2" fill="var(--g-ring,#f5eee2)" />
                <circle cx="150.0" cy="28.2" r="18.8" fill="var(--g-t-crema,#f2ebdf)" />
                <text x="150.0" y="32.8" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="12.8" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
              </g>
              <g data-person="maya" data-status="going" aria-label="Maya, going.">
                <circle cx="190.4" cy="78.7" r="19.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d517b2)" />
                <circle cx="190.4" cy="76.8" r="20.4" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c522)"><image href="/scooch/a-maya.webp" x="170.7" y="58.2" width="39.4" height="39.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d517tone)" transform="rotate(-3.0 190.4 76.8)" /></g>
              </g>
              <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                <circle cx="55.0" cy="80.8" r="18.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d517b2)" />
                <circle cx="55.0" cy="79.0" r="19.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c523)"><image href="/scooch/a-matt.webp" x="36.2" y="61.3" width="37.7" height="37.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d517tone)" transform="rotate(2.8 55.0 79.0)" /></g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                <circle cx="163.0" cy="153.0" r="18.9" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d517b2)" />
                <circle cx="163.0" cy="151.2" r="19.6" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c524)"><image href="/scooch/a-krit.webp" x="144.0" y="133.3" width="37.9" height="37.9" preserveAspectRatio="xMidYMid slice" filter="url(#g3d517tone)" transform="rotate(2.0 163.0 151.2)" /></g>
              </g>
              <g data-person="dani" data-status="going" aria-label="You, host, going.">
                <circle cx="85.4" cy="145.2" r="20.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d517b3)" />
                <circle cx="85.4" cy="143.3" r="20.9" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c525)"><image href="/scooch/a-dani.webp" x="65.2" y="124.3" width="40.4" height="40.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d517tone)" transform="rotate(-4.3 85.4 143.3)" /></g>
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
    </div>
    <div className="sc__sheet sc__sheet--large"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/HostRecap" data-go="HostRecap" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Recap</span>
          <span style={{width: "44px"} as CSSProperties} />
        </div>
        <div className="cr-col" style={{gap: "14px",flex: "1",paddingBottom: "22px"} as CSSProperties}>
          <div className="fl-collage">
            <span>
              <div className="cr-photo "><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consomé" /></div>
              <i className="fl-swap"><i className="ph-bold ph-arrows-clockwise " aria-hidden="true" /></i>
            </span>
            <span>
              <div className="cr-photo "><img src="/scooch/tacos-dark.webp" alt="Crispy tacos with onion and cilantro" /></div>
              <i className="fl-swap"><i className="ph-bold ph-arrows-clockwise " aria-hidden="true" /></i>
            </span>
            <span>
              <div className="cr-photo "><img src="/scooch/taco-lime.webp" alt="Lime squeezed over tacos" /></div>
              <i className="fl-swap"><i className="ph-bold ph-arrows-clockwise " aria-hidden="true" /></i>
            </span>
            <span>
              <div className="cr-photo "><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
              <i className="fl-swap"><i className="ph-bold ph-arrows-clockwise " aria-hidden="true" /></i>
            </span>
          </div>
          <span className="cr-t-headline">Friday birria at Birria-Landia</span>
          <label className="cr-field"><span className="cr-field__label">Caption</span><input className="cr-field__input" defaultValue="one truck, five of us, too much consomé" /></label>
          <div><div className="cr-list">
              <div className="cr-row-item">
                <span className="cr-grow">With</span>
                <span className="cr-row-item__value"><span className="cr-row" style={{gap: "6px"} as CSSProperties}>
                    <span className="cr-pile">
                      <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
                      <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
                      <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
                    </span>
                    <span>and 1 guest</span>
                  </span></span>
                <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
              </div>
              <div className="cr-row-item">
                <span className="cr-grow">Who sees it</span>
                <span className="cr-row-item__value">Friends</span>
                <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
              </div>
            </div></div>
          <span className="cr-grow" />
          <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/RecapPosted" data-go="RecapPosted">Post</a>
        </div>
      </div></div>
  </div>),

  RunItBack: (<div className="sc sc--stacked mx ct pb nm" data-theme="light">
    <div className="sc__stack" style={{background: "var(--mt-bg, var(--bg-grouped))"} as CSSProperties}>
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
                <filter id="g3d526b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d526b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d526b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d526b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d526b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d526b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d526b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d526b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d526mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d526tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d526eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c527"><circle cx="93.5" cy="33.9" r="15.6" /></clipPath>
                <clipPath id="g3c528"><circle cx="121.0" cy="142.8" r="14.3" /></clipPath>
                <clipPath id="g3c529"><circle cx="120.0" cy="85.5" r="39.8" /></clipPath>
                <mask id="g3m530" maskUnits="userSpaceOnUse" x="71.4" y="37.0" width="97.2" height="97.2">
                  <rect x="71.4" y="37.0" width="97.2" height="97.2" fill="#fff" />
                  <circle cx="155.7" cy="70.1" r="8.1" fill="#000" />
                  <circle cx="157.2" cy="80.3" r="9.2" fill="#000" />
                  <circle cx="158.6" cy="90.6" r="8.1" fill="#000" />
                </mask>
                <clipPath id="g3c531"><circle cx="190.4" cy="76.8" r="18.9" /></clipPath>
                <clipPath id="g3c532"><circle cx="55.0" cy="79.0" r="18.1" /></clipPath>
                <clipPath id="g3c533"><circle cx="163.0" cy="151.2" r="18.2" /></clipPath>
                <clipPath id="g3c534"><circle cx="85.4" cy="143.3" r="19.4" /></clipPath>
              </defs>
              <g data-dish="side1">
                <circle cx="93.5" cy="35.6" r="19.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d526b2)" />
                <circle cx="93.5" cy="33.9" r="19.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M77.9 25.9A17.7 17.7 0 0 1 109.0 25.9" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="1.0" strokeLinecap="round" />
                <g>
                  <g clipPath="url(#g3c527)"><image href="/scooch/taco-lime.webp" x="68.5" y="-28.8" width="71.7" height="71.7" preserveAspectRatio="xMidYMid slice" transform="rotate(-14 93.5 33.9)" /></g>
                  <circle cx="93.5" cy="33.9" r="15.6" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                </g>
              </g>
              <g data-dish="side2">
                <circle cx="121.0" cy="144.4" r="17.4" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d526b2)" />
                <circle cx="121.0" cy="142.8" r="17.4" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M106.8 135.5A16.2 16.2 0 0 1 135.3 135.5" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="0.9" strokeLinecap="round" />
                <g>
                  <g clipPath="url(#g3c528)"><image href="/scooch/birria-dip.webp" x="88.2" y="106.5" width="60.0" height="60.0" preserveAspectRatio="xMidYMid slice" transform="rotate(18 121.0 142.8)" /></g>
                  <circle cx="121.0" cy="142.8" r="14.3" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                </g>
              </g>
              <g data-dish="main0">
                <circle cx="120.0" cy="89.9" r="48.6" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d526b5)" />
                <circle cx="120.0" cy="85.5" r="48.6" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M80.2 65.1A45.2 45.2 0 0 1 159.8 65.1" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="2.4" strokeLinecap="round" />
                <g mask="url(#g3m530)">
                  <g clipPath="url(#g3c529)"><g filter="url(#g3d526eaten)"><image href="/scooch/tacos-dark.webp" x="60.3" y="22.6" width="119.5" height="119.5" preserveAspectRatio="xMidYMid slice" /></g></g>
                  <circle cx="120.0" cy="85.5" r="39.8" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                </g>
              </g>
              <g data-person="priya" data-status="going" aria-label="Priya, going.">
                <circle cx="150.0" cy="30.1" r="19.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d526b2)" />
                <circle cx="150.0" cy="28.2" r="20.2" fill="var(--g-ring,#f5eee2)" />
                <circle cx="150.0" cy="28.2" r="18.8" fill="var(--g-t-crema,#f2ebdf)" />
                <text x="150.0" y="32.8" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="12.8" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
              </g>
              <g data-person="maya" data-status="going" aria-label="Maya, going.">
                <circle cx="190.4" cy="78.7" r="19.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d526b2)" />
                <circle cx="190.4" cy="76.8" r="20.4" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c531)"><image href="/scooch/a-maya.webp" x="170.7" y="58.2" width="39.4" height="39.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d526tone)" transform="rotate(-3.0 190.4 76.8)" /></g>
              </g>
              <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                <circle cx="55.0" cy="80.8" r="18.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d526b2)" />
                <circle cx="55.0" cy="79.0" r="19.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c532)"><image href="/scooch/a-matt.webp" x="36.2" y="61.3" width="37.7" height="37.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d526tone)" transform="rotate(2.8 55.0 79.0)" /></g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                <circle cx="163.0" cy="153.0" r="18.9" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d526b2)" />
                <circle cx="163.0" cy="151.2" r="19.6" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c533)"><image href="/scooch/a-krit.webp" x="144.0" y="133.3" width="37.9" height="37.9" preserveAspectRatio="xMidYMid slice" filter="url(#g3d526tone)" transform="rotate(2.0 163.0 151.2)" /></g>
              </g>
              <g data-person="dani" data-status="going" aria-label="You, host, going.">
                <circle cx="85.4" cy="145.2" r="20.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d526b3)" />
                <circle cx="85.4" cy="143.3" r="20.9" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c534)"><image href="/scooch/a-dani.webp" x="65.2" y="124.3" width="40.4" height="40.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d526tone)" transform="rotate(-4.3 85.4 143.3)" /></g>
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
    </div>
    <div className="sc__sheet sc__sheet--large nm-sh"><div className="cr-sheet nm-sheet">
        <span className="cr-sheet__grabber" />
        <div className="nm-head">
          <a className="nm-flat" href="/scooch/HostRecap" data-go="HostRecap" aria-label="Close"><i className="ph-bold ph-x" aria-hidden="true" /></a>
          <span className="nm-head__t">New meal</span>
          <span className="nm-head__sp" />
        </div>
        <div className="nm-scroll">
          <div className="nm-sum" role="list">
            <a className="nm-sum__row" href="/scooch/WhoCrew" data-go="WhoCrew" aria-label="Who: Friday birria. Edit">
              <span className="nm-sum__ic"><i className="ph ph-users-three" aria-hidden="true" /></span>
              <span className="nm-sum__t"><small>Who</small><b>Friday birria</b></span>
              <span className="nm-stack nm-stack--sm" aria-hidden="true">
                <span className="nm-av" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
                <span className="nm-av" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
                <span className="nm-av" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
              </span>
              <span className="nm-sum__edit">Edit</span>
            </a>
            <a className="nm-sum__row" href="/scooch/When" data-go="When" aria-label="When: Fri, Dec 19, 7:30 PM. Edit">
              <span className="nm-sum__ic"><i className="ph ph-calendar-blank" aria-hidden="true" /></span>
              <span className="nm-sum__t"><small>When</small><b>Fri, Dec 19, 7:30 PM</b></span>
              <span className="nm-sum__edit">Edit</span>
            </a>
          </div>
          <h2 className="nm-q">Where?</h2>
          <div className="nm-seg" role="tablist">
            <a role="tab" className="nm-seg__t" href="/scooch/WhereHere" data-go="WhereHere" aria-selected="false">Pick a place</a>
            <a role="tab" className="nm-seg__t" href="/scooch/WhereVote" data-go="WhereVote" aria-selected="true">Let them vote</a>
          </div>
          <div className="nm-chips" role="group">
            <button className="nm-chip" aria-pressed="true">Somewhere new</button>
            <button className="nm-chip" aria-pressed="false">Anything</button>
            <button className="nm-chip" aria-pressed="false">Tacos</button>
            <button className="nm-chip" aria-pressed="false">Pizza</button>
            <button className="nm-chip" aria-pressed="false">Dumplings</button>
            <button className="nm-chip" aria-pressed="false">Cheap</button>
            <button className="nm-chip" aria-pressed="false">Late</button>
          </div>
          <div className="nm-card"><a className="nm-line" href="/scooch/WhereVote" data-go="WhereVote" aria-label="Near Washington Sq, 15 min walk">
              <span className="nm-line__ic"><i className="ph ph-map-pin" aria-hidden="true" /></span>
              <span className="nm-line__t">Near Washington Sq</span>
              <span className="nm-line__v"><i className="ph ph-person-simple-walk" aria-hidden="true" />15 min</span>
              <i className="ph-bold ph-caret-right" aria-hidden="true" />
            </a></div>
          <div className="nm-h nm-h--row"><span>3 to vote on</span><button className="nm-text" aria-label="Shuffle the picks"><i className="ph ph-shuffle" aria-hidden="true" />Shuffle</button></div>
          <div className="nm-places">
            <div className="nm-place" aria-label="Kati Roll Company, Indian, 9 min. New to everyone">
              <span className="nm-thumb"><img src="/scooch/r-kati.webp" alt="Kati Roll Company storefront" /></span>
              <span className="nm-place__t"><b>Kati Roll Company</b><small>Indian, 9 min</small><span className="nm-why">New to everyone</span></span>
              <button className="nm-flat nm-flat--sm" aria-label="Swap Kati Roll Company"><i className="ph ph-arrows-clockwise" aria-hidden="true" /></button>
            </div>
            <div className="nm-place" aria-label="Dhamaka, Indian, 14 min. New to everyone">
              <span className="nm-thumb"><img src="/scooch/r-dhamaka.webp" alt="Dhamaka storefront on Delancey St" /></span>
              <span className="nm-place__t"><b>Dhamaka</b><small>Indian, 14 min</small><span className="nm-why">New to everyone</span></span>
              <button className="nm-flat nm-flat--sm" aria-label="Swap Dhamaka"><i className="ph ph-arrows-clockwise" aria-hidden="true" /></button>
            </div>
            <div className="nm-place" aria-label="Szechuan Mountain House, Sichuan, 12 min. New to everyone">
              <span className="nm-thumb"><img src="/scooch/r-szechuan.webp" alt="Szechuan Mountain House front windows" /></span>
              <span className="nm-place__t"><b>Szechuan Mountain House</b><small>Sichuan, 12 min</small><span className="nm-why">New to everyone</span></span>
              <button className="nm-flat nm-flat--sm" aria-label="Swap Szechuan Mountain House"><i className="ph ph-arrows-clockwise" aria-hidden="true" /></button>
            </div>
          </div>
          <div className="nm-quiet"><i className="ph ph-info" aria-hidden="true" /><span>2 at the table have allergies. Picks account for them.</span></div>
        </div>
        <div className="nm-foot"><a className="nm-cta" href="/scooch/Preview" data-go="Preview">Review</a></div>
      </div></div>
  </div>),
};
