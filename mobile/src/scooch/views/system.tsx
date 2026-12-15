import type { CSSProperties } from 'react';
import * as shared from './shared';

const PartNtLaRowPSAt = (<div className="nt-la__row">
  <span className="nt-sq" style={{"--r":"26px"} as CSSProperties} aria-hidden="true">
    <span className="nt-f" style={{"--r":"26px"} as CSSProperties}><img src="/scooch/a-krit.webp" alt="" /></span>
    <span className="nt-f" style={{"--r":"26px"} as CSSProperties}><img src="/scooch/a-maya.webp" alt="" /></span>
    <span className="nt-f" style={{"--r":"26px"} as CSSProperties}><img src="/scooch/a-matt.webp" alt="" /></span>
    <span className="nt-f nt-f--ini" style={{"--r":"26px"} as CSSProperties}>PS</span>
  </span>
  <span className="nt-la__txt">5 at the table</span>
  <a className="nt-la__btn" href="/scooch/RunningLate" data-go="RunningLate">Running late</a>
</div>);
const PartNtLaRowYouMaya = (<div className="nt-la__row">
  <span className="nt-sq" style={{"--r":"26px"} as CSSProperties} aria-hidden="true">
    <span className="nt-f" style={{"--r":"26px"} as CSSProperties}><img src="/scooch/a-dani.webp" alt="" /></span>
    <span className="nt-f" style={{"--r":"26px"} as CSSProperties}><img src="/scooch/a-maya.webp" alt="" /></span>
    <span className="nt-f" style={{"--r":"26px"} as CSSProperties}><img src="/scooch/a-krit.webp" alt="" /></span>
  </span>
  <span className="nt-la__txt">You, Maya and Krittika added photos</span>
  <a className="nt-la__btn" href="/scooch/AlbumDrop" data-go="AlbumDrop">Add more</a>
</div>);
const PartNtAv2 = (<span className="nt-av" aria-hidden="true"><span className="nt-f" style={{"--r":"38px"} as CSSProperties}><img src="/scooch/a-jonah.webp" alt="" /></span>{shared.PartNtBadge}</span>);
const PartNtAv3 = (<span className="nt-av" aria-hidden="true"><span className="nt-f" style={{"--r":"38px"} as CSSProperties}><img src="/scooch/a-maya.webp" alt="" /></span>{shared.PartNtBadge}</span>);
const PartDivScoochPlanMeals = (<div style={{position: "absolute",top: "0",left: "0",right: "0",zIndex: "30",height: "116px",padding: "56px 12px 0",background: "var(--surface-2)",borderBottom: ".5px solid var(--separator)",display: "flex",alignItems: "center",gap: "10px"} as CSSProperties}>
  <i className="ph ph-x cr-ico--sm" aria-hidden="true" style={{color: "var(--label-3)"} as CSSProperties} />
  <span className="app-icon sco-icon" style={{width: "40px",height: "40px",borderRadius: "9px"} as CSSProperties}>{shared.PartSvg}</span>
  <span className="cr-col cr-grow" style={{lineHeight: "16px"} as CSSProperties}>
    <b style={{fontSize: "14px"} as CSSProperties}>scooch</b>
    <span style={{fontSize: "12px",color: "var(--label-2)"} as CSSProperties}>Plan meals with friends</span>
  </span>
  <span style={{fontSize: "15px",fontWeight: "600",color: "#0a84ff",padding: "0 6px"} as CSSProperties}>Open</span>
</div>);
const PartCrColDeleteMy = (<div className="cr-col" style={{gap: "2px",alignItems: "center",marginTop: "4px"} as CSSProperties}>
  <a href="/scooch/WebDeleteInfo" data-go="WebDeleteInfo" style={{fontSize: "13px",color: "var(--label-2)",textDecoration: "underline",minHeight: "44px",display: "flex",alignItems: "center"} as CSSProperties}>Delete my info</a>
  <span className="cr-row" style={{gap: "16px",fontSize: "12px",color: "var(--label-2)"} as CSSProperties}>
    <a href="/scooch/WebLegal" data-go="WebLegal" style={{textDecoration: "underline"} as CSSProperties}>Terms</a>
    <a href="/scooch/WebLegal" data-go="WebLegal" style={{textDecoration: "underline"} as CSSProperties}>Privacy</a>
  </span>
  <span style={{fontSize: "12px",color: "var(--label-2)"} as CSSProperties}>scooch is for 18+</span>
</div>);
const PartDivFridayBirriaFri = (<div style={{position: "relative",height: "300px",margin: "-128px -16px 0"} as CSSProperties}>
  <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
  <span className="cr-scrim" />
  <div className="hero-over">
    <span className="cr-wordmark" style={{fontSize: "30px"} as CSSProperties}>Friday birria</span>
    <span style={{fontSize: "15px",fontWeight: "600"} as CSSProperties}>Fri Dec 12, 7:30 PM</span>
    <span style={{fontSize: "13px"} as CSSProperties}>Dani invited you</span>
  </div>
</div>);
const PartWebBodyFridayBirriaFri = (<div className="web-body" style={{position: "absolute",top: "0",left: "0",right: "0",bottom: "0",overflow: "hidden",padding: "128px 16px 110px",display: "flex",flexDirection: "column",gap: "14px"} as CSSProperties}>
  {PartDivFridayBirriaFri}
  <div className="cr-banner cr-banner--stack">
    <span className="cr-banner__icon" style={{color: "var(--label)"} as CSSProperties}><i className="ph-fill ph-check-circle cr-ico" aria-hidden="true" /></span>
    <span className="cr-col"><span className="cr-t-sub-em">You're going, Priya</span><span className="cr-t-foot">Vote opens Thu 7 PM</span></span>
  </div>
  <div className="cr-row">
    <span className="cr-pile">
      <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
      <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
      <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
      <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
    </span>
    <span className="cr-avatar" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties} aria-hidden="true">PS</span>
    <span className="cr-pile__more">5 going</span>
  </div>
  {PartCrColDeleteMy}
</div>);
const PartCrCardCrTaqueriaDiana = (<article className="cr-card cr-place" style={{gridTemplateColumns: "96px 1fr",alignItems: "stretch"} as CSSProperties} aria-label="Taqueria Diana. Mexican. 13 minute walk. Krittika ranks it top 5" role="group">
  <span style={{position: "relative",display: "flex"} as CSSProperties}><div className="cr-photo cr-place__photo" style={{width: "96px",height: "auto",aspectRatio: "auto",minHeight: "100px"} as CSSProperties}><img src="/scooch/r-diana.webp" alt="Taqueria Diana storefront on 2nd Ave" /></div></span>
  <div className="cr-col" style={{gap: "4px",minWidth: "0"} as CSSProperties}>
    <span className="cr-row" style={{gap: "6px"} as CSSProperties}>
      <span className="cr-t-headline cr-ellipsis cr-grow">Taqueria Diana</span>
      <a className="cr-btn cr-btn--plain" aria-expanded="false" style={{height: "24px",padding: "0",fontSize: "13px",color: "var(--label-2)",flex: "none"} as CSSProperties}>Why?</a>
    </span>
    <span className="cr-row" style={{gap: "8px"} as CSSProperties}>
      <span className="cr-t-foot cr-grow">Mexican</span>
      <span className="cr-t-foot cpx-walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />13 min</span>
    </span>
    <span className="cr-t-cap" style={{color: "var(--label-2)"} as CSSProperties}>Krittika ranks it top 5</span>
    <div className="cr-row" style={{marginTop: "auto",gap: "8px"} as CSSProperties}>
      <span className="cr-grow" />
      <button className="cr-vote__btn" style={{width: "44px",height: "44px",fontSize: "20px",background: "var(--fill-2)",color: "var(--label)"} as CSSProperties} aria-label="Veto Taqueria Diana" aria-pressed="false"><i className="ph-bold ph-x " aria-hidden="true" /></button>
      <button className="cr-vote__btn" style={{width: "44px",height: "44px",fontSize: "20px",background: "var(--fill-2)",color: "var(--label)"} as CSSProperties} aria-label="Approve Taqueria Diana" aria-pressed="false"><i className="ph-bold ph-check " aria-hidden="true" /></button>
    </div>
  </div>
</article>);

export default {

  A11yVote: (<div className="sc" data-theme="light">
    <i className="pcz pcz--system pcz-b--A11yVote" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealVote" data-go="MealVote" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis" />
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "16px"} as CSSProperties}>
      <span style={{fontSize: "40px",lineHeight: "46px",fontWeight: "700"} as CSSProperties}>Pick a place</span>
      <span style={{fontSize: "24px",lineHeight: "30px",color: "var(--label-2)"} as CSSProperties}>Closes Fri 5:30 PM</span>
      <article className="cr-card" role="group" aria-label="Birria-Landia. Mexican. 13 minute walk. For Maya, you and Matthew" style={{overflow: "hidden"} as CSSProperties}>
        <div className="cr-photo " style={{aspectRatio: "16/9",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
        <div style={{padding: "14px",display: "flex",flexDirection: "column",gap: "8px"} as CSSProperties}>
          <span style={{fontSize: "30px",lineHeight: "36px",fontWeight: "700"} as CSSProperties}>Birria-Landia</span>
          <span style={{fontSize: "24px",lineHeight: "30px",color: "var(--label-2)"} as CSSProperties}>Mexican</span>
          <span style={{fontSize: "24px",lineHeight: "30px",color: "var(--label-2)",display: "inline-flex",alignItems: "center",gap: "6px"} as CSSProperties}><i className="ph ph-person-simple-walk " aria-hidden="true" />13 min</span>
          <span style={{fontSize: "24px",lineHeight: "30px"} as CSSProperties}>For Maya, you and Matthew</span>
          <div className="cr-col" style={{gap: "8px"} as CSSProperties}>
            <button className="cr-btn cr-btn--lg" style={{background: "var(--label)",color: "var(--bg)",fontSize: "24px",height: "auto",minHeight: "56px"} as CSSProperties}><i className="ph-bold ph-check " aria-hidden="true" />{" Approve"}</button>
            <button className="cr-btn cr-btn--lg" style={{background: "var(--fill-2)",color: "var(--label)",fontSize: "24px",height: "auto",minHeight: "56px"} as CSSProperties}><i className="ph-bold ph-x " aria-hidden="true" />{" Veto"}</button>
          </div>
        </div>
      </article>
    </div>
  </div>),

  Deleted: (<div className="sc" data-theme="light">
    <i className="pcz pcz--system pcz-b--Deleted" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealInvite" data-go="MealInvite" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">Guests</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "16px"} as CSSProperties}>
      <span className="cr-t-foot">2 seats left</span>
      <div className="cr-list">
        <div className="cr-row-item">
          <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
          <span className="cr-grow">Krittika</span>
          <span className="cr-row-item__value">Host</span>
        </div>
        <div className="cr-row-item">
          <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-sihan.webp" alt="" /></span>
          <span className="cr-grow">Sihan</span>
          <span className="cr-row-item__value">Going</span>
        </div>
        <div className="cr-row-item">
          <span className="cr-avatar cr-avatar--md" style={{background: "var(--fill)"} as CSSProperties}><i className="ph ph-user " aria-hidden="true" style={{color: "var(--label-2)"} as CSSProperties} /></span>
          <span className="cr-grow" style={{color: "var(--label-2)"} as CSSProperties}>Deleted account</span>
        </div>
        <div className="cr-row-item">
          <span className="cr-avatar cr-avatar--md" style={{background: "var(--fill)"} as CSSProperties}><i className="ph ph-user " aria-hidden="true" style={{color: "var(--label-2)"} as CSSProperties} /></span>
          <span className="cr-grow" style={{color: "var(--label-2)"} as CSSProperties}>Deleted account</span>
        </div>
      </div>
    </div>
  </div>),

  DynamicIsland: (<div className="sc sc--ink nt-night" data-theme="dark">
    <i className="pcz pcz--system pcz-b--DynamicIsland" hidden />
    <div className="nt-dib">
      <div className="nt-lbl2">Compact</div>
      <div className="nt-di nt-di--compact">
        <span className="nt-sq" style={{"--r":"24px"} as CSSProperties} aria-hidden="true">
          <span className="nt-f" style={{"--r":"24px"} as CSSProperties}><img src="/scooch/a-krit.webp" alt="" /></span>
          <span className="nt-f" style={{"--r":"24px"} as CSSProperties}><img src="/scooch/a-maya.webp" alt="" /></span>
        </span>
        <span className="nt-di__v" aria-label="Leave by 7:15 PM">7:15</span>
      </div>
      <div className="nt-dicap">Faces leading, leave-by time trailing</div>
      <div className="nt-lbl2">Expanded (touch and hold)</div>
      <div className="nt-di-x">
        <div className="nt-di-x__top">
          <img src="/scooch/r-birria-landia.webp" alt="" />
          <span className="nt-di-x__l"><b>Birria-Landia</b><span>Friday birria, 7:30 PM</span></span>
          <span className="nt-di-x__r"><b>7:15</b><span>Leave by</span></span>
        </div>
        {PartNtLaRowPSAt}
      </div>
      <div className="nt-lbl2">Minimal (another app has the island)</div>
      <div className="nt-di-min">
        <div className="nt-di nt-di--other"><span>Timer</span><b>4:12</b></div>
        <div className="nt-di nt-di--min" aria-label="Leave in 17 minutes"><b>17m</b></div>
      </div>
      <div className="nt-lbl2">Limited width, 28 pt</div>
      <div className="nt-di-lim">
        <div className="nt-di28" aria-label="Leave in 17 minutes"><b>17m</b></div>
        <div className="nt-di28"><span className="nt-f" style={{"--r":"22px"} as CSSProperties}><img src="/scooch/a-krit.webp" alt="" /></span></div>
      </div>
      <div className="nt-lbl2">Compact through the night</div>
      <div className="nt-di-row">
        <span className="nt-di-row__t">6:30</span>
        <div className="nt-di nt-di--compact">
          <span className="nt-sq" style={{"--r":"24px"} as CSSProperties} aria-hidden="true">
            <span className="nt-f" style={{"--r":"24px"} as CSSProperties}><img src="/scooch/a-krit.webp" alt="" /></span>
            <span className="nt-f" style={{"--r":"24px"} as CSSProperties}><img src="/scooch/a-maya.webp" alt="" /></span>
          </span>
          <span className="nt-di__v">7:15</span>
        </div>
        <span className="nt-di-row__c">Leave by</span>
      </div>
      <div className="nt-di-row">
        <span className="nt-di-row__t">7:22</span>
        <div className="nt-di nt-di--compact">
          <span className="nt-sq" style={{"--r":"24px"} as CSSProperties} aria-hidden="true">
            <span className="nt-f" style={{"--r":"24px"} as CSSProperties}><img src="/scooch/a-krit.webp" alt="" /></span>
            <span className="nt-f" style={{"--r":"24px"} as CSSProperties}><img src="/scooch/a-maya.webp" alt="" /></span>
          </span>
          <span className="nt-di__v">8m</span>
        </div>
        <span className="nt-di-row__c">Starts in 8</span>
      </div>
      <div className="nt-di-row">
        <span className="nt-di-row__t">7:41</span>
        <div className="nt-di nt-di--compact">
          <span className="nt-sq" style={{"--r":"24px"} as CSSProperties} aria-hidden="true">
            <span className="nt-f" style={{"--r":"24px"} as CSSProperties}><img src="/scooch/a-krit.webp" alt="" /></span>
            <span className="nt-f" style={{"--r":"24px"} as CSSProperties}><img src="/scooch/a-maya.webp" alt="" /></span>
            <span className="nt-f" style={{"--r":"24px"} as CSSProperties}><img src="/scooch/a-matt.webp" alt="" /></span>
          </span>
          <span className="nt-di__v">5</span>
        </div>
        <span className="nt-di-row__c">At the table</span>
      </div>
      <div className="nt-di-row">
        <span className="nt-di-row__t">9:30</span>
        <div className="nt-di nt-di--compact">
          <span className="nt-sq" style={{"--r":"24px"} as CSSProperties} aria-hidden="true">
            <span className="nt-f" style={{"--r":"24px"} as CSSProperties}><img src="/scooch/a-dani.webp" alt="" /></span>
            <span className="nt-f" style={{"--r":"24px"} as CSSProperties}><img src="/scooch/a-maya.webp" alt="" /></span>
            <span className="nt-f" style={{"--r":"24px"} as CSSProperties}><img src="/scooch/a-krit.webp" alt="" /></span>
          </span>
          <span className="nt-di__v">5</span>
        </div>
        <span className="nt-di-row__c">Photos in</span>
      </div>
    </div>
  </div>),

  ErrorRetry: (<div className="sc" data-theme="light">
    <i className="pcz pcz--system pcz-b--ErrorRetry" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Meals" data-go="Meals" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis" />
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "220px",alignItems: "center",textAlign: "center",gap: "12px"} as CSSProperties}>
      <span className="sz-moment" aria-hidden="true"><i className="ph ph-cloud-slash" /></span>
      <span className="cr-t-title2">Couldn't load Friday birria</span>
      <button className="cr-btn cr-press" style={{background: "var(--fill-2)",marginTop: "6px"} as CSSProperties}><i className="ph ph-arrows-clockwise cr-ico--sm" aria-hidden="true" />Try again</button>
    </div>
  </div>),

  ForceUpdate: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--system pcz-b--ForceUpdate" hidden />
    <div className="sc__scroll" style={{paddingTop: "220px",alignItems: "center",textAlign: "center",gap: "14px"} as CSSProperties}>
      {shared.PartAppIconSco}
      <span className="cr-t-title2">Time to update scooch</span>
      <span className="cr-t-sub" style={{maxWidth: "300px"} as CSSProperties}>This version no longer works.</span>
    </div>
    <div className="sc__bottom"><button className="cr-btn cr-press cr-btn--primary cr-btn--lg">Update</button></div>
  </div>),

  IncreaseContrast: (<div className="sc mx cr-reduce-transparency cr-increase-contrast" data-theme="light">
    <i className="pcz pcz--system pcz-b--IncreaseContrast" hidden />
    {shared.PartScScrollMealsNeeds}
    <div className="sc__fade" />
    {shared.PartScBottomFeedMealsListsYouSearch}
  </div>),

  LiveActivity: (<div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--system pcz-b--LiveActivity" hidden />
    <div className="nt-wall" aria-hidden="true"><img src="/scooch/friends-overhead.webp" alt="" /></div>
    <div className="nt-ldate">Friday, December 12</div>
    <div className="nt-ltime">6:58</div>
    <div className="nt-la" style={{top: "476px"} as CSSProperties}>
      <a className="nt-la__top" href="/scooch/MealDecided" data-go="MealDecided">
        <span className="nt-la__l">
          <span className="nt-la__k">Tonight, 7:30 PM</span>
          <b className="nt-la__t">Friday birria</b>
          <span className="nt-la__s">{"Birria-Landia, Houston St & Bowery"}</span>
        </span>
        <span className="nt-la__big" aria-label="Leave by 7:15 PM"><b>7:15</b><span>Leave by</span></span>
      </a>
      {PartNtLaRowPSAt}
    </div>
    <div className="nt-lbot" aria-hidden="true"><i><i className="ph-fill ph-flashlight " aria-hidden="true" /></i><i><i className="ph-fill ph-camera " aria-hidden="true" /></i></div>
    <div className="nt-home" aria-hidden="true" />
  </div>),

  LiveEnded: (<div className="sc sc--ink nt-night" data-theme="dark">
    <i className="pcz pcz--system pcz-b--LiveEnded" hidden />
    <div className="nt-lbl" style={{top: "30px"} as CSSProperties}>One Live Activity, start to end</div>
    <div className="nt-cap" style={{top: "64px"} as CSSProperties}>6:30 PM, starts 1 hour before</div>
    <div className="nt-la nt-la--flat" style={{top: "86px"} as CSSProperties}>
      <a className="nt-la__top" href="/scooch/MealDecided" data-go="MealDecided">
        <span className="nt-la__l">
          <span className="nt-la__k">Tonight, 7:30 PM</span>
          <b className="nt-la__t">Friday birria</b>
          <span className="nt-la__s">{"Birria-Landia, Houston St & Bowery"}</span>
        </span>
        <span className="nt-la__big" aria-label="Leave by 7:15 PM"><b>7:15</b><span>Leave by</span></span>
      </a>
      {PartNtLaRowPSAt}
    </div>
    <div className="nt-cap" style={{top: "250px"} as CSSProperties}>7:22 PM, starting soon</div>
    <div className="nt-la nt-la--flat" style={{top: "272px"} as CSSProperties}>
      <div className="nt-la__top">
        <span className="nt-la__l">
          <span className="nt-la__k">Starting soon</span>
          <b className="nt-la__t">Friday birria</b>
          <span className="nt-la__s">{"Birria-Landia, Houston St & Bowery"}</span>
        </span>
        <span className="nt-la__big" aria-label="Starts in 8 minutes"><b>8 min</b><span>Till 7:30</span></span>
      </div>
      <div className="nt-la__row">
        <span className="nt-sq" style={{"--r":"26px"} as CSSProperties} aria-hidden="true">
          <span className="nt-f" style={{"--r":"26px"} as CSSProperties}><img src="/scooch/a-krit.webp" alt="" /></span>
          <span className="nt-f" style={{"--r":"26px"} as CSSProperties}><img src="/scooch/a-maya.webp" alt="" /></span>
        </span>
        <span className="nt-la__txt">Krittika and Maya are here</span>
        <a className="nt-la__btn" href="/scooch/MealHappening" data-go="MealHappening">I'm here</a>
      </div>
    </div>
    <div className="nt-cap" style={{top: "436px"} as CSSProperties}>7:41 PM, at the table</div>
    <div className="nt-la nt-la--flat" style={{top: "458px"} as CSSProperties}>
      <div className="nt-la__top">
        <span className="nt-la__l"><span className="nt-la__k">Happening</span><b className="nt-la__t">Friday birria</b><span className="nt-la__s">Birria-Landia</span></span>
        <span className="nt-la__big"><b>5</b><span>at the table</span></span>
      </div>
      <div className="nt-la__row">
        <span className="nt-sq" style={{"--r":"26px"} as CSSProperties} aria-hidden="true">
          <span className="nt-f" style={{"--r":"26px"} as CSSProperties}><img src="/scooch/a-krit.webp" alt="" /></span>
          <span className="nt-f" style={{"--r":"26px"} as CSSProperties}><img src="/scooch/a-maya.webp" alt="" /></span>
          <span className="nt-f" style={{"--r":"26px"} as CSSProperties}><img src="/scooch/a-matt.webp" alt="" /></span>
          <span className="nt-f nt-f--ini" style={{"--r":"26px"} as CSSProperties}>PS</span>
        </span>
        <span className="nt-la__txt">Matthew is running 10 min late</span>
        <a className="nt-la__btn" href="/scooch/AlbumDrop" data-go="AlbumDrop">Add photos</a>
      </div>
    </div>
    <div className="nt-cap" style={{top: "622px"} as CSSProperties}>9:30 PM, the wrap-up, ends 30 min later</div>
    <div className="nt-la nt-la--flat" style={{top: "644px"} as CSSProperties}>
      <a className="nt-la__top" href="/scooch/MealDone" data-go="MealDone">
        <span className="nt-la__l"><span className="nt-la__k">That's a wrap</span><b className="nt-la__t">Friday birria</b><span className="nt-la__s">The album's open till Fri</span></span>
        <span className="nt-la__big"><b>5</b><span>photos</span></span>
      </a>
      {PartNtLaRowYouMaya}
    </div>
  </div>),

  LiveWrapUp: (<div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--system pcz-b--LiveWrapUp" hidden />
    <div className="nt-wall" aria-hidden="true"><img src="/scooch/friends-overhead.webp" alt="" /></div>
    <div className="nt-ldate">Friday, December 12</div>
    <div className="nt-ltime">9:31</div>
    <div className="nt-la" style={{top: "476px"} as CSSProperties}>
      <a className="nt-la__top" href="/scooch/MealDone" data-go="MealDone">
        <span className="nt-la__l"><span className="nt-la__k">That's a wrap</span><b className="nt-la__t">Friday birria</b><span className="nt-la__s">The album's open till Fri</span></span>
        <span className="nt-la__big"><b>5</b><span>photos</span></span>
      </a>
      {PartNtLaRowYouMaya}
    </div>
    <div className="nt-lbot" aria-hidden="true"><i><i className="ph-fill ph-flashlight " aria-hidden="true" /></i><i><i className="ph-fill ph-camera " aria-hidden="true" /></i></div>
    <div className="nt-home" aria-hidden="true" />
  </div>),

  Loading: (<div className="sc" data-theme="light">
    <i className="pcz pcz--system pcz-b--Loading" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Meals" data-go="Meals" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis" />
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "14px"} as CSSProperties}>
      <div className="cr-skel" style={{height: "28px",width: "60%"} as CSSProperties} />
      <div className="cr-skel" style={{height: "16px",width: "40%"} as CSSProperties} />
      <div className="cr-card">
        <div className="cr-skel" style={{height: "190px",borderRadius: "0"} as CSSProperties} />
        <div className="cr-card__body">
          <div className="cr-skel" style={{height: "20px",width: "55%"} as CSSProperties} />
          <div className="cr-skel" style={{height: "14px",width: "75%"} as CSSProperties} />
          <div className="cr-skel" style={{height: "14px",width: "40%"} as CSSProperties} />
        </div>
      </div>
    </div>
  </div>),

  LockPush: (<div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--system pcz-b--LockPush" hidden />
    <div className="nt-wall" aria-hidden="true"><img src="/scooch/friends-overhead.webp" alt="" /></div>
    <div className="nt-ldate">Friday, December 12</div>
    <div className="nt-ltime">4:30</div>
    <div className="nt-stack" style={{top: "236px"} as CSSProperties}>
      <a className="nt-push " href="/scooch/LockPushVote" data-go="LockPushVote">
        {shared.PartNtIc}
        <span className="nt-push__b">
          <span className="nt-ts"><i className="ph-bold ph-clock " aria-hidden="true" />Time Sensitive</span>
          <span className="nt-push__h"><b className="nt-push__t">Friday birria</b><span className="nt-push__time">now</span></span>
          <span className="nt-push__x">Vote closes in 1 hour. Waiting on you and Jonah.</span>
        </span>
      </a>
      <div className="nt-sliver" />
      <div className="nt-sliver nt-sliver--2" />
      <div style={{height: "4px"} as CSSProperties} />
      <a className="nt-push " href="/scooch/LockPushInvite" data-go="LockPushInvite">
        {shared.PartNtAv}
        <span className="nt-push__b">
          <span className="nt-push__h"><b className="nt-push__t">Krittika</b><span className="nt-push__time">3:12 PM</span></span>
          <span className="nt-push__s">Invited you to Sunday dumplings</span>
          <span className="nt-push__x">“round 2. vanessa's unless you outvote me”</span>
        </span>
      </a>
      <a className="nt-push nt-push--dim " href="/scooch/Post" data-go="Post">
        {shared.PartNtIc}
        <span className="nt-push__b">
          <span className="nt-push__h"><b className="nt-push__t">Your Ippudo rank</b><span className="nt-push__time">1h</span></span>
          <span className="nt-push__x">Ren, Sihan and 4 others said mmm.</span>
        </span>
      </a>
    </div>
    <div className="nt-lbot" aria-hidden="true"><i><i className="ph-fill ph-flashlight " aria-hidden="true" /></i><i><i className="ph-fill ph-camera " aria-hidden="true" /></i></div>
    <div className="nt-home" aria-hidden="true" />
  </div>),

  LockPush2: (<div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--system pcz-b--LockPush2" hidden />
    <div className="nt-wall" aria-hidden="true"><img src="/scooch/friends-overhead.webp" alt="" /></div>
    <div className="nt-ldate">Friday, December 12</div>
    <div className="nt-ltime">5:34</div>
    <div className="nt-stack" style={{top: "214px"} as CSSProperties}>
      <div className="nt-nch">
        <b>Friday birria</b>
        <span>
          <span className="nt-pill">Show less</span>
          <span className="nt-pill nt-pill--x" aria-label="Clear"><i className="ph-bold ph-x " aria-hidden="true" /></span>
        </span>
      </div>
      <a className="nt-push " href="/scooch/MealDecided" data-go="MealDecided">
        {shared.PartNtIc}
        <span className="nt-push__b">
          <span className="nt-push__h"><b className="nt-push__t">Friday birria</b><span className="nt-push__time">5:31 PM</span></span>
          <span className="nt-push__x">It's Birria-Landia. Tonight at 7:30 PM, 5 at the table.</span>
        </span>
        <img className="nt-push__th" src="/scooch/r-birria-landia.webp" alt="" />
      </a>
      <a className="nt-push " href="/scooch/Guests" data-go="Guests">
        <span className="nt-av" aria-hidden="true"><span className="nt-f" style={{"--r":"38px"} as CSSProperties}><img src="/scooch/a-sihan.webp" alt="" /></span>{shared.PartNtBadge}</span>
        <span className="nt-push__b">
          <span className="nt-push__h"><b className="nt-push__t">Sihan</b><span className="nt-push__time">2:10 PM</span></span>
          <span className="nt-push__s">Asked to join Friday birria</span>
          <span className="nt-push__x">“down if there's room!”</span>
        </span>
      </a>
      <a className="nt-push " href="/scooch/Guests" data-go="Guests">
        {PartNtAv2}
        <span className="nt-push__b">
          <span className="nt-push__h"><b className="nt-push__t">Jonah</b><span className="nt-push__time">Thu</span></span>
          <span className="nt-push__s">Can't make Friday birria</span>
          <span className="nt-push__x">“family thing, next one for sure”</span>
        </span>
      </a>
      <a className="nt-push " href="/scooch/HostInvitingLive" data-go="HostInvitingLive">
        {PartNtAv3}
        <span className="nt-push__b">
          <span className="nt-push__h"><b className="nt-push__t">Maya</b><span className="nt-push__time">Wed</span></span>
          <span className="nt-push__s">Going to Friday birria</span>
          <span className="nt-push__x">“i'm in, saving room for the consomé”</span>
        </span>
      </a>
      <a className="nt-push nt-push--dim " href="/scooch/Guests" data-go="Guests">
        {shared.PartNtIc}
        <span className="nt-push__b">
          <span className="nt-push__h"><b className="nt-push__t">Friday birria</b><span className="nt-push__time">Wed</span></span>
          <span className="nt-push__x">Krittika, Matthew and Priya are going too.</span>
        </span>
      </a>
    </div>
    <div className="nt-lbot" aria-hidden="true"><i><i className="ph-fill ph-flashlight " aria-hidden="true" /></i><i><i className="ph-fill ph-camera " aria-hidden="true" /></i></div>
    <div className="nt-home" aria-hidden="true" />
  </div>),

  LockPush3: (<div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--system pcz-b--LockPush3" hidden />
    <div className="nt-wall" aria-hidden="true"><img src="/scooch/friends-overhead.webp" alt="" /></div>
    <div className="nt-ldate">Saturday, December 13</div>
    <div className="nt-ltime">10:00</div>
    <div className="nt-stack" style={{top: "236px"} as CSSProperties}>
      <a className="nt-push " href="/scooch/LogVisit" data-go="LogVisit">
        {shared.PartNtIc}
        <span className="nt-push__b">
          <span className="nt-push__h"><b className="nt-push__t">Friday birria</b><span className="nt-push__time">now</span></span>
          <span className="nt-push__x">How was Birria-Landia? Rank it while it's fresh.</span>
        </span>
      </a>
      <div className="nt-sliver" />
      <div style={{height: "4px"} as CSSProperties} />
      <a className="nt-push " href="/scooch/Post" data-go="Post">
        {PartNtAv3}
        <span className="nt-push__b">
          <span className="nt-push__h"><b className="nt-push__t">Maya</b><span className="nt-push__time">9:20 AM</span></span>
          <span className="nt-push__x">Tagged you at Birria-Landia.</span>
        </span>
      </a>
      <a className="nt-push nt-push--dim " href="/scooch/MealMoved" data-go="MealMoved">
        {shared.PartNtIc}
        <span className="nt-push__b">
          <span className="nt-push__h"><b className="nt-push__t">Thursday tacos</b><span className="nt-push__time">Thu</span></span>
          <span className="nt-push__x">Krittika moved it to Taqueria Ramírez. Same time.</span>
        </span>
      </a>
    </div>
    <div className="nt-lbot" aria-hidden="true"><i><i className="ph-fill ph-flashlight " aria-hidden="true" /></i><i><i className="ph-fill ph-camera " aria-hidden="true" /></i></div>
    <div className="nt-home" aria-hidden="true" />
  </div>),

  LockPush4: (<div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--system pcz-b--LockPush4" hidden />
    <div className="nt-wall" aria-hidden="true"><img src="/scooch/friends-overhead.webp" alt="" /></div>
    <div className="nt-ldate">Friday, December 19</div>
    <div className="nt-ltime">5:31</div>
    <div className="nt-stack" style={{top: "236px"} as CSSProperties}>
      <a className="nt-push " href="/scooch/VoteTie" data-go="VoteTie">
        {shared.PartNtIc}
        <span className="nt-push__b">
          <span className="nt-push__h"><b className="nt-push__t">Friday dinner</b><span className="nt-push__time">now</span></span>
          <span className="nt-push__x">It's a tie: Taqueria Diana or Prince Street Pizza. Pick one to lock it in.</span>
        </span>
      </a>
      <a className="nt-push " href="/scooch/VoteHostPicking" data-go="VoteHostPicking">
        {shared.PartNtIc}
        <span className="nt-push__b">
          <span className="nt-push__h"><b className="nt-push__t">Sunday dumplings</b><span className="nt-push__time">Dec 13</span></span>
          <span className="nt-push__x">The vote closed. Krittika is picking the place.</span>
        </span>
      </a>
      <a className="nt-push " href="/scooch/VoteAllVetoed" data-go="VoteAllVetoed">
        {shared.PartNtIc}
        <span className="nt-push__b">
          <span className="nt-push__h"><b className="nt-push__t">Friday birria</b><span className="nt-push__time">Dec 12</span></span>
          <span className="nt-push__x">All 3 picks are out. Pick the place yourself.</span>
        </span>
      </a>
      <a className="nt-push nt-push--dim " href="/scooch/VoteAfterDrop" data-go="VoteAfterDrop">
        {shared.PartNtIc}
        <span className="nt-push__b">
          <span className="nt-push__h"><b className="nt-push__t">Friday birria</b><span className="nt-push__time">Dec 11</span></span>
          <span className="nt-push__x">Priya can't make it anymore. Her votes are withdrawn.</span>
        </span>
      </a>
    </div>
    <div className="nt-lbot" aria-hidden="true"><i><i className="ph-fill ph-flashlight " aria-hidden="true" /></i><i><i className="ph-fill ph-camera " aria-hidden="true" /></i></div>
    <div className="nt-home" aria-hidden="true" />
  </div>),

  LockPush5: (<div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--system pcz-b--LockPush5" hidden />
    <div className="nt-wall" aria-hidden="true"><img src="/scooch/friends-overhead.webp" alt="" /></div>
    <div className="nt-ldate">Saturday, December 13</div>
    <div className="nt-ltime">6:40</div>
    <div className="nt-stack" style={{top: "214px"} as CSSProperties}>
      <div className="nt-nch">
        <b>Sushi Saturday</b>
        <span>
          <span className="nt-pill">Show less</span>
          <span className="nt-pill nt-pill--x" aria-label="Clear"><i className="ph-bold ph-x " aria-hidden="true" /></span>
        </span>
      </div>
      <a className="nt-push " href="/scooch/WaitlistOffer" data-go="WaitlistOffer">
        {shared.PartNtIc}
        <span className="nt-push__b">
          <span className="nt-ts"><i className="ph-bold ph-clock " aria-hidden="true" />Time Sensitive</span>
          <span className="nt-push__h"><b className="nt-push__t">Sushi Saturday</b><span className="nt-push__time">now</span></span>
          <span className="nt-push__x">A seat opened. Claim it by 7:10 PM.</span>
        </span>
      </a>
      <a className="nt-push " href="/scooch/WaitlistMissed" data-go="WaitlistMissed">
        {shared.PartNtIc}
        <span className="nt-push__b">
          <span className="nt-push__h"><b className="nt-push__t">Sushi Saturday</b><span className="nt-push__time">Fri</span></span>
          <span className="nt-push__x">The seat went to the next person. You're still first in line.</span>
        </span>
      </a>
      <div style={{height: "6px"} as CSSProperties} />
      <a className="nt-push " href="/scooch/RSVPLateDecided" data-go="RSVPLateDecided">
        {shared.PartNtIc}
        <span className="nt-push__b">
          <span className="nt-push__h"><b className="nt-push__t">Sunday dumplings</b><span className="nt-push__time">6:01 PM</span></span>
          <span className="nt-push__x">It's Vanessa's. Sun 1 PM, and you're in.</span>
        </span>
      </a>
      <a className="nt-push nt-push--dim " href="/scooch/RSVPLateRecheck" data-go="RSVPLateRecheck">
        {shared.PartNtIc}
        <span className="nt-push__b">
          <span className="nt-push__h"><b className="nt-push__t">Thursday tacos</b><span className="nt-push__time">Wed</span></span>
          <span className="nt-push__x">Krittika is checking the place still works for everyone.</span>
        </span>
      </a>
    </div>
    <div className="nt-lbot" aria-hidden="true"><i><i className="ph-fill ph-flashlight " aria-hidden="true" /></i><i><i className="ph-fill ph-camera " aria-hidden="true" /></i></div>
    <div className="nt-home" aria-hidden="true" />
  </div>),

  LockPush6: (<div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--system pcz-b--LockPush6" hidden />
    <div className="nt-wall" aria-hidden="true"><img src="/scooch/friends-overhead.webp" alt="" /></div>
    <div className="nt-ldate">Wednesday, December 10</div>
    <div className="nt-ltime">10:48</div>
    <div className="nt-stack" style={{top: "236px"} as CSSProperties}>
      <a className="nt-push " href="/scooch/NoMatch" data-go="NoMatch">
        {shared.PartNtIc}
        <span className="nt-push__b">
          <span className="nt-push__h"><b className="nt-push__t">Late night eats</b><span className="nt-push__time">now</span></span>
          <span className="nt-push__x">Nothing fits everyone. Pick the place yourself.</span>
        </span>
      </a>
      <a className="nt-push " href="/scooch/PlanPlaceWarning" data-go="PlanPlaceWarning">
        {shared.PartNtIc}
        <span className="nt-push__b">
          <span className="nt-push__h"><b className="nt-push__t">Saturday burgers</b><span className="nt-push__time">9:15 PM</span></span>
          <span className="nt-push__x">Hamburger America may not work for everyone. Take a look.</span>
        </span>
      </a>
      <a className="nt-push nt-push--dim " href="/scooch/Post" data-go="Post">
        {PartNtAv2}
        <span className="nt-push__b">
          <span className="nt-push__h"><b className="nt-push__t">Jonah</b><span className="nt-push__time">8:02 PM</span></span>
          <span className="nt-push__s">Replied to your Ippudo post</span>
          <span className="nt-push__x">“the akamaru?? going thursday”</span>
        </span>
      </a>
    </div>
    <div className="nt-lbot" aria-hidden="true"><i><i className="ph-fill ph-flashlight " aria-hidden="true" /></i><i><i className="ph-fill ph-camera " aria-hidden="true" /></i></div>
    <div className="nt-home" aria-hidden="true" />
  </div>),

  LockPushInvite: (<div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--system pcz-b--LockPushInvite" hidden />
    <div className="nt-wall" aria-hidden="true"><img src="/scooch/friends-overhead.webp" alt="" /></div>
    <div className="nt-ldate">Thursday, December 11</div>
    <div className="nt-ltime">3:12</div>
    <div className="nt-dim" />
    <div className="nt-xwrap" style={{top: "96px"} as CSSProperties}>
      <div className="nt-x">
        <a className="nt-xhead" href="/scooch/MealInvite" data-go="MealInvite">
          {shared.PartNtAv}
          <span className="nt-push__b">
            <span className="nt-push__h"><b className="nt-push__t">Krittika</b><span className="nt-push__time">now</span></span>
            <span className="nt-push__x" style={{opacity: ".75"} as CSSProperties}>Invited you to Sunday dumplings</span>
          </span>
        </a>
        <div className="nt-inv">
          <img className="nt-inv__ph" src="/scooch/dumplings.webp" alt="Hands folding dumplings" />
          <div className="nt-inv__b">
            <span className="nt-inv__t sco-title">Sunday dumplings</span>
            <span className="nt-inv__m">Sun Dec 14, 1 PM<br />Vanessa's Dumpling House</span>
            <div className="bn bn--sm bn--brand nt-inv__table" role="img" aria-label="3 going: Krittika, Sihan and Ren. 2 seats left" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 210.0 90.4" width="210.0" height="90.4" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
                <defs>
                  <filter id="g3d652b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                  <filter id="g3d652b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                  <filter id="g3d652b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                  <filter id="g3d652b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                  <filter id="g3d652b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                  <filter id="g3d652b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                  <filter id="g3d652b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                  <filter id="g3d652b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                  <filter id="g3d652mute"><feColorMatrix type="saturate" values=".1" /></filter>
                  <filter id="g3d652tone"><feColorMatrix type="saturate" values=".92" /></filter>
                  <filter id="g3d652eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                  <clipPath id="g3c653"><circle cx="105.0" cy="29.4" r="12.5" /></clipPath>
                  <clipPath id="g3c654"><circle cx="133.0" cy="29.7" r="20.0" /></clipPath>
                  <clipPath id="g3c655"><circle cx="120.9" cy="56.4" r="20.2" /></clipPath>
                  <clipPath id="g3c656"><circle cx="93.1" cy="58.2" r="21.5" /></clipPath>
                </defs>
                <g data-dish="empty0">
                  <circle cx="105.0" cy="31.0" r="17.4" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d652b2)" />
                  <circle cx="105.0" cy="29.4" r="17.4" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                  <path d="M90.7 22.1A16.2 16.2 0 0 1 119.3 22.1" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="0.9" strokeLinecap="round" />
                  <circle cx="105.0" cy="29.4" r="12.5" fill="var(--g-well,#f4efe8)" />
                  <g clipPath="url(#g3c653)"><circle cx="105.0" cy="28.2" r="13.0" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="2.0" filter="url(#g3d652b1)" /></g>
                  <circle cx="105.0" cy="29.4" r="12.5" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                </g>
                <g data-person="ren" data-status="going" aria-label="Ren, going.">
                  <circle cx="133.0" cy="31.7" r="20.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d652b3)" />
                  <circle cx="133.0" cy="29.7" r="21.5" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c654)"><image href="/scooch/a-ren.webp" x="112.2" y="10.1" width="41.6" height="41.6" preserveAspectRatio="xMidYMid slice" filter="url(#g3d652tone)" transform="rotate(-1.0 133.0 29.7)" /></g>
                </g>
                <g data-person="open1" data-status="open" aria-label="Open spot">
                  <circle cx="79.3" cy="42.1" r="16.5" fill="var(--g-ghostbg,#fbf8f4)" />
                  <circle cx="79.3" cy="42.1" r="16.5" fill="none" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.00" strokeDasharray="4.0 3.3" strokeLinecap="round" />
                  <path d="M74.6 42.1H83.9M79.3 37.4V46.7" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.30" strokeLinecap="round" />
                </g>
                <g data-person="sihan" data-status="going" aria-label="Sihan, going.">
                  <circle cx="120.9" cy="58.4" r="21.0" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d652b3)" />
                  <circle cx="120.9" cy="56.4" r="21.7" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c655)"><image href="/scooch/a-sihan.webp" x="99.9" y="36.6" width="42.0" height="42.0" preserveAspectRatio="xMidYMid slice" filter="url(#g3d652tone)" transform="rotate(-3.3 120.9 56.4)" /></g>
                </g>
                <g data-person="krit" data-status="going" aria-label="Krittika, host, going.">
                  <circle cx="93.1" cy="60.4" r="22.3" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d652b3)" />
                  <circle cx="93.1" cy="58.2" r="23.1" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c656)"><image href="/scooch/a-krit.webp" x="70.8" y="37.2" width="44.7" height="44.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d652tone)" transform="rotate(-5.0 93.1 58.2)" /></g>
                </g>
              </svg></div>
            <span className="nt-inv__who">Krittika, Sihan and Ren are going</span>
            <span className="nt-inv__note"><b>Krittika</b>{" round 2. vanessa's unless you outvote me"}</span>
          </div>
        </div>
      </div>
      <div className="nt-menu">
        <a href="/scooch/RSVPNote" data-go="RSVPNote">Going<i className="ph-bold ph-check " aria-hidden="true" /></a>
        <a href="/scooch/RSVPMaybe" data-go="RSVPMaybe">Maybe<i className="ph ph-question " aria-hidden="true" /></a>
        <a href="/scooch/RSVPCantGo" data-go="RSVPCantGo">Can't go<i className="ph-bold ph-x " aria-hidden="true" /></a>
      </div>
    </div>
    <div className="nt-home" />
  </div>),

  LockPushVote: (<div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--system pcz-b--LockPushVote" hidden />
    <div className="nt-wall" aria-hidden="true"><img src="/scooch/friends-overhead.webp" alt="" /></div>
    <div className="nt-ldate">Friday, December 12</div>
    <div className="nt-ltime">4:30</div>
    <div className="nt-dim" />
    <div className="nt-xwrap" style={{top: "150px"} as CSSProperties}>
      <div className="nt-x">
        <a className="nt-xhead" href="/scooch/DeepLinkVote" data-go="DeepLinkVote">
          {shared.PartNtIc}
          <span className="nt-push__b">
            <span className="nt-ts"><i className="ph-bold ph-clock " aria-hidden="true" />Time Sensitive</span>
            <span className="nt-push__h"><b className="nt-push__t">Friday birria</b><span className="nt-push__time">now</span></span>
            <span className="nt-push__x">Vote closes at 5:30 PM. Waiting on you and Jonah.</span>
          </span>
        </a>
        <div className="nt-vrow">
          <img src="/scooch/r-birria-landia.webp" alt="" />
          <span className="nt-vrow__t">Birria-Landia<small>Food truck, 13 min walk</small></span>
          <span className="nt-yn" role="group" aria-label="Birria-Landia">
            <span className="nt-yn__b is-on" aria-label="Yes, selected"><i className="ph-bold ph-check " aria-hidden="true" /></span>
            <span className="nt-yn__b" aria-label="No"><i className="ph-bold ph-x " aria-hidden="true" /></span>
          </span>
        </div>
        <div className="nt-vrow">
          <img src="/scooch/r-diana.webp" alt="" />
          <span className="nt-vrow__t">Taqueria Diana<small>Mexican, 13 min walk</small></span>
          <span className="nt-yn" role="group" aria-label="Taqueria Diana">
            <span className="nt-yn__b" aria-label="Yes"><i className="ph-bold ph-check " aria-hidden="true" /></span>
            <span className="nt-yn__b" aria-label="No"><i className="ph-bold ph-x " aria-hidden="true" /></span>
          </span>
        </div>
        <div className="nt-vrow">
          <img src="/scooch/r-7thst.webp" alt="" />
          <span className="nt-vrow__t">7th Street Burger<small>Burgers, 17 min walk</small></span>
          <span className="nt-yn" role="group" aria-label="7th Street Burger">
            <span className="nt-yn__b" aria-label="Yes"><i className="ph-bold ph-check " aria-hidden="true" /></span>
            <span className="nt-yn__b is-on" aria-label="No, selected"><i className="ph-bold ph-x " aria-hidden="true" /></span>
          </span>
        </div>
        <div className="nt-xfoot">
          <span className="nt-sq" style={{"--r":"22px"} as CSSProperties} role="img" aria-label="Maya, Krittika, Matthew and Priya voted">
            <span className="nt-f" style={{"--r":"22px"} as CSSProperties}><img src="/scooch/a-maya.webp" alt="" /></span>
            <span className="nt-f" style={{"--r":"22px"} as CSSProperties}><img src="/scooch/a-krit.webp" alt="" /></span>
            <span className="nt-f" style={{"--r":"22px"} as CSSProperties}><img src="/scooch/a-matt.webp" alt="" /></span>
            <span className="nt-f nt-f--ini" style={{"--r":"22px"} as CSSProperties}>PS</span>
          </span>
          Maya, Krittika, Matthew and Priya voted
        </div>
      </div>
      <div className="nt-menu"><a href="/scooch/VoteDone" data-go="VoteDone">Send my votes<i className="ph ph-paper-plane-tilt " aria-hidden="true" /></a></div>
    </div>
    <div className="nt-home" />
  </div>),

  Maintenance: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--system pcz-b--Maintenance" hidden />
    <div className="sc__scroll" style={{paddingTop: "220px",alignItems: "center",textAlign: "center",gap: "14px"} as CSSProperties}>
      <span className="sz-moment" aria-hidden="true"><i className="ph ph-wrench" /></span>
      <span className="cr-t-title2">Back by 4:30 AM</span>
      <span className="cr-t-sub" style={{color: "var(--label-2)",maxWidth: "280px"} as CSSProperties}>A quick tune-up. Your meals, votes and ranks are safe.</span>
    </div>
  </div>),

  ModRemoved: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--system pcz-b--ModRemoved" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Activity" data-go="Activity" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis" />
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "110px",gap: "16px"} as CSSProperties}>
      <span className="cr-t-title1">Your reply was removed</span>
      <span className="cr-t-sub">On Jonah's Ayat post</span>
      <div className="cr-card" style={{padding: "14px",display: "flex",gap: "10px",background: "var(--surface-2)",boxShadow: "none"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
        <span className="cr-col">
          <b style={{fontSize: "15px"} as CSSProperties}>Dani</b>
          <span className="cr-t-sub" style={{color: "var(--label-2)",textDecoration: "line-through"} as CSSProperties}>[reply text hidden]</span>
        </span>
      </div>
      <div className="cr-list">
        <div className="cr-row-item"><span className="cr-grow">Rule</span><span className="cr-row-item__value">Spam or a scam</span></div>
        <div className="cr-row-item"><span className="cr-grow">Your account</span><span className="cr-row-item__value">In good standing</span></div>
      </div>
    </div>
    <div className="sc__bottom">
      <a className="cr-btn cr-btn--lg" href="/scooch/Help" data-go="Help" style={{background: "var(--fill-2)"} as CSSProperties}>Appeal</a>
      <a className="cr-btn cr-btn--plain" href="/scooch/Help" data-go="Help">Read the community rules</a>
    </div>
  </div>),

  Offline: (<div className="sc mx" data-theme="light">
    <i className="pcz pcz--system pcz-b--Offline" hidden />
    <div className="sc__scroll" style={{gap: "10px",paddingBottom: "190px"} as CSSProperties}>
      <div className="sc__top">
        <h1 className="cr-t-large" style={{margin: "0"} as CSSProperties}>Meals</h1>
        <span className="cr-row" style={{gap: "8px"} as CSSProperties}>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Activity" data-go="Activity" aria-label="Activity"><i className="ph ph-bell cr-ico" aria-hidden="true" /></a>
          <a className="ct-plan qp-plus" href="/scooch/Plan" data-go="Plan" aria-label="Plan a meal"><i className="ph-bold ph-plus" aria-hidden="true" /></a>
        </span>
      </div>
      <div className="cr-banner cr-banner--wait">
        <span className="cr-banner__icon"><i className="ph-bold ph-wifi-slash cr-ico" aria-hidden="true" /></span>
        <span className="cr-col cr-grow"><span className="cr-t-sub-em">You're offline</span><span className="cr-t-foot">Your vote sends when you're back.</span></span>
      </div>
      <div className="sec-h"><b>Needs you</b></div>
      {shared.PartCrCardCrSundayDumplings}
      <div className="sec-h"><b>Coming up</b></div>
      {shared.PartCrCardCrThursdayTacos}
      {shared.PartCrCardCrFridayBirria}
      <div className="sec-h"><b>Past</b></div>
      {shared.PartCrCardPlace}
    </div>
    <div className="sc__fade" />
    {shared.PartScBottomFeedMealsListsYouSearch}
  </div>),

  PhotoCredits: (<div className="sc sc--plain" data-theme="light" style={{height: "3000px"} as CSSProperties}>
    <i className="pcz pcz--system pcz-b--PhotoCredits" hidden />
    <div style={{padding: "60px 20px 40px",display: "flex",flexDirection: "column",gap: "6px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Legal" data-go="Legal" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-t-large" style={{marginTop: "8px"} as CSSProperties}>Photo credits</span>
      <span className="cr-t-foot" style={{marginBottom: "8px"} as CSSProperties}>Resized for the app. Photos marked generic show the same kind of dish, not this place.</span>
      <span className="cr-t-headline" style={{marginTop: "6px"} as CSSProperties}>Place photos</span>
      <div className="cr-col" style={{gap: "1px",padding: "9px 0",borderTop: ".5px solid var(--separator)"} as CSSProperties}>
        <span className="cr-t-sub-em">Birria-Landia</span>
        <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>Andre Carrotflower</span>
        <span className="cr-t-foot">CC BY-SA 4.0. Williamsburg truck, not the LES one</span>
        <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>https://commons.wikimedia.org/wiki/File:Birria-Landia_taco_truck_at_Macri_Triangle,_Williamsburg,_Brooklyn,_New_York_-_20221122.jpg</span>
      </div>
      <div className="cr-col" style={{gap: "1px",padding: "9px 0",borderTop: ".5px solid var(--separator)"} as CSSProperties}>
        <span className="cr-t-sub-em">Tacombi</span>
        <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>Billie Grace Ward from New York, USA</span>
        <span className="cr-t-foot">CC0. Financial District branch</span>
        <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>https://commons.wikimedia.org/wiki/File:Stylish_Outdoor_Dining,_Tacombi_(50742661047).jpg</span>
      </div>
      <div className="cr-col" style={{gap: "1px",padding: "9px 0",borderTop: ".5px solid var(--separator)"} as CSSProperties}>
        <span className="cr-t-sub-em">Taqueria Ramírez</span>
        <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>Thelmadatter</span>
        <span className="cr-t-foot">CC BY-SA 3.0. Generic suadero tacos, Mexico City</span>
        <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>https://commons.wikimedia.org/wiki/File:TacoSuaderoDF.JPG</span>
      </div>
      <div className="cr-col" style={{gap: "1px",padding: "9px 0",borderTop: ".5px solid var(--separator)"} as CSSProperties}>
        <span className="cr-t-sub-em">Taqueria Diana</span>
        <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>Eden, Janine and Jim from New York City</span>
        <span className="cr-t-foot">CC BY 2.0</span>
        <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>https://commons.wikimedia.org/wiki/File:Misoya_Taqueria_Diana_(51231547644).jpg</span>
      </div>
      <div className="cr-col" style={{gap: "1px",padding: "9px 0",borderTop: ".5px solid var(--separator)"} as CSSProperties}>
        <span className="cr-t-sub-em">The Dolar Shop</span>
        <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>Eden, Janine and Jim from New York City</span>
        <span className="cr-t-foot">CC BY 2.0. Cropped</span>
        <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>https://commons.wikimedia.org/wiki/File:The_Dolar_Shop_(50668033616).jpg</span>
      </div>
      <div className="cr-col" style={{gap: "1px",padding: "9px 0",borderTop: ".5px solid var(--separator)"} as CSSProperties}>
        <span className="cr-t-sub-em">Vanessa's</span>
        <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>fairlybuoyant</span>
        <span className="cr-t-foot">CC BY-SA 2.0</span>
        <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>https://www.flickr.com/photos/79823494@N00/14631808108</span>
      </div>
      <div className="cr-col" style={{gap: "1px",padding: "9px 0",borderTop: ".5px solid var(--separator)"} as CSSProperties}>
        <span className="cr-t-sub-em">Joe's Pizza</span>
        <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>Wil540 art</span>
        <span className="cr-t-foot">CC BY-SA 4.0</span>
        <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>https://commons.wikimedia.org/wiki/File:Joes_Pizza_2021.jpg</span>
      </div>
      <div className="cr-col" style={{gap: "1px",padding: "9px 0",borderTop: ".5px solid var(--separator)"} as CSSProperties}>
        <span className="cr-t-sub-em">Prince Street Pizza</span>
        <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>Rachel Kramer Bussel</span>
        <span className="cr-t-foot">CC BY 2.0</span>
        <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>https://commons.wikimedia.org/wiki/File:Prince_Street_Pizza_Sicilian_slice.jpg</span>
      </div>
      <div className="cr-col" style={{gap: "1px",padding: "9px 0",borderTop: ".5px solid var(--separator)"} as CSSProperties}>
        <span className="cr-t-sub-em">Jongro BBQ</span>
        <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>moso</span>
        <span className="cr-t-foot">CC BY 2.0. Generic Korean barbecue</span>
        <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>https://commons.wikimedia.org/wiki/File:Korean_Barbecue-Samgyeopsal-01.jpg</span>
      </div>
      <div className="cr-col" style={{gap: "1px",padding: "9px 0",borderTop: ".5px solid var(--separator)"} as CSSProperties}>
        <span className="cr-t-sub-em">Thursday Kitchen</span>
        <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>Startandstar</span>
        <span className="cr-t-foot">CC0. Generic Korean fried chicken</span>
        <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>https://commons.wikimedia.org/wiki/File:Yangnyeom_Chicken_Korean_fried_chicken.jpg</span>
      </div>
      <div className="cr-col" style={{gap: "1px",padding: "9px 0",borderTop: ".5px solid var(--separator)"} as CSSProperties}>
        <span className="cr-t-sub-em">Saigon Shack</span>
        <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>jonolist</span>
        <span className="cr-t-foot">CC BY-SA 2.0. Generic pho, Hanoi</span>
        <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>https://www.flickr.com/photos/46635911@N00/726927729</span>
      </div>
      <div className="cr-col" style={{gap: "1px",padding: "9px 0",borderTop: ".5px solid var(--separator)"} as CSSProperties}>
        <span className="cr-t-sub-em">KazuNori</span>
        <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>City Foodsters</span>
        <span className="cr-t-foot">CC BY 2.0. Generic hand roll</span>
        <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>https://commons.wikimedia.org/wiki/File:Negi_Toro_Hand_Roll.jpg</span>
      </div>
      <div className="cr-col" style={{gap: "1px",padding: "9px 0",borderTop: ".5px solid var(--separator)"} as CSSProperties}>
        <span className="cr-t-sub-em">Tompkins Square Bagels</span>
        <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>Eden, Janine and Jim (edenpictures)</span>
        <span className="cr-t-foot">CC BY 2.0</span>
        <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>https://www.flickr.com/photos/10485077@N06/52498390015</span>
      </div>
      <div className="cr-col" style={{gap: "1px",padding: "9px 0",borderTop: ".5px solid var(--separator)"} as CSSProperties}>
        <span className="cr-t-sub-em">7th Street Burger</span>
        <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>BanjoZebra</span>
        <span className="cr-t-foot">CC BY 4.0</span>
        <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>https://commons.wikimedia.org/wiki/File:7th_Street_Burger.jpg</span>
      </div>
      <div className="cr-col" style={{gap: "1px",padding: "9px 0",borderTop: ".5px solid var(--separator)"} as CSSProperties}>
        <span className="cr-t-sub-em">Xing Fu Tang</span>
        <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>BanjoZebra</span>
        <span className="cr-t-foot">CC BY 4.0</span>
        <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>https://commons.wikimedia.org/wiki/File:Xing_Fu_Tang_black_sesame_milk_tea.jpg</span>
      </div>
      <div className="cr-col" style={{gap: "1px",padding: "9px 0",borderTop: ".5px solid var(--separator)"} as CSSProperties}>
        <span className="cr-t-sub-em">The Halal Guys</span>
        <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>City Foodsters</span>
        <span className="cr-t-foot">CC BY 2.0. 53rd St cart, not the 14th St store</span>
        <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>https://commons.wikimedia.org/wiki/File:The_Halal_Guys_Making_Chicken_and_Rice_(9166925653).jpg</span>
      </div>
      <div className="cr-col" style={{gap: "1px",padding: "9px 0",borderTop: ".5px solid var(--separator)"} as CSSProperties}>
        <span className="cr-t-sub-em">Mamoun's</span>
        <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>tosh chiang (zzz_zzz)</span>
        <span className="cr-t-foot">CC BY 2.0. Cropped</span>
        <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>https://www.flickr.com/photos/42316425@N08/24951071130</span>
      </div>
      <div className="cr-col" style={{gap: "1px",padding: "9px 0",borderTop: ".5px solid var(--separator)"} as CSSProperties}>
        <span className="cr-t-sub-em">Ayat</span>
        <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>Eden, Janine and Jim from New York City</span>
        <span className="cr-t-foot">CC BY 2.0. Cropped to the awning</span>
        <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>https://commons.wikimedia.org/wiki/File:Ayat_Palestinian_Cuisine_(53730671478).jpg</span>
      </div>
      <div className="cr-col" style={{gap: "1px",padding: "9px 0",borderTop: ".5px solid var(--separator)"} as CSSProperties}>
        <span className="cr-t-sub-em">Thai Diner</span>
        <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>BanjoZebra</span>
        <span className="cr-t-foot">CC BY 4.0</span>
        <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>https://commons.wikimedia.org/wiki/File:Thai_Diner_disco_fries.jpg</span>
      </div>
      <div className="cr-col" style={{gap: "1px",padding: "9px 0",borderTop: ".5px solid var(--separator)"} as CSSProperties}>
        <span className="cr-t-sub-em">Dhamaka</span>
        <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>Transpoman</span>
        <span className="cr-t-foot">CC BY-SA 4.0</span>
        <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>https://commons.wikimedia.org/wiki/File:Dhamaka_NYC.jpg</span>
      </div>
      <div className="cr-col" style={{gap: "1px",padding: "9px 0",borderTop: ".5px solid var(--separator)"} as CSSProperties}>
        <span className="cr-t-sub-em">Szechuan Mountain House</span>
        <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>Transpoman</span>
        <span className="cr-t-foot">CC BY-SA 4.0</span>
        <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>https://commons.wikimedia.org/wiki/File:Szechuan_Mountain_House_East_Village.jpg</span>
      </div>
      <div className="cr-col" style={{gap: "1px",padding: "9px 0",borderTop: ".5px solid var(--separator)"} as CSSProperties}>
        <span className="cr-t-sub-em">Hamburger America</span>
        <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>BanjoZebra</span>
        <span className="cr-t-foot">CC BY 4.0</span>
        <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>https://commons.wikimedia.org/wiki/File:Hamburger_America_onion_burger_and_French_fries.jpg</span>
      </div>
      <div className="cr-col" style={{gap: "1px",padding: "9px 0",borderTop: ".5px solid var(--separator)"} as CSSProperties}>
        <span className="cr-t-sub-em">Kati Roll Company</span>
        <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>Andy Mitchell from Glasgow, UK</span>
        <span className="cr-t-foot">CC BY-SA 2.0. Generic chicken kati roll, not from the restaurant</span>
        <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>https://commons.wikimedia.org/wiki/File:Chicken_Kathi_Roll_(5646735923).jpg</span>
      </div>
      <span className="cr-t-headline" style={{marginTop: "18px"} as CSSProperties}>Ippudo, covers, albums and profile pictures</span>
      <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>Stand-in photos from Unsplash under the Unsplash License. Ippudo uses a generic ramen photo.</span>
      <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>unsplash.com/photos/DESJBCkFkF8</span>
      <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>unsplash.com/photos/BpmEx2YgqWM</span>
      <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>unsplash.com/photos/qHstBmpVA-I</span>
      <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>unsplash.com/photos/tlfjDBm-fXc</span>
      <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>unsplash.com/photos/uOcTHqSSD5g</span>
      <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>unsplash.com/photos/qom5MPOER-I</span>
      <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>unsplash.com/photos/gNAa2jhyshM</span>
      <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>unsplash.com/photos/kpz1Y1tikGM</span>
      <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>unsplash.com/photos/rioTUXsDImc</span>
      <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>unsplash.com/photos/DRTqdLhJe9E</span>
      <span className="cr-t-cap" style={{color: "var(--label-2)",wordBreak: "break-all"} as CSSProperties}>unsplash.com/photos/ySNo6Uq2z5k</span>
      <span className="cr-t-cap" style={{color: "var(--label-2)"} as CSSProperties}>Cuisine tiles and profile pictures are Unsplash stand-ins too</span>
    </div>
  </div>),

  ReduceTransparency: (<div className="sc mx cr-reduce-transparency" data-theme="light">
    <i className="pcz pcz--system pcz-b--ReduceTransparency" hidden />
    {shared.PartScScrollMealsNeeds}
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote}
  </div>),

  SoftUpdate: (<div className="sc mx" data-theme="light">
    <i className="pcz pcz--system pcz-b--SoftUpdate" hidden />
    <div className="sc__scroll" style={{gap: "10px",paddingBottom: "190px"} as CSSProperties}>
      <div className="sc__top">
        <h1 className="cr-t-large" style={{margin: "0"} as CSSProperties}>Meals</h1>
        <span className="cr-row" style={{gap: "8px"} as CSSProperties}>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Activity" data-go="Activity" aria-label="Activity"><i className="ph ph-bell cr-ico" aria-hidden="true" /></a>
          <a className="ct-plan qp-plus" href="/scooch/Plan" data-go="Plan" aria-label="Plan a meal"><i className="ph-bold ph-plus" aria-hidden="true" /></a>
        </span>
      </div>
      <div className="cr-banner cr-banner--stack">
        <span className="cr-banner__icon"><span className="app-icon sco-icon" style={{width: "28px",height: "28px",borderRadius: "7px"} as CSSProperties}>{shared.PartSvg}</span></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub-em">Update available</span>
          <div className="cr-banner__actions">
            <button className="cr-btn cr-btn--sm" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Update</button>
            <button className="cr-btn cr-btn--sm" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Later</button>
          </div>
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
    <div className="sc__fade" />
    {shared.PartScBottomFeedMealsListsYouSearch}
  </div>),

  Suspended: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--system pcz-b--Suspended" hidden />
    <div className="sc__scroll" style={{paddingTop: "170px",alignItems: "center",textAlign: "center",gap: "14px"} as CSSProperties}>
      <i className="ph ph-prohibit cr-ico" aria-hidden="true" style={{fontSize: "52px",color: "var(--label-3)"} as CSSProperties} />
      <span className="cr-t-title2">Posting is paused for 7 days</span>
      <span className="cr-t-sub" style={{maxWidth: "310px"} as CSSProperties}>You can still RSVP to your meals.</span>
      <div className="cr-list" style={{width: "100%",textAlign: "left"} as CSSProperties}>
        <div className="cr-row-item"><span className="cr-grow">Ends</span><span className="cr-row-item__value">Fri Dec 19</span></div>
        <a className="cr-row-item" href="/scooch/Help" data-go="Help"><span className="cr-grow">What happened</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
      </div>
    </div>
    <div className="sc__bottom">
      <a className="cr-btn cr-btn--lg" href="/scooch/Help" data-go="Help" style={{background: "var(--fill-2)"} as CSSProperties}>Appeal</a>
      <a className="cr-btn cr-btn--plain" href="/scooch/Meals" data-go="Meals">Go to my meals</a>
    </div>
  </div>),

  VoteRollback: (<div className="sc mx" data-theme="light">
    <i className="pcz pcz--system pcz-b--VoteRollback" hidden />
    {shared.PartCrNav}
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "10px"} as CSSProperties}>
      <i className="mtk mtk--birria" aria-hidden="true" hidden />
      {shared.PartCrColPickPlaceHow}
      <article className="cr-card " role="group" aria-label="Birria-Landia" aria-roledescription="vote card" data-actions="Approve, Veto, Why" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "stretch"} as CSSProperties}>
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
            <button className="cr-vote__btn cr-vote__btn--yes" style={{width: "44px",height: "44px",fontSize: "20px"} as CSSProperties} aria-label="Approve Birria-Landia" aria-pressed="false"><i className="ph-bold ph-check " aria-hidden="true" /></button>
          </div>
        </div>
      </article>
      {shared.PartCrCardTaqueriaDiana}
      {shared.PartCrCardThStreet}
    </div>
    <div className="cr-toast cr-glass" role="status" style={{position: "absolute",left: "16px",right: "16px",bottom: "108px",zIndex: "40",display: "flex",alignItems: "center",gap: "10px",padding: "12px 16px",borderRadius: "22px"} as CSSProperties}>
      <i className="ph-fill ph-warning-circle cr-ico" aria-hidden="true" />
      <span className="cr-t-sub-em">Couldn't save your approval</span>
      <a href="#" style={{color: "var(--label)",fontWeight: "600",textDecoration: "underline",marginLeft: "auto"} as CSSProperties}>Retry</a>
    </div>
    {shared.PartScBottomPSWaitingOn}
  </div>),

  Web404: (<div className="sc web" data-theme="light">
    <i className="pcz pcz--system pcz-b--Web404" hidden />
    {PartDivScoochPlanMeals}
    <div className="web-body" style={{position: "absolute",top: "0",left: "0",right: "0",bottom: "0",overflow: "hidden",padding: "128px 16px 110px",display: "flex",flexDirection: "column",gap: "14px"} as CSSProperties}><div className="cr-empty" style={{paddingTop: "120px"} as CSSProperties}>
        <span className="sz-moment" aria-hidden="true"><i className="ph ph-link-break" /></span>
        <span className="cr-t-title2">This link doesn't work</span>
        <span className="cr-t-sub">Ask whoever sent it for a new one.</span>
      </div></div>
    <div className="web__safari">
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></button>
      <span className="web__url cr-glass"><i className="ph-fill ph-lock-simple cr-ico--sm" aria-hidden="true" />scooch.club/m/x7k2q</span>
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="More"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></button>
    </div>
  </div>),

  WebAllergies: (<div className="sc web sz-safe" data-theme="light">
    <i className="pcz pcz--system pcz-b--WebAllergies" hidden />
    {PartDivScoochPlanMeals}
    <div className="web-body" style={{position: "absolute",top: "0",left: "0",right: "0",bottom: "0",overflow: "hidden",padding: "128px 16px 110px",display: "flex",flexDirection: "column",gap: "14px"} as CSSProperties}>
      <span className="cr-t-title2">Going to Friday birria</span>
      <label className="cr-field"><span className="cr-field__label">Your name</span><input className="cr-field__input" defaultValue="Priya" /></label>
      <div className="cr-col" style={{gap: "8px"} as CSSProperties}>
        <span className="cr-t-sub-em">Anything you can't eat?</span>
        <div className="cr-chips">
          <button className="cr-chip cr-press" aria-pressed="false"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />None</button>
          <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Shellfish</button>
          <button className="cr-chip sz-severe cr-press cr-chip--hard" aria-pressed="true" data-severity="severe"><i className="ph-bold ph-warning-circle" aria-hidden="true" />Peanuts<span className="sz-sev">Severe</span></button>
          <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Gluten</button>
          <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Dairy</button>
          <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">More…</button>
        </div>
        {shared.PartCrChipsVegetarianVeganHalalKosher}
      </div>
      <div className="cr-row" style={{gap: "10px",alignItems: "flex-start"} as CSSProperties}><i className="ph ph-shield-check cr-ico" aria-hidden="true" /><span className="cr-t-foot">Preview only. Your selections stay on this device.</span></div>
      <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/WebPrefs" data-go="WebPrefs">Next</a>
      {PartCrColDeleteMy}
    </div>
    <div className="web__safari">
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></button>
      <span className="web__url cr-glass"><i className="ph-fill ph-lock-simple cr-ico--sm" aria-hidden="true" />scooch.club/m/fri-birria/rsvp</span>
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="More"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></button>
    </div>
  </div>),

  WebCancelled: (<div className="sc web" data-theme="light">
    <i className="pcz pcz--system pcz-b--WebCancelled" hidden />
    {PartDivScoochPlanMeals}
    <div className="web-body" style={{position: "absolute",top: "0",left: "0",right: "0",bottom: "0",overflow: "hidden",padding: "128px 16px 110px",display: "flex",flexDirection: "column",gap: "14px"} as CSSProperties}>
      <div className="cr-empty" style={{paddingTop: "90px"} as CSSProperties}>
        <span className="sz-moment" aria-hidden="true"><i className="ph ph-calendar-x" /></span>
        <span className="cr-t-title2">Friday birria is off</span>
        <span className="cr-t-sub">Dani: “so sorry, family thing. rain check next week?”</span>
      </div>
      <div className="cr-col" style={{gap: "6px"} as CSSProperties}><div className="cr-row"><a className="cr-btn cr-btn--sm" href="/scooch/WebDeleteInfo" data-go="WebDeleteInfo" style={{background: "var(--fill-2)"} as CSSProperties}>Delete my info</a></div></div>
    </div>
    <div className="web__safari">
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></button>
      <span className="web__url cr-glass"><i className="ph-fill ph-lock-simple cr-ico--sm" aria-hidden="true" />scooch.club/m/fri-birria</span>
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="More"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></button>
    </div>
  </div>),

  WebCantGo: (<div className="sc web" data-theme="light">
    <i className="pcz pcz--system pcz-b--WebCantGo" hidden />
    {PartDivScoochPlanMeals}
    <div className="web-body" style={{position: "absolute",top: "0",left: "0",right: "0",bottom: "0",overflow: "hidden",padding: "128px 16px 110px",display: "flex",flexDirection: "column",gap: "14px"} as CSSProperties}>
      <div className="cr-empty" style={{paddingTop: "40px"} as CSSProperties}>
        <span className="sz-moment" aria-hidden="true"><i className="ph ph-hand-waving" /></span>
        <span className="cr-t-title2">Thanks for letting Dani know</span>
        <span className="cr-t-sub">You're off the guest list.</span>
      </div>
      <label className="cr-field"><span className="cr-field__label">Note to Dani</span><input className="cr-field__input" defaultValue="next time!! save me a taco" /></label>
      <a className="cr-btn cr-btn--lg" href="/scooch/WebRSVP" data-go="WebRSVP" style={{background: "var(--fill-2)"} as CSSProperties}>Change my answer</a>
      {PartCrColDeleteMy}
    </div>
    <div className="web__safari">
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></button>
      <span className="web__url cr-glass"><i className="ph-fill ph-lock-simple cr-ico--sm" aria-hidden="true" />scooch.club/m/fri-birria</span>
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="More"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></button>
    </div>
  </div>),

  WebDecided: (<div className="sc web" data-theme="light">
    <i className="pcz pcz--system pcz-b--WebDecided" hidden />
    {PartDivScoochPlanMeals}
    <div className="web-body" style={{position: "absolute",top: "0",left: "0",right: "0",bottom: "0",overflow: "hidden",padding: "128px 16px 110px",display: "flex",flexDirection: "column",gap: "14px"} as CSSProperties}>
      <div style={{position: "relative",height: "330px",margin: "-128px -16px 0"} as CSSProperties}>
        <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
        <span className="cr-scrim" />
        <div className="hero-over">
          <span className="cr-badge cr-badge--over">It's decided</span>
          <span className="cr-wordmark" style={{fontSize: "34px"} as CSSProperties}>Birria-Landia</span>
          <span style={{fontSize: "15px",fontWeight: "600"} as CSSProperties}>Fri Dec 12, 7:30 PM</span>
          <span style={{fontSize: "13px"} as CSSProperties}>{"Houston St & Bowery"}</span>
        </div>
      </div>
      <div className="cr-row"><span className="cr-pile">
          <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
          <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
          <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
          <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
          <span className="cr-pile__more">5 at the table</span>
        </span></div>
      <div className="mx-allergy" role="group" aria-label="Peanut allergy. No peanuts listed on the menu. Ask when you order. Visible only to you.">
        <span className="mx-allergy__ic" aria-hidden="true">
          <i className="ph ph-warning-circle " aria-hidden="true" />
          <i className="mx-allergy__lock"><i className="ph-fill ph-lock-simple " aria-hidden="true" /></i>
        </span>
        <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties} aria-hidden="true"><span className="mx-allergy__t">No peanuts listed</span><span className="cr-t-cap">Ask when you order</span></span>
      </div>
      <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
        <button className="cr-btn cr-press cr-btn--primary" style={{flex: "1"} as CSSProperties}><i className="ph-bold ph-navigation-arrow cr-ico--sm" aria-hidden="true" />Directions</button>
        <button className="cr-btn cr-press" style={{flex: "1",background: "var(--fill-2)"} as CSSProperties}><i className="ph ph-calendar-plus cr-ico--sm" aria-hidden="true" />Add to calendar</button>
      </div>
      <a className="cr-btn" href="/scooch/WebCantGo" data-go="WebCantGo" style={{alignSelf: "center",background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Can't go</a>
      {PartCrColDeleteMy}
    </div>
    <div className="web__safari">
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></button>
      <span className="web__url cr-glass"><i className="ph-fill ph-lock-simple cr-ico--sm" aria-hidden="true" />scooch.club/m/fri-birria</span>
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="More"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></button>
    </div>
  </div>),

  WebDeleteInfo: (<div className="sc web" data-theme="light">
    <i className="pcz pcz--system pcz-b--WebDeleteInfo" hidden />
    {PartDivScoochPlanMeals}
    {PartWebBodyFridayBirriaFri}
    <div className="web__safari">
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></button>
      <span className="web__url cr-glass"><i className="ph-fill ph-lock-simple cr-ico--sm" aria-hidden="true" />scooch.club/m/fri-birria</span>
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="More"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></button>
    </div>
    <div className="sc__dim" style={{zIndex: "45"} as CSSProperties} />
    <div className="gb-webdlg" role="alertdialog" aria-label="Delete your RSVP and allergies">
      <span className="cr-t-headline">Delete your RSVP and allergies for Friday birria?</span>
      <span className="cr-t-foot">Dani sees you as a guest who left.</span>
      <a className="cr-btn cr-btn--lg" href="/scooch/WebDeleted" data-go="WebDeleted" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Delete</a>
      <a className="cr-btn cr-btn--lg" href="/scooch/WebInviting" data-go="WebInviting" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Cancel</a>
    </div>
  </div>),

  WebDeleted: (<div className="sc web" data-theme="light">
    <i className="pcz pcz--system pcz-b--WebDeleted" hidden />
    {PartDivScoochPlanMeals}
    <div className="web-body" style={{position: "absolute",top: "0",left: "0",right: "0",bottom: "0",overflow: "hidden",padding: "128px 16px 110px",display: "flex",flexDirection: "column",gap: "14px"} as CSSProperties}><div className="cr-empty" style={{paddingTop: "110px"} as CSSProperties}>
        <span className="sz-moment" aria-hidden="true"><i className="ph ph-check" /></span>
        <span className="cr-t-title2">Your info is deleted</span>
        <span className="cr-t-sub">Dani sees you as a guest who left.</span>
        <a className="cr-btn cr-press cr-btn--lg" href="/scooch/WebRSVP" data-go="WebRSVP" style={{background: "var(--fill-2)",color: "var(--label)",marginTop: "12px",width: "160px",alignSelf: "center"} as CSSProperties}>Done</a>
      </div></div>
    <div className="web__safari">
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></button>
      <span className="web__url cr-glass"><i className="ph-fill ph-lock-simple cr-ico--sm" aria-hidden="true" />scooch.club/m/fri-birria</span>
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="More"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></button>
    </div>
  </div>),

  WebExpired: (<div className="sc web" data-theme="light">
    <i className="pcz pcz--system pcz-b--WebExpired" hidden />
    {PartDivScoochPlanMeals}
    <div className="web-body" style={{position: "absolute",top: "0",left: "0",right: "0",bottom: "0",overflow: "hidden",padding: "128px 16px 110px",display: "flex",flexDirection: "column",gap: "14px"} as CSSProperties}>
      <div className="cr-empty" style={{paddingTop: "80px"} as CSSProperties}>
        <span className="sz-moment" aria-hidden="true"><i className="ph ph-calendar-x" /></span>
        <span className="cr-t-title2">This meal already happened</span>
        <a className="cr-btn cr-btn--primary" href="/scooch/WebRSVP" data-go="WebRSVP" style={{marginTop: "12px"} as CSSProperties}>Plan your own</a>
      </div>
      <hr className="cr-hr" />
      <div className="cr-col" style={{gap: "6px"} as CSSProperties}>
        <span className="cr-t-sub-em">Not you?</span>
        <div className="cr-row"><a className="cr-btn cr-btn--sm cr-btn--danger" href="/scooch/WebDeleteInfo" data-go="WebDeleteInfo" style={{background: "var(--fill-2)"} as CSSProperties}>Delete my info</a></div>
      </div>
    </div>
    <div className="web__safari">
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></button>
      <span className="web__url cr-glass"><i className="ph-fill ph-lock-simple cr-ico--sm" aria-hidden="true" />scooch.club/m/fri-birria</span>
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="More"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></button>
    </div>
  </div>),

  WebFull: (<div className="sc web" data-theme="light">
    <i className="pcz pcz--system pcz-b--WebFull" hidden />
    {PartDivScoochPlanMeals}
    <div className="web-body" style={{position: "absolute",top: "0",left: "0",right: "0",bottom: "0",overflow: "hidden",padding: "128px 16px 110px",display: "flex",flexDirection: "column",gap: "14px"} as CSSProperties}>
      <div style={{position: "relative",height: "240px",margin: "-128px -16px 0"} as CSSProperties}>
        <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consommé from above" /></div>
        <span className="cr-scrim" />
        <div className="hero-over">
          <span className="cr-wordmark" style={{fontSize: "30px"} as CSSProperties}>Friday birria</span>
          <span style={{fontSize: "15px",fontWeight: "600"} as CSSProperties}>Fri Dec 12, 7:30 PM</span>
        </div>
      </div>
      <div className="cr-banner cr-banner--wait cr-banner--stack">
        <span className="cr-banner__icon"><i className="ph-bold ph-users cr-ico" aria-hidden="true" /></span>
        <span className="cr-col"><span className="cr-t-sub-em">This table is full</span><span className="cr-t-foot">Spots open if someone drops.</span></span>
      </div>
      <button className="cr-btn cr-press cr-btn--lg" style={{background: "var(--fill-2)"} as CSSProperties}><i className="ph ph-arrows-clockwise cr-ico--sm" aria-hidden="true" />Check again</button>
      {PartCrColDeleteMy}
    </div>
    <div className="web__safari">
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></button>
      <span className="web__url cr-glass"><i className="ph-fill ph-lock-simple cr-ico--sm" aria-hidden="true" />scooch.club/m/fri-birria</span>
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="More"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></button>
    </div>
  </div>),

  WebInviting: (<div className="sc web" data-theme="light">
    <i className="pcz pcz--system pcz-b--WebInviting" hidden />
    {PartDivScoochPlanMeals}
    {PartWebBodyFridayBirriaFri}
    <div className="web__safari">
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></button>
      <span className="web__url cr-glass"><i className="ph-fill ph-lock-simple cr-ico--sm" aria-hidden="true" />scooch.club/m/fri-birria</span>
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="More"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></button>
    </div>
  </div>),

  WebLegal: (<div className="sc web" data-theme="light">
    <i className="pcz pcz--system pcz-b--WebLegal" hidden />
    <div className="web-body" style={{position: "absolute",top: "0",left: "0",right: "0",bottom: "0",overflow: "hidden",padding: "72px 20px 110px",display: "flex",flexDirection: "column",gap: "14px"} as CSSProperties}>
      <span className="cr-row" style={{gap: "10px"} as CSSProperties}>
        <span className="app-icon sco-icon" style={{width: "32px",height: "32px",borderRadius: "7px"} as CSSProperties}>{shared.PartSvg}</span>
        <b style={{fontSize: "17px"} as CSSProperties}>scooch</b>
      </span>
      <span className="cr-t-large">Legal</span>
      <div className="f1-weblist">
        <a href="/scooch/WebLegal" data-go="WebLegal" className="f1-webrow"><span className="cr-grow">Terms of service</span><i className="ph-bold ph-caret-right cr-ico--sm" aria-hidden="true" /></a>
        <a href="/scooch/WebLegal" data-go="WebLegal" className="f1-webrow"><span className="cr-grow">Privacy policy</span><i className="ph-bold ph-caret-right cr-ico--sm" aria-hidden="true" /></a>
        <a href="/scooch/WebLegal" data-go="WebLegal" className="f1-webrow"><span className="cr-grow">Allergy disclaimer</span><i className="ph-bold ph-caret-right cr-ico--sm" aria-hidden="true" /></a>
        <a href="/scooch/WebLegal" data-go="WebLegal" className="f1-webrow"><span className="cr-grow">Community rules</span><i className="ph-bold ph-caret-right cr-ico--sm" aria-hidden="true" /></a>
      </div>
      <span style={{fontSize: "13px",color: "var(--label-2)"} as CSSProperties}>scooch is for 18+</span>
    </div>
    <div className="web__safari">
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/WebVote" data-go="WebVote" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="web__url cr-glass"><i className="ph-fill ph-lock-simple cr-ico--sm" aria-hidden="true" />scooch.club/legal</span>
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="More"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></button>
    </div>
  </div>),

  WebMaybe: (<div className="sc web" data-theme="light">
    <i className="pcz pcz--system pcz-b--WebMaybe" hidden />
    {PartDivScoochPlanMeals}
    <div className="web-body" style={{position: "absolute",top: "0",left: "0",right: "0",bottom: "0",overflow: "hidden",padding: "128px 16px 110px",display: "flex",flexDirection: "column",gap: "14px"} as CSSProperties}>
      <div className="cr-empty" style={{paddingTop: "40px"} as CSSProperties}><span className="sz-moment" aria-hidden="true"><i className="ph ph-question" /></span><span className="cr-t-title2">Marked as maybe</span></div>
      <label className="cr-field"><span className="cr-field__label">Your name</span><input className="cr-field__input" defaultValue="Priya" /></label>
      <a className="cr-btn cr-btn--lg" href="/scooch/WebRSVP" data-go="WebRSVP" style={{background: "var(--fill-2)"} as CSSProperties}>Change my answer</a>
      {PartCrColDeleteMy}
    </div>
    <div className="web__safari">
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></button>
      <span className="web__url cr-glass"><i className="ph-fill ph-lock-simple cr-ico--sm" aria-hidden="true" />scooch.club/m/fri-birria</span>
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="More"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></button>
    </div>
  </div>),

  WebMealOver: (<div className="sc web" data-theme="light">
    <i className="pcz pcz--system pcz-b--WebMealOver" hidden />
    {PartDivScoochPlanMeals}
    <div className="web-body" style={{position: "absolute",top: "0",left: "0",right: "0",bottom: "0",overflow: "hidden",padding: "128px 16px 110px",display: "flex",flexDirection: "column",gap: "14px"} as CSSProperties}>
      <div className="cr-col" style={{gap: "2px",marginTop: "4px"} as CSSProperties}>
        <span className="cr-wordmark" style={{fontSize: "30px",color: "var(--label)",textShadow: "none"} as CSSProperties}>Friday birria</span>
        <span className="cr-t-foot">Birria-Landia</span>
      </div>
      <div className="cr-row" style={{gap: "10px"} as CSSProperties}>{shared.PartCrPilePS}<span className="cr-t-sub-em">5 at the table</span></div>
      <div className="fl-grid f3-album" aria-label="Album, 5 photos">
        <span className="fl-t " aria-label="Photo from you"><div className="cr-photo "><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div></span>
        <span className="fl-t " aria-label="Photo from you"><div className="cr-photo "><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div></span>
        <span className="fl-t " aria-label="Photo from Maya"><div className="cr-photo "><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consomé" /></div></span>
        <span className="fl-t " aria-label="Photo from you"><div className="cr-photo "><img src="/scooch/taco-lime.webp" alt="Lime squeezed over tacos" /></div></span>
        <span className="fl-t " aria-label="Photo from Krittika"><div className="cr-photo "><img src="/scooch/tacos-dark.webp" alt="Crispy tacos with onion and cilantro" /></div></span>
      </div>
      <div className="cr-row" style={{gap: "8px"} as CSSProperties}>
        <a className="cr-btn cr-btn--primary" href="/scooch/ClaimRSVPs" data-go="ClaimRSVPs" style={{flex: "1"} as CSSProperties}>Get the app</a>
        <a className="cr-btn" href="/scooch/WebRSVP" data-go="WebRSVP" style={{flex: "1",background: "var(--fill-2)"} as CSSProperties}>Plan your own</a>
      </div>
      <div className="cr-row" style={{justifyContent: "center",gap: "8px"} as CSSProperties}><button className="cr-btn cr-btn--sm" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Delete my info</button></div>
    </div>
    <div className="web__safari">
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></button>
      <span className="web__url cr-glass"><i className="ph-fill ph-lock-simple cr-ico--sm" aria-hidden="true" />scooch.club/m/fri-birria</span>
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="More"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></button>
    </div>
  </div>),

  WebPrefs: (<div className="sc web" data-theme="light">
    <i className="pcz pcz--system pcz-b--WebPrefs" hidden />
    {PartDivScoochPlanMeals}
    <div className="web-body" style={{position: "absolute",top: "0",left: "0",right: "0",bottom: "0",overflow: "hidden",padding: "128px 16px 110px",display: "flex",flexDirection: "column",gap: "14px"} as CSSProperties}>
      <span className="cr-t-title2">Help pick the place</span>
      <div className="cr-col" style={{gap: "6px"} as CSSProperties}>
        <span className="cr-t-sub-em">Peanuts</span>
        <div className="cr-seg" role="tablist" aria-label="Peanuts severity">
          <button role="tab" aria-selected="false">Prefer to avoid</button>
          <button role="tab" aria-selected="false">Allergic</button>
          <button role="tab" aria-selected="true">Severe</button>
        </div>
      </div>
      <div className="cr-col" style={{gap: "8px"} as CSSProperties}>
        <span className="cr-t-sub-em">Max per person</span>
        <div className="cr-seg" role="tablist" aria-label="Budget">
          <button role="tab" aria-selected="false">$15</button>
          <button role="tab" aria-selected="true">$25</button>
          <button role="tab" aria-selected="false">$40</button>
          <button role="tab" aria-selected="false">Any</button>
        </div>
      </div>
      <div className="cr-col" style={{gap: "8px"} as CSSProperties}>
        <span className="cr-t-sub-em">In the mood for</span>
        <div className="cr-chips">
          <button className="cr-chip cr-press" aria-pressed="true"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />Mexican</button>
          <button className="cr-chip cr-press" aria-pressed="true"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />Ramen</button>
          <button className="cr-chip cr-press" aria-pressed="true"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />Korean</button>
          <button className="cr-chip cr-press" aria-pressed="false"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />Dumplings</button>
          <button className="cr-chip cr-press" aria-pressed="false"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />Thai</button>
          <button className="cr-chip cr-press" aria-pressed="false"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />Halal</button>
        </div>
      </div>
      <div className="cr-col" style={{gap: "8px"} as CSSProperties}>
        <span className="cr-t-sub-em">Not this time</span>
        <div className="cr-chips">
          <button className="cr-chip cr-press" aria-pressed="false"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />Pizza</button>
          <button className="cr-chip cr-press" aria-pressed="false"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />Burgers</button>
          <button className="cr-chip cr-press" aria-pressed="false"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />Sushi</button>
        </div>
      </div>
      <label className="cr-row" style={{gap: "10px",alignItems: "flex-start"} as CSSProperties}>
        <span style={{width: "22px",height: "22px",borderRadius: "6px",boxShadow: "inset 0 0 0 1.5px var(--label-2)",flex: "none"} as CSSProperties} role="checkbox" aria-checked="false" />
        <span className="cr-t-foot">Remember these for my next invite</span>
      </label>
      <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/WebVote" data-go="WebVote">Next</a>
      {PartCrColDeleteMy}
    </div>
    <div className="web__safari">
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></button>
      <span className="web__url cr-glass"><i className="ph-fill ph-lock-simple cr-ico--sm" aria-hidden="true" />scooch.club/m/fri-birria/prefs</span>
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="More"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></button>
    </div>
  </div>),

  WebRSVP: (<div className="sc web" data-theme="light">
    <i className="pcz pcz--system pcz-b--WebRSVP" hidden />
    {PartDivScoochPlanMeals}
    <div className="web-body" style={{position: "absolute",top: "0",left: "0",right: "0",bottom: "0",overflow: "hidden",padding: "128px 16px 110px",display: "flex",flexDirection: "column",gap: "14px"} as CSSProperties}>
      {PartDivFridayBirriaFri}
      <div className="cr-row"><span className="cr-pile">
          <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
          <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
          <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
          <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
          <span className="cr-pile__more">4 going</span>
        </span></div>
      <span className="cr-t-sub-em">Are you in?</span>
      <label className="cr-row" style={{gap: "10px",alignItems: "center",minHeight: "44px"} as CSSProperties}>
        <span style={{width: "22px",height: "22px",borderRadius: "6px",boxShadow: "inset 0 0 0 1.5px var(--label-2)",flex: "none"} as CSSProperties} role="checkbox" aria-checked="false" tabIndex={0} />
        <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>I'm 18 or older</span>
      </label>
      <div className="cr-rsvp">
        <a className="cr-btn cr-btn--primary" href="/scooch/WebAllergies" data-go="WebAllergies">Going</a>
        <a className="cr-btn" href="/scooch/WebMaybe" data-go="WebMaybe">Maybe</a>
        <a className="cr-btn" href="/scooch/WebCantGo" data-go="WebCantGo">Can't go</a>
      </div>
      {PartCrColDeleteMy}
    </div>
    <div className="web__safari">
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></button>
      <span className="web__url cr-glass"><i className="ph-fill ph-lock-simple cr-ico--sm" aria-hidden="true" />scooch.club/m/fri-birria</span>
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="More"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></button>
    </div>
  </div>),

  WebVote: (<div className="sc web" data-theme="light">
    <i className="pcz pcz--system pcz-b--WebVote" hidden />
    {PartDivScoochPlanMeals}
    <div className="web-body" style={{position: "absolute",top: "0",left: "0",right: "0",bottom: "0",overflow: "hidden",padding: "128px 16px 110px",display: "flex",flexDirection: "column",gap: "14px"} as CSSProperties}>
      <span className="cr-t-title2">Pick a place</span>
      <span className="cr-t-sub" style={{marginTop: "-8px",display: "inline-flex",alignItems: "center",gap: "5px"} as CSSProperties}>
        <i className="ph ph-clock cr-ico--sm" aria-hidden="true" />
        <a href="/scooch/WebVoteClosed" data-go="WebVoteClosed" style={{color: "inherit"} as CSSProperties}>Closes Fri 5:30 PM</a>
      </span>
      <span className="cr-t-foot" style={{display: "inline-flex",alignItems: "center",gap: "5px",marginTop: "-6px",color: "var(--label)"} as CSSProperties}><i className="ph ph-fork-knife cr-ico--sm" aria-hidden="true" />Dani asked for birria</span>
      <div className="cr-col" style={{gap: "6px"} as CSSProperties}>
        <article className="cr-card cr-place" style={{gridTemplateColumns: "96px 1fr",alignItems: "stretch"} as CSSProperties} aria-label="Birria-Landia. Mexican. 13 minute walk. Most of the group likes it" role="group">
          <span style={{position: "relative",display: "flex"} as CSSProperties}><div className="cr-photo cr-place__photo" style={{width: "96px",height: "auto",aspectRatio: "auto",minHeight: "100px"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div></span>
          <div className="cr-col" style={{gap: "4px",minWidth: "0"} as CSSProperties}>
            <span className="cr-row" style={{gap: "6px"} as CSSProperties}>
              <span className="cr-t-headline cr-ellipsis cr-grow">Birria-Landia</span>
              <a className="cr-btn cr-btn--plain" aria-expanded="true" style={{height: "24px",padding: "0",fontSize: "13px",color: "var(--label)",gap: "2px",flex: "none"} as CSSProperties}>Why?<i className="ph-bold ph-caret-up cr-ico--sm" aria-hidden="true" /></a>
            </span>
            <span className="cr-row" style={{gap: "8px"} as CSSProperties}>
              <span className="cr-t-foot cr-grow">Mexican</span>
              <span className="cr-t-foot cpx-walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />13 min</span>
            </span>
            <span className="cr-col" style={{gap: "2px",padding: "7px 10px",borderRadius: "10px",background: "var(--fill-2)"} as CSSProperties}>
              <span className="cr-t-cap2" style={{color: "var(--label-2)",letterSpacing: ".06em",fontWeight: "600"} as CSSProperties}>Why this pick</span>
              <span className="cr-t-cap" style={{color: "var(--label)"} as CSSProperties}>Most of the group likes it</span>
              <span className="cr-t-cap" style={{color: "var(--label)"} as CSSProperties}>Fits everyone's budget</span>
            </span>
            <div className="cr-row" style={{marginTop: "auto",gap: "8px"} as CSSProperties}>
              <span className="cr-badge" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}>You approved</span>
              <span className="cr-grow" />
              <button className="cr-vote__btn" style={{width: "44px",height: "44px",fontSize: "20px",background: "var(--fill-2)",color: "var(--label)"} as CSSProperties} aria-label="Veto Birria-Landia" aria-pressed="false"><i className="ph-bold ph-x " aria-hidden="true" /></button>
              <button className="cr-vote__btn" style={{width: "44px",height: "44px",fontSize: "20px",background: "var(--label)",color: "var(--bg)"} as CSSProperties} aria-label="Approve Birria-Landia" aria-pressed="true"><i className="ph-bold ph-check " aria-hidden="true" /></button>
            </div>
          </div>
        </article>
        {PartCrCardCrTaqueriaDiana}
        <article className="cr-card cr-place" style={{gridTemplateColumns: "96px 1fr",alignItems: "stretch"} as CSSProperties} aria-label="7th Street Burger. Burgers. 17 minute walk. Krittika and Matthew love it" role="group">
          <span style={{position: "relative",display: "flex"} as CSSProperties}>
            <div className="cr-photo cr-place__photo" style={{width: "96px",height: "auto",aspectRatio: "auto",minHeight: "100px"} as CSSProperties}><img src="/scooch/r-7thst.webp" alt="7th Street Burger sign" /></div>
            <span className="cr-badge cr-badge--over" style={{position: "absolute",top: "6px",left: "6px",zIndex: "5",fontSize: "11px"} as CSSProperties}>Wildcard</span>
          </span>
          <div className="cr-col" style={{gap: "4px",minWidth: "0"} as CSSProperties}>
            <span className="cr-row" style={{gap: "6px"} as CSSProperties}><span className="cr-t-headline cr-ellipsis cr-grow">7th Street Burger</span></span>
            <span className="cr-row" style={{gap: "8px"} as CSSProperties}>
              <span className="cr-t-foot cr-grow">Burgers</span>
              <span className="cr-t-foot cpx-walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />17 min</span>
            </span>
            <span className="cr-t-cap" style={{color: "var(--label-2)"} as CSSProperties}>Krittika and Matthew love it</span>
            <div className="cr-row" style={{marginTop: "auto",gap: "8px"} as CSSProperties}>
              <span className="cr-badge" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>You vetoed</span>
              <span className="cr-grow" />
              <button className="cr-vote__btn" style={{width: "44px",height: "44px",fontSize: "20px",background: "var(--label)",color: "var(--bg)"} as CSSProperties} aria-label="Veto 7th Street Burger" aria-pressed="true"><i className="ph-bold ph-x " aria-hidden="true" /></button>
              <button className="cr-vote__btn" style={{width: "44px",height: "44px",fontSize: "20px",background: "var(--fill-2)",color: "var(--label)"} as CSSProperties} aria-label="Approve 7th Street Burger" aria-pressed="false"><i className="ph-bold ph-check " aria-hidden="true" /></button>
            </div>
          </div>
        </article>
      </div>
      <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/WebVoted" data-go="WebVoted">Done voting</a>
      {PartCrColDeleteMy}
    </div>
    <div className="web__safari">
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></button>
      <span className="web__url cr-glass"><i className="ph-fill ph-lock-simple cr-ico--sm" aria-hidden="true" />scooch.club/m/fri-birria/vote</span>
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="More"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></button>
    </div>
  </div>),

  WebVoteClosed: (<div className="sc web" data-theme="light">
    <i className="pcz pcz--system pcz-b--WebVoteClosed" hidden />
    {PartDivScoochPlanMeals}
    <div className="web-body" style={{position: "absolute",top: "0",left: "0",right: "0",bottom: "0",overflow: "hidden",padding: "128px 16px 110px",display: "flex",flexDirection: "column",gap: "14px"} as CSSProperties}>
      <span className="cr-t-title2">Pick a place</span>
      <span className="cr-t-sub" style={{marginTop: "-8px",display: "inline-flex",alignItems: "center",gap: "5px"} as CSSProperties}><i className="ph ph-lock-simple cr-ico--sm" aria-hidden="true" />Closed Fri 5:30 PM</span>
      <div className="cr-banner cr-banner--stack" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}>
        <span className="cr-banner__icon" style={{color: "var(--bg)"} as CSSProperties}><i className="ph-fill ph-check-circle cr-ico" aria-hidden="true" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub-em">Vote closed</span>
          <span className="cr-t-foot" style={{color: "var(--bg)",opacity: ".8"} as CSSProperties}>It's Birria-Landia</span>
          <div className="cr-banner__actions"><a className="cr-btn cr-btn--sm" href="/scooch/WebDecided" data-go="WebDecided" style={{background: "var(--bg)",color: "var(--label)"} as CSSProperties}>See the plan</a></div>
        </span>
      </div>
      <div className="cr-col gb-locked" style={{gap: "6px"} as CSSProperties} aria-disabled="true">
        <article className="cr-card cr-place" style={{gridTemplateColumns: "96px 1fr",alignItems: "stretch"} as CSSProperties} aria-label="Birria-Landia. Mexican. 13 minute walk. Most of the group likes it" role="group">
          <span style={{position: "relative",display: "flex"} as CSSProperties}><div className="cr-photo cr-place__photo" style={{width: "96px",height: "auto",aspectRatio: "auto",minHeight: "100px"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div></span>
          <div className="cr-col" style={{gap: "4px",minWidth: "0"} as CSSProperties}>
            <span className="cr-row" style={{gap: "6px"} as CSSProperties}>
              <span className="cr-t-headline cr-ellipsis cr-grow">Birria-Landia</span>
              <a className="cr-btn cr-btn--plain" aria-expanded="false" style={{height: "24px",padding: "0",fontSize: "13px",color: "var(--label-2)",flex: "none"} as CSSProperties}>Why?</a>
            </span>
            <span className="cr-row" style={{gap: "8px"} as CSSProperties}>
              <span className="cr-t-foot cr-grow">Mexican</span>
              <span className="cr-t-foot cpx-walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />13 min</span>
            </span>
            <span className="cr-t-cap" style={{color: "var(--label-2)"} as CSSProperties}>Most of the group likes it</span>
            <div className="cr-row" style={{marginTop: "auto",gap: "8px"} as CSSProperties}>
              <span className="cr-badge" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Approved</span>
              <span className="cr-grow" />
              <button className="cr-vote__btn" style={{width: "44px",height: "44px",fontSize: "20px",background: "var(--fill-2)",color: "var(--label)"} as CSSProperties} aria-label="Veto Birria-Landia" aria-pressed="false"><i className="ph-bold ph-x " aria-hidden="true" /></button>
              <button className="cr-vote__btn" style={{width: "44px",height: "44px",fontSize: "20px",background: "var(--label)",color: "var(--bg)"} as CSSProperties} aria-label="Approve Birria-Landia" aria-pressed="true"><i className="ph-bold ph-check " aria-hidden="true" /></button>
            </div>
          </div>
        </article>
        {PartCrCardCrTaqueriaDiana}
        <article className="cr-card cr-place" style={{gridTemplateColumns: "96px 1fr",alignItems: "stretch"} as CSSProperties} aria-label="7th Street Burger. Burgers. 17 minute walk. Krittika and Matthew love it" role="group">
          <span style={{position: "relative",display: "flex"} as CSSProperties}>
            <div className="cr-photo cr-place__photo" style={{width: "96px",height: "auto",aspectRatio: "auto",minHeight: "100px",filter: "grayscale(1) brightness(.75)"} as CSSProperties}><img src="/scooch/r-7thst.webp" alt="7th Street Burger sign" /></div>
            <span className="cr-badge cr-badge--over" style={{position: "absolute",top: "6px",left: "6px",zIndex: "5",fontSize: "11px"} as CSSProperties}>Wildcard</span>
          </span>
          <div className="cr-col" style={{gap: "4px",minWidth: "0"} as CSSProperties}>
            <span className="cr-row" style={{gap: "6px"} as CSSProperties}><span className="cr-t-headline cr-ellipsis cr-grow" style={{textDecoration: "line-through"} as CSSProperties}>7th Street Burger</span></span>
            <span className="cr-row" style={{gap: "8px"} as CSSProperties}>
              <span className="cr-t-foot cr-grow">Burgers</span>
              <span className="cr-t-foot cpx-walk"><i className="ph ph-person-simple-walk cr-ico--sm" aria-hidden="true" />17 min</span>
            </span>
            <span className="cr-t-cap" style={{color: "var(--label-2)"} as CSSProperties}>Krittika and Matthew love it</span>
            <div className="cr-row" style={{marginTop: "auto",gap: "8px"} as CSSProperties}>
              <span className="cr-badge" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Vetoed</span>
              <span className="cr-grow" />
              <button className="cr-vote__btn" style={{width: "44px",height: "44px",fontSize: "20px",background: "var(--label)",color: "var(--bg)"} as CSSProperties} aria-label="Veto 7th Street Burger" aria-pressed="true"><i className="ph-bold ph-x " aria-hidden="true" /></button>
              <button className="cr-vote__btn" style={{width: "44px",height: "44px",fontSize: "20px",background: "var(--fill-2)",color: "var(--label)"} as CSSProperties} aria-label="Approve 7th Street Burger" aria-pressed="false"><i className="ph-bold ph-check " aria-hidden="true" /></button>
            </div>
          </div>
        </article>
      </div>
    </div>
    <div className="web__safari">
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></button>
      <span className="web__url cr-glass"><i className="ph-fill ph-lock-simple cr-ico--sm" aria-hidden="true" />scooch.club/m/fri-birria/vote</span>
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="More"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></button>
    </div>
  </div>),

  WebVoted: (<div className="sc web sz-voted" data-theme="light">
    <i className="pcz pcz--system pcz-b--WebVoted" hidden />
    {PartDivScoochPlanMeals}
    <div className="web-body" style={{position: "absolute",top: "0",left: "0",right: "0",bottom: "0",overflow: "hidden",padding: "128px 16px 110px",display: "flex",flexDirection: "column",gap: "14px"} as CSSProperties}>
      <div className="sz-voted__moment sz-voted__moment--web" role="status">
        <span className="sz-moment sz-moment--lg" aria-hidden="true"><i className="ph ph-check" /></span>
        <h1 className="sz-voted__h">Your vote's in</h1>
        <p className="sz-voted__sub">{"Sealed till Fri 5:30 PM. "}<a href="/scooch/WebDecided" data-go="WebDecided">Check back here for the pick.</a></p>
      </div>
      <div className="sz-voted__actions sz-voted__actions--web">
        <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/ClaimRSVPs" data-go="ClaimRSVPs">Get scooch</a>
        <a className="cr-btn cr-btn--plain cr-btn--lg sz-voted__alt" href="/scooch/WebVote" data-go="WebVote">Change my votes</a>
      </div>
      {PartCrColDeleteMy}
    </div>
    <div className="web__safari">
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></button>
      <span className="web__url cr-glass"><i className="ph-fill ph-lock-simple cr-ico--sm" aria-hidden="true" />scooch.club/m/fri-birria/vote</span>
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="More"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></button>
    </div>
  </div>),

  Widgets: (<div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--system pcz-b--Widgets" hidden />
    <div className="nt-wall" aria-hidden="true"><img src="/scooch/friends-overhead.webp" alt="" /></div>
    <div className="nt-home-grid">
      <div className="nt-stackw">
        <div className="cr-widget cr-widget--md nt-wmed">
          <div className="nt-wmed__t"><div className="bn bn--xs" role="img" aria-label="5 at the table: you, Krittika, Matthew, Maya and Priya. Birria-Landia" data-t3="mini"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 150.0 115.0" width="150.0" height="115.0" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
                <defs>
                  <filter id="g3d671b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                  <filter id="g3d671b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                  <filter id="g3d671b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                  <filter id="g3d671b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                  <filter id="g3d671b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                  <filter id="g3d671b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                  <filter id="g3d671b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                  <filter id="g3d671b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                  <filter id="g3d671mute"><feColorMatrix type="saturate" values=".1" /></filter>
                  <filter id="g3d671tone"><feColorMatrix type="saturate" values=".92" /></filter>
                  <filter id="g3d671eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                  <clipPath id="g3c672"><circle cx="75.0" cy="54.6" r="27.1" /></clipPath>
                  <clipPath id="g3c673"><circle cx="119.0" cy="49.1" r="11.8" /></clipPath>
                  <clipPath id="g3c674"><circle cx="34.4" cy="50.5" r="11.3" /></clipPath>
                  <clipPath id="g3c675"><circle cx="101.9" cy="95.6" r="11.4" /></clipPath>
                  <clipPath id="g3c676"><circle cx="53.4" cy="90.7" r="12.1" /></clipPath>
                </defs>
                <g data-dish="main0">
                  <circle cx="75.0" cy="57.6" r="33.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d671b4)" />
                  <circle cx="75.0" cy="54.6" r="33.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                  <path d="M47.9 40.7A30.7 30.7 0 0 1 102.1 40.7" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="1.7" strokeLinecap="round" />
                  <g>
                    <image href="/scooch/tacos-dark.webp" x="34.4" y="11.8" width="81.2" height="81.2" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c672)" />
                    <circle cx="75.0" cy="54.6" r="27.1" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                  </g>
                </g>
                <g data-person="priya" data-status="going" aria-label="Priya, going.">
                  <circle cx="93.7" cy="19.9" r="12.3" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d671b2)" />
                  <circle cx="93.7" cy="18.8" r="12.8" fill="var(--g-ring,#f5eee2)" />
                  <circle cx="93.7" cy="18.8" r="11.8" fill="var(--g-t-crema,#f2ebdf)" />
                  <text x="93.7" y="21.6" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="8.0" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.2">PS</text>
                </g>
                <g data-person="maya" data-status="going" aria-label="Maya, going.">
                  <circle cx="119.0" cy="50.3" r="12.3" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d671b2)" />
                  <circle cx="119.0" cy="49.1" r="12.8" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c673)"><image href="/scooch/a-maya.webp" x="106.7" y="37.5" width="24.6" height="24.6" preserveAspectRatio="xMidYMid slice" filter="url(#g3d671tone)" transform="rotate(-3.0 119.0 49.1)" /></g>
                </g>
                <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                  <circle cx="34.4" cy="51.7" r="11.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d671b1)" />
                  <circle cx="34.4" cy="50.5" r="12.3" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c674)"><image href="/scooch/a-matt.webp" x="22.6" y="39.4" width="23.5" height="23.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d671tone)" transform="rotate(2.8 34.4 50.5)" /></g>
                </g>
                <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                  <circle cx="101.9" cy="96.8" r="11.9" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d671b1)" />
                  <circle cx="101.9" cy="95.6" r="12.4" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c675)"><image href="/scooch/a-krit.webp" x="90.0" y="84.5" width="23.7" height="23.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d671tone)" transform="rotate(2.0 101.9 95.6)" /></g>
                </g>
                <g data-person="dani" data-status="going" aria-label="You, host, going.">
                  <circle cx="53.4" cy="91.9" r="12.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d671b2)" />
                  <circle cx="53.4" cy="90.7" r="13.1" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c676)"><image href="/scooch/a-dani.webp" x="40.8" y="78.8" width="25.3" height="25.3" preserveAspectRatio="xMidYMid slice" filter="url(#g3d671tone)" transform="rotate(-4.3 53.4 90.7)" /></g>
                </g>
              </svg></div></div>
          <div className="nt-wmed__b">
            <span className="cr-t-cap2" style={{color: "var(--ink)"} as CSSProperties}>Tonight, 7:30 PM</span>
            <span className="cr-t-headline">Friday birria</span>
            <span className="cr-t-foot">Birria-Landia</span>
            <span className="cr-grow" />
            <span className="nt-wmed__leave"><b>7:15</b>{" Leave by"}</span>
          </div>
        </div>
        <span className="nt-sdots" aria-hidden="true"><i className="is-on" /><i /><i /></span>
      </div>
      <div className="cr-row" style={{gap: "24px"} as CSSProperties}>
        <div className="cr-widget">
          <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-ayat.webp" alt="Ayat's green awning on Avenue C" /></div>
          <div className="cr-photo__scrim" style={{height: "70%"} as CSSProperties} />
          <div className="cr-photo__over" style={{left: "12px",bottom: "12px",right: "12px",display: "flex",flexDirection: "column",gap: "2px"} as CSSProperties}>
            <span className="cr-row" style={{gap: "6px"} as CSSProperties}>
              <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-jonah.webp" alt="" /></span>
              <b style={{fontSize: "13px"} as CSSProperties}>Jonah</b>
            </span>
            <span style={{fontSize: "13px",fontWeight: "600"} as CSSProperties}>ranked Ayat #3</span>
          </div>
        </div>
        <div className="cr-widget" style={{background: "var(--surface)",color: "var(--label)",padding: "14px",display: "flex",flexDirection: "column",gap: "6px"} as CSSProperties}>
          <span className="cr-t-cap2" style={{color: "var(--label-2)"} as CSSProperties}>Needs you</span>
          <span className="cr-t-headline">Sunday dumplings</span>
          <span className="cr-t-foot">Krittika invited you</span>
          <span className="cr-grow" />
          <span className="cr-badge" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}>RSVP</span>
        </div>
      </div>
    </div>
  </div>),

  WidgetsTinted: (<div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--system pcz-b--WidgetsTinted" hidden />
    <div className="lock" style={{background: "linear-gradient(165deg,#1d2633,#3b4a5c 60%,#141a22)"} as CSSProperties} />
    <div style={{position: "absolute",top: "64px",left: "16px",right: "16px",zIndex: "5",display: "flex",flexDirection: "column",gap: "14px",alignItems: "center",color: "#fff"} as CSSProperties}>
      <span style={{fontSize: "12px",color: "rgba(255,255,255,.6)",textTransform: "uppercase",letterSpacing: ".08em"} as CSSProperties}>Lock Screen</span>
      <div className="cr-row" style={{gap: "12px"} as CSSProperties}><div style={{width: "170px",height: "72px",borderRadius: "16px",background: "rgba(255,255,255,.18)",WebkitBackdropFilter: "blur(10px)",backdropFilter: "blur(10px)",padding: "8px 12px",display: "flex",flexDirection: "column",justifyContent: "center",gap: "2px"} as CSSProperties}>
          <b style={{fontSize: "15px"} as CSSProperties}>Friday birria</b>
          <span style={{fontSize: "13px",opacity: ".85"} as CSSProperties}>Vote closes 5:30 PM</span>
        </div></div>
      <span style={{fontSize: "12px",color: "rgba(255,255,255,.6)",textTransform: "uppercase",letterSpacing: ".08em",marginTop: "14px"} as CSSProperties}>Home Screen, tinted</span>
      <div className="cr-row" style={{gap: "20px"} as CSSProperties}>
        <div className="cr-widget" style={{background: "rgba(120,170,255,.16)",color: "#cfe0ff",padding: "14px",display: "flex",flexDirection: "column",gap: "6px"} as CSSProperties}>
          <span style={{fontSize: "11px",opacity: ".8"} as CSSProperties}>Needs you</span>
          <b style={{fontSize: "17px"} as CSSProperties}>Sunday dumplings</b>
          <span style={{fontSize: "13px",opacity: ".85"} as CSSProperties}>Krittika invited you</span>
          <span className="cr-grow" />
          <span style={{alignSelf: "flex-start",fontSize: "12px",fontWeight: "700",padding: "3px 8px",borderRadius: "999px",boxShadow: "inset 0 0 0 1.5px currentColor"} as CSSProperties}>RSVP</span>
        </div>
        <div className="cr-widget">
          <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0",filter: "grayscale(1) sepia(.3) hue-rotate(180deg) brightness(.8)"} as CSSProperties}><img src="/scooch/r-ayat.webp" alt="Ayat's green awning on Avenue C" /></div>
          <span className="cr-scrim" />
          <div className="cr-photo__over" style={{left: "12px",bottom: "12px",right: "12px",display: "flex",flexDirection: "column",gap: "2px",color: "#cfe0ff"} as CSSProperties}><b style={{fontSize: "13px"} as CSSProperties}>Jonah</b><span style={{fontSize: "13px",fontWeight: "600"} as CSSProperties}>ranked Ayat #3</span></div>
        </div>
      </div>
      <span style={{fontSize: "12px",color: "rgba(255,255,255,.6)",textTransform: "uppercase",letterSpacing: ".08em",marginTop: "14px"} as CSSProperties}>Home Screen, clear</span>
      <div className="cr-widget" style={{background: "rgba(255,255,255,.08)",WebkitBackdropFilter: "blur(6px)",backdropFilter: "blur(6px)",boxShadow: "inset 0 0 0 1px rgba(255,255,255,.25)",padding: "14px",display: "flex",flexDirection: "column",gap: "6px"} as CSSProperties}>
        <span style={{fontSize: "11px",opacity: ".8"} as CSSProperties}>Next meal</span>
        <b style={{fontSize: "17px"} as CSSProperties}>Friday birria</b>
        <span style={{fontSize: "13px",opacity: ".85"} as CSSProperties}>Fri 7:30 PM</span>
        <span className="cr-grow" />
        <span style={{alignSelf: "flex-start",fontSize: "12px",fontWeight: "700",padding: "3px 8px",borderRadius: "999px",boxShadow: "inset 0 0 0 1.5px currentColor"} as CSSProperties}>Vote</span>
      </div>
    </div>
  </div>),

  WidgetsXL: (<div className="sc sc--ink" data-theme="dark" style={{height: "1010px"} as CSSProperties}>
    <i className="pcz pcz--system pcz-b--WidgetsXL" hidden />
    <div className="nt-wall" aria-hidden="true"><img src="/scooch/friends-overhead.webp" alt="" /></div>
    <div className="nt-xlcol">
      <div className="nt-cap2">6:58 PM</div>
      <div className="cr-widget nt-wxl">
        <div className="nt-wxl__h">
          <span className="cr-t-cap2" style={{color: "var(--ink)"} as CSSProperties}>Tonight, 7:30 PM</span>
          <span className="nt-wxl__t sco-title">Friday birria</span>
          <span className="cr-t-foot">{"Birria-Landia, Houston St & Bowery"}</span>
        </div>
        <div className="nt-wxl__table"><div className="bn bn--lg" role="img" aria-label="5 at the table: you, Krittika, Matthew, Maya and Priya. Birria-Landia" data-t3="hero"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 300.0 230.8" width="300.0" height="230.8" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
              <defs>
                <filter id="g3d677b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d677b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d677b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d677b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d677b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d677b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d677b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d677b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d677mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d677tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d677eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c678"><circle cx="150.0" cy="110.8" r="54.3" /></clipPath>
                <clipPath id="g3c679"><circle cx="239.5" cy="98.9" r="25.4" /></clipPath>
                <clipPath id="g3c680"><circle cx="67.4" cy="101.7" r="24.3" /></clipPath>
                <clipPath id="g3c681"><circle cx="204.6" cy="193.5" r="24.5" /></clipPath>
                <clipPath id="g3c682"><circle cx="106.1" cy="183.4" r="26.1" /></clipPath>
              </defs>
              <g data-dish="main0">
                <circle cx="150.0" cy="116.7" r="66.2" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d677b7)" />
                <circle cx="150.0" cy="110.8" r="66.2" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M95.7 83.0A61.5 61.5 0 0 1 204.3 83.0" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="3.3" strokeLinecap="round" />
                <g>
                  <image href="/scooch/tacos-dark.webp" x="68.6" y="25.0" width="162.8" height="162.8" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c678)" />
                  <circle cx="150.0" cy="110.8" r="54.3" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                </g>
              </g>
              <g data-person="priya" data-status="going" aria-label="Priya, going.">
                <circle className="hit" cx="188.1" cy="37.1" r="29.2" fill="transparent" />
                <circle cx="188.1" cy="39.6" r="26.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d677b3)" />
                <circle cx="188.1" cy="37.1" r="27.1" fill="var(--g-ring,#f5eee2)" />
                <circle cx="188.1" cy="37.1" r="25.2" fill="var(--g-t-crema,#f2ebdf)" />
                <text x="188.1" y="43.3" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="17.2" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
              </g>
              <g data-person="maya" data-status="going" aria-label="Maya, going.">
                <circle className="hit" cx="239.5" cy="98.9" r="29.4" fill="transparent" />
                <circle cx="239.5" cy="101.4" r="26.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d677b3)" />
                <circle cx="239.5" cy="98.9" r="27.3" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c679)"><image href="/scooch/a-maya.webp" x="213.1" y="74.0" width="52.9" height="52.9" preserveAspectRatio="xMidYMid slice" filter="url(#g3d677tone)" transform="rotate(-3.0 239.5 98.9)" /></g>
              </g>
              <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                <circle className="hit" cx="67.4" cy="101.7" r="28.3" fill="transparent" />
                <circle cx="67.4" cy="104.1" r="25.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d677b3)" />
                <circle cx="67.4" cy="101.7" r="26.1" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c680)"><image href="/scooch/a-matt.webp" x="42.1" y="77.9" width="50.6" height="50.6" preserveAspectRatio="xMidYMid slice" filter="url(#g3d677tone)" transform="rotate(2.8 67.4 101.7)" /></g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                <circle className="hit" cx="204.6" cy="193.5" r="28.5" fill="transparent" />
                <circle cx="204.6" cy="195.9" r="25.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d677b3)" />
                <circle cx="204.6" cy="193.5" r="26.3" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c681)"><image href="/scooch/a-krit.webp" x="179.2" y="169.5" width="50.9" height="50.9" preserveAspectRatio="xMidYMid slice" filter="url(#g3d677tone)" transform="rotate(2.0 204.6 193.5)" /></g>
              </g>
              <g data-person="dani" data-status="going" aria-label="You, host, going.">
                <circle className="hit" cx="106.1" cy="183.4" r="30.1" fill="transparent" />
                <circle cx="106.1" cy="186.0" r="27.1" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d677b3)" />
                <circle cx="106.1" cy="183.4" r="28.0" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c682)"><image href="/scooch/a-dani.webp" x="78.9" y="157.9" width="54.3" height="54.3" preserveAspectRatio="xMidYMid slice" filter="url(#g3d677tone)" transform="rotate(-4.3 106.1 183.4)" /></g>
              </g>
            </svg></div></div>
        <div className="nt-wxl__stats"><span><b style={{color: "var(--ink)"} as CSSProperties}>7:15</b>Leave by</span><span><b>13 min</b>Walk</span><span><b>5</b>At the table</span></div>
      </div>
      <div className="nt-cap2">9:40 PM</div>
      <div className="cr-widget nt-wxl">
        <div className="nt-wxl__h">
          <span className="cr-t-cap2" style={{color: "var(--label-2)"} as CSSProperties}>Tonight</span>
          <span className="nt-wxl__t sco-title">Friday birria</span>
          <span className="cr-t-foot">The album's open till Fri</span>
        </div>
        <div className="nt-wxl__table"><div className="bn bn--md" role="img" aria-label="5 at the table, done: you, Krittika, Matthew, Maya and Priya" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 240.0 179.8" width="240.0" height="179.8" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
              <defs>
                <filter id="g3d683b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d683b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d683b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d683b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d683b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d683b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d683b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d683b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d683mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d683tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d683eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c684"><circle cx="93.5" cy="33.9" r="15.6" /></clipPath>
                <clipPath id="g3c685"><circle cx="121.0" cy="142.8" r="14.3" /></clipPath>
                <clipPath id="g3c686"><circle cx="120.0" cy="85.5" r="39.8" /></clipPath>
                <mask id="g3m687" maskUnits="userSpaceOnUse" x="71.4" y="37.0" width="97.2" height="97.2">
                  <rect x="71.4" y="37.0" width="97.2" height="97.2" fill="#fff" />
                  <circle cx="155.7" cy="70.1" r="8.1" fill="#000" />
                  <circle cx="157.2" cy="80.3" r="9.2" fill="#000" />
                  <circle cx="158.6" cy="90.6" r="8.1" fill="#000" />
                </mask>
                <clipPath id="g3c688"><circle cx="190.4" cy="76.8" r="18.9" /></clipPath>
                <clipPath id="g3c689"><circle cx="55.0" cy="79.0" r="18.1" /></clipPath>
                <clipPath id="g3c690"><circle cx="163.0" cy="151.2" r="18.2" /></clipPath>
                <clipPath id="g3c691"><circle cx="85.4" cy="143.3" r="19.4" /></clipPath>
              </defs>
              <g data-dish="side1">
                <circle cx="93.5" cy="35.6" r="19.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d683b2)" />
                <circle cx="93.5" cy="33.9" r="19.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M77.9 25.9A17.7 17.7 0 0 1 109.0 25.9" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="1.0" strokeLinecap="round" />
                <g>
                  <g clipPath="url(#g3c684)"><image href="/scooch/taco-lime.webp" x="68.5" y="-28.8" width="71.7" height="71.7" preserveAspectRatio="xMidYMid slice" transform="rotate(-14 93.5 33.9)" /></g>
                  <circle cx="93.5" cy="33.9" r="15.6" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                </g>
              </g>
              <g data-dish="side2">
                <circle cx="121.0" cy="144.4" r="17.4" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d683b2)" />
                <circle cx="121.0" cy="142.8" r="17.4" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M106.8 135.5A16.2 16.2 0 0 1 135.3 135.5" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="0.9" strokeLinecap="round" />
                <g>
                  <g clipPath="url(#g3c685)"><image href="/scooch/birria-dip.webp" x="88.2" y="106.5" width="60.0" height="60.0" preserveAspectRatio="xMidYMid slice" transform="rotate(18 121.0 142.8)" /></g>
                  <circle cx="121.0" cy="142.8" r="14.3" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                </g>
              </g>
              <g data-dish="main0">
                <circle cx="120.0" cy="89.9" r="48.6" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d683b5)" />
                <circle cx="120.0" cy="85.5" r="48.6" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M80.2 65.1A45.2 45.2 0 0 1 159.8 65.1" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="2.4" strokeLinecap="round" />
                <g mask="url(#g3m687)">
                  <g clipPath="url(#g3c686)"><g filter="url(#g3d683eaten)"><image href="/scooch/tacos-dark.webp" x="60.3" y="22.6" width="119.5" height="119.5" preserveAspectRatio="xMidYMid slice" /></g></g>
                  <circle cx="120.0" cy="85.5" r="39.8" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                </g>
              </g>
              <g data-person="priya" data-status="going" aria-label="Priya, going.">
                <circle cx="150.0" cy="30.1" r="19.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d683b2)" />
                <circle cx="150.0" cy="28.2" r="20.2" fill="var(--g-ring,#f5eee2)" />
                <circle cx="150.0" cy="28.2" r="18.8" fill="var(--g-t-crema,#f2ebdf)" />
                <text x="150.0" y="32.8" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="12.8" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
              </g>
              <g data-person="maya" data-status="going" aria-label="Maya, going.">
                <circle cx="190.4" cy="78.7" r="19.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d683b2)" />
                <circle cx="190.4" cy="76.8" r="20.4" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c688)"><image href="/scooch/a-maya.webp" x="170.7" y="58.2" width="39.4" height="39.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d683tone)" transform="rotate(-3.0 190.4 76.8)" /></g>
              </g>
              <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                <circle cx="55.0" cy="80.8" r="18.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d683b2)" />
                <circle cx="55.0" cy="79.0" r="19.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c689)"><image href="/scooch/a-matt.webp" x="36.2" y="61.3" width="37.7" height="37.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d683tone)" transform="rotate(2.8 55.0 79.0)" /></g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                <circle cx="163.0" cy="153.0" r="18.9" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d683b2)" />
                <circle cx="163.0" cy="151.2" r="19.6" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c690)"><image href="/scooch/a-krit.webp" x="144.0" y="133.3" width="37.9" height="37.9" preserveAspectRatio="xMidYMid slice" filter="url(#g3d683tone)" transform="rotate(2.0 163.0 151.2)" /></g>
              </g>
              <g data-person="dani" data-status="going" aria-label="You, host, going.">
                <circle cx="85.4" cy="145.2" r="20.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d683b3)" />
                <circle cx="85.4" cy="143.3" r="20.9" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c691)"><image href="/scooch/a-dani.webp" x="65.2" y="124.3" width="40.4" height="40.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d683tone)" transform="rotate(-4.3 85.4 143.3)" /></g>
              </g>
            </svg></div></div>
        <div className="nt-wxl__alb">
          <img src="/scooch/taco-lime.webp" alt="" />
          <img src="/scooch/birria-dip.webp" alt="" />
          <img src="/scooch/birria-overhead.webp" alt="" />
          <img src="/scooch/tacos-dark.webp" alt="" />
          <img src="/scooch/r-birria-landia.webp" alt="" />
        </div>
        <span className="nt-wxl__cap">You, Maya and Krittika added 5 photos</span>
      </div>
    </div>
  </div>),
};
