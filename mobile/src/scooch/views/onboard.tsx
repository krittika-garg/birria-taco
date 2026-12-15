import type { CSSProperties } from 'react';
import * as shared from './shared';

const PartScScrollWhoEating = (<div className="sc__scroll" style={{paddingTop: "120px",gap: "16px"} as CSSProperties}>
  <span className="cr-t-title1">Who's eating?</span>
  <div className="cr-row" style={{gap: "16px"} as CSSProperties}>
    <button className="cr-avatar cr-avatar--lg" style={{width: "84px",height: "84px",background: "var(--fill-2)",color: "var(--label)"} as CSSProperties} aria-label="Add photo"><i className="ph ph-camera cr-ico cr-ico--lg" aria-hidden="true" /></button>
    <span className="cr-t-sub-em">Add photo</span>
  </div>
  <label className="cr-field"><span className="cr-field__label">Name</span><input className="cr-field__input" defaultValue="Sam Ortiz" /></label>
  <label className="cr-field">
    <span className="cr-field__label">Username</span>
    <input className="cr-field__input gc-field--error" defaultValue="sam" aria-invalid="true" />
    <span className="cr-field__msg cr-field__msg--error"><i className="ph-fill ph-warning-circle cr-ico--sm" aria-hidden="true" />{" @sam is taken"}</span>
    <div className="cr-chips gc-handles" aria-label="Available usernames">
      <button className="cr-chip cr-press gc-handle" aria-pressed="true">@samortiz</button>
      <button className="cr-chip cr-press gc-handle">@sam.eats</button>
      <button className="cr-chip cr-press gc-handle">@sam_o</button>
    </div>
  </label>
  <label className="cr-field">
    <span className="cr-field__label">Birthday</span>
    <input className="cr-field__input" defaultValue="Jun 2, 2006" />
    <span className="cr-field__msg">{"scooch is for 18+. "}<a href="/scooch/AgeBlocked" data-go="AgeBlocked" style={{color: "var(--label)"} as CSSProperties}>Under 18?</a></span>
  </label>
</div>);
const PartScScrollAnythingYou = (<div className="sc__scroll" style={{paddingTop: "120px",gap: "16px"} as CSSProperties}>
  <span className="cr-t-title1">Anything you can't eat?</span>
  <span className="cr-t-sub">Hosts see your allergy, never your name.</span>
  <span className="cr-t-sub-em">Allergies</span>
  <div className="cr-chips">
    <button className="cr-chip cr-press" aria-pressed="true"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />None</button>
    <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Shellfish</button>
    <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Peanuts</button>
    <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Tree nuts</button>
    <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Dairy</button>
    <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Gluten</button>
    <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Eggs</button>
    <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Soy</button>
    <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Sesame</button>
  </div>
  <span className="cr-t-sub-em">Diet</span>
  {shared.PartCrChipsVegetarianVeganHalalKosher}
  <span className="cr-t-foot cpx-note"><i className="ph ph-phone cr-ico--sm" aria-hidden="true" />Always tell the restaurant.</span>
</div>);
const PartCrRow2 = (<span className="cr-row" style={{gap: "6px"} as CSSProperties}>
  <button className="cr-icon-btn" style={{width: "36px",height: "36px",background: "var(--fill-2)"} as CSSProperties} aria-label="Would go back" aria-pressed="false"><i className="ph ph-thumbs-up cr-ico--sm" aria-hidden="true" /></button>
  <button className="cr-icon-btn" style={{width: "36px",height: "36px",background: "var(--fill-2)"} as CSSProperties} aria-label="Once was enough" aria-pressed="false"><i className="ph ph-hand cr-ico--sm" aria-hidden="true" /></button>
  <button className="cr-icon-btn" style={{width: "36px",height: "36px",background: "var(--fill-2)"} as CSSProperties} aria-label="Skip it" aria-pressed="false"><i className="ph ph-thumbs-down cr-ico--sm" aria-hidden="true" /></button>
</span>);
const PartDivForAges = (<div style={{display: "flex",flexDirection: "column",alignItems: "center",gap: "0",color: "rgba(255,255,255,.85)",fontSize: "13px",lineHeight: "18px",textAlign: "center"} as CSSProperties}>
  <span>For ages 18+. By continuing you agree to the</span>
  <span style={{display: "flex",gap: "4px",alignItems: "center"} as CSSProperties}>
    <a href="/scooch/Legal" data-go="Legal" style={{color: "#fff",fontWeight: "600",textDecoration: "underline",minHeight: "44px",display: "inline-flex",alignItems: "center",padding: "0 4px"} as CSSProperties}>Terms</a>
    and
    <a href="/scooch/Legal" data-go="Legal" style={{color: "#fff",fontWeight: "600",textDecoration: "underline",minHeight: "44px",display: "inline-flex",alignItems: "center",padding: "0 4px"} as CSSProperties}>Privacy Policy</a>
  </span>
</div>);

export default {

  AgeBlocked: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--onboard pcz-b--AgeBlocked" hidden />
    <div className="sc__scroll" style={{paddingTop: "200px",alignItems: "center",textAlign: "center",gap: "14px"} as CSSProperties}>
      <i className="ph ph-identification-card cr-ico" aria-hidden="true" style={{fontSize: "52px",color: "var(--label-3)"} as CSSProperties} />
      <span className="cr-t-title2">scooch is for 18+</span>
      <span className="cr-t-sub" style={{maxWidth: "300px"} as CSSProperties}>Your number and birthday weren't saved.</span>
    </div>
    <div className="sc__bottom"><a className="cr-btn cr-btn--lg" href="/scooch/Welcome" data-go="Welcome" style={{background: "var(--fill-2)"} as CSSProperties}>Back to start</a></div>
  </div>),

  ClaimRSVPs: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--onboard pcz-b--ClaimRSVPs" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Welcome" data-go="Welcome" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis" />
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "110px",gap: "16px"} as CSSProperties}>
      <span className="cr-t-title1">You've already got plans</span>
      <span className="cr-t-sub">From your web RSVPs</span>
      <div className="cr-list">
        <div className="cr-row-item">
          <div className="cr-photo " style={{width: "52px",height: "52px",aspectRatio: "1",borderRadius: "12px"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
          <span className="cr-col cr-grow"><span className="cr-t-sub-em">Friday birria</span><span className="cr-t-foot">Fri Dec 12</span></span>
          <i className="ph-fill ph-check-circle cr-ico" aria-hidden="true" style={{color: "var(--label)"} as CSSProperties} />
        </div>
        <div className="cr-row-item">
          <div className="cr-photo " style={{width: "52px",height: "52px",aspectRatio: "1",borderRadius: "12px"} as CSSProperties}><img src="/scooch/ramen-lift.webp" alt="Ramen noodles lifted from a bowl" /></div>
          <span className="cr-col cr-grow"><span className="cr-t-sub-em">Ramen night</span><span className="cr-t-foot">Thu Dec 4</span></span>
          <i className="ph-fill ph-check-circle cr-ico" aria-hidden="true" style={{color: "var(--label)"} as CSSProperties} />
        </div>
      </div>
      <div className="cr-banner cr-banner--wait cr-banner--stack">
        <span className="cr-banner__icon"><i className="ph-bold ph-warning-circle cr-ico" aria-hidden="true" /></span>
        <span className="cr-t-sub-em">Severe peanut allergy</span>
      </div>
    </div>
    <div className="sc__bottom">
      <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/NameClaim" data-go="NameClaim">Add to my account</a>
      <a className="cr-btn cr-btn--plain" href="/scooch/Name" data-go="Name">Start fresh</a>
    </div>
  </div>),

  MealClaimVoted: (<div className="sc sc--plain mx qp-photohead" data-theme="light">
    <i className="pcz pcz--onboard pcz-b--MealClaimVoted" hidden />
    <i className="mtk mtk--birria" aria-hidden="true" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Meals" data-go="Meals" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis" />
      <span className="cr-nav__group cr-glass">
        <a className="cr-icon-btn" href="/scooch/ShareSheet" data-go="ShareSheet" aria-label="Share"><i className="ph ph-export cr-ico" aria-hidden="true" /></a>
        <a className="cr-icon-btn " href="/scooch/MealClaimVoted" data-go="MealClaimVoted" aria-label="Meal options"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></a>
      </span>
    </div>
    <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      <div style={{position: "relative",height: "280px",margin: "0 -16px",flex: "none"} as CSSProperties}>
        <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
        <div className="cr-scrim cr-scrim--top" style={{zIndex: "2"} as CSSProperties} />
        <div className="cr-photo__over" style={{left: "16px",right: "16px",bottom: "16px",display: "flex",flexDirection: "column",alignItems: "flex-start",gap: "6px"} as CSSProperties}>
          <span className="cr-badge cr-badge--soon">Vote open</span>
          <span className="cr-wordmark" style={{fontSize: "34px"} as CSSProperties}>Friday birria</span>
          <span style={{fontSize: "15px",fontWeight: "600"} as CSSProperties}>Fri Dec 12, 7:30 PM</span>
          <span style={{fontSize: "13px",opacity: ".92"} as CSSProperties}>Near Washington Sq</span>
        </div>
      </div>
      <div className="cr-banner cr-banner--stack">
        <span className="cr-banner__icon"><i className="ph-fill ph-check-circle cr-ico" aria-hidden="true" /></span>
        <span className="cr-col cr-grow"><span className="cr-t-sub-em">Your vote's in</span><span className="cr-t-foot">Vote closes Fri 5:30 PM</span></span>
      </div>
      <div className="cr-card" style={{padding: "12px",display: "flex",flexDirection: "column",gap: "10px"} as CSSProperties}>
        <span className="cr-t-sub-em">Your votes</span>
        <div className="cr-row" style={{gap: "10px"} as CSSProperties}>
          <div className="cr-photo " style={{width: "40px",height: "40px",aspectRatio: "1",borderRadius: "10px",flex: "none"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
          <span className="cr-grow">Birria-Landia</span>
          <span className="cr-t-foot" style={{display: "inline-flex",alignItems: "center",gap: "4px",color: "var(--label)"} as CSSProperties}><i className="ph-bold ph-check cr-ico--sm" aria-hidden="true" />Approved</span>
        </div>
        <div className="cr-row" style={{gap: "10px"} as CSSProperties}>
          <div className="cr-photo " style={{width: "40px",height: "40px",aspectRatio: "1",borderRadius: "10px",flex: "none"} as CSSProperties}><img src="/scooch/r-diana.webp" alt="Taqueria Diana storefront on 2nd Ave" /></div>
          <span className="cr-grow">Taqueria Diana</span>
          <span className="cr-t-foot" style={{display: "inline-flex",alignItems: "center",gap: "4px",color: "var(--label-2)"} as CSSProperties}>No vote</span>
        </div>
        <div className="cr-row" style={{gap: "10px"} as CSSProperties}>
          <div className="cr-photo " style={{width: "40px",height: "40px",aspectRatio: "1",borderRadius: "10px",flex: "none"} as CSSProperties}><img src="/scooch/r-7thst.webp" alt="7th Street Burger sign" /></div>
          <span className="cr-grow">7th Street Burger</span>
          <span className="cr-t-foot" style={{display: "inline-flex",alignItems: "center",gap: "4px",color: "var(--label)"} as CSSProperties}><i className="ph-bold ph-x cr-ico--sm" aria-hidden="true" />Vetoed</span>
        </div>
      </div>
      <a className="cr-col bn-link f5-benchcard" href="/scooch/Guests" data-go="Guests">
        <div className="bn " role="img" aria-label="6 invited: Dani, Krittika, Matthew, Maya, Jonah and you. Birria-Landia, Taqueria Diana and 7th Street Burger in the running" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 247.0 185.9" width="247.0" height="185.9" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
            <defs>
              <filter id="g3d454b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
              <filter id="g3d454b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
              <filter id="g3d454b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
              <filter id="g3d454b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
              <filter id="g3d454b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
              <filter id="g3d454b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
              <filter id="g3d454b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
              <filter id="g3d454b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
              <filter id="g3d454mute"><feColorMatrix type="saturate" values=".1" /></filter>
              <filter id="g3d454tone"><feColorMatrix type="saturate" values=".92" /></filter>
              <filter id="g3d454eaten"><feColorMatrix type="saturate" values=".88" /></filter>
              <clipPath id="g3c455"><circle cx="98.0" cy="78.1" r="22.3" /></clipPath>
              <clipPath id="g3c456"><circle cx="150.7" cy="81.4" r="22.3" /></clipPath>
              <clipPath id="g3c457"><circle cx="124.6" cy="115.1" r="22.3" /></clipPath>
              <clipPath id="g3c458"><circle cx="96.0" cy="28.7" r="19.1" /></clipPath>
              <clipPath id="g3c459"><circle cx="196.0" cy="80.0" r="19.5" /></clipPath>
              <clipPath id="g3c460"><circle cx="56.6" cy="82.3" r="18.6" /></clipPath>
              <clipPath id="g3c461"><circle cx="167.7" cy="156.6" r="18.8" /></clipPath>
              <clipPath id="g3c462"><circle cx="87.9" cy="148.4" r="20.0" /></clipPath>
            </defs>
            <g data-dish="pick0">
              <circle cx="98.0" cy="80.6" r="27.2" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d454b3)" />
              <circle cx="98.0" cy="78.1" r="27.2" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              <path d="M75.7 66.7A25.3 25.3 0 0 1 120.2 66.7" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="1.4" strokeLinecap="round" />
              <g>
                <image href="/scooch/tacos-dark.webp" x="64.5" y="42.9" width="66.8" height="66.8" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c455)" />
                <circle cx="98.0" cy="78.1" r="22.3" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
              </g>
            </g>
            <g data-dish="pick1">
              <circle cx="150.7" cy="83.8" r="27.2" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d454b3)" />
              <circle cx="150.7" cy="81.4" r="27.2" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              <path d="M128.4 70.0A25.3 25.3 0 0 1 172.9 70.0" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="1.4" strokeLinecap="round" />
              <g>
                <image href="/scooch/birria-dip.webp" x="117.3" y="49.7" width="66.8" height="66.8" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c456)" />
                <circle cx="150.7" cy="81.4" r="22.3" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
              </g>
            </g>
            <g data-dish="pick2">
              <circle cx="124.6" cy="117.5" r="27.2" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d454b3)" />
              <circle cx="124.6" cy="115.1" r="27.2" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              <path d="M102.3 103.7A25.3 25.3 0 0 1 146.9 103.7" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="1.4" strokeLinecap="round" />
              <g>
                <image href="/scooch/burger2.webp" x="95.6" y="86.1" width="57.9" height="57.9" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c457)" />
                <circle cx="124.6" cy="115.1" r="22.3" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
              </g>
            </g>
            <g data-person="jonah" data-status="going" aria-label="Jonah, going.">
              <circle cx="96.0" cy="30.6" r="19.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d454b2)" />
              <circle cx="96.0" cy="28.7" r="20.5" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c458)"><image href="/scooch/a-jonah.webp" x="76.1" y="10.0" width="39.7" height="39.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d454tone)" transform="rotate(2.6 96.0 28.7)" /></g>
            </g>
            <g data-person="priya" data-status="going" aria-label="Priya, going.">
              <circle cx="154.4" cy="31.9" r="20.1" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d454b3)" />
              <circle cx="154.4" cy="30.0" r="20.8" fill="var(--g-ring,#f5eee2)" />
              <circle cx="154.4" cy="30.0" r="19.4" fill="var(--g-t-crema,#f2ebdf)" />
              <text x="154.4" y="34.7" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="13.2" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
            </g>
            <g data-person="maya" data-status="going" aria-label="Maya, going.">
              <circle cx="196.0" cy="82.0" r="20.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d454b3)" />
              <circle cx="196.0" cy="80.0" r="20.9" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c459)"><image href="/scooch/a-maya.webp" x="175.7" y="60.9" width="40.5" height="40.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d454tone)" transform="rotate(-3.0 196.0 80.0)" /></g>
            </g>
            <g data-person="matt" data-status="going" aria-label="Matthew, going.">
              <circle cx="56.6" cy="84.2" r="19.3" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d454b2)" />
              <circle cx="56.6" cy="82.3" r="20.0" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c460)"><image href="/scooch/a-matt.webp" x="37.3" y="64.1" width="38.7" height="38.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d454tone)" transform="rotate(2.8 56.6 82.3)" /></g>
            </g>
            <g data-person="krit" data-status="going" aria-label="Krittika, going.">
              <circle cx="167.7" cy="158.4" r="19.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d454b2)" />
              <circle cx="167.7" cy="156.6" r="20.2" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c461)"><image href="/scooch/a-krit.webp" x="148.2" y="138.2" width="39.0" height="39.0" preserveAspectRatio="xMidYMid slice" filter="url(#g3d454tone)" transform="rotate(2.0 167.7 156.6)" /></g>
            </g>
            <g data-person="dani" data-status="going" aria-label="You, host, going.">
              <circle cx="87.9" cy="150.4" r="20.7" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d454b3)" />
              <circle cx="87.9" cy="148.4" r="21.5" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c462)"><image href="/scooch/a-dani.webp" x="67.1" y="128.8" width="41.6" height="41.6" preserveAspectRatio="xMidYMid slice" filter="url(#g3d454tone)" transform="rotate(-4.3 87.9 148.4)" /></g>
            </g>
          </svg></div>
        <span className="cr-row" style={{gap: "8px",width: "100%"} as CSSProperties}><span className="cr-t-sub-em cr-grow">6 invited</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></span>
      </a>
      <div className="cr-card" style={{padding: "12px",display: "flex",alignItems: "center",gap: "12px"} as CSSProperties}>
        <span className="mxv-pile" role="img" aria-label="4 voted, Dani and Jonah haven't">
          <span className="mxv">
            <span className="cr-avatar cr-avatar--md" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties} aria-hidden="true">PS</span>
            <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
          </span>
          <span className="mxv">
            <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
            <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
          </span>
          <span className="mxv">
            <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
            <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
          </span>
          <span className="mxv">
            <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
            <i className="mxv__b mxv__b--yes" aria-hidden="true"><i className="ph-bold ph-check " aria-hidden="true" /></i>
          </span>
          <span className="mxv"><span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span></span>
          <span className="mxv"><span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-jonah.webp" alt="" /></span></span>
        </span>
        <span className="cr-t-sub-em cr-grow">Waiting on Dani and Jonah</span>
      </div>
    </div>
  </div>),

  Name: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--onboard pcz-b--Name" hidden />
    <div style={{position: "absolute",top: "52px",left: "16px",right: "16px",zIndex: "20",display: "flex",alignItems: "center",gap: "12px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Welcome" data-go="Welcome" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-grow"><div className="cr-progress" aria-label="Step 1 of 2"><i className="is-done" /><i className="" /></div></span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "120px",gap: "16px"} as CSSProperties}>
      <span className="cr-t-title1">Who's eating?</span>
      <div className="cr-row" style={{gap: "16px"} as CSSProperties}>
        <button className="cr-avatar cr-avatar--lg" style={{width: "84px",height: "84px",background: "var(--fill-2)",color: "var(--label)"} as CSSProperties} aria-label="Add photo"><i className="ph ph-camera cr-ico cr-ico--lg" aria-hidden="true" /></button>
        <span className="cr-t-sub-em">Add photo</span>
      </div>
      <label className="cr-field"><span className="cr-field__label">Name</span><input className="cr-field__input" defaultValue="Sam Ortiz" /></label>
      <label className="cr-field" style={{position: "relative"} as CSSProperties}>
        <a href="/scooch/NameTaken" data-go="NameTaken" aria-label="Edit username" style={{position: "absolute",inset: "0",zIndex: "2"} as CSSProperties} />
        <span className="cr-field__label">Username</span>
        <input className="cr-field__input" defaultValue="sam" />
        <span className="cr-field__msg" style={{color: "var(--label)"} as CSSProperties}><i className="ph-fill ph-check-circle cr-ico--sm" aria-hidden="true" />{" Available"}</span>
      </label>
      <label className="cr-field">
        <span className="cr-field__label">Birthday</span>
        <input className="cr-field__input" defaultValue="Jun 2, 2006" />
        <span className="cr-field__msg">{"scooch is for 18+. "}<a href="/scooch/AgeBlocked" data-go="AgeBlocked" style={{color: "var(--label)"} as CSSProperties}>Under 18?</a></span>
      </label>
    </div>
    <div className="sc__bottom"><a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/OnbAllergies" data-go="OnbAllergies">Next</a></div>
  </div>),

  NameClaim: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--onboard pcz-b--NameClaim" hidden />
    <div style={{position: "absolute",top: "52px",left: "16px",right: "16px",zIndex: "20",display: "flex",alignItems: "center",gap: "12px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/ClaimRSVPs" data-go="ClaimRSVPs" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-grow"><div className="cr-progress" aria-label="Step 1 of 2"><i className="is-done" /><i className="" /></div></span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "120px",gap: "16px"} as CSSProperties}>
      <span className="cr-t-title1">Who's eating?</span>
      <div className="cr-row" style={{gap: "16px"} as CSSProperties}>
        <button className="cr-avatar cr-avatar--lg" style={{width: "84px",height: "84px",background: "var(--fill-2)",color: "var(--label)"} as CSSProperties} aria-label="Add photo"><i className="ph ph-camera cr-ico cr-ico--lg" aria-hidden="true" /></button>
        <span className="cr-t-sub-em">Add photo</span>
      </div>
      <label className="cr-field"><span className="cr-field__label">Name</span><input className="cr-field__input" defaultValue="Priya Shah" /></label>
      <label className="cr-field">
        <span className="cr-field__label">Username</span>
        <input className="cr-field__input" defaultValue="priya" />
        <span className="cr-field__msg" style={{color: "var(--label)"} as CSSProperties}><i className="ph-fill ph-check-circle cr-ico--sm" aria-hidden="true" />{" Available"}</span>
      </label>
      <label className="cr-field">
        <span className="cr-field__label">Birthday</span>
        <input className="cr-field__input" defaultValue="Aug 19, 2006" />
        <span className="cr-field__msg">{"scooch is for 18+. "}<a href="/scooch/AgeBlocked" data-go="AgeBlocked" style={{color: "var(--label)"} as CSSProperties}>Under 18?</a></span>
      </label>
    </div>
    <div className="sc__bottom"><a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/OnbAllergiesClaim" data-go="OnbAllergiesClaim">Next</a></div>
  </div>),

  NameInvite: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--onboard pcz-b--NameInvite" hidden />
    <div style={{position: "absolute",top: "52px",left: "16px",right: "16px",zIndex: "20",display: "flex",alignItems: "center",gap: "12px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/WelcomeInvite" data-go="WelcomeInvite" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-grow"><div className="cr-progress" aria-label="Step 1 of 2"><i className="is-done" /><i className="" /></div></span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "120px",gap: "16px"} as CSSProperties}>
      <span className="cr-t-title1">Who's eating?</span>
      <div className="cr-row" style={{gap: "16px"} as CSSProperties}>
        <button className="cr-avatar cr-avatar--lg" style={{width: "84px",height: "84px",background: "var(--fill-2)",color: "var(--label)"} as CSSProperties} aria-label="Add photo"><i className="ph ph-camera cr-ico cr-ico--lg" aria-hidden="true" /></button>
        <span className="cr-t-sub-em">Add photo</span>
      </div>
      <label className="cr-field"><span className="cr-field__label">Name</span><input className="cr-field__input" defaultValue="Sam Ortiz" /></label>
      <label className="cr-field" style={{position: "relative"} as CSSProperties}>
        <a href="/scooch/NameTakenInvite" data-go="NameTakenInvite" aria-label="Edit username" style={{position: "absolute",inset: "0",zIndex: "2"} as CSSProperties} />
        <span className="cr-field__label">Username</span>
        <input className="cr-field__input" defaultValue="sam" />
        <span className="cr-field__msg" style={{color: "var(--label)"} as CSSProperties}><i className="ph-fill ph-check-circle cr-ico--sm" aria-hidden="true" />{" Available"}</span>
      </label>
      <label className="cr-field">
        <span className="cr-field__label">Birthday</span>
        <input className="cr-field__input" defaultValue="Jun 2, 2006" />
        <span className="cr-field__msg">{"scooch is for 18+. "}<a href="/scooch/AgeBlocked" data-go="AgeBlocked" style={{color: "var(--label)"} as CSSProperties}>Under 18?</a></span>
      </label>
    </div>
    <div className="sc__bottom"><a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/OnbAllergiesInvite" data-go="OnbAllergiesInvite">Next</a></div>
  </div>),

  NameTaken: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--onboard pcz-b--NameTaken" hidden />
    <div style={{position: "absolute",top: "52px",left: "16px",right: "16px",zIndex: "20",display: "flex",alignItems: "center",gap: "12px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Welcome" data-go="Welcome" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-grow"><div className="cr-progress" aria-label="Step 1 of 2"><i className="is-done" /><i className="" /></div></span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    {PartScScrollWhoEating}
    <div className="sc__bottom"><a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/OnbAllergies" data-go="OnbAllergies">Next</a></div>
  </div>),

  NameTakenInvite: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--onboard pcz-b--NameTakenInvite" hidden />
    <div style={{position: "absolute",top: "52px",left: "16px",right: "16px",zIndex: "20",display: "flex",alignItems: "center",gap: "12px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/NameInvite" data-go="NameInvite" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-grow"><div className="cr-progress" aria-label="Step 1 of 2"><i className="is-done" /><i className="" /></div></span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    {PartScScrollWhoEating}
    <div className="sc__bottom"><a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/OnbAllergiesInvite" data-go="OnbAllergiesInvite">Next</a></div>
  </div>),

  OnbAllergies: (<div className="sc sc--plain sz-safe" data-theme="light">
    <i className="pcz pcz--onboard pcz-b--OnbAllergies" hidden />
    <div style={{position: "absolute",top: "52px",left: "16px",right: "16px",zIndex: "20",display: "flex",alignItems: "center",gap: "12px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Name" data-go="Name" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-grow"><div className="cr-progress" aria-label="Step 2 of 2"><i className="is-done" /><i className="is-done" /></div></span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    {PartScScrollAnythingYou}
    <div className="sc__bottom"><a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/FeedEmpty" data-go="FeedEmpty">Next</a></div>
  </div>),

  OnbAllergiesClaim: (<div className="sc sc--plain sz-safe" data-theme="light">
    <i className="pcz pcz--onboard pcz-b--OnbAllergiesClaim" hidden />
    <div style={{position: "absolute",top: "52px",left: "16px",right: "16px",zIndex: "20",display: "flex",alignItems: "center",gap: "12px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/NameClaim" data-go="NameClaim" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-grow"><div className="cr-progress" aria-label="Step 2 of 2"><i className="is-done" /><i className="is-done" /></div></span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "120px",gap: "16px"} as CSSProperties}>
      <span className="cr-t-title1">Anything you can't eat?</span>
      <span className="cr-t-sub">Hosts see your allergy, never your name.</span>
      <span className="cr-t-sub-em">Allergies</span>
      <div className="cr-chips">
        <button className="cr-chip cr-press" aria-pressed="false"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />None</button>
        <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Shellfish</button>
        <button className="cr-chip sz-severe cr-press cr-chip--hard" aria-pressed="true" data-severity="severe"><i className="ph-bold ph-warning-circle" aria-hidden="true" />Peanuts<span className="sz-sev">Severe</span></button>
        <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Tree nuts</button>
        <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Dairy</button>
        <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Gluten</button>
        <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Eggs</button>
        <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Soy</button>
        <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Sesame</button>
      </div>
      <div className="cr-list"><div className="cr-row-item" style={{flexWrap: "wrap",gap: "8px"} as CSSProperties}>
          <span className="cr-grow cr-t-sub-em">Peanuts</span>
          <span className="cr-t-foot" style={{width: "100%"} as CSSProperties}>From your web RSVP</span>
          <div className="cr-seg" style={{width: "100%"} as CSSProperties} role="tablist" aria-label="Peanuts severity">
            <button role="tab" aria-selected="false">Prefer to avoid</button>
            <button role="tab" aria-selected="false">Allergic</button>
            <button role="tab" aria-selected="true">Severe</button>
          </div>
        </div></div>
      <span className="cr-t-sub-em">Diet</span>
      {shared.PartCrChipsVegetarianVeganHalalKosher}
      <span className="cr-t-foot cpx-note"><i className="ph ph-phone cr-ico--sm" aria-hidden="true" />Always tell the restaurant.</span>
    </div>
    <div className="sc__bottom"><a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/OnbReadyClaim" data-go="OnbReadyClaim">Next</a></div>
  </div>),

  OnbAllergiesInvite: (<div className="sc sc--plain sz-safe" data-theme="light">
    <i className="pcz pcz--onboard pcz-b--OnbAllergiesInvite" hidden />
    <div style={{position: "absolute",top: "52px",left: "16px",right: "16px",zIndex: "20",display: "flex",alignItems: "center",gap: "12px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/NameInvite" data-go="NameInvite" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-grow"><div className="cr-progress" aria-label="Step 2 of 2"><i className="is-done" /><i className="is-done" /></div></span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    {PartScScrollAnythingYou}
    <div className="sc__bottom"><a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/MealInviteNew" data-go="MealInviteNew">Next</a></div>
  </div>),

  OnbBeen: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--onboard pcz-b--OnbBeen" hidden />
    <div style={{position: "absolute",top: "52px",left: "16px",right: "16px",zIndex: "20",display: "flex",alignItems: "center",gap: "12px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/OnbCuisines" data-go="OnbCuisines" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-grow"><div className="cr-progress" aria-label="Step 2 of 2"><i className="is-done" /><i className="is-done" /></div></span>
      <a className="cr-btn cr-btn--plain" href="/scooch/ForYou" data-go="ForYou">Skip</a>
    </div>
    <div className="sc__scroll" style={{paddingTop: "120px",gap: "16px"} as CSSProperties}>
      <span className="cr-t-title1">Been to any of these?</span>
      <div className="cr-search"><i className="ph ph-magnifying-glass cr-ico" aria-hidden="true" /><span>Search a place you love</span></div>
      <div className="cr-list">
        <div className="cr-row-item">
          <div className="cr-photo " style={{width: "44px",height: "44px",aspectRatio: "1",borderRadius: "10px"} as CSSProperties}><img src="/scooch/r-tacombi.webp" alt="Tacombi dining room lit up at night" /></div>
          <span className="cr-col cr-grow"><span>Tacombi</span><span className="cr-t-foot">Mexican</span></span>
          <span className="cr-row" style={{gap: "6px"} as CSSProperties}>
            <button className="cr-icon-btn" style={{width: "36px",height: "36px",background: "var(--label)",color: "var(--bg)"} as CSSProperties} aria-label="Would go back" aria-pressed="true"><i className="ph-fill ph-thumbs-up cr-ico--sm" aria-hidden="true" /></button>
            <button className="cr-icon-btn" style={{width: "36px",height: "36px",background: "var(--fill-2)"} as CSSProperties} aria-label="Once was enough" aria-pressed="false"><i className="ph ph-hand cr-ico--sm" aria-hidden="true" /></button>
            <button className="cr-icon-btn" style={{width: "36px",height: "36px",background: "var(--fill-2)"} as CSSProperties} aria-label="Skip it" aria-pressed="false"><i className="ph ph-thumbs-down cr-ico--sm" aria-hidden="true" /></button>
          </span>
        </div>
        <div className="cr-row-item">
          <div className="cr-photo " style={{width: "44px",height: "44px",aspectRatio: "1",borderRadius: "10px"} as CSSProperties}><img src="/scooch/ramen-lift.webp" alt="Ramen noodles lifted from a bowl" /></div>
          <span className="cr-col cr-grow"><span>Ippudo</span><span className="cr-t-foot">Ramen</span></span>
          <span className="cr-row" style={{gap: "6px"} as CSSProperties}>
            <button className="cr-icon-btn" style={{width: "36px",height: "36px",background: "var(--fill-2)"} as CSSProperties} aria-label="Would go back" aria-pressed="false"><i className="ph ph-thumbs-up cr-ico--sm" aria-hidden="true" /></button>
            <button className="cr-icon-btn" style={{width: "36px",height: "36px",background: "var(--label)",color: "var(--bg)"} as CSSProperties} aria-label="Once was enough" aria-pressed="true"><i className="ph-fill ph-hand cr-ico--sm" aria-hidden="true" /></button>
            <button className="cr-icon-btn" style={{width: "36px",height: "36px",background: "var(--fill-2)"} as CSSProperties} aria-label="Skip it" aria-pressed="false"><i className="ph ph-thumbs-down cr-ico--sm" aria-hidden="true" /></button>
          </span>
        </div>
        <div className="cr-row-item">
          <div className="cr-photo " style={{width: "44px",height: "44px",aspectRatio: "1",borderRadius: "10px"} as CSSProperties}><img src="/scooch/r-joes.webp" alt="A cheese slice at Joe's Pizza" /></div>
          <span className="cr-col cr-grow"><span>Joe's Pizza</span><span className="cr-t-foot">Pizza</span></span>
          {PartCrRow2}
        </div>
        <div className="cr-row-item">
          <div className="cr-photo " style={{width: "44px",height: "44px",aspectRatio: "1",borderRadius: "10px"} as CSSProperties}><img src="/scooch/r-vanessas.webp" alt="Cooks at the Vanessa's Dumpling House stoves" /></div>
          <span className="cr-col cr-grow"><span>Vanessa's</span><span className="cr-t-foot">Dumplings</span></span>
          {PartCrRow2}
        </div>
      </div>
    </div>
    <div className="sc__bottom"><a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/ForYou" data-go="ForYou">Done</a></div>
  </div>),

  OnbBudget: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--onboard pcz-b--OnbBudget" hidden />
    <div style={{position: "absolute",top: "52px",left: "16px",right: "16px",zIndex: "20",display: "flex",alignItems: "center",gap: "12px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Personalization" data-go="Personalization" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-grow" />
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "120px",gap: "16px"} as CSSProperties}>
      <span className="cr-t-title1">What's your usual max?</span>
      <span className="cr-t-sub">Per person, before tip.</span>
      <div className="pl-buds" role="radiogroup" aria-label="Usual max">
        <button className="pl-bud cr-press" role="radio" aria-checked="false">
          <span className="pl-bud__plate"><div className="cr-photo "><img src="/scooch/r-joes.webp" alt="A cheese slice at Joe's Pizza" /></div></span>
          <span className="pl-bud__a">Under $15</span>
          <span className="pl-bud__b">Joe's slices and a soda</span>
        </button>
        <button className="pl-bud cr-press" role="radio" aria-checked="true">
          <span className="pl-bud__plate"><div className="cr-photo "><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consommé from above" /></div></span>
          <span className="pl-bud__chk"><i className="ph-bold ph-check cr-ico--sm" aria-hidden="true" /></span>
          <span className="pl-bud__a">Up to $25</span>
          <span className="pl-bud__b">birria tacos and consomé</span>
        </button>
        <button className="pl-bud cr-press" role="radio" aria-checked="false">
          <span className="pl-bud__plate"><div className="cr-photo "><img src="/scooch/kbbq.webp" alt="Meat on a Korean barbecue grill" /></div></span>
          <span className="pl-bud__a">Up to $40</span>
          <span className="pl-bud__b">KBBQ, split four ways</span>
        </button>
        <button className="pl-bud cr-press" role="radio" aria-checked="false">
          <span className="pl-bud__plate"><div className="cr-photo "><img src="/scooch/sushi.webp" alt="Nigiri on a wooden board" /></div></span>
          <span className="pl-bud__a">No limit</span>
          <span className="pl-bud__b">omakase, tasting menus</span>
        </button>
      </div>
    </div>
    <div className="sc__bottom"><a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/Personalization" data-go="Personalization">Save</a></div>
  </div>),

  OnbCuisines: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--onboard pcz-b--OnbCuisines" hidden />
    <div style={{position: "absolute",top: "52px",left: "16px",right: "16px",zIndex: "20",display: "flex",alignItems: "center",gap: "12px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Taste" data-go="Taste" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-grow"><div className="cr-progress" aria-label="Step 1 of 2"><i className="is-done" /><i className="" /></div></span>
      <a className="cr-btn cr-btn--plain" href="/scooch/ForYou" data-go="ForYou">Skip</a>
    </div>
    <div className="sc__scroll pl-cz" style={{paddingTop: "112px",gap: "10px"} as CSSProperties}>
      <span className="cr-t-title1">What do you crave?</span>
      <div className="pl-grid">
        <button className="pl-tile cr-press" aria-pressed="true" aria-label="Mexican">
          <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/taco-lime.webp" alt="Lime squeezed over tacos" /></div>
          <span className="cr-scrim" />
          <span className="pl-tile__chk"><i className="ph-bold ph-check cr-ico--sm" aria-hidden="true" /></span>
          <span className="pl-tile__l">Mexican</span>
        </button>
        <button className="pl-tile cr-press" aria-pressed="true" aria-label="Ramen, Krittika ranks it top 5">
          <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/ramen-lift.webp" alt="Ramen noodles lifted from a bowl" /></div>
          <span className="cr-scrim" />
          <span className="pl-tile__face" title="Krittika ranks a ramen place top 5"><span className="cr-avatar cr-avatar--photo" aria-hidden="true" style={{width: "24px",height: "24px"} as CSSProperties}><img src="/scooch/a-krit.webp" alt="" /></span></span>
          <span className="pl-tile__chk"><i className="ph-bold ph-check cr-ico--sm" aria-hidden="true" /></span>
          <span className="pl-tile__l">Ramen</span>
        </button>
        <button className="pl-tile cr-press" aria-pressed="true" aria-label="Dumplings, Krittika ranks it top 5">
          <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/dumplings.webp" alt="Hands folding dumplings" /></div>
          <span className="cr-scrim" />
          <span className="pl-tile__face" title="Krittika ranks a dumplings place top 5"><span className="cr-avatar cr-avatar--photo" aria-hidden="true" style={{width: "24px",height: "24px"} as CSSProperties}><img src="/scooch/a-krit.webp" alt="" /></span></span>
          <span className="pl-tile__chk"><i className="ph-bold ph-check cr-ico--sm" aria-hidden="true" /></span>
          <span className="pl-tile__l">Dumplings</span>
        </button>
        <button className="pl-tile cr-press" aria-pressed="false" aria-label="Pizza">
          <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/pizza-pull.webp" alt="Pizza slice with a cheese pull" /></div>
          <span className="cr-scrim" />
          <span className="pl-tile__l">Pizza</span>
        </button>
        <button className="pl-tile cr-press" aria-pressed="true" aria-label="Korean BBQ">
          <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/kbbq.webp" alt="Meat on a Korean barbecue grill" /></div>
          <span className="cr-scrim" />
          <span className="pl-tile__chk"><i className="ph-bold ph-check cr-ico--sm" aria-hidden="true" /></span>
          <span className="pl-tile__l">Korean BBQ</span>
        </button>
        <button className="pl-tile cr-press" aria-pressed="true" aria-label="Pho">
          <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/pho.webp" alt="Bowl of pho with herbs" /></div>
          <span className="cr-scrim" />
          <span className="pl-tile__chk"><i className="ph-bold ph-check cr-ico--sm" aria-hidden="true" /></span>
          <span className="pl-tile__l">Pho</span>
        </button>
        <button className="pl-tile cr-press" aria-pressed="false" aria-label="Sushi">
          <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/sushi.webp" alt="Nigiri on a wooden board" /></div>
          <span className="cr-scrim" />
          <span className="pl-tile__l">Sushi</span>
        </button>
        <button className="pl-tile cr-press" aria-pressed="false" aria-label="Halal carts">
          <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/halal.webp" alt="Chicken over rice from a halal cart" /></div>
          <span className="cr-scrim" />
          <span className="pl-tile__l">Halal carts</span>
        </button>
        <button className="pl-tile cr-press" aria-pressed="false" aria-label="Late-night">
          <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
          <span className="cr-scrim" />
          <span className="pl-tile__l">Late-night</span>
        </button>
        <button className="pl-tile cr-press" aria-pressed="false" aria-label="Bagels">
          <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-tompkins.webp" alt="Tompkins Square Bagels counter" /></div>
          <span className="cr-scrim" />
          <span className="pl-tile__l">Bagels</span>
        </button>
        <button className="pl-tile cr-press" aria-pressed="false" aria-label="Boba">
          <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/boba.webp" alt="Brown sugar boba tea" /></div>
          <span className="cr-scrim" />
          <span className="pl-tile__l">Boba</span>
        </button>
        <button className="pl-tile cr-press" aria-pressed="false" aria-label="Hot pot, Krittika ranks it top 5">
          <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/noodle-lift.webp" alt="Noodles lifted from a hot pot" /></div>
          <span className="cr-scrim" />
          <span className="pl-tile__face" title="Krittika ranks a hot pot place top 5"><span className="cr-avatar cr-avatar--photo" aria-hidden="true" style={{width: "24px",height: "24px"} as CSSProperties}><img src="/scooch/a-krit.webp" alt="" /></span></span>
          <span className="pl-tile__l">Hot pot</span>
        </button>
      </div>
    </div>
    <div className="sc__bottom pl-czbot">
      <div className="pl-tray" role="img" aria-label="5 of 5 picked: Mexican, ramen, dumplings, Korean BBQ and pho">
        <span className="pl-plate" style={{zIndex: "9"} as CSSProperties}><div className="cr-photo "><img src="/scooch/taco-lime.webp" alt="Lime squeezed over tacos" /></div></span>
        <span className="pl-plate" style={{zIndex: "8"} as CSSProperties}><div className="cr-photo "><img src="/scooch/ramen-lift.webp" alt="Ramen noodles lifted from a bowl" /></div></span>
        <span className="pl-plate" style={{zIndex: "7"} as CSSProperties}><div className="cr-photo "><img src="/scooch/dumplings.webp" alt="Hands folding dumplings" /></div></span>
        <span className="pl-plate" style={{zIndex: "6"} as CSSProperties}><div className="cr-photo "><img src="/scooch/kbbq.webp" alt="Meat on a Korean barbecue grill" /></div></span>
        <span className="pl-plate" style={{zIndex: "5"} as CSSProperties}><div className="cr-photo "><img src="/scooch/pho.webp" alt="Bowl of pho with herbs" /></div></span>
      </div>
      <span className="pl-overlap">
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true" style={{width: "20px",height: "20px"} as CSSProperties}><img src="/scooch/a-krit.webp" alt="" /></span>
        <span>Krittika ranks ramen and dumplings high too</span>
      </span>
      <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/OnbBeen" data-go="OnbBeen">Next</a>
    </div>
  </div>),

  OnbNotifNew: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--onboard pcz-b--OnbNotifNew" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <span style={{width: "44px"} as CSSProperties} />
      <span className="cr-nav__title cr-ellipsis" />
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealsNew" data-go="MealsNew" aria-label="Not now"><i className="ph-bold ph-x cr-ico" aria-hidden="true" /></a>
    </div>
    <div className="sc__scroll" style={{paddingTop: "120px",gap: "12px"} as CSSProperties}>
      <span className="cr-t-title1">Know when your table needs you</span>
      <span className="cr-t-sub" style={{color: "var(--label-2)"} as CSSProperties}>You're going to Sunday dumplings. This is what we'd send.</span>
      <div className="nt-mini" role="img" aria-label="What you'd get: Krittika's invites, and a reminder an hour before a vote closes">
        <div className="nt-wall" aria-hidden="true"><img src="/scooch/friends-overhead.webp" alt="" /></div>
        <div className="nt-mini__in">
          <div className="nt-push ">
            {shared.PartNtAv}
            <span className="nt-push__b">
              <span className="nt-push__h"><b className="nt-push__t">Krittika</b><span className="nt-push__time">now</span></span>
              <span className="nt-push__s">Invited you to Sunday dumplings</span>
              <span className="nt-push__x">“round 2. vanessa's unless you outvote me”</span>
            </span>
          </div>
          <div className="nt-push ">
            {shared.PartNtIc}
            <span className="nt-push__b">
              <span className="nt-ts"><i className="ph-bold ph-clock " aria-hidden="true" />Time Sensitive</span>
              <span className="nt-push__h"><b className="nt-push__t">Sunday dumplings</b><span className="nt-push__time">Sat 5 PM</span></span>
              <span className="nt-push__x">Vote closes in 1 hour. Waiting on you and Sihan.</span>
            </span>
          </div>
        </div>
      </div>
    </div>
    <div className="sc__bottom">
      <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/MealsNew" data-go="MealsNew">Turn on</a>
      <a className="cr-btn cr-btn--plain" href="/scooch/MealsNew" data-go="MealsNew">Not now</a>
    </div>
  </div>),

  OnbReadyClaim: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--onboard pcz-b--OnbReadyClaim" hidden />
    <div className="sc__scroll" style={{paddingTop: "120px",gap: "18px",alignItems: "center",textAlign: "center"} as CSSProperties}>
      <div style={{position: "relative",width: "220px"} as CSSProperties}>
        <div className="cr-photo " style={{aspectRatio: "4/5",borderRadius: "26px",boxShadow: "var(--shadow-lift)"} as CSSProperties}><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
        <span className="cr-scrim" style={{borderRadius: "26px"} as CSSProperties} />
        <div className="hero-over" style={{textAlign: "left"} as CSSProperties}>
          <span className="cr-wordmark" style={{fontSize: "22px"} as CSSProperties}>Friday birria</span>
          <span style={{fontSize: "13px",fontWeight: "600"} as CSSProperties}>Fri Dec 12, 7:30 PM</span>
        </div>
      </div>
      <span className="cr-t-title1">You're in</span>
    </div>
    <div className="sc__bottom">
      <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/MealClaimVoted" data-go="MealClaimVoted">Open Friday birria</a>
      <a className="cr-btn cr-btn--plain" href="/scooch/Main" data-go="Main">Go to Feed</a>
    </div>
  </div>),

  OnbWidget: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--onboard pcz-b--OnbWidget" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <span style={{width: "44px"} as CSSProperties} />
      <span className="cr-nav__title cr-ellipsis" />
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealDecided" data-go="MealDecided" aria-label="Close"><i className="ph-bold ph-x cr-ico" aria-hidden="true" /></a>
    </div>
    <div className="sc__scroll" style={{paddingTop: "120px",gap: "16px"} as CSSProperties}>
      <span className="cr-t-title1">Add scooch to your Home Screen</span>
      <span className="cr-t-sub">Long-press your Home Screen, then tap Edit.</span>
      <div className="cr-row" style={{gap: "16px",justifyContent: "center",padding: "12px 0"} as CSSProperties}>
        <div className="cr-widget" style={{boxShadow: "var(--shadow-lift)"} as CSSProperties}>
          <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
          <span className="cr-scrim" />
          <div className="cr-photo__over" style={{left: "12px",bottom: "12px",right: "12px",display: "flex",flexDirection: "column",gap: "2px"} as CSSProperties}>
            <span className="cr-row" style={{gap: "6px"} as CSSProperties}>
              <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
              <b style={{fontSize: "13px"} as CSSProperties}>Maya</b>
            </span>
            <span style={{fontSize: "13px",fontWeight: "600"} as CSSProperties}>ranked Birria-Landia #2</span>
          </div>
        </div>
        <div className="cr-widget" style={{boxShadow: "var(--shadow-lift)",background: "var(--surface)",color: "var(--label)",padding: "14px",display: "flex",flexDirection: "column",gap: "6px"} as CSSProperties}>
          <span className="cr-t-cap2" style={{color: "var(--label-2)"} as CSSProperties}>Next meal</span>
          <span className="cr-t-headline">Friday birria</span>
          <span className="cr-t-foot">Fri 7:30 PM</span>
          <span className="cr-grow" />
          <span className="cr-row" style={{gap: "8px"} as CSSProperties}>
            <div className="bn bn--compact" role="img" aria-label="3 going: Krittika, Maya and Matthew. Krittika is hosting. No place yet." data-t3="compact"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 54.0 24.0" width="49.5" height="22.0" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
                <defs>
                  <filter id="g3d297b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                  <filter id="g3d297b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                  <filter id="g3d297b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                  <filter id="g3d297b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                  <filter id="g3d297b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                  <filter id="g3d297b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                  <filter id="g3d297b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                  <filter id="g3d297b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                  <filter id="g3d297mute"><feColorMatrix type="saturate" values=".1" /></filter>
                  <filter id="g3d297tone"><feColorMatrix type="saturate" values=".92" /></filter>
                  <filter id="g3d297eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                  <clipPath id="g3c298"><circle cx="41.5" cy="12.0" r="10.0" /></clipPath>
                  <clipPath id="g3c299"><circle cx="26.5" cy="12.0" r="10.0" /></clipPath>
                  <clipPath id="g3c300"><circle cx="11.5" cy="12.0" r="10.0" /></clipPath>
                </defs>
                <circle cx="41.5" cy="12" r="11.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c298)"><image href="/scooch/a-matt.webp" x="31.1" y="2.2" width="20.8" height="20.8" preserveAspectRatio="xMidYMid slice" filter="url(#g3d297tone)" /></g>
                <circle cx="26.5" cy="12" r="11.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c299)"><image href="/scooch/a-maya.webp" x="16.1" y="2.2" width="20.8" height="20.8" preserveAspectRatio="xMidYMid slice" filter="url(#g3d297tone)" /></g>
                <circle cx="11.5" cy="12" r="11.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c300)"><image href="/scooch/a-krit.webp" x="1.1" y="2.2" width="20.8" height="20.8" preserveAspectRatio="xMidYMid slice" filter="url(#g3d297tone)" /></g>
              </svg></div>
            <span className="cr-pile__more" style={{margin: "0",whiteSpace: "nowrap"} as CSSProperties}>+2</span>
          </span>
        </div>
      </div>
    </div>
    <div className="sc__bottom"><a className="cr-btn cr-btn--lg" href="/scooch/MealDecided" data-go="MealDecided" style={{background: "var(--fill-2)"} as CSSProperties}>Got it</a></div>
  </div>),

  Welcome: (<div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--onboard pcz-b--Welcome" hidden />
    <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consomé" /></div>
    <div style={{position: "absolute",inset: "0",background: "linear-gradient(to top, rgba(0,0,0,.94) 40%, rgba(0,0,0,.6) 62%, rgba(0,0,0,0) 88%)",zIndex: "3"} as CSSProperties} />
    <div style={{position: "absolute",left: "24px",right: "24px",bottom: "288px",zIndex: "5",color: "#fff",display: "flex",flexDirection: "column",gap: "12px"} as CSSProperties}>
      <span className="app-icon sco-icon" style={{width: "56px",height: "56px",borderRadius: "13px"} as CSSProperties}>{shared.PartSvg}</span>
      <svg className="sco-wm sco-wm--svg" viewBox="0 -1510 5200 1650" role="img" aria-label="scooch" style={{height: "46.2px",width: "auto",fill: "#fff",verticalAlign: "-3.9px",overflow: "visible"} as CSSProperties}>{shared.PartPath6}{shared.PartG}</svg>
      <span style={{fontSize: "22px",lineHeight: "28px",fontWeight: "600",letterSpacing: "-.3px"} as CSSProperties}>Get the group to the same table.</span>
    </div>
    <div style={{position: "absolute",left: "16px",right: "16px",bottom: "24px",zIndex: "5",display: "flex",flexDirection: "column",gap: "10px"} as CSSProperties}>
      <a className="cr-btn cr-btn--lg" href="/scooch/Name" data-go="Name" style={{background: "#fff",color: "#000"} as CSSProperties}>Continue in preview</a>
      <a className="cr-btn cr-btn--lg cr-glass cr-glass--clear" href="/login" style={{color: "#fff"} as CSSProperties}>Sign in with username</a>
      {PartDivForAges}
    </div>
  </div>),

  WelcomeInvite: (<div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--onboard pcz-b--WelcomeInvite" hidden />
    <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/dumplings.webp" alt="Hands folding dumplings" /></div>
    <div style={{position: "absolute",inset: "0",background: "linear-gradient(to top, rgba(0,0,0,.94) 44%, rgba(0,0,0,.6) 64%, rgba(0,0,0,.15) 90%)",zIndex: "3"} as CSSProperties} />
    <div style={{position: "absolute",left: "24px",right: "24px",bottom: "262px",zIndex: "5",color: "#fff",display: "flex",flexDirection: "column",gap: "12px"} as CSSProperties}>
      <span className="cr-row" style={{gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
        <span style={{fontSize: "15px",fontWeight: "600"} as CSSProperties}>Krittika invited you</span>
      </span>
      <span className="cr-wordmark" style={{fontSize: "40px"} as CSSProperties}>Sunday dumplings</span>
      <span style={{fontSize: "17px",lineHeight: "22px",fontWeight: "600"} as CSSProperties}>Sun Dec 14, 1 PM</span>
      <span className="cr-row" style={{gap: "8px"} as CSSProperties}>
        <span className="cr-pile">
          <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
          <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-sihan.webp" alt="" /></span>
        </span>
        <span style={{fontSize: "13px",opacity: ".85"} as CSSProperties}>2 seats left</span>
      </span>
    </div>
    <div style={{position: "absolute",left: "16px",right: "16px",bottom: "24px",zIndex: "5",display: "flex",flexDirection: "column",gap: "10px"} as CSSProperties}>
      <a className="cr-btn cr-btn--lg" href="/scooch/NameInvite" data-go="NameInvite" style={{background: "#fff",color: "#000"} as CSSProperties}>Continue in preview</a>
      <a className="cr-btn cr-btn--lg cr-glass cr-glass--clear" href="/login" style={{color: "#fff"} as CSSProperties}>Sign in with username</a>
      {PartDivForAges}
    </div>
  </div>),
};
