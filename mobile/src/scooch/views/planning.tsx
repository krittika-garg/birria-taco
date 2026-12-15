import type { CSSProperties } from 'react';
import * as shared from './shared';

const PartNmSumWhoMayaKrittika = (<div className="nm-sum" role="list">
  {shared.PartNmSumRowWhoMaya}
  <a className="nm-sum__row" href="/scooch/When" data-go="When" aria-label="When: Fri, Dec 19, 7:30 PM. Edit">
    <span className="nm-sum__ic"><i className="ph ph-calendar-blank" aria-hidden="true" /></span>
    <span className="nm-sum__t"><small>When</small><b>Fri, Dec 19, 7:30 PM</b></span>
    <span className="nm-sum__edit">Edit</span>
  </a>
</div>);
const PartNmScrollWhoMayaKrittika = (<div className="nm-scroll">
  {PartNmSumWhoMayaKrittika}
  <h2 className="nm-q">Where?</h2>
  <div className="nm-seg" role="tablist">
    <a role="tab" className="nm-seg__t" href="/scooch/WhereHere" data-go="WhereHere" aria-selected="false">Pick a place</a>
    <a role="tab" className="nm-seg__t" href="/scooch/WhereVote" data-go="WhereVote" aria-selected="true">Let them vote</a>
  </div>
  <div className="nm-chips" role="group">
    <button className="nm-chip" aria-pressed="true">Anything</button>
    <button className="nm-chip" aria-pressed="false">Tacos</button>
    <button className="nm-chip" aria-pressed="false">Pizza</button>
    <button className="nm-chip" aria-pressed="false">Dumplings</button>
    <button className="nm-chip" aria-pressed="false">Cheap</button>
    <button className="nm-chip" aria-pressed="false">Somewhere new</button>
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
    <div className="nm-place" aria-label="Taqueria Diana, Mexican, 13 min. Krittika's top 5">
      <span className="nm-thumb"><img src="/scooch/r-diana.webp" alt="Taqueria Diana storefront on 2nd Ave" /></span>
      <span className="nm-place__t">
        <b>Taqueria Diana</b>
        <small>Mexican, 13 min</small>
        <span className="nm-why">
          <span className="nm-stack nm-stack--xs" aria-hidden="true"><span className="nm-av" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span></span>
          Krittika's top 5
        </span>
      </span>
      <button className="nm-flat nm-flat--sm" aria-label="Swap Taqueria Diana"><i className="ph ph-arrows-clockwise" aria-hidden="true" /></button>
    </div>
    <div className="nm-place" aria-label="Kati Roll Company, Indian, 9 min. New to everyone">
      <span className="nm-thumb"><img src="/scooch/r-kati.webp" alt="Kati Roll Company storefront" /></span>
      <span className="nm-place__t"><b>Kati Roll Company</b><small>Indian, 9 min</small><span className="nm-why">New to everyone</span></span>
      <button className="nm-flat nm-flat--sm" aria-label="Swap Kati Roll Company"><i className="ph ph-arrows-clockwise" aria-hidden="true" /></button>
    </div>
    <div className="nm-place" aria-label="Prince Street Pizza, Pizza, 11 min. Maya's #12">
      <span className="nm-thumb"><img src="/scooch/r-prince.webp" alt="Prince Street Pizza square slice" /></span>
      <span className="nm-place__t">
        <b>Prince Street Pizza</b>
        <small>Pizza, 11 min</small>
        <span className="nm-why">
          <span className="nm-stack nm-stack--xs" aria-hidden="true"><span className="nm-av" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span></span>
          Maya's #12
        </span>
      </span>
      <button className="nm-flat nm-flat--sm" aria-label="Swap Prince Street Pizza"><i className="ph ph-arrows-clockwise" aria-hidden="true" /></button>
    </div>
  </div>
  <div className="nm-quiet"><i className="ph ph-info" aria-hidden="true" /><span>2 at the table have allergies. Picks account for them.</span></div>
</div>);
const PartNmDatesDate = (<div className="nm-dates" role="group" aria-label="Date">
  <button className="nm-date is-word" aria-pressed="false" aria-label="Wed, Dec 10, today"><small>Today</small><b>10</b></button>
  <button className="nm-date is-word" aria-pressed="false" aria-label="Thu, Dec 11, tomorrow"><small>Tmrw</small><b>11</b></button>
  <button className="nm-date" aria-pressed="false" aria-label="Fri, Dec 12"><small>FRI</small><b>12</b></button>
  <button className="nm-date" aria-pressed="false" aria-label="Sat, Dec 13"><small>SAT</small><b>13</b></button>
  <button className="nm-date" aria-pressed="false" aria-label="Sun, Dec 14"><small>SUN</small><b>14</b></button>
  <button className="nm-date" aria-pressed="false" aria-label="Mon, Dec 15"><small>MON</small><b>15</b></button>
  <button className="nm-date" aria-pressed="false" aria-label="Tue, Dec 16"><small>TUE</small><b>16</b></button>
  <button className="nm-date" aria-pressed="false" aria-label="Wed, Dec 17"><small>WED</small><b>17</b></button>
  <button className="nm-date" aria-pressed="false" aria-label="Thu, Dec 18"><small>THU</small><b>18</b></button>
  <button className="nm-date" aria-pressed="true" aria-label="Fri, Dec 19" data-initial="1"><small>FRI</small><b>19</b></button>
  <button className="nm-date" aria-pressed="false" aria-label="Sat, Dec 20"><small>SAT</small><b>20</b></button>
  <button className="nm-date" aria-pressed="false" aria-label="Sun, Dec 21"><small>SUN</small><b>21</b></button>
  <button className="nm-date" aria-pressed="false" aria-label="Mon, Dec 22"><small>MON</small><b>22</b></button>
  <button className="nm-date" aria-pressed="false" aria-label="Tue, Dec 23"><small>TUE</small><b>23</b></button>
  <button className="nm-date" aria-pressed="false" aria-label="Wed, Dec 24"><small>WED</small><b>24</b></button>
</div>);
const PartNmTimesTime = (<div className="nm-times" role="group" aria-label="Time">
  <button className="nm-time" aria-pressed="false">6 PM</button>
  <button className="nm-time" aria-pressed="false">6:30 PM</button>
  <button className="nm-time" aria-pressed="false">7 PM</button>
  <button className="nm-time" aria-pressed="false">7:30 PM</button>
  <button className="nm-time" aria-pressed="true">8 PM</button>
  <button className="nm-time" aria-pressed="false">8:30 PM</button>
  <button className="nm-time" aria-pressed="false">9 PM</button>
  <button className="nm-time nm-time--other" aria-label="Other time"><i className="ph ph-clock" aria-hidden="true" />Other</button>
</div>);
const PartCrListSeatsSend = (<div className="cr-list">
  <div className="cr-row-item">
    <span className="cr-grow">Seats</span>
    <div className="cr-row" style={{gap: "0",background: "var(--fill-2)",borderRadius: "999px"} as CSSProperties}>
      <button className="cr-icon-btn" aria-label="Fewer seats"><i className="ph-bold ph-minus cr-ico--sm" aria-hidden="true" /></button>
      <span style={{width: "28px",textAlign: "center",fontWeight: "600",fontVariantNumeric: "tabular-nums"} as CSSProperties}>6</span>
      <button className="cr-icon-btn" aria-label="More seats"><i className="ph-bold ph-plus cr-ico--sm" aria-hidden="true" /></button>
    </div>
  </div>
  <div className="cr-row-item">
    <span className="cr-grow">Send update to guests</span>
    <button className="cr-switch" role="switch" aria-checked="true" aria-label="Send update to guests" />
  </div>
  <div className="cr-row-item">
    <span className="cr-grow">Let friends ask to join</span>
    <button className="cr-switch" role="switch" aria-checked="true" aria-label="Let friends ask to join" />
  </div>
</div>);
const PartGbShareBadge = (<span className="gb-share__badge"><span className="app-icon sco-icon" style={{width: "22px",height: "22px",borderRadius: "5px"} as CSSProperties}>{shared.PartSvg}</span></span>);
const PartGbShareTgtSendTo = (<button className="gb-share__tgt" aria-label="Send to Ren on scooch">
  <span className="gb-share__face"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>{PartGbShareBadge}</span>
  <span>Ren</span>
</button>);
const PartGbShareTgtSendTo2 = (<button className="gb-share__tgt" aria-label="Send to Sihan on scooch">
  <span className="gb-share__face"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-sihan.webp" alt="" /></span>{PartGbShareBadge}</span>
  <span>Sihan</span>
</button>);
const PartGbShareRowInstagramStoryCopy = (<div className="gb-share__row">
  <a className="gb-share__tgt" href="/scooch/ShareStoryMeal" data-go="ShareStoryMeal"><span className="gb-app gb-app--ig"><i className="ph ph-instagram-logo " aria-hidden="true" /></span><span>Instagram Story</span></a>
  <a className="gb-share__tgt" href="/scooch/LinkCopied" data-go="LinkCopied"><span className="gb-app gb-app--plain"><i className="ph-bold ph-link " aria-hidden="true" /></span><span>Copy link</span></a>
  <a className="gb-share__tgt" href="/scooch/ShareQR" data-go="ShareQR"><span className="gb-app gb-app--plain"><i className="ph ph-qr-code " aria-hidden="true" /></span><span>QR code</span></a>
</div>);
const PartNmPlaceSaigonShack = (<button className="nm-place" aria-pressed="true" aria-label="Saigon Shack, Vietnamese, 4 min. You both saved it">
  <span className="nm-thumb"><img src="/scooch/r-saigon.webp" alt="Bowl of beef pho" /></span>
  <span className="nm-place__t">
    <b>Saigon Shack</b>
    <small>Vietnamese, 4 min</small>
    <span className="nm-why">
      <span className="nm-stack nm-stack--xs" aria-hidden="true"><span className="nm-av" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span></span>
      You both saved it
    </span>
  </span>
  <span className="nm-radio" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
</button>);
const PartNmTableRamenNight = (<button className="nm-table" aria-pressed="false" aria-label="Ramen night, 4 people">
  <span className="nm-stack nm-stack--xs" aria-hidden="true">
    <span className="nm-av" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
    <span className="nm-av" aria-hidden="true"><img src="/scooch/a-sihan.webp" alt="" /></span>
    <span className="nm-av" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
  </span>
  <span className="nm-table__n">Ramen night</span>
  <span className="nm-table__c">4</span>
</button>);
const PartNmTablesFridayBirria = (<div className="nm-tables" role="group" data-multi="1">
  <a className="nm-table" href="/scooch/WhoCrew" data-go="WhoCrew" aria-pressed="false" aria-label="Friday birria, 5 people">
    <span className="nm-stack nm-stack--xs" aria-hidden="true">
      <span className="nm-av" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
      <span className="nm-av" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
      <span className="nm-av" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
    </span>
    <span className="nm-table__n">Friday birria</span>
    <span className="nm-table__c">5</span>
  </a>
  {PartNmTableRamenNight}
</div>);
const PartNmScrollWhoComing = (<div className="nm-scroll">
  <h2 className="nm-q">Who's coming?</h2>
  <div className="nm-sticky"><a className="nm-to" href="/scooch/WhoSearch" data-go="WhoSearch" aria-label="To: search friends or add a number"><span className="nm-to__l">To</span><span className="nm-to__toks"><span className="nm-to__ph">Search friends or add a number</span></span></a></div>
  <div className="nm-h">Your tables</div>
  {PartNmTablesFridayBirria}
  <div className="nm-h">Friends</div>
  <div className="nm-list" role="group" data-multi="1">
    <a className="nm-person" href="/scooch/WhoOne" data-go="WhoOne" aria-pressed="false" aria-label="Maya, 9 meals together">
      <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
      <span className="nm-person__t"><b>Maya</b><small>9 meals together</small></span>
      <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
    </a>
    <button className="nm-person" aria-pressed="false" aria-label="Krittika, 7 meals together">
      <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
      <span className="nm-person__t"><b>Krittika</b><small>7 meals together</small></span>
      <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
    </button>
    <button className="nm-person" aria-pressed="false" aria-label="Matthew, 6 meals together">
      <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
      <span className="nm-person__t"><b>Matthew</b><small>6 meals together</small></span>
      <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
    </button>
    <button className="nm-person" aria-pressed="false" aria-label="Priya, Joins by link">
      <span className="nm-av nm-av--44 nm-av--txt" aria-hidden="true">PS</span>
      <span className="nm-person__t"><b>Priya</b><small>Joins by link</small></span>
      <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
    </button>
    <button className="nm-person" aria-pressed="false" aria-label="Ren, 4 meals together">
      <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
      <span className="nm-person__t"><b>Ren</b><small>4 meals together</small></span>
      <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
    </button>
    <button className="nm-person" aria-pressed="false" aria-label="Jonah, 3 meals together">
      <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-jonah.webp" alt="" /></span>
      <span className="nm-person__t"><b>Jonah</b><small>3 meals together</small></span>
      <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
    </button>
    <button className="nm-person" aria-pressed="false" aria-label="Sihan, No meals yet">
      <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-sihan.webp" alt="" /></span>
      <span className="nm-person__t"><b>Sihan</b><small>No meals yet</small></span>
      <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
    </button>
    <a className="nm-person nm-person--link" href="/scooch/ShareSheet" data-go="ShareSheet">
      <span className="nm-av nm-av--44 nm-av--disc"><i className="ph ph-link-simple" aria-hidden="true" /></span>
      <span className="nm-person__t"><b>Invite with a link</b><small>For anyone not on scooch yet</small></span>
    </a>
  </div>
</div>);
const PartDivYouRe = (<div style={{position: "relative",height: "300px",margin: "0 -16px",flex: "none"} as CSSProperties}>
  <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/r-hamburger.webp" alt="Double onion burger with fries at Hamburger America" /></div>
  <div className="cr-scrim cr-scrim--top" style={{zIndex: "2"} as CSSProperties} />
  <div className="cr-photo__over" style={{left: "16px",right: "16px",bottom: "16px",display: "flex",flexDirection: "column",alignItems: "flex-start",gap: "6px"} as CSSProperties}>
    <span className="cr-badge cr-badge--over">You're hosting</span>
    <span className="cr-wordmark" style={{fontSize: "34px"} as CSSProperties}>Saturday burgers</span>
    <span style={{fontSize: "15px",fontWeight: "600"} as CSSProperties}>Sat Dec 20, 1 PM</span>
    <span style={{fontSize: "13px",opacity: ".92"} as CSSProperties}>Hamburger America</span>
  </div>
</div>);
const PartCrCardPlace5 = (<a className="cr-card" href="/scooch/Place" data-go="Place" style={{display: "flex",gap: "12px",padding: "10px",alignItems: "center"} as CSSProperties}>
  <div className="cr-photo " style={{width: "56px",height: "56px",aspectRatio: "1",borderRadius: "12px",flex: "none"} as CSSProperties}><img src="/scooch/r-hamburger.webp" alt="Double onion burger with fries at Hamburger America" /></div>
  <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="cr-t-sub-em">Hamburger America</span><span className="cr-t-foot cr-ellipsis">Smash burgers</span></span>
  <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
</a>);
const PartPostMayaRanked3 = (<article className="post">
  {shared.PartPostHeadMayaRanked}
  {shared.PartPostMediaPost}
  <div className="post__actions">
    <button aria-label="Mmm, react" data-place="Birria-Landia"><i className="ph-fill ph-fork-knife cr-ico" aria-hidden="true" /></button>
    <a href="/scooch/Post" data-go="Post" aria-label="Replies"><i className="ph ph-chat-circle cr-ico" aria-hidden="true" /></a>
    <a href="/scooch/ShareSheet" data-go="ShareSheet" aria-label="Share"><i className="ph ph-export cr-ico" aria-hidden="true" /></a>
    <span className="cr-grow" />
    <span className="rk rk--feed" role="img" aria-label="Ranked 2 of 38 on Maya's list"><span className="rk__n" aria-hidden="true">2</span><span className="rk__of">of 38 on Maya's list</span></span>
    <button aria-label="Want to try" data-place="Birria-Landia"><i className="ph ph-bookmark-simple cr-ico" aria-hidden="true" /></button>
  </div>
  {shared.PartCrTFootRenKrittika}
  <span className="cr-t-sub" style={{color: "var(--label)",marginTop: "-6px"} as CSSProperties}><b>Maya</b>{" the consomé alone. get the mulitas"}</span>
</article>);
const PartPostJonahRanked2 = (<article className="post">
  {shared.PartPostHeadJonahRanked}
  <a className="post__media" href="/scooch/Post" data-go="Post" style={{aspectRatio: "9 / 8"} as CSSProperties}>
    <div className="cr-photo "><img src="/scooch/r-ayat.webp" alt="Ayat's green awning on Avenue C" /></div>
    <div className="cr-scrim cr-scrim--top" />
    <div className="hero-over"><span className="cp-pills">
        <span className="cr-verdict cr-verdict--back cr-verdict--over">Would go back</span>
        <span className="cr-verdict cr-verdict--over cp-with">with Ren</span>
      </span></div>
  </a>
  <div className="post__actions">
    <button aria-label="Mmm, react" data-place="Ayat"><i className="ph ph-fork-knife cr-ico" aria-hidden="true" /></button>
    <a href="/scooch/Post" data-go="Post" aria-label="Replies"><i className="ph ph-chat-circle cr-ico" aria-hidden="true" /></a>
    <a href="/scooch/ShareSheet" data-go="ShareSheet" aria-label="Share"><i className="ph ph-export cr-ico" aria-hidden="true" /></a>
    <span className="cr-grow" />
    <span className="rk rk--feed" role="img" aria-label="Ranked 3 of 22 on Jonah's list"><span className="rk__n" aria-hidden="true">3</span><span className="rk__of">of 22 on Jonah's list</span></span>
    <button aria-label="Want to try" data-place="Ayat"><i className="ph ph-bookmark-simple cr-ico" aria-hidden="true" /></button>
  </div>
  <span className="cr-t-foot pc-mmm-line" style={{color: "var(--label)",marginTop: "-6px"} as CSSProperties}>
    <span className="pc-mmm-faces" aria-hidden="true"><span className="cr-avatar cr-avatar--photo" aria-hidden="true" style={{width: "18px",height: "18px"} as CSSProperties}><img src="/scooch/a-maya.webp" alt="" /></span></span>
    <span><b>Maya</b>{" said mmm"}</span>
  </span>
  <span className="cr-t-sub" style={{color: "var(--label)",marginTop: "-6px"} as CSSProperties}><b>Jonah</b>{" the mansaf. go hungry, go with 4+"}</span>
</article>);
const PartScStackPlanMealFor = (<div className="sc__stack" style={{background: "var(--bg-grouped)"} as CSSProperties}>
  <div className="sc__scroll" style={{gap: "12px"} as CSSProperties}>
    <div className="sc__top" style={{gap: "8px"} as CSSProperties}>
      {shared.PartSpan2}
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Activity" data-go="Activity" aria-label="Activity, 2 need you" style={{position: "relative"} as CSSProperties}>
        <i className="ph ph-heart cr-ico" aria-hidden="true" />
        <span style={{position: "absolute",top: "9px",right: "9px",width: "8px",height: "8px",borderRadius: "50%",background: "var(--label)",boxShadow: "0 0 0 2px var(--surface)"} as CSSProperties} />
      </a>
      <a className="ct-plan" href="/scooch/Who" data-go="Who"><i className="ph-bold ph-plus " aria-hidden="true" />Plan a meal</a>
    </div>
    <nav className="feed-tabs" role="tablist" aria-label="Feed" style={{marginTop: "-6px"} as CSSProperties}>
      <a href="/scooch/Main" data-go="Main" role="tab" aria-selected="true" aria-current="page">For you</a>
      <a href="/scooch/FeedFollowing" data-go="FeedFollowing" role="tab" aria-selected="false">Following</a>
    </nav>
    {shared.PartTonightOutEating}
    {PartPostMayaRanked3}
    {PartPostJonahRanked2}
  </div>
  <div className="sc__fade" />
  {shared.PartScBottomFridayBirriaVote3}
</div>);
const PartScSheetScNewMealWhoMaya = (<div className="sc__sheet sc__sheet--large nm-sh"><div className="cr-sheet nm-sheet">
    <span className="cr-sheet__grabber" />
    <div className="nm-head">
      <a className="nm-flat" href="/scooch/Discard" data-go="Discard" aria-label="Close"><i className="ph-bold ph-x" aria-hidden="true" /></a>
      <span className="nm-head__t">New meal</span>
      <span className="nm-head__sp" />
    </div>
    <div className="nm-scroll">
      {PartNmSumWhoMayaKrittika}
      <h2 className="nm-q">Where?</h2>
      <div className="nm-seg" role="tablist">
        <a role="tab" className="nm-seg__t" href="/scooch/WhereHere" data-go="WhereHere" aria-selected="true">Pick a place</a>
        <a role="tab" className="nm-seg__t" href="/scooch/WhereVote" data-go="WhereVote" aria-selected="false">Let them vote</a>
      </div>
      <div className="nm-search"><i className="ph ph-magnifying-glass" aria-hidden="true" /><span>Search places</span></div>
      <div className="nm-h">Saved by this table</div>
      <div className="nm-places" role="group">
        <button className="nm-place" aria-pressed="true" aria-label="Taqueria Diana, Mexican, 13 min. Krittika ranks it top 5">
          <span className="nm-thumb"><img src="/scooch/r-diana.webp" alt="Taqueria Diana storefront on 2nd Ave" /></span>
          <span className="nm-place__t">
            <b>Taqueria Diana</b>
            <small>Mexican, 13 min</small>
            <span className="nm-why">
              <span className="nm-stack nm-stack--xs" aria-hidden="true"><span className="nm-av" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span></span>
              Krittika ranks it top 5
            </span>
          </span>
          <span className="nm-radio" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
        </button>
        <a className="nm-place is-dim" href="/scooch/PlanPlaceWarningCreate" data-go="PlanPlaceWarningCreate" aria-pressed="false" aria-label="Hamburger America, Burgers, 8 min. May not work for 1 guest">
          <span className="nm-thumb"><img src="/scooch/r-hamburger.webp" alt="Double onion burger with fries at Hamburger America" /></span>
          <span className="nm-place__t">
            <b>Hamburger America</b>
            <small>Burgers, 8 min</small>
            <span className="nm-why"><i className="ph ph-warning-circle" aria-hidden="true" />May not work for 1 guest</span>
          </span>
          <span className="nm-radio" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
        </a>
        <button className="nm-place" aria-pressed="false" aria-label="Joe's Pizza, Pizza, 6 min. Maya saved it">
          <span className="nm-thumb"><img src="/scooch/r-joes.webp" alt="A cheese slice at Joe's Pizza" /></span>
          <span className="nm-place__t">
            <b>Joe's Pizza</b>
            <small>Pizza, 6 min</small>
            <span className="nm-why">
              <span className="nm-stack nm-stack--xs" aria-hidden="true"><span className="nm-av" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span></span>
              Maya saved it
            </span>
          </span>
          <span className="nm-radio" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
        </button>
      </div>
    </div>
    <div className="nm-foot"><a className="nm-cta" href="/scooch/Preview" data-go="Preview">Review</a></div>
  </div></div>);
const PartScStackPlanMealFor2 = (<div className="sc__stack" style={{background: "var(--bg-grouped)"} as CSSProperties}>
  <div className="sc__scroll" style={{gap: "12px"} as CSSProperties}>
    <div className="sc__top" style={{gap: "8px"} as CSSProperties}>
      {shared.PartSpan}
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Activity" data-go="Activity" aria-label="Activity, 2 need you" style={{position: "relative"} as CSSProperties}>
        <i className="ph ph-heart cr-ico" aria-hidden="true" />
        <span style={{position: "absolute",top: "9px",right: "9px",width: "8px",height: "8px",borderRadius: "50%",background: "var(--label)",boxShadow: "0 0 0 2px var(--surface)"} as CSSProperties} />
      </a>
      <a className="ct-plan" href="/scooch/Who" data-go="Who"><i className="ph-bold ph-plus " aria-hidden="true" />Plan a meal</a>
    </div>
    <nav className="feed-tabs" role="tablist" aria-label="Feed" style={{marginTop: "-6px"} as CSSProperties}>
      <a href="/scooch/Main" data-go="Main" role="tab" aria-selected="true" aria-current="page">For you</a>
      <a href="/scooch/FeedFollowing" data-go="FeedFollowing" role="tab" aria-selected="false">Following</a>
    </nav>
    {shared.PartTonightOutEating}
    {PartPostMayaRanked3}
    {PartPostJonahRanked2}
  </div>
  <div className="sc__fade" />
  {shared.PartScBottomFridayBirriaVote3}
</div>);
const PartScSheetScNewMealReady = (<div className="sc__sheet sc__sheet--large nm-sh"><div className="cr-sheet nm-sheet">
    <span className="cr-sheet__grabber" />
    <div className="nm-head">
      <a className="nm-flat" href="/scooch/Discard" data-go="Discard" aria-label="Close"><i className="ph-bold ph-x" aria-hidden="true" /></a>
      <span className="nm-head__t">New meal</span>
      <span className="nm-head__sp" />
    </div>
    <div className="nm-scroll">
      <p className="nm-eyebrow">Ready to send</p>
      <h2 className="nm-q nm-q--title">Friday dinner</h2>
      <div className="nm-sum" role="list">
        {shared.PartNmSumRowWhoMaya}
        <a className="nm-sum__row" href="/scooch/When" data-go="When" aria-label="When: Fri, Dec 19, 7:30 PM. Edit">
          <span className="nm-sum__ic"><i className="ph ph-calendar-blank" aria-hidden="true" /></span>
          <span className="nm-sum__t"><small>When</small><b>Fri, Dec 19, 7:30 PM</b></span>
          <span className="nm-sum__edit">Edit</span>
        </a>
        <a className="nm-sum__row" href="/scooch/WhereVote" data-go="WhereVote" aria-label="Where: Vote on 3 near Washington Sq. Edit">
          <span className="nm-sum__ic"><i className="ph ph-map-pin" aria-hidden="true" /></span>
          <span className="nm-sum__t"><small>Where</small><b>Vote on 3 near Washington Sq</b></span>
          <span className="nm-sum__edit">Edit</span>
        </a>
      </div>
      <label className="nm-notef">
        <span className="nm-av nm-av--28" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
        <input className="nm-notef__in" type="text" placeholder="Add a note" aria-label="Add a note" />
      </label>
      <div className="nm-h nm-h--row"><span>In Messages</span></div>
      <div className="nm-msg">
        <div className="nm-msg__art">
          <span className="nm-msg__mark"><svg className="sco-mark" viewBox="150 250 760 560" role="img" aria-label="scooch" style={{height: "16px",width: "auto",display: "block"} as CSSProperties}>
              <path d="M490 548 C490 555 490 562 491 568 C491 575 492 582 493 588 C493 595 494 601 495 608 C496 614 496 620 497 626 C498 632 499 638 500 644 C501 650 502 656 503 661 C504 666 506 672 507 677 C508 682 509 687 510 692 C511 696 515 701 514 706 C512 710 507 714 503 719 C498 723 491 727 485 730 C480 734 473 738 467 741 C461 744 454 747 448 749 C441 752 434 754 427 755 C420 757 413 758 406 759 C398 760 391 760 384 760 C377 760 370 759 362 758 C355 758 348 756 341 754 C334 753 328 750 321 748 C314 746 308 743 301 740 C295 737 288 734 282 731 C276 727 270 724 264 720 C259 716 253 712 247 708 C242 704 237 699 231 695 C226 690 221 685 217 680 C212 675 207 670 203 664 C199 658 195 653 192 647 C188 641 185 635 182 628 C180 622 177 616 175 609 C173 602 172 596 170 589 C169 582 168 575 168 568 C168 562 168 555 168 548 C168 541 169 534 170 528 C171 521 172 514 173 508 C175 501 177 495 179 488 C181 482 183 475 186 469 C188 463 191 457 194 451 C198 445 201 439 205 433 C209 427 213 422 217 416 C222 411 226 406 231 401 C236 397 242 392 247 388 C253 384 259 380 265 376 C271 373 277 370 283 367 C290 364 296 361 302 359 C309 357 316 355 322 353 C329 351 336 350 343 348 C349 347 356 346 363 345 C370 344 377 344 384 343 C391 343 398 342 405 343 C412 343 419 343 426 344 C433 344 440 345 448 347 C454 348 462 350 468 352 C475 354 483 357 489 360 C494 363 502 366 504 370 C506 374 502 378 501 383 C500 387 500 392 499 397 C498 402 497 408 496 414 C495 419 495 425 494 431 C493 437 493 443 492 449 C492 456 491 462 491 468 C490 475 490 481 490 488 C489 494 489 501 489 508 C489 514 489 521 489 528 C489 534 489 541 490 548 Z M441 560 C441 557 441 553 441 550 C441 547 441 544 441 541 C441 538 441 534 441 531 C441 528 441 525 440 522 C440 518 440 515 439 512 C439 509 438 506 437 502 C437 499 436 496 434 493 C433 490 432 487 430 484 C429 481 427 478 425 476 C424 473 422 471 419 469 C417 467 415 464 412 463 C410 461 408 459 405 457 C402 456 400 454 397 453 C394 452 392 451 389 450 C386 449 383 448 380 448 C377 447 374 446 371 446 C368 446 366 446 362 446 C360 446 356 446 354 446 C350 447 348 448 345 448 C342 449 339 450 336 452 C333 453 330 455 328 457 C325 458 323 460 320 462 C318 464 316 467 313 469 C311 471 309 474 307 476 C305 479 303 481 301 484 C299 486 298 489 296 492 C294 494 292 497 291 499 C289 502 287 505 286 508 C284 510 283 513 281 516 C280 519 278 522 277 525 C275 528 274 531 273 534 C272 537 271 540 270 544 C270 547 269 550 269 554 C268 557 268 561 268 564 C268 568 269 571 269 574 C270 578 270 581 271 584 C272 587 273 590 274 593 C275 596 277 599 278 602 C279 605 281 608 282 610 C284 613 286 616 287 618 C289 621 291 623 293 626 C295 628 297 630 299 632 C301 635 303 637 305 639 C307 641 310 643 312 645 C314 646 317 648 320 649 C322 651 325 652 328 653 C330 654 333 654 336 655 C339 656 342 656 345 656 C348 656 351 656 354 656 C356 656 360 655 362 655 C365 654 368 654 371 653 C374 652 377 651 380 650 C382 649 385 648 388 647 C391 646 394 644 396 643 C399 641 402 640 404 638 C407 636 409 634 412 632 C414 630 417 627 419 625 C421 622 423 620 425 617 C427 614 428 611 430 608 C432 605 433 602 434 599 C435 596 436 592 437 589 C438 586 438 583 439 579 C440 576 440 573 440 570 C440 566 441 563 441 560 Z" fill="var(--sc-blue-ink)" fillRule="evenodd" />
              <path d="M860 456 C861 463 862 470 862 477 C863 484 863 491 863 498 C862 505 862 512 861 518 C860 525 859 532 857 539 C856 545 854 552 852 558 C850 565 848 572 845 578 C842 584 840 590 836 596 C833 603 830 609 826 614 C823 620 819 626 814 631 C810 636 806 642 801 646 C796 651 791 656 786 660 C781 664 775 668 769 672 C764 675 758 679 752 681 C745 684 739 686 733 688 C726 690 720 692 713 693 C707 694 700 695 694 695 C687 695 680 695 674 695 C668 695 661 694 654 693 C648 692 642 691 635 690 C629 688 623 687 617 685 C610 683 604 681 598 678 C592 676 586 673 581 670 C575 667 569 664 563 661 C558 657 552 654 547 650 C542 646 537 641 532 637 C527 632 521 627 518 622 C515 617 514 612 513 606 C511 601 511 595 511 589 C510 583 510 577 509 571 C509 565 508 558 508 552 C508 545 507 539 507 532 C507 525 507 518 507 512 C507 505 507 498 507 491 C508 484 508 477 508 470 C509 463 509 456 510 449 C511 442 511 435 512 428 C513 422 514 415 515 408 C516 402 517 395 518 389 C519 383 520 376 522 371 C523 365 524 359 525 354 C526 348 528 343 529 338 C530 333 530 329 532 324 C535 320 540 316 545 312 C550 308 556 305 562 301 C567 298 573 295 579 292 C585 289 591 287 597 284 C603 282 609 280 615 278 C622 277 628 275 634 274 C641 273 647 272 654 272 C660 271 667 271 674 272 C680 272 687 272 693 274 C700 275 706 276 713 278 C719 280 725 282 731 285 C737 288 743 291 749 294 C755 297 760 301 766 305 C771 309 777 313 782 317 C787 322 792 326 796 331 C801 336 805 341 810 346 C814 352 818 357 822 362 C826 368 829 374 833 380 C836 385 839 391 842 398 C845 404 848 410 850 416 C852 423 854 430 856 436 C858 443 859 450 860 456 Z M763 448 C762 445 762 441 761 438 C760 435 759 431 758 428 C756 425 755 422 753 419 C751 416 749 413 747 410 C745 408 743 405 741 403 C738 401 736 398 733 397 C731 395 728 393 726 391 C723 390 720 388 717 387 C715 386 712 385 709 384 C706 383 704 382 701 382 C698 381 695 380 692 380 C690 379 687 379 684 379 C681 378 679 378 676 378 C673 378 670 378 668 378 C665 379 662 379 660 380 C657 381 654 381 652 382 C649 383 647 384 644 386 C642 387 640 389 637 390 C635 392 633 394 631 396 C629 398 627 400 625 402 C623 404 621 406 620 409 C618 411 616 413 615 416 C613 418 612 421 610 424 C609 426 608 429 606 432 C605 434 604 437 603 440 C602 443 601 446 600 449 C600 452 599 456 599 459 C598 462 598 466 598 469 C598 472 598 475 599 479 C599 482 600 485 600 489 C601 492 602 495 603 498 C604 501 605 504 607 507 C608 510 609 513 611 516 C612 519 614 522 615 525 C617 527 618 530 620 533 C622 535 624 538 625 541 C627 543 629 546 631 548 C633 551 635 554 637 556 C639 558 641 561 643 563 C646 565 648 567 650 569 C653 571 656 573 658 575 C661 576 664 578 666 579 C669 580 672 581 675 581 C678 582 681 582 684 583 C687 583 690 583 692 582 C695 582 698 582 701 581 C704 580 706 579 709 578 C712 578 714 576 717 575 C719 574 722 572 724 571 C726 569 729 568 731 566 C733 564 735 562 737 560 C740 559 741 556 743 554 C745 552 747 550 748 547 C750 545 752 542 753 540 C754 537 756 534 757 532 C758 529 759 526 760 523 C760 520 761 517 762 514 C762 511 763 508 763 505 C764 502 764 499 764 496 C765 493 765 490 765 487 C765 484 765 480 765 477 C765 474 765 471 765 468 C765 464 765 461 764 458 C764 455 764 451 763 448 Z" fill="var(--sc-blue-ink)" fillRule="evenodd" />
            </svg></span>
          <span className="nm-msg__title">Friday dinner</span>
          <span className="nm-msg__when">Fri, Dec 19, 7:30 PM</span>
          <span className="nm-stack nm-stack--sq" aria-hidden="true">
            <span className="nm-av" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
            <span className="nm-av" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
            <span className="nm-av" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
            <span className="nm-av nm-av--txt" aria-hidden="true">PS</span>
          </span>
        </div>
        <div className="nm-msg__meta">
          <span className="nm-msg__t"><b>Friday dinner: Dani saved you a seat</b><small>scooch.club</small></span>
          <button className="nm-flat nm-flat--sm" aria-label="Edit the invite: title, cover, shuffle"><i className="ph-bold ph-dots-three" aria-hidden="true" /></button>
        </div>
      </div>
    </div>
    <div className="nm-foot"><a className="nm-cta" href="/scooch/Sent" data-go="Sent"><i className="ph-fill ph-paper-plane-tilt" aria-hidden="true" />Send to 3</a></div>
  </div></div>);
const PartNmTop = (<div className="nm-top">
  <a className="nm-flat" href="/scooch/Meals" data-go="Meals" aria-label="Back"><i className="ph-bold ph-caret-left" aria-hidden="true" /></a>
  <span className="nm-top__sp" />
  <a className="nm-flat" href="/scooch/ShareSheet" data-go="ShareSheet" aria-label="Share"><i className="ph ph-export" aria-hidden="true" /></a>
  <a className="nm-flat" href="/scooch/HostMenu" data-go="HostMenu" aria-label="Meal options"><i className="ph-bold ph-dots-three" aria-hidden="true" /></a>
</div>);
const PartScSheetScNewMealWho = (<div className="sc__sheet sc__sheet--large nm-sh"><div className="cr-sheet nm-sheet">
    <span className="cr-sheet__grabber" />
    <div className="nm-head">
      <a className="nm-flat" href="/scooch/Discard" data-go="Discard" aria-label="Close"><i className="ph-bold ph-x" aria-hidden="true" /></a>
      <span className="nm-head__t">New meal</span>
      <span className="nm-head__sp" />
    </div>
    <div className="nm-scroll">
      <h2 className="nm-q">Who's coming?</h2>
      <div className="nm-sticky"><div className="nm-to" role="group" aria-label="To">
          <span className="nm-to__l">To</span>
          <span className="nm-to__toks">
            <button className="nm-tok" aria-label="Remove Krittika"><span className="nm-av" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span><span>Krittika</span></button>
            <button className="nm-tok" aria-label="Remove Maya"><span className="nm-av" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span><span>Maya</span></button>
            <button className="nm-tok" aria-label="Remove Matthew"><span className="nm-av" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span><span>Matthew</span></button>
            <button className="nm-tok" aria-label="Remove Priya"><span className="nm-av nm-av--txt" aria-hidden="true">PS</span><span>Priya</span></button>
            <span className="nm-caret" data-initial="1" aria-hidden="true" />
          </span>
        </div></div>
      <div className="nm-h">Your tables</div>
      <div className="nm-tables" role="group" data-multi="1">
        <a className="nm-table" href="/scooch/Who" data-go="Who" aria-pressed="true" aria-label="Friday birria, 5 people">
          <span className="nm-stack nm-stack--xs" aria-hidden="true">
            <span className="nm-av" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
            <span className="nm-av" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
            <span className="nm-av" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
          </span>
          <span className="nm-table__n">Friday birria</span>
          <span className="nm-table__c">5</span>
        </a>
        {PartNmTableRamenNight}
      </div>
      <div className="nm-h">Friends</div>
      <div className="nm-list" role="group" data-multi="1">
        <button className="nm-person" aria-pressed="true" aria-label="Maya, 9 meals together, selected">
          <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
          <span className="nm-person__t"><b>Maya</b><small>9 meals together</small></span>
          <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
        </button>
        <button className="nm-person" aria-pressed="true" aria-label="Krittika, 7 meals together, selected">
          <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
          <span className="nm-person__t"><b>Krittika</b><small>7 meals together</small></span>
          <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
        </button>
        <button className="nm-person" aria-pressed="true" aria-label="Matthew, 6 meals together, selected">
          <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
          <span className="nm-person__t"><b>Matthew</b><small>6 meals together</small></span>
          <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
        </button>
        <button className="nm-person" aria-pressed="true" aria-label="Priya, Joins by link, selected">
          <span className="nm-av nm-av--44 nm-av--txt" aria-hidden="true">PS</span>
          <span className="nm-person__t"><b>Priya</b><small>Joins by link</small></span>
          <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
        </button>
        <button className="nm-person" aria-pressed="false" aria-label="Ren, 4 meals together">
          <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
          <span className="nm-person__t"><b>Ren</b><small>4 meals together</small></span>
          <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
        </button>
        <button className="nm-person" aria-pressed="false" aria-label="Jonah, 3 meals together">
          <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-jonah.webp" alt="" /></span>
          <span className="nm-person__t"><b>Jonah</b><small>3 meals together</small></span>
          <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
        </button>
        <button className="nm-person" aria-pressed="false" aria-label="Sihan, No meals yet">
          <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-sihan.webp" alt="" /></span>
          <span className="nm-person__t"><b>Sihan</b><small>No meals yet</small></span>
          <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
        </button>
        <a className="nm-person nm-person--link" href="/scooch/ShareSheet" data-go="ShareSheet">
          <span className="nm-av nm-av--44 nm-av--disc"><i className="ph ph-link-simple" aria-hidden="true" /></span>
          <span className="nm-person__t"><b>Invite with a link</b><small>For anyone not on scooch yet</small></span>
        </a>
      </div>
    </div>
    <div className="nm-foot"><a className="nm-cta" href="/scooch/When" data-go="When">Choose a time</a></div>
  </div></div>);
const PartNmKbQwertyuiopasdfghjklzxcvbnmSpacesearch = (<div className="nm-kb" aria-hidden="true">
  <div className="nm-kb__r"><span>q</span><span>w</span><span>e</span><span>r</span><span>t</span><span>y</span><span>u</span><span>i</span><span>o</span><span>p</span></div>
  <div className="nm-kb__r nm-kb__r--2"><span>a</span><span>s</span><span>d</span><span>f</span><span>g</span><span>h</span><span>j</span><span>k</span><span>l</span></div>
  <div className="nm-kb__r">
    <span className="nm-kb__fn"><i className="ph ph-arrow-fat-up" aria-hidden="true" /></span>
    <span>z</span>
    <span>x</span>
    <span>c</span>
    <span>v</span>
    <span>b</span>
    <span>n</span>
    <span>m</span>
    <span className="nm-kb__fn"><i className="ph ph-backspace" aria-hidden="true" /></span>
  </div>
  <div className="nm-kb__r"><span className="nm-kb__fn nm-kb__w">123</span><span className="nm-kb__sp">space</span><span className="nm-kb__fn nm-kb__w">search</span></div>
</div>);

export default {

  Crew: (<div className="sc sc--plain gx-crewpage pb mx" data-theme="light">
    <i className="mtk mtk--birria" aria-hidden="true" hidden />
    <div className="gx-top">
      <span style={{width: "44px"} as CSSProperties} />
      <span className="cr-t-headline" style={{flex: "1",textAlign: "center"} as CSSProperties}>The crew</span>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/HostInviting" data-go="HostInviting" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
    </div>
    <div className="gx-switch cr-glass" role="tablist" aria-label="Show the crew as">
      <a role="tab" aria-selected="true" href="/scooch/Crew" data-go="Crew">Gather</a>
      <a role="tab" aria-selected="false" href="/scooch/CrewList" data-go="CrewList">List</a>
    </div>
    <div className="gx-crewwrap" style={{top: "220px"} as CSSProperties}><div className="gx-crew" style={{width: "358.0px",height: "472.0px"} as CSSProperties}>
        <svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 358.0 472.0" width="358.0" height="472.0" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
          <defs>
            <filter id="g3d788b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
            <filter id="g3d788b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
            <filter id="g3d788b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
            <filter id="g3d788b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
            <filter id="g3d788b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
            <filter id="g3d788b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
            <filter id="g3d788b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
            <filter id="g3d788b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
            <filter id="g3d788mute"><feColorMatrix type="saturate" values=".1" /></filter>
            <filter id="g3d788tone"><feColorMatrix type="saturate" values=".92" /></filter>
            <filter id="g3d788eaten"><feColorMatrix type="saturate" values=".88" /></filter>
            <clipPath id="g3c789"><circle cx="179.0" cy="219.0" r="53.3" /></clipPath>
            <clipPath id="g3c790"><circle cx="122.5" cy="51.5" r="27.0" /></clipPath>
            <clipPath id="g3c791"><circle cx="305.6" cy="176.9" r="27.0" /></clipPath>
            <clipPath id="g3c792"><circle cx="51.7" cy="181.5" r="27.0" /></clipPath>
            <clipPath id="g3c793"><circle cx="277.3" cy="340.7" r="27.0" /></clipPath>
            <clipPath id="g3c794"><circle cx="83.7" cy="345.5" r="30.0" /></clipPath>
          </defs>
          <g data-dish="main0">
            <circle cx="179.0" cy="225.7" r="74.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d788b8)" />
            <circle cx="179.0" cy="219.0" r="74.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
            <path d="M118.3 187.9A68.8 68.8 0 0 1 239.7 187.9" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="3.7" strokeLinecap="round" />
            <circle cx="179.0" cy="219.0" r="53.3" fill="var(--g-well,#f4efe8)" />
            <g clipPath="url(#g3c789)"><circle cx="179.0" cy="213.7" r="55.4" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="8.5" filter="url(#g3d788b4)" /></g>
            <circle cx="179.0" cy="219.0" r="53.3" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
            <path d="M172.4 214.4V235.5M168.8 202.5V211.4Q168.8 214.4 172.4 214.4Q176.0 214.4 176.0 211.4V202.5M172.4 202.5V212.4M185.6 235.5V219.7M185.6 219.7V202.5Q190.2 206.4 189.6 218.3L185.6 219.7" fill="none" stroke="var(--g-etch,rgba(60,45,30,.17))" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" data-etch="1" />
          </g>
          <a href="/scooch/PersonCardPriya" data-go="PersonCardPriya" aria-label="Priya, invited, no answer yet."><g data-person="priya" data-status="invited" aria-label="Priya, invited, no answer yet.">
              <circle className="hit" cx="234.2" cy="50.6" r="31.0" fill="transparent" />
              <g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d788mute)">
                  <circle cx="234.2" cy="53.3" r="28.0" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d788b4)" />
                  <circle cx="234.2" cy="50.6" r="29.0" fill="var(--g-ring,#f5eee2)" />
                  <circle cx="234.2" cy="50.6" r="27.0" fill="var(--g-t-crema,#f2ebdf)" />
                  <text x="234.2" y="57.2" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="18.4" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.4">PS</text>
                </g></g>
            </g></a>
          <a href="/scooch/PersonCardJonah" data-go="PersonCardJonah" aria-label="Jonah, invited, no answer yet."><g data-person="jonah" data-status="invited" aria-label="Jonah, invited, no answer yet.">
              <circle className="hit" cx="122.5" cy="51.5" r="31.0" fill="transparent" />
              <g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d788mute)">
                  <circle cx="122.5" cy="54.2" r="28.0" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d788b4)" />
                  <circle cx="122.5" cy="51.5" r="29.0" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c790)"><image href="/scooch/a-jonah.webp" x="94.4" y="25.0" width="56.2" height="56.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d788tone)" transform="rotate(2.6 122.5 51.5)" /></g>
                </g></g>
            </g></a>
          <a href="/scooch/PersonCard" data-go="PersonCard" aria-label="Maya, going."><g data-person="maya" data-status="going" aria-label="Maya, going.">
              <circle className="hit" cx="305.6" cy="176.9" r="31.0" fill="transparent" />
              <circle cx="305.6" cy="179.6" r="28.0" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d788b4)" />
              <circle cx="305.6" cy="176.9" r="29.0" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c791)"><image href="/scooch/a-maya.webp" x="277.5" y="150.4" width="56.2" height="56.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d788tone)" transform="rotate(-3.0 305.6 176.9)" /></g>
            </g></a>
          <a href="/scooch/Crew" data-go="Crew" aria-label="Matthew, going."><g data-person="matt" data-status="going" aria-label="Matthew, going.">
              <circle className="hit" cx="51.7" cy="181.5" r="31.0" fill="transparent" />
              <circle cx="51.7" cy="184.2" r="28.0" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d788b4)" />
              <circle cx="51.7" cy="181.5" r="29.0" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c792)"><image href="/scooch/a-matt.webp" x="23.6" y="155.0" width="56.2" height="56.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d788tone)" transform="rotate(2.8 51.7 181.5)" /></g>
            </g></a>
          <a href="/scooch/Crew" data-go="Crew" aria-label="Krittika, going."><g data-person="krit" data-status="going" aria-label="Krittika, going.">
              <circle className="hit" cx="277.3" cy="340.7" r="31.0" fill="transparent" />
              <circle cx="277.3" cy="343.4" r="28.0" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d788b4)" />
              <circle cx="277.3" cy="340.7" r="29.0" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c793)"><image href="/scooch/a-krit.webp" x="249.2" y="314.2" width="56.2" height="56.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d788tone)" transform="rotate(2.0 277.3 340.7)" /></g>
            </g></a>
          <a href="/scooch/PersonCardYou" data-go="PersonCardYou" aria-label="You, host, going."><g data-person="dani" data-status="going" aria-label="You, host, going.">
              <circle className="hit" cx="83.7" cy="345.5" r="34.0" fill="transparent" />
              <circle cx="83.7" cy="348.5" r="31.0" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d788b4)" />
              <circle cx="83.7" cy="345.5" r="32.0" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c794)"><image href="/scooch/a-dani.webp" x="52.5" y="316.1" width="62.4" height="62.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d788tone)" transform="rotate(-4.3 83.7 345.5)" /></g>
            </g></a>
          <g data-person="open1" data-status="open" aria-label="Open spot">
            <circle className="hit" cx="182.0" cy="404.9" r="31.0" fill="transparent" />
            <circle cx="182.0" cy="404.9" r="27.0" fill="var(--g-ghostbg,#fbf8f4)" />
            <circle cx="182.0" cy="404.9" r="27.0" fill="none" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.62" strokeDasharray="6.5 5.4" strokeLinecap="round" />
            <path d="M174.5 404.9H189.6M182.0 397.4V412.5" stroke="var(--g-dash,#b4a99b)" strokeWidth="2.02" strokeLinecap="round" />
          </g>
        </svg>
        <span className="gx-name" style={{left: "234.2px",top: "82.6px"} as CSSProperties}><b>Priya</b><small>No answer yet</small></span>
        <span className="gx-name" style={{left: "122.5px",top: "83.5px"} as CSSProperties}><b>Jonah</b><small>No answer yet</small></span>
        <span className="gx-name" style={{left: "305.6px",top: "208.9px"} as CSSProperties}><b>Maya</b></span>
        <span className="gx-name" style={{left: "51.7px",top: "213.5px"} as CSSProperties}><b>Matthew</b></span>
        <span className="gx-name" style={{left: "277.3px",top: "372.7px"} as CSSProperties}><b>Krittika</b></span>
        <span className="gx-name" style={{left: "83.7px",top: "380.5px"} as CSSProperties}><b>You</b><small>Host</small></span>
        <span className="gx-name" style={{left: "182.0px",top: "436.9px"} as CSSProperties}><b>Open spot</b></span>
      </div></div>
    <p className="gx-sum" style={{top: "696px"} as CSSProperties}>4 going, waiting on Jonah and Priya</p>
    <p className="gx-sum gx-sum--2" style={{top: "718px"} as CSSProperties}>1 spot open</p>
  </div>),

  CrewList: (<div className="sc sc--plain gx-crewpage pb mx" data-theme="light">
    <i className="mtk mtk--birria" aria-hidden="true" hidden />
    <div className="gx-top">
      <span style={{width: "44px"} as CSSProperties} />
      <span className="cr-t-headline" style={{flex: "1",textAlign: "center"} as CSSProperties}>The crew</span>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/HostInviting" data-go="HostInviting" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
    </div>
    <div className="gx-switch cr-glass" role="tablist" aria-label="Show the crew as">
      <a role="tab" aria-selected="false" href="/scooch/Crew" data-go="Crew">Gather</a>
      <a role="tab" aria-selected="true" href="/scooch/CrewList" data-go="CrewList">List</a>
    </div>
    <div className="gx-list" aria-label="The crew, as a list">
      <h3 className="gx-grp">Going</h3>
      <a className="gx-row" href="/scooch/PersonCardYou" data-go="PersonCardYou">
        <span className="gx-row__face"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span></span>
        <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="gx-row__n">You</span><span className="gx-row__s"><span>Host</span></span></span>
      </a>
      <a className="gx-row" href="/scooch/PersonCard" data-go="PersonCard">
        <span className="gx-row__face"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span></span>
        <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}>
          <span className="gx-row__n">Maya</span>
          <span className="gx-row__s"><span>Going</span><span className="gx-row__note">“i'm in, saving room for the consomé”</span></span>
        </span>
      </a>
      <div className="gx-row" role="group" aria-label="Krittika">
        <span className="gx-row__face"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span></span>
        <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="gx-row__n">Krittika</span><span className="gx-row__s"><span>Going</span></span></span>
      </div>
      <div className="gx-row" role="group" aria-label="Matthew">
        <span className="gx-row__face"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span></span>
        <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="gx-row__n">Matthew</span><span className="gx-row__s"><span>Going</span></span></span>
      </div>
      <h3 className="gx-grp">Invited</h3>
      <a className="gx-row" href="/scooch/PersonCardJonah" data-go="PersonCardJonah">
        <span className="gx-row__face"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-jonah.webp" alt="" /></span></span>
        <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="gx-row__n">Jonah</span><span className="gx-row__s"><span>No answer yet</span></span></span>
      </a>
      <a className="gx-row" href="/scooch/PersonCardPriya" data-go="PersonCardPriya">
        <span className="gx-row__face"><span className="gx-rowmono"><span className="gx-card__face gx-card__face--mono" style={{"--mono":"var(--g-t-crema,#f2ebdf)","--mono-ink":"var(--g-ti-crema,#7a6a52)"} as CSSProperties}>PS</span></span></span>
        <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="gx-row__n">Priya</span><span className="gx-row__s"><span>No answer yet</span></span></span>
      </a>
    </div>
  </div>),

  Discard: (<div className="sc sc--stacked mx ct pb nm" data-theme="light">
    {shared.PartScStackForYouFollowing}
    <div className="sc__sheet sc__sheet--large nm-sh"><div className="cr-sheet nm-sheet">
        <span className="cr-sheet__grabber" />
        <div className="nm-head">
          <a className="nm-flat" href="/scooch/WhereVote" data-go="WhereVote" aria-label="Close"><i className="ph-bold ph-x" aria-hidden="true" /></a>
          <span className="nm-head__t">New meal</span>
          <span className="nm-head__sp" />
        </div>
        {PartNmScrollWhoMayaKrittika}
        <div className="nm-foot"><a className="nm-cta" href="/scooch/Preview" data-go="Preview">Review</a></div>
      </div></div>
    <div className="sc__dim nm-dim2" />
    <div className="nm-action" role="alertdialog" aria-label="Discard this meal?">
      <div className="nm-action__g">
        <p>Discard this meal?</p>
        <a href="/scooch/Main" data-go="Main" className="is-strong">Discard</a>
        <a href="/scooch/MealsDraft" data-go="MealsDraft">Save as draft</a>
      </div>
      <a className="nm-action__c" href="/scooch/WhereVote" data-go="WhereVote">Keep editing</a>
    </div>
  </div>),

  EditAfterSend: (<div className="sc sc--stacked mx ct pb nm" data-theme="light">
    <div className="sc__stack" style={{background: "var(--bg)"} as CSSProperties}>
      <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
        <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Meals" data-go="Meals" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
        <span className="cr-nav__title cr-ellipsis" />
        <span className="cr-nav__group cr-glass">
          <a className="cr-icon-btn" href="/scooch/Invite" data-go="Invite" aria-label="Invite more"><i className="ph ph-user-plus cr-ico" aria-hidden="true" /></a>
          <a className="cr-icon-btn" href="/scooch/ShareSheet" data-go="ShareSheet" aria-label="Share"><i className="ph ph-export cr-ico" aria-hidden="true" /></a>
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
        <button className="cr-btn cr-press cr-btn--lg" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Open vote now</button>
      </div>
    </div>
    <div className="sc__sheet sc__sheet--large nm-sh"><div className="cr-sheet nm-sheet">
        <span className="cr-sheet__grabber" />
        <div className="nm-head">
          <a className="nm-flat" href="/scooch/HostNext" data-go="HostNext" aria-label="Close"><i className="ph-bold ph-x" aria-hidden="true" /></a>
          <span className="nm-head__t">Edit meal</span>
          <span className="nm-head__sp" />
        </div>
        <div className="nm-scroll">
          <div className="nm-sum" role="list"><a className="nm-sum__row" href="/scooch/Guests" data-go="Guests" aria-label="Who: Maya, Krittika and 2 more. Edit">
              <span className="nm-sum__ic"><i className="ph ph-users-three" aria-hidden="true" /></span>
              <span className="nm-sum__t"><small>Who</small><b>Maya, Krittika and 2 more</b></span>
              <span className="nm-stack nm-stack--sm" aria-hidden="true">
                <span className="nm-av" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
                <span className="nm-av" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
                <span className="nm-av" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
              </span>
              <span className="nm-sum__edit">Edit</span>
            </a></div>
          <h2 className="nm-q">When?</h2>
          <div className="nm-seg" role="tablist">
            <a role="tab" className="nm-seg__t" href="/scooch/When" data-go="When" aria-selected="true">Pick a time</a>
            <a role="tab" className="nm-seg__t" href="/scooch/WhenPoll" data-go="WhenPoll" aria-selected="false">Let them vote</a>
          </div>
          <div className="nm-month">
            <b>December</b>
            <button className="nm-flat nm-flat--sm" aria-label="Pick another date"><i className="ph ph-calendar-dots" aria-hidden="true" /></button>
          </div>
          {PartNmDatesDate}
          {PartNmTimesTime}
          <div className="nm-sum" role="list"><a className="nm-sum__row" href="/scooch/WhereVote" data-go="WhereVote" aria-label="Where: Vote on 3 near Washington Sq. Edit">
              <span className="nm-sum__ic"><i className="ph ph-map-pin" aria-hidden="true" /></span>
              <span className="nm-sum__t"><small>Where</small><b>Vote on 3 near Washington Sq</b></span>
              <span className="nm-sum__edit">Edit</span>
            </a></div>
        </div>
        <div className="nm-foot"><a className="nm-cta" href="/scooch/HostNext" data-go="HostNext">Save</a></div>
      </div></div>
    <div className="sc__dim" style={{zIndex: "40"} as CSSProperties} />
    <div className="sc__center" style={{zIndex: "41"} as CSSProperties}><div className="cr-alert cr-glass" role="alertdialog" aria-label="Move it to 8 PM?" style={{background: "var(--glass-fallback)"} as CSSProperties}>
        <div className="cr-alert__body">
          <span className="cr-t-headline">Move it to 8 PM?</span>
          <span className="cr-t-foot" style={{color: "var(--label)"} as CSSProperties}>Maya said yes to 7:30 PM</span>
        </div>
        <div className="cr-alert__actions">
          <a className="cr-btn" href="/scooch/HostNext" data-go="HostNext" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Move it</a>
          <a className="cr-btn" href="/scooch/HostNext" data-go="HostNext" style={{background: "var(--fill-2)",fontWeight: "600"} as CSSProperties}>Cancel</a>
        </div>
      </div></div>
  </div>),

  EditMeal: (<div className="sc sc--stacked mx pb" data-theme="light">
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
                  <filter id="g3d202b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                  <filter id="g3d202b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                  <filter id="g3d202b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                  <filter id="g3d202b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                  <filter id="g3d202b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                  <filter id="g3d202b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                  <filter id="g3d202b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                  <filter id="g3d202b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                  <filter id="g3d202mute"><feColorMatrix type="saturate" values=".1" /></filter>
                  <filter id="g3d202tone"><feColorMatrix type="saturate" values=".92" /></filter>
                  <filter id="g3d202eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                  <clipPath id="g3c203"><circle cx="150.0" cy="106.2" r="54.1" /></clipPath>
                  <clipPath id="g3c204"><circle cx="238.0" cy="95.2" r="23.7" /></clipPath>
                  <clipPath id="g3c205"><circle cx="68.8" cy="98.0" r="22.6" /></clipPath>
                  <clipPath id="g3c206"><circle cx="203.7" cy="188.2" r="22.8" /></clipPath>
                  <clipPath id="g3c207"><circle cx="106.8" cy="178.4" r="24.3" /></clipPath>
                </defs>
                <g data-dish="main0">
                  <circle cx="150.0" cy="112.1" r="66.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d202b7)" />
                  <circle cx="150.0" cy="106.2" r="66.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                  <path d="M95.9 78.4A61.4 61.4 0 0 1 204.1 78.4" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="3.3" strokeLinecap="round" />
                  <g>
                    <image href="/scooch/tacos-dark.webp" x="68.8" y="20.7" width="162.4" height="162.4" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c203)" />
                    <circle cx="150.0" cy="106.2" r="54.1" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                  </g>
                </g>
                <g data-person="priya" data-status="going" aria-label="Priya, going.">
                  <circle cx="187.5" cy="36.9" r="24.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d202b3)" />
                  <circle cx="187.5" cy="34.5" r="25.3" fill="var(--g-ring,#f5eee2)" />
                  <circle cx="187.5" cy="34.5" r="23.5" fill="var(--g-t-crema,#f2ebdf)" />
                  <text x="187.5" y="40.3" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.0" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
                </g>
                <g data-person="maya" data-status="going" aria-label="Maya, going.">
                  <circle cx="238.0" cy="97.6" r="24.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d202b3)" />
                  <circle cx="238.0" cy="95.2" r="25.4" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c204)"><image href="/scooch/a-maya.webp" x="213.4" y="72.1" width="49.2" height="49.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d202tone)" transform="rotate(-3.0 238.0 95.2)" /></g>
                </g>
                <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                  <circle cx="68.8" cy="100.3" r="23.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d202b3)" />
                  <circle cx="68.8" cy="98.0" r="24.3" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c205)"><image href="/scooch/a-matt.webp" x="45.3" y="75.9" width="47.1" height="47.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d202tone)" transform="rotate(2.8 68.8 98.0)" /></g>
                </g>
                <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                  <circle cx="203.7" cy="190.5" r="23.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d202b3)" />
                  <circle cx="203.7" cy="188.2" r="24.5" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c206)"><image href="/scooch/a-krit.webp" x="180.0" y="165.9" width="47.4" height="47.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d202tone)" transform="rotate(2.0 203.7 188.2)" /></g>
                </g>
                <g data-person="dani" data-status="going" aria-label="You, host, going.">
                  <circle cx="106.8" cy="180.8" r="25.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d202b3)" />
                  <circle cx="106.8" cy="178.4" r="26.1" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c207)"><image href="/scooch/a-dani.webp" x="81.5" y="154.6" width="50.5" height="50.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d202tone)" transform="rotate(-4.3 106.8 178.4)" /></g>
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
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Edit meal</span>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealDecided" data-go="MealDecided" aria-label="Done" style={{background: "var(--ink)",color: "var(--on-ink)"} as CSSProperties}><i className="ph-bold ph-check " aria-hidden="true" /></a>
        </div>
        <div className="cr-col" style={{gap: "14px",padding: "0 4px"} as CSSProperties}>
          <div><div className="cr-list">
              <div className="cr-row-item">
                <span className="cr-grow">Title</span>
                <span className="cr-row-item__value">Friday birria</span>
                <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
              </div>
              <div className="cr-row-item">
                <span className="cr-grow">When</span>
                <span className="cr-row-item__value">Fri Dec 12, 7:30 PM</span>
                <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
              </div>
              <div className="cr-row-item">
                <span className="cr-grow">Area</span>
                <span className="cr-row-item__value">Near Washington Sq</span>
                <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
              </div>
              <div className="cr-row-item">
                <span className="cr-grow">Walk</span>
                <span className="cr-row-item__value">15 min max</span>
                <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
              </div>
            </div></div>
          {PartCrListSeatsSend}
        </div>
      </div></div>
  </div>),

  EditMealReset: (<div className="sc sc--stacked mx pb" data-theme="light">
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
                  <filter id="g3d262b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                  <filter id="g3d262b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                  <filter id="g3d262b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                  <filter id="g3d262b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                  <filter id="g3d262b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                  <filter id="g3d262b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                  <filter id="g3d262b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                  <filter id="g3d262b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                  <filter id="g3d262mute"><feColorMatrix type="saturate" values=".1" /></filter>
                  <filter id="g3d262tone"><feColorMatrix type="saturate" values=".92" /></filter>
                  <filter id="g3d262eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                  <clipPath id="g3c263"><circle cx="150.0" cy="106.2" r="54.1" /></clipPath>
                  <clipPath id="g3c264"><circle cx="238.0" cy="95.2" r="23.7" /></clipPath>
                  <clipPath id="g3c265"><circle cx="68.8" cy="98.0" r="22.6" /></clipPath>
                  <clipPath id="g3c266"><circle cx="203.7" cy="188.2" r="22.8" /></clipPath>
                  <clipPath id="g3c267"><circle cx="106.8" cy="178.4" r="24.3" /></clipPath>
                </defs>
                <g data-dish="main0">
                  <circle cx="150.0" cy="112.1" r="66.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d262b7)" />
                  <circle cx="150.0" cy="106.2" r="66.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                  <path d="M95.9 78.4A61.4 61.4 0 0 1 204.1 78.4" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="3.3" strokeLinecap="round" />
                  <g>
                    <image href="/scooch/tacos-dark.webp" x="68.8" y="20.7" width="162.4" height="162.4" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c263)" />
                    <circle cx="150.0" cy="106.2" r="54.1" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                  </g>
                </g>
                <g data-person="priya" data-status="going" aria-label="Priya, going.">
                  <circle cx="187.5" cy="36.9" r="24.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d262b3)" />
                  <circle cx="187.5" cy="34.5" r="25.3" fill="var(--g-ring,#f5eee2)" />
                  <circle cx="187.5" cy="34.5" r="23.5" fill="var(--g-t-crema,#f2ebdf)" />
                  <text x="187.5" y="40.3" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.0" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
                </g>
                <g data-person="maya" data-status="going" aria-label="Maya, going.">
                  <circle cx="238.0" cy="97.6" r="24.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d262b3)" />
                  <circle cx="238.0" cy="95.2" r="25.4" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c264)"><image href="/scooch/a-maya.webp" x="213.4" y="72.1" width="49.2" height="49.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d262tone)" transform="rotate(-3.0 238.0 95.2)" /></g>
                </g>
                <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                  <circle cx="68.8" cy="100.3" r="23.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d262b3)" />
                  <circle cx="68.8" cy="98.0" r="24.3" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c265)"><image href="/scooch/a-matt.webp" x="45.3" y="75.9" width="47.1" height="47.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d262tone)" transform="rotate(2.8 68.8 98.0)" /></g>
                </g>
                <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                  <circle cx="203.7" cy="190.5" r="23.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d262b3)" />
                  <circle cx="203.7" cy="188.2" r="24.5" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c266)"><image href="/scooch/a-krit.webp" x="180.0" y="165.9" width="47.4" height="47.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d262tone)" transform="rotate(2.0 203.7 188.2)" /></g>
                </g>
                <g data-person="dani" data-status="going" aria-label="You, host, going.">
                  <circle cx="106.8" cy="180.8" r="25.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d262b3)" />
                  <circle cx="106.8" cy="178.4" r="26.1" fill="var(--g-ring,#f5eee2)" />
                  <g clipPath="url(#g3c267)"><image href="/scooch/a-dani.webp" x="81.5" y="154.6" width="50.5" height="50.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d262tone)" transform="rotate(-4.3 106.8 178.4)" /></g>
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
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Edit meal</span>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealRescheduled" data-go="MealRescheduled" aria-label="Done" style={{background: "var(--ink)",color: "var(--on-ink)"} as CSSProperties}><i className="ph-bold ph-check " aria-hidden="true" /></a>
        </div>
        <div className="cr-col" style={{gap: "14px",padding: "0 4px"} as CSSProperties}>
          <div><div className="cr-list">
              <div className="cr-row-item">
                <span className="cr-grow">Title</span>
                <span className="cr-row-item__value">Friday birria</span>
                <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
              </div>
              <div className="cr-row-item">
                <span className="cr-grow">When</span>
                <span className="cr-row-item__value"><b style={{color: "var(--label)"} as CSSProperties}>Sat Dec 13, 7 PM</b></span>
                <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
              </div>
              <div className="cr-row-item">
                <span className="cr-grow">Area</span>
                <span className="cr-row-item__value">Near Washington Sq</span>
                <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
              </div>
              <div className="cr-row-item">
                <span className="cr-grow">Walk</span>
                <span className="cr-row-item__value">15 min max</span>
                <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
              </div>
            </div></div>
          <div className="cr-banner cr-banner--stack" style={{background: "var(--fill-2)",boxShadow: "none"} as CSSProperties}>
            <span className="cr-banner__icon" style={{color: "var(--label)"} as CSSProperties}><i className="ph-fill ph-warning-circle cr-ico" aria-hidden="true" /></span>
            <span className="cr-t-sub-em cr-grow">RSVPs and votes reset</span>
          </div>
          {PartCrListSeatsSend}
        </div>
      </div></div>
  </div>),

  Invite: (<div className="sc sc--plain mx pb" data-theme="light">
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
                <filter id="g3d692b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d692b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d692b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d692b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d692b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d692b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d692b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d692b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d692mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d692tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d692eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c693"><circle cx="170.0" cy="100.7" r="37.3" /></clipPath>
                <clipPath id="g3c694"><circle cx="140.7" cy="37.1" r="24.1" /></clipPath>
                <clipPath id="g3c695"><circle cx="240.8" cy="93.1" r="26.8" /></clipPath>
                <clipPath id="g3c696"><circle cx="98.5" cy="94.3" r="25.6" /></clipPath>
                <clipPath id="g3c697"><circle cx="224.5" cy="158.5" r="25.6" /></clipPath>
                <clipPath id="g3c698"><circle cx="129.6" cy="163.5" r="27.5" /></clipPath>
              </defs>
              <g data-dish="empty0">
                <circle cx="170.0" cy="105.4" r="51.7" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d692b6)" />
                <circle cx="170.0" cy="100.7" r="51.7" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M127.6 79.0A48.1 48.1 0 0 1 212.4 79.0" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="2.6" strokeLinecap="round" />
                <circle cx="170.0" cy="100.7" r="37.3" fill="var(--g-well,#f4efe8)" />
                <g clipPath="url(#g3c693)"><circle cx="170.0" cy="97.0" r="38.8" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="6.0" filter="url(#g3d692b3)" /></g>
                <circle cx="170.0" cy="100.7" r="37.3" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M165.4 97.5V112.3M162.8 89.2V95.4Q162.8 97.5 165.4 97.5Q167.9 97.5 167.9 95.4V89.2M165.4 89.2V96.1M174.6 112.3V101.2M174.6 101.2V89.2Q177.9 92.0 177.4 100.3L174.6 101.2" fill="none" stroke="var(--g-etch,rgba(60,45,30,.17))" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" data-etch="1" />
              </g>
              <g data-person="jonah" data-status="invited" aria-label="Jonah, invited, no answer yet.">
                <circle className="hit" cx="140.7" cy="37.1" r="28.1" fill="transparent" />
                <g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d692mute)">
                    <circle cx="140.7" cy="39.5" r="25.0" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d692b3)" />
                    <circle cx="140.7" cy="37.1" r="25.9" fill="var(--g-ring,#f5eee2)" />
                    <g clipPath="url(#g3c694)"><image href="/scooch/a-jonah.webp" x="115.6" y="13.5" width="50.1" height="50.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d692tone)" transform="rotate(2.6 140.7 37.1)" /></g>
                  </g></g>
              </g>
              <g data-person="priya" data-status="invited" aria-label="Priya, invited, no answer yet.">
                <circle className="hit" cx="200.1" cy="44.4" r="28.5" fill="transparent" />
                <g style={{opacity: "var(--g-dim,.45)"} as CSSProperties}><g filter="url(#g3d692mute)">
                    <circle cx="200.1" cy="46.8" r="25.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d692b3)" />
                    <circle cx="200.1" cy="44.4" r="26.3" fill="var(--g-ring,#f5eee2)" />
                    <circle cx="200.1" cy="44.4" r="24.5" fill="var(--g-t-crema,#f2ebdf)" />
                    <text x="200.1" y="50.4" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.7" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
                  </g></g>
              </g>
              <g data-person="maya" data-status="going" aria-label="Maya, going.">
                <circle className="hit" cx="240.8" cy="93.1" r="30.8" fill="transparent" />
                <circle cx="240.8" cy="95.8" r="27.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d692b3)" />
                <circle cx="240.8" cy="93.1" r="28.8" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c695)"><image href="/scooch/a-maya.webp" x="213.0" y="66.9" width="55.7" height="55.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d692tone)" transform="rotate(-3.0 240.8 93.1)" /></g>
              </g>
              <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                <circle className="hit" cx="98.5" cy="94.3" r="29.6" fill="transparent" />
                <circle cx="98.5" cy="96.9" r="26.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d692b3)" />
                <circle cx="98.5" cy="94.3" r="27.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c696)"><image href="/scooch/a-matt.webp" x="72.0" y="69.3" width="53.2" height="53.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d692tone)" transform="rotate(2.8 98.5 94.3)" /></g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                <circle className="hit" cx="224.5" cy="158.5" r="29.6" fill="transparent" />
                <circle cx="224.5" cy="161.0" r="26.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d692b3)" />
                <circle cx="224.5" cy="158.5" r="27.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c697)"><image href="/scooch/a-krit.webp" x="197.9" y="133.4" width="53.2" height="53.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d692tone)" transform="rotate(2.0 224.5 158.5)" /></g>
              </g>
              {shared.PartGOpenSpot}
              <g data-person="dani" data-status="going" aria-label="You, host, going.">
                <circle className="hit" cx="129.6" cy="163.5" r="31.5" fill="transparent" />
                <circle cx="129.6" cy="166.2" r="28.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d692b4)" />
                <circle cx="129.6" cy="163.5" r="29.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c698)"><image href="/scooch/a-dani.webp" x="101.0" y="136.6" width="57.1" height="57.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d692tone)" transform="rotate(-4.3 129.6 163.5)" /></g>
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
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="gb-share">
          <div className="gb-share__head">
            <div className="cr-photo gb-share__thumb"><img src="/scooch/birria-overhead.webp" alt="" /></div>
            <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="cr-t-sub-em cr-ellipsis">Friday birria: you're invited</span><span className="cr-t-foot cr-ellipsis">scooch.club</span></span>
            <a className="cr-icon-btn gb-share__x" href="/scooch/HostInviting" data-go="HostInviting" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          </div>
          <div className="gb-share__row" aria-label="Friends on scooch">
            {PartGbShareTgtSendTo}
            {PartGbShareTgtSendTo2}
            <button className="gb-share__tgt" aria-label="Send to Jonah on scooch">
              <span className="gb-share__face">
                <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-jonah.webp" alt="" /></span>
                {PartGbShareBadge}
                <i className="gb-share__sent"><i className="ph-bold ph-check " aria-hidden="true" /></i>
              </span>
              <span>Jonah</span>
            </button>
            <button className="gb-share__tgt" aria-label="Send to Maya on scooch">
              <span className="gb-share__face">
                <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
                {PartGbShareBadge}
                <i className="gb-share__sent"><i className="ph-bold ph-check " aria-hidden="true" /></i>
              </span>
              <span>Maya</span>
            </button>
            <button className="gb-share__tgt" aria-label="Send to Krittika on scooch">
              <span className="gb-share__face">
                <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
                {PartGbShareBadge}
                <i className="gb-share__sent"><i className="ph-bold ph-check " aria-hidden="true" /></i>
              </span>
              <span>Krittika</span>
            </button>
          </div>
          {PartGbShareRowInstagramStoryCopy}
          <div className="gb-share__acts"><button className="gb-share__act"><span>Add to Notes</span><i className="ph ph-note " aria-hidden="true" /></button></div>
        </div>
      </div></div>
  </div>),

  OneFriend: (<div className="sc sc--stacked mx ct pb nm" data-theme="light">
    <div className="sc__stack" style={{background: "var(--bg-grouped)"} as CSSProperties}>
      <div className="sc__scroll" style={{gap: "12px"} as CSSProperties}>
        {shared.PartScTop}
        <nav className="feed-tabs" role="tablist" aria-label="Feed" style={{marginTop: "-6px"} as CSSProperties}>
          <a href="/scooch/Main" data-go="Main" role="tab" aria-selected="true" aria-current="page">For you</a>
          <a href="/scooch/FeedFollowing" data-go="FeedFollowing" role="tab" aria-selected="false">Following</a>
        </nav>
        {shared.PartTonightOutEating}
        {shared.PartPostMayaRanked}
        {shared.PartPostJonahRanked}
      </div>
      <div className="sc__fade" />
      {shared.PartScBottomFridayBirriaVote3}
    </div>
    <div className="sc__sheet sc__sheet--large nm-sh"><div className="cr-sheet nm-sheet">
        <span className="cr-sheet__grabber" />
        <div className="nm-head">
          <a className="nm-flat" href="/scooch/Discard" data-go="Discard" aria-label="Close"><i className="ph-bold ph-x" aria-hidden="true" /></a>
          <span className="nm-head__t">New meal</span>
          <span className="nm-head__sp" />
        </div>
        <div className="nm-scroll">
          <div className="nm-sum" role="list">
            <a className="nm-sum__row" href="/scooch/WhoOne" data-go="WhoOne" aria-label="Who: Maya. Edit">
              <span className="nm-sum__ic"><i className="ph ph-users-three" aria-hidden="true" /></span>
              <span className="nm-sum__t"><small>Who</small><b>Maya</b></span>
              <span className="nm-stack nm-stack--sm" aria-hidden="true"><span className="nm-av" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span></span>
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
            <a role="tab" className="nm-seg__t" href="/scooch/WhereHere" data-go="WhereHere" aria-selected="true">Pick a place</a>
            <a role="tab" className="nm-seg__t" href="/scooch/WhereVote" data-go="WhereVote" aria-selected="false">Let them vote</a>
          </div>
          <div className="nm-search"><i className="ph ph-magnifying-glass" aria-hidden="true" /><span>Search places</span></div>
          <div className="nm-h">For you two</div>
          <div className="nm-places" role="group">
            {PartNmPlaceSaigonShack}
            <button className="nm-place" aria-pressed="false" aria-label="Ippudo, Ramen, 10 min. Maya's #5">
              <span className="nm-thumb"><img src="/scooch/ramen-lift.webp" alt="Ramen noodles lifted from a bowl" /></span>
              <span className="nm-place__t">
                <b>Ippudo</b>
                <small>Ramen, 10 min</small>
                <span className="nm-why">
                  <span className="nm-stack nm-stack--xs" aria-hidden="true"><span className="nm-av" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span></span>
                  Maya's #5
                </span>
              </span>
              <span className="nm-radio" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
            </button>
            <button className="nm-place" aria-pressed="false" aria-label="Vanessa's, Dumplings, 7 min. Top 5 for you both">
              <span className="nm-thumb"><img src="/scooch/r-vanessas.webp" alt="Cooks at the Vanessa's Dumpling House stoves" /></span>
              <span className="nm-place__t">
                <b>Vanessa's</b>
                <small>Dumplings, 7 min</small>
                <span className="nm-why">
                  <span className="nm-stack nm-stack--xs" aria-hidden="true"><span className="nm-av" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span></span>
                  Top 5 for you both
                </span>
              </span>
              <span className="nm-radio" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
            </button>
          </div>
          <div className="nm-quiet"><i className="ph ph-shrimp" aria-hidden="true" /><span>Shellfish on the menu. Ask when you order.</span></div>
        </div>
        <div className="nm-foot"><a className="nm-cta" href="/scooch/Preview" data-go="Preview">Review</a></div>
      </div></div>
  </div>),

  Plan: (<div className="sc sc--stacked mx ct pb nm" data-theme="light">
    <div className="sc__stack" style={{background: "var(--mt-bg, var(--bg-grouped))"} as CSSProperties}>
      <div className="sc__scroll" style={{gap: "10px",paddingBottom: "190px"} as CSSProperties}>
        <div className="sc__top">
          <h1 className="cr-t-large" style={{margin: "0"} as CSSProperties}>Meals</h1>
          <span className="cr-row" style={{gap: "8px"} as CSSProperties}>
            <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Activity" data-go="Activity" aria-label="Activity"><i className="ph ph-bell cr-ico" aria-hidden="true" /></a>
            <a className="ct-plan" href="/scooch/Plan" data-go="Plan"><i className="ph-bold ph-plus " aria-hidden="true" />Plan a meal</a>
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
      {shared.PartScBottomFridayBirriaVote}
    </div>
    <div className="sc__sheet sc__sheet--large nm-sh"><div className="cr-sheet nm-sheet">
        <span className="cr-sheet__grabber" />
        <div className="nm-head">
          <a className="nm-flat" href="/scooch/Meals" data-go="Meals" aria-label="Close"><i className="ph-bold ph-x" aria-hidden="true" /></a>
          <span className="nm-head__t">New meal</span>
          <span className="nm-head__sp" />
        </div>
        {PartNmScrollWhoComing}
        <div className="nm-foot"><span className="nm-cta is-off" role="button" aria-disabled="true">Choose a time</span></div>
      </div></div>
  </div>),

  PlanFromList: (<div className="sc sc--stacked mx ct pb nm" data-theme="light">
    <div className="sc__stack" style={{background: "var(--mt-bg, var(--bg-grouped))"} as CSSProperties}>
      <div className="sc__scroll" style={{paddingBottom: "190px"} as CSSProperties}>
        <div className="sc__top">
          <h1 className="cr-t-large" style={{margin: "0"} as CSSProperties}>Lists</h1>
          <span className="cr-nav__group cr-glass"><a className="cr-icon-btn" href="/scooch/MapView" data-go="MapView" aria-label="Map"><i className="ph ph-map-trifold cr-ico" aria-hidden="true" /></a></span>
          <a className="cr-icon-btn cr-glass cr-glass--tint cr-lens" href="/scooch/LogVisit" data-go="LogVisit" aria-label="Log a visit"><i className="ph-bold ph-plus cr-ico" aria-hidden="true" /></a>
        </div>
        {shared.PartPaSegPaLists2}
        <div className="cr-list">{shared.PartCrRowItemPlace8}{shared.PartCrRowItemPlace9}{shared.PartCrRowItemPlace10}{shared.PartCrRowItemPlaceSaigon}{shared.PartCrRowItemPlace11}</div>
        <a className="cr-btn" href="/scooch/Plan" data-go="Plan" style={{background: "var(--fill-2)"} as CSSProperties}><i className="ph ph-fork-knife cr-ico--sm" aria-hidden="true" />Plan a meal from this list</a>
      </div>
      <div className="sc__fade" />
      {shared.PartScBottomFridayBirriaVote4}
    </div>
    <div className="sc__sheet sc__sheet--large nm-sh"><div className="cr-sheet nm-sheet">
        <span className="cr-sheet__grabber" />
        <div className="nm-head">
          <a className="nm-flat" href="/scooch/ListsWant" data-go="ListsWant" aria-label="Close"><i className="ph-bold ph-x" aria-hidden="true" /></a>
          <span className="nm-head__t">New meal</span>
          <span className="nm-head__sp" />
        </div>
        <div className="nm-scroll">
          <div className="nm-sum" role="list">
            <a className="nm-sum__row" href="/scooch/Who" data-go="Who" aria-label="Who: Maya, Ren. Edit">
              <span className="nm-sum__ic"><i className="ph ph-users-three" aria-hidden="true" /></span>
              <span className="nm-sum__t"><small>Who</small><b>Maya, Ren</b></span>
              <span className="nm-stack nm-stack--sm" aria-hidden="true">
                <span className="nm-av" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
                <span className="nm-av" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
              </span>
              <span className="nm-sum__edit">Edit</span>
            </a>
            <a className="nm-sum__row" href="/scooch/When" data-go="When" aria-label="When: Tue, Dec 16, 7:30 PM. Edit">
              <span className="nm-sum__ic"><i className="ph ph-calendar-blank" aria-hidden="true" /></span>
              <span className="nm-sum__t"><small>When</small><b>Tue, Dec 16, 7:30 PM</b></span>
              <span className="nm-sum__edit">Edit</span>
            </a>
          </div>
          <h2 className="nm-q">Where?</h2>
          <div className="nm-seg" role="tablist">
            <a role="tab" className="nm-seg__t" href="/scooch/WhereHere" data-go="WhereHere" aria-selected="false">Pick a place</a>
            <a role="tab" className="nm-seg__t" href="/scooch/WhereVote" data-go="WhereVote" aria-selected="true">Let them vote</a>
          </div>
          <div className="nm-chips" role="group">
            <button className="nm-chip" aria-pressed="true"><i className="ph ph-bookmark-simple" aria-hidden="true" />From Want to try</button>
            <button className="nm-chip" aria-pressed="false">Anything</button>
            <button className="nm-chip" aria-pressed="false">Tacos</button>
            <button className="nm-chip" aria-pressed="false">Pizza</button>
            <button className="nm-chip" aria-pressed="false">Dumplings</button>
            <button className="nm-chip" aria-pressed="false">Cheap</button>
            <button className="nm-chip" aria-pressed="false">Somewhere new</button>
            <button className="nm-chip" aria-pressed="false">Late</button>
          </div>
          <div className="nm-h nm-h--row"><span>3 to vote on</span><button className="nm-text" aria-label="Shuffle the picks"><i className="ph ph-shuffle" aria-hidden="true" />Shuffle</button></div>
          <div className="nm-places">
            <div className="nm-place" aria-label="Joe's Pizza, Pizza, 6 min. Maya saved it">
              <span className="nm-thumb"><img src="/scooch/r-joes.webp" alt="A cheese slice at Joe's Pizza" /></span>
              <span className="nm-place__t">
                <b>Joe's Pizza</b>
                <small>Pizza, 6 min</small>
                <span className="nm-why">
                  <span className="nm-stack nm-stack--xs" aria-hidden="true"><span className="nm-av" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span></span>
                  Maya saved it
                </span>
              </span>
              <button className="nm-flat nm-flat--sm" aria-label="Swap Joe's Pizza"><i className="ph ph-arrows-clockwise" aria-hidden="true" /></button>
            </div>
            <div className="nm-place" aria-label="Taqueria Diana, Mexican, 13 min. You all saved it">
              <span className="nm-thumb"><img src="/scooch/r-diana.webp" alt="Taqueria Diana storefront on 2nd Ave" /></span>
              <span className="nm-place__t">
                <b>Taqueria Diana</b>
                <small>Mexican, 13 min</small>
                <span className="nm-why">
                  <span className="nm-stack nm-stack--xs" aria-hidden="true">
                    <span className="nm-av" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
                    <span className="nm-av" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
                  </span>
                  You all saved it
                </span>
              </span>
              <button className="nm-flat nm-flat--sm" aria-label="Swap Taqueria Diana"><i className="ph ph-arrows-clockwise" aria-hidden="true" /></button>
            </div>
            <div className="nm-place" aria-label="Hamburger America, Burgers, 8 min. Ren saved it">
              <span className="nm-thumb"><img src="/scooch/r-hamburger.webp" alt="Double onion burger with fries at Hamburger America" /></span>
              <span className="nm-place__t">
                <b>Hamburger America</b>
                <small>Burgers, 8 min</small>
                <span className="nm-why">
                  <span className="nm-stack nm-stack--xs" aria-hidden="true"><span className="nm-av" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span></span>
                  Ren saved it
                </span>
              </span>
              <button className="nm-flat nm-flat--sm" aria-label="Swap Hamburger America"><i className="ph ph-arrows-clockwise" aria-hidden="true" /></button>
            </div>
          </div>
        </div>
        <div className="nm-foot"><a className="nm-cta" href="/scooch/Preview" data-go="Preview">Review</a></div>
      </div></div>
  </div>),

  PlanFromPlace: (<div className="sc sc--stacked mx ct pb nm qp-photohead" data-theme="light">
    <div className="sc__stack" style={{background: "var(--mt-bg, var(--bg-grouped))"} as CSSProperties}>{shared.PartCrNav7}{shared.PartScScrollSaigonShackVietnamese}</div>
    <div className="sc__sheet sc__sheet--large nm-sh"><div className="cr-sheet nm-sheet">
        <span className="cr-sheet__grabber" />
        <div className="nm-head">
          <a className="nm-flat" href="/scooch/PlaceSaigon" data-go="PlaceSaigon" aria-label="Close"><i className="ph-bold ph-x" aria-hidden="true" /></a>
          <span className="nm-head__t">New meal</span>
          <span className="nm-head__sp" />
        </div>
        <div className="nm-scroll">
          <div className="nm-sum" role="list">
            <a className="nm-sum__row" href="/scooch/Who" data-go="Who" aria-label="Who: Maya. Edit">
              <span className="nm-sum__ic"><i className="ph ph-users-three" aria-hidden="true" /></span>
              <span className="nm-sum__t"><small>Who</small><b>Maya</b></span>
              <span className="nm-stack nm-stack--sm" aria-hidden="true"><span className="nm-av" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span></span>
              <span className="nm-sum__edit">Edit</span>
            </a>
            <a className="nm-sum__row" href="/scooch/When" data-go="When" aria-label="When: Mon, Dec 15, 7 PM. Edit">
              <span className="nm-sum__ic"><i className="ph ph-calendar-blank" aria-hidden="true" /></span>
              <span className="nm-sum__t"><small>When</small><b>Mon, Dec 15, 7 PM</b></span>
              <span className="nm-sum__edit">Edit</span>
            </a>
          </div>
          <h2 className="nm-q">Where?</h2>
          <div className="nm-seg" role="tablist">
            <a role="tab" className="nm-seg__t" href="/scooch/WhereHere" data-go="WhereHere" aria-selected="true">Pick a place</a>
            <a role="tab" className="nm-seg__t" href="/scooch/WhereVote" data-go="WhereVote" aria-selected="false">Let them vote</a>
          </div>
          <div className="nm-h">The place</div>
          <div className="nm-places" role="group">{PartNmPlaceSaigonShack}</div>
          <div className="nm-quiet"><i className="ph ph-shrimp" aria-hidden="true" /><span>Shellfish on the menu. Ask when you order.</span></div>
        </div>
        <div className="nm-foot"><a className="nm-cta" href="/scooch/Preview" data-go="Preview">Review</a></div>
      </div></div>
  </div>),

  PlanPlaceWarning: (<div className="sc sc--plain mx pb qp-photohead" data-theme="light">
    <i className="mtk mtk--burger" aria-hidden="true" hidden />
    {shared.PartCrNav}
    <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      {PartDivYouRe}
      <div className="cr-banner cr-banner--stack">
        <span className="cr-banner__icon"><i className="ph-bold ph-warning-circle cr-ico" aria-hidden="true" /></span>
        <span className="cr-col cr-grow"><span className="cr-t-sub-em">May not work for 1 guest</span></span>
      </div>
      <div className="cr-card" style={{padding: "12px 14px"} as CSSProperties}><a className="cr-row" href="/scooch/Guests" data-go="Guests" style={{gap: "10px"} as CSSProperties}>
          <span className="cr-pile">
            <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
            <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
            <span className="cr-avatar cr-avatar--md" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties} aria-hidden="true">PS</span>
          </span>
          <span className="cr-col cr-grow"><span className="cr-t-sub-em">3 going</span></span>
          <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
        </a></div>
      {PartCrCardPlace5}
      <div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Matthew</b>{" the double onion, trust"}</span>
          <span className="cr-t-cap">1 h</span>
        </span>
      </div>
    </div>
    <div className="sc__bottom f2-bottom"><a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/Search" data-go="Search" style={{width: "100%"} as CSSProperties}>Change place</a></div>
  </div>),

  PlanPlaceWarningCreate: (<div className="sc sc--stacked mx ct f6-ppwc pb nm" data-theme="light">
    {PartScStackPlanMealFor}
    {PartScSheetScNewMealWhoMaya}
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/WhereHere" data-go="WhereHere" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>May not work</span>
          <span style={{width: "44px"} as CSSProperties} />
        </div>
        <div className="cr-col" style={{gap: "16px",padding: "4px 4px 8px"} as CSSProperties}>
          <div className="cr-row" style={{gap: "12px"} as CSSProperties}>
            <div className="cr-photo " style={{width: "56px",height: "56px",aspectRatio: "1",borderRadius: "12px",flex: "none"} as CSSProperties}><img src="/scooch/r-hamburger.webp" alt="Double onion burger with fries at Hamburger America" /></div>
            <span className="cr-col cr-grow" style={{minWidth: "0",gap: "2px"} as CSSProperties}><span className="cr-t-headline">Hamburger America may not work for 1 guest</span></span>
          </div>
          <div className="cr-col" style={{gap: "10px"} as CSSProperties}>
            <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/WhereVote" data-go="WhereVote"><i className="ph ph-cards cr-ico--sm" aria-hidden="true" />Vote on 3</a>
            <a className="cr-btn cr-press cr-btn--lg" href="/scooch/WhereHere" data-go="WhereHere" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Change place</a>
          </div>
        </div>
      </div></div>
  </div>),

  PlanPlaceWarningMild: (<div className="sc sc--plain mx pb qp-photohead" data-theme="light">
    <i className="mtk mtk--burger" aria-hidden="true" hidden />
    {shared.PartCrNav}
    <div className="sc__scroll" style={{paddingTop: "0",gap: "14px"} as CSSProperties}>
      {PartDivYouRe}
      <div className="cr-banner cr-banner--stack">
        <span className="cr-banner__icon" style={{color: "var(--label)"} as CSSProperties}><i className="ph-bold ph-info cr-ico" aria-hidden="true" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub-em">May not work for 1 guest: peanuts</span>
          <div className="cr-banner__actions gb-acts3">
            <button className="cr-btn cr-btn--sm" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Keep it</button>
            <a className="cr-btn cr-btn--sm" href="/scooch/Search" data-go="Search" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Change place</a>
          </div>
        </span>
      </div>
      <div className="cr-card" style={{padding: "12px 14px"} as CSSProperties}><a className="cr-row" href="/scooch/Guests" data-go="Guests" style={{gap: "10px"} as CSSProperties}>
          <span className="cr-pile">
            <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
            <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
            <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
          </span>
          <span className="cr-col cr-grow"><span className="cr-t-sub-em">3 going</span></span>
          <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
        </a></div>
      {PartCrCardPlace5}
      <div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Matthew</b>{" the double onion, trust"}</span>
          <span className="cr-t-cap">1 h</span>
        </span>
      </div>
    </div>
  </div>),

  PlanTonight: (<div className="sc sc--stacked mx ct gx-tightbar pb nm" data-theme="light">
    <div className="sc__stack" style={{background: "var(--mt-bg, var(--bg-grouped))"} as CSSProperties}>
      <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consommé" /></div>
      <div className="cr-scrim cr-scrim--top" style={{zIndex: "5"} as CSSProperties} />
      {shared.PartDivMayapostedPM}
      {shared.PartDivRoundTwo}
      <div style={{position: "absolute",left: "0",right: "0",bottom: "0",height: "200px",zIndex: "5",background: "linear-gradient(to top,rgba(0,0,0,.72),rgba(0,0,0,0))"} as CSSProperties} />
      <div style={{position: "absolute",left: "12px",right: "12px",bottom: "28px",zIndex: "6",display: "flex",flexDirection: "column",gap: "8px"} as CSSProperties}><div style={{display: "flex",gap: "8px",alignItems: "center"} as CSSProperties}>
          <div className="cr-glass cr-glass--clear" style={{flex: "1",height: "48px",borderRadius: "24px",display: "flex",alignItems: "center",padding: "0 16px",color: "rgba(255,255,255,.9)",fontSize: "15px"} as CSSProperties}>Reply to Maya</div>
          <a className="cr-btn cr-glass cr-glass--clear" href="/scooch/Plan" data-go="Plan" style={{height: "48px",padding: "0 14px",color: "#fff",flex: "none",fontSize: "15px"} as CSSProperties}><i className="ph ph-fork-knife cr-ico--sm" aria-hidden="true" />Plan a meal</a>
          <button className="cr-icon-btn cr-glass cr-glass--clear" aria-label="Want to try" style={{width: "48px",height: "48px",color: "#fff"} as CSSProperties}><i className="ph ph-bookmark-simple cr-ico" aria-hidden="true" /></button>
        </div></div>
    </div>
    <div className="sc__sheet sc__sheet--large nm-sh"><div className="cr-sheet nm-sheet">
        <span className="cr-sheet__grabber" />
        <div className="nm-head">
          <a className="nm-flat" href="/scooch/Story" data-go="Story" aria-label="Close"><i className="ph-bold ph-x" aria-hidden="true" /></a>
          <span className="nm-head__t">New meal</span>
          <span className="nm-head__sp" />
        </div>
        <div className="nm-scroll">
          <div className="nm-sum" role="list"><a className="nm-sum__row" href="/scooch/When" data-go="When" aria-label="Who: Maya, Ren. Edit">
              <span className="nm-sum__ic"><i className="ph ph-users-three" aria-hidden="true" /></span>
              <span className="nm-sum__t"><small>Who</small><b>Maya, Ren</b></span>
              <span className="nm-stack nm-stack--sm" aria-hidden="true">
                <span className="nm-av" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
                <span className="nm-av" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
              </span>
              <span className="nm-sum__edit">Edit</span>
            </a></div>
          <h2 className="nm-q">When?</h2>
          <div className="nm-seg" role="tablist">
            <a role="tab" className="nm-seg__t" href="/scooch/When" data-go="When" aria-selected="true">Pick a time</a>
            <a role="tab" className="nm-seg__t" href="/scooch/WhenPoll" data-go="WhenPoll" aria-selected="false">Let them vote</a>
          </div>
          <div className="nm-month">
            <b>December</b>
            <button className="nm-flat nm-flat--sm" aria-label="Pick another date"><i className="ph ph-calendar-dots" aria-hidden="true" /></button>
          </div>
          <div className="nm-dates" role="group" aria-label="Date">
            <button className="nm-date is-word" aria-pressed="true" aria-label="Wed, Dec 10, today" data-initial="1"><small>Today</small><b>10</b></button>
            <button className="nm-date is-word" aria-pressed="false" aria-label="Thu, Dec 11, tomorrow"><small>Tmrw</small><b>11</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Fri, Dec 12"><small>FRI</small><b>12</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Sat, Dec 13"><small>SAT</small><b>13</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Sun, Dec 14"><small>SUN</small><b>14</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Mon, Dec 15"><small>MON</small><b>15</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Tue, Dec 16"><small>TUE</small><b>16</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Wed, Dec 17"><small>WED</small><b>17</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Thu, Dec 18"><small>THU</small><b>18</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Fri, Dec 19"><small>FRI</small><b>19</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Sat, Dec 20"><small>SAT</small><b>20</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Sun, Dec 21"><small>SUN</small><b>21</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Mon, Dec 22"><small>MON</small><b>22</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Tue, Dec 23"><small>TUE</small><b>23</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Wed, Dec 24"><small>WED</small><b>24</b></button>
          </div>
          {PartNmTimesTime}
          <div className="nm-hint"><i className="ph ph-clock" aria-hidden="true" /><span>Tonight, so the place vote closes at 7:15 PM</span></div>
        </div>
        <div className="nm-foot"><a className="nm-cta" href="/scooch/WhereVote" data-go="WhereVote">Choose a place</a></div>
      </div></div>
  </div>),

  Preview: (<div className="sc sc--stacked mx ct pb nm" data-theme="light">{PartScStackPlanMealFor2}{PartScSheetScNewMealReady}</div>),

  SendFailed: (<div className="sc sc--stacked mx ct pb nm" data-theme="light">
    {shared.PartScStackForYouFollowing}
    {PartScSheetScNewMealReady}
    <div className="nm-toast" role="status"><i className="ph ph-wifi-slash" aria-hidden="true" /><span>Couldn’t send</span><a href="/scooch/Sent" data-go="Sent">Retry</a></div>
  </div>),

  Sent: (<div className="sc sc--plain ct pb nm nm-sentpage" data-theme="light">
    {PartNmTop}
    <div className="sc__scroll nm-sent">
      <span className="sz-tag">Sent to 3</span>
      <h1 className="nm-sent__h">Friday dinner</h1>
      <div className="nm-sent__meta">
        <span><i className="ph ph-calendar-blank" aria-hidden="true" />Fri, Dec 19, 7:30 PM</span>
        <span><i className="ph ph-map-pin" aria-hidden="true" />Vote on 3 near Washington Sq</span>
      </div>
      <a className="nm-sent__art" href="/scooch/Guests" data-go="Guests"><div className="bn bn--md" role="img" aria-label="4 at the table: you, Maya, Krittika and Priya. You are hosting. 1 seat open" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 240.0 171.7" width="240.0" height="171.7" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
            <defs>
              <filter id="g3d802b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
              <filter id="g3d802b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
              <filter id="g3d802b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
              <filter id="g3d802b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
              <filter id="g3d802b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
              <filter id="g3d802b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
              <filter id="g3d802b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
              <filter id="g3d802b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
              <filter id="g3d802mute"><feColorMatrix type="saturate" values=".1" /></filter>
              <filter id="g3d802tone"><feColorMatrix type="saturate" values=".92" /></filter>
              <filter id="g3d802eaten"><feColorMatrix type="saturate" values=".88" /></filter>
              <clipPath id="g3c803"><circle cx="120.0" cy="80.4" r="31.5" /></clipPath>
              <clipPath id="g3c804"><circle cx="180.0" cy="74.8" r="22.7" /></clipPath>
              <clipPath id="g3c805"><circle cx="156.7" cy="138.1" r="21.8" /></clipPath>
              <clipPath id="g3c806"><circle cx="89.7" cy="136.7" r="23.4" /></clipPath>
            </defs>
            <g data-dish="empty0">
              <circle cx="120.0" cy="84.3" r="43.7" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d802b5)" />
              <circle cx="120.0" cy="80.4" r="43.7" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              <path d="M84.2 62.0A40.7 40.7 0 0 1 155.8 62.0" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="120.0" cy="80.4" r="31.5" fill="var(--g-well,#f4efe8)" />
              <g clipPath="url(#g3c803)"><circle cx="120.0" cy="77.2" r="32.7" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="5.0" filter="url(#g3d802b2)" /></g>
              <circle cx="120.0" cy="80.4" r="31.5" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              <path d="M116.1 77.6V90.1M114.0 70.6V75.9Q114.0 77.6 116.1 77.6Q118.2 77.6 118.2 75.9V70.6M116.1 70.6V76.5M123.9 90.1V80.8M123.9 80.8V70.6Q126.6 73.0 126.2 80.0L123.9 80.8" fill="none" stroke="var(--g-etch,rgba(60,45,30,.17))" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" data-etch="1" />
            </g>
            <g data-person="priya" data-status="going" aria-label="Priya, going.">
              <circle cx="145.3" cy="35.6" r="23.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d802b3)" />
              <circle cx="145.3" cy="33.3" r="24.3" fill="var(--g-ring,#f5eee2)" />
              <circle cx="145.3" cy="33.3" r="22.6" fill="var(--g-t-crema,#f2ebdf)" />
              <text x="145.3" y="38.8" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="15.4" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
            </g>
            <g data-person="maya" data-status="going" aria-label="Maya, going.">
              <circle cx="180.0" cy="77.1" r="23.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d802b3)" />
              <circle cx="180.0" cy="74.8" r="24.4" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c804)"><image href="/scooch/a-maya.webp" x="156.3" y="52.5" width="47.3" height="47.3" preserveAspectRatio="xMidYMid slice" filter="url(#g3d802tone)" transform="rotate(-3.0 180.0 74.8)" /></g>
            </g>
            <g data-person="open1" data-status="open" aria-label="Open spot">
              <circle cx="59.6" cy="101.3" r="18.9" fill="var(--g-ghostbg,#fbf8f4)" />
              <circle cx="59.6" cy="101.3" r="18.9" fill="none" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.13" strokeDasharray="4.5 3.8" strokeLinecap="round" />
              <path d="M54.3 101.3H64.9M59.6 96.0V106.6" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.42" strokeLinecap="round" />
            </g>
            <g data-person="krit" data-status="going" aria-label="Krittika, going.">
              <circle cx="156.7" cy="140.3" r="22.7" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d802b3)" />
              <circle cx="156.7" cy="138.1" r="23.5" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c805)"><image href="/scooch/a-krit.webp" x="134.0" y="116.7" width="45.4" height="45.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d802tone)" transform="rotate(2.0 156.7 138.1)" /></g>
            </g>
            <g data-person="dani" data-status="going" aria-label="You, host, going.">
              <circle cx="89.7" cy="139.0" r="24.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d802b3)" />
              <circle cx="89.7" cy="136.7" r="25.1" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c806)"><image href="/scooch/a-dani.webp" x="65.4" y="113.8" width="48.6" height="48.6" preserveAspectRatio="xMidYMid slice" filter="url(#g3d802tone)" transform="rotate(-4.3 89.7 136.7)" /></g>
            </g>
          </svg></div></a>
      <div className="nm-h nm-h--row"><span>Invites</span><span className="nm-h__r"><i className="ph ph-clock" aria-hidden="true" />Voting opens Thu 7 PM</span></div>
      <div className="nm-card nm-invs">
        <div className="nm-inv">
          <span className="nm-av nm-av--36" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
          <span className="nm-inv__n">Maya</span>
          <span className="nm-inv__st"><i className="ph ph-check" aria-hidden="true" />Delivered</span>
        </div>
        <div className="nm-inv">
          <span className="nm-av nm-av--36" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
          <span className="nm-inv__n">Krittika</span>
          <span className="nm-inv__st"><i className="ph ph-check" aria-hidden="true" />Delivered</span>
        </div>
        <div className="nm-inv">
          <span className="nm-av nm-av--36 nm-av--txt" aria-hidden="true">PS</span>
          <span className="nm-inv__n">Priya</span>
          <span className="nm-inv__st"><i className="ph ph-chat-circle-dots" aria-hidden="true" />Guest link</span>
        </div>
      </div>
      <button className="nm-save" aria-label="Save as a table">
        <span className="nm-save__ic"><i className="ph ph-users-three" aria-hidden="true" /></span>
        <span className="nm-save__t"><b>Save as a table</b><small>Maya, Krittika and Priya</small></span>
        <span className="nm-save__b">Save</span>
      </button>
    </div>
    <div className="nm-bar"><div className="nm-foot"><a className="nm-cta" href="/scooch/HostNext" data-go="HostNext"><i className="ph-fill ph-chat-circle-dots" aria-hidden="true" />Share link</a></div></div>
  </div>),

  SentPair: (<div className="sc sc--plain ct pb nm nm-sentpage" data-theme="light">
    {PartNmTop}
    <div className="sc__scroll nm-sent">
      <span className="sz-tag">Sent to 2</span>
      <h1 className="nm-sent__h">Friday dinner</h1>
      <div className="nm-sent__meta">
        <span><i className="ph ph-calendar-blank" aria-hidden="true" />Fri, Dec 19, 7:30 PM</span>
        <span><i className="ph ph-map-pin" aria-hidden="true" />Vote on 3 near Washington Sq</span>
      </div>
      <a className="nm-sent__art" href="/scooch/Guests" data-go="Guests"><div className="bn bn--md" role="img" aria-label="3 at the table: you, Maya and Krittika. You are hosting. 1 seat open" data-t3="card"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 240.0 144.6" width="240.0" height="144.6" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
            <defs>
              <filter id="g3d807b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
              <filter id="g3d807b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
              <filter id="g3d807b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
              <filter id="g3d807b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
              <filter id="g3d807b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
              <filter id="g3d807b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
              <filter id="g3d807b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
              <filter id="g3d807b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
              <filter id="g3d807mute"><feColorMatrix type="saturate" values=".1" /></filter>
              <filter id="g3d807tone"><feColorMatrix type="saturate" values=".92" /></filter>
              <filter id="g3d807eaten"><feColorMatrix type="saturate" values=".88" /></filter>
              <clipPath id="g3c808"><circle cx="120.0" cy="51.4" r="31.5" /></clipPath>
              <clipPath id="g3c809"><circle cx="178.2" cy="39.7" r="21.0" /></clipPath>
              <clipPath id="g3c810"><circle cx="156.9" cy="106.4" r="22.3" /></clipPath>
              <clipPath id="g3c811"><circle cx="86.2" cy="109.5" r="23.4" /></clipPath>
            </defs>
            <g data-dish="empty0">
              <circle cx="120.0" cy="55.3" r="43.7" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d807b5)" />
              <circle cx="120.0" cy="51.4" r="43.7" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              <path d="M84.2 33.0A40.7 40.7 0 0 1 155.8 33.0" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="120.0" cy="51.4" r="31.5" fill="var(--g-well,#f4efe8)" />
              <g clipPath="url(#g3c808)"><circle cx="120.0" cy="48.3" r="32.7" fill="none" stroke="var(--g-wsh,rgba(60,45,30,.09))" strokeWidth="5.0" filter="url(#g3d807b2)" /></g>
              <circle cx="120.0" cy="51.4" r="31.5" fill="none" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
              <path d="M116.1 48.7V61.2M114.0 41.6V46.9Q114.0 48.7 116.1 48.7Q118.2 48.7 118.2 46.9V41.6M116.1 41.6V47.5M123.9 61.2V51.8M123.9 51.8V41.6Q126.6 44.0 126.2 51.0L123.9 51.8" fill="none" stroke="var(--g-etch,rgba(60,45,30,.17))" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" data-etch="1" />
            </g>
            <g data-person="krit" data-status="going" aria-label="Krittika, going.">
              <circle cx="178.2" cy="41.8" r="21.8" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d807b3)" />
              <circle cx="178.2" cy="39.7" r="22.6" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c809)"><image href="/scooch/a-krit.webp" x="156.4" y="19.2" width="43.7" height="43.7" preserveAspectRatio="xMidYMid slice" filter="url(#g3d807tone)" transform="rotate(1.2 178.2 39.7)" /></g>
            </g>
            <g data-person="open1" data-status="open" aria-label="Open spot">
              <circle cx="61.2" cy="71.3" r="20.0" fill="var(--g-ghostbg,#fbf8f4)" />
              <circle cx="61.2" cy="71.3" r="20.0" fill="none" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.20" strokeDasharray="4.8 4.0" strokeLinecap="round" />
              <path d="M55.6 71.3H66.8M61.2 65.7V76.9" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.50" strokeLinecap="round" />
            </g>
            <g data-person="maya" data-status="going" aria-label="Maya, going.">
              <circle cx="156.9" cy="108.6" r="23.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d807b3)" />
              <circle cx="156.9" cy="106.4" r="24.0" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c810)"><image href="/scooch/a-maya.webp" x="133.7" y="84.5" width="46.4" height="46.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d807tone)" transform="rotate(0.8 156.9 106.4)" /></g>
            </g>
            <g data-person="dani" data-status="going" aria-label="You, host, going.">
              <circle cx="86.2" cy="111.9" r="24.3" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d807b3)" />
              <circle cx="86.2" cy="109.5" r="25.1" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c811)"><image href="/scooch/a-dani.webp" x="61.9" y="86.6" width="48.6" height="48.6" preserveAspectRatio="xMidYMid slice" filter="url(#g3d807tone)" transform="rotate(3.4 86.2 109.5)" /></g>
            </g>
          </svg></div></a>
      <div className="nm-h nm-h--row"><span>Invites</span><span className="nm-h__r"><i className="ph ph-clock" aria-hidden="true" />Voting opens Thu 7 PM</span></div>
      <div className="nm-card nm-invs">
        <div className="nm-inv">
          <span className="nm-av nm-av--36" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
          <span className="nm-inv__n">Maya</span>
          <span className="nm-inv__st"><i className="ph ph-check" aria-hidden="true" />Delivered</span>
        </div>
        <div className="nm-inv">
          <span className="nm-av nm-av--36" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
          <span className="nm-inv__n">Krittika</span>
          <span className="nm-inv__st"><i className="ph ph-check" aria-hidden="true" />Delivered</span>
        </div>
      </div>
      <button className="nm-save" aria-label="Save as a table">
        <span className="nm-save__ic"><i className="ph ph-users-three" aria-hidden="true" /></span>
        <span className="nm-save__t"><b>Save as a table</b><small>Maya and Krittika</small></span>
        <span className="nm-save__b">Save</span>
      </button>
    </div>
  </div>),

  ShareQR: (<div className="sc sc--plain mx pb" data-theme="light">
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
                <filter id="g3d250b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d250b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d250b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d250b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d250b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d250b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d250b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d250b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d250mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d250tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d250eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c251"><circle cx="150.0" cy="106.2" r="54.1" /></clipPath>
                <clipPath id="g3c252"><circle cx="238.0" cy="95.2" r="23.7" /></clipPath>
                <clipPath id="g3c253"><circle cx="68.8" cy="98.0" r="22.6" /></clipPath>
                <clipPath id="g3c254"><circle cx="203.7" cy="188.2" r="22.8" /></clipPath>
                <clipPath id="g3c255"><circle cx="106.8" cy="178.4" r="24.3" /></clipPath>
              </defs>
              <g data-dish="main0">
                <circle cx="150.0" cy="112.1" r="66.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d250b7)" />
                <circle cx="150.0" cy="106.2" r="66.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M95.9 78.4A61.4 61.4 0 0 1 204.1 78.4" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="3.3" strokeLinecap="round" />
                <g>
                  <image href="/scooch/tacos-dark.webp" x="68.8" y="20.7" width="162.4" height="162.4" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c251)" />
                  <circle cx="150.0" cy="106.2" r="54.1" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                </g>
              </g>
              <g data-person="priya" data-status="going" aria-label="Priya, going.">
                <circle cx="187.5" cy="36.9" r="24.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d250b3)" />
                <circle cx="187.5" cy="34.5" r="25.3" fill="var(--g-ring,#f5eee2)" />
                <circle cx="187.5" cy="34.5" r="23.5" fill="var(--g-t-crema,#f2ebdf)" />
                <text x="187.5" y="40.3" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.0" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
              </g>
              <g data-person="maya" data-status="going" aria-label="Maya, going.">
                <circle cx="238.0" cy="97.6" r="24.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d250b3)" />
                <circle cx="238.0" cy="95.2" r="25.4" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c252)"><image href="/scooch/a-maya.webp" x="213.4" y="72.1" width="49.2" height="49.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d250tone)" transform="rotate(-3.0 238.0 95.2)" /></g>
              </g>
              <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                <circle cx="68.8" cy="100.3" r="23.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d250b3)" />
                <circle cx="68.8" cy="98.0" r="24.3" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c253)"><image href="/scooch/a-matt.webp" x="45.3" y="75.9" width="47.1" height="47.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d250tone)" transform="rotate(2.8 68.8 98.0)" /></g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                <circle cx="203.7" cy="190.5" r="23.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d250b3)" />
                <circle cx="203.7" cy="188.2" r="24.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c254)"><image href="/scooch/a-krit.webp" x="180.0" y="165.9" width="47.4" height="47.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d250tone)" transform="rotate(2.0 203.7 188.2)" /></g>
              </g>
              <g data-person="dani" data-status="going" aria-label="You, host, going.">
                <circle cx="106.8" cy="180.8" r="25.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d250b3)" />
                <circle cx="106.8" cy="178.4" r="26.1" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c255)"><image href="/scooch/a-dani.webp" x="81.5" y="154.6" width="50.5" height="50.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d250tone)" transform="rotate(-4.3 106.8 178.4)" /></g>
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
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/ShareSheet" data-go="ShareSheet" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>QR code</span>
          <span style={{width: "44px"} as CSSProperties} />
        </div>
        <div className="cr-col" style={{gap: "16px",alignItems: "center",padding: "4px 0 18px"} as CSSProperties}>
          <span className="cr-t-title3">Friday birria</span>
          <div className="gb-qr">{shared.PartSvgQRCode}</div>
          <span className="cr-t-foot">scooch.club/m/fri-birria</span>
          <button className="cr-btn" style={{background: "var(--fill-2)",color: "var(--label)",alignSelf: "stretch"} as CSSProperties}><i className="ph ph-download-simple cr-ico--sm" aria-hidden="true" />Save image</button>
        </div>
      </div></div>
  </div>),

  ShareSheet: (<div className="sc sc--plain mx pb" data-theme="light">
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
                <filter id="g3d238b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d238b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d238b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d238b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d238b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d238b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d238b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d238b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d238mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d238tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d238eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c239"><circle cx="150.0" cy="106.2" r="54.1" /></clipPath>
                <clipPath id="g3c240"><circle cx="238.0" cy="95.2" r="23.7" /></clipPath>
                <clipPath id="g3c241"><circle cx="68.8" cy="98.0" r="22.6" /></clipPath>
                <clipPath id="g3c242"><circle cx="203.7" cy="188.2" r="22.8" /></clipPath>
                <clipPath id="g3c243"><circle cx="106.8" cy="178.4" r="24.3" /></clipPath>
              </defs>
              <g data-dish="main0">
                <circle cx="150.0" cy="112.1" r="66.0" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d238b7)" />
                <circle cx="150.0" cy="106.2" r="66.0" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M95.9 78.4A61.4 61.4 0 0 1 204.1 78.4" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="3.3" strokeLinecap="round" />
                <g>
                  <image href="/scooch/tacos-dark.webp" x="68.8" y="20.7" width="162.4" height="162.4" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c239)" />
                  <circle cx="150.0" cy="106.2" r="54.1" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                </g>
              </g>
              <g data-person="priya" data-status="going" aria-label="Priya, going.">
                <circle cx="187.5" cy="36.9" r="24.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d238b3)" />
                <circle cx="187.5" cy="34.5" r="25.3" fill="var(--g-ring,#f5eee2)" />
                <circle cx="187.5" cy="34.5" r="23.5" fill="var(--g-t-crema,#f2ebdf)" />
                <text x="187.5" y="40.3" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="16.0" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
              </g>
              <g data-person="maya" data-status="going" aria-label="Maya, going.">
                <circle cx="238.0" cy="97.6" r="24.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d238b3)" />
                <circle cx="238.0" cy="95.2" r="25.4" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c240)"><image href="/scooch/a-maya.webp" x="213.4" y="72.1" width="49.2" height="49.2" preserveAspectRatio="xMidYMid slice" filter="url(#g3d238tone)" transform="rotate(-3.0 238.0 95.2)" /></g>
              </g>
              <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                <circle cx="68.8" cy="100.3" r="23.5" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d238b3)" />
                <circle cx="68.8" cy="98.0" r="24.3" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c241)"><image href="/scooch/a-matt.webp" x="45.3" y="75.9" width="47.1" height="47.1" preserveAspectRatio="xMidYMid slice" filter="url(#g3d238tone)" transform="rotate(2.8 68.8 98.0)" /></g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                <circle cx="203.7" cy="190.5" r="23.6" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d238b3)" />
                <circle cx="203.7" cy="188.2" r="24.5" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c242)"><image href="/scooch/a-krit.webp" x="180.0" y="165.9" width="47.4" height="47.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d238tone)" transform="rotate(2.0 203.7 188.2)" /></g>
              </g>
              <g data-person="dani" data-status="going" aria-label="You, host, going.">
                <circle cx="106.8" cy="180.8" r="25.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d238b3)" />
                <circle cx="106.8" cy="178.4" r="26.1" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c243)"><image href="/scooch/a-dani.webp" x="81.5" y="154.6" width="50.5" height="50.5" preserveAspectRatio="xMidYMid slice" filter="url(#g3d238tone)" transform="rotate(-4.3 106.8 178.4)" /></g>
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
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="gb-share">
          <div className="gb-share__head">
            <div className="cr-photo gb-share__thumb"><img src="/scooch/birria-overhead.webp" alt="" /></div>
            <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="cr-t-sub-em cr-ellipsis">Friday birria: you're invited</span><span className="cr-t-foot cr-ellipsis">scooch.club/m/fri-birria</span></span>
            <a className="cr-icon-btn gb-share__x" href="/scooch/MealDecided" data-go="MealDecided" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          </div>
          <div className="gb-share__row" aria-label="Friends on scooch">
            <button className="gb-share__tgt" aria-label="Send to Maya on scooch">
              <span className="gb-share__face"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>{PartGbShareBadge}</span>
              <span>Maya</span>
            </button>
            <button className="gb-share__tgt" aria-label="Send to Krittika on scooch">
              <span className="gb-share__face"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>{PartGbShareBadge}</span>
              <span>Krittika</span>
            </button>
            <button className="gb-share__tgt" aria-label="Send to Matthew on scooch">
              <span className="gb-share__face"><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>{PartGbShareBadge}</span>
              <span>Matthew</span>
            </button>
            {PartGbShareTgtSendTo}
            {PartGbShareTgtSendTo2}
          </div>
          {PartGbShareRowInstagramStoryCopy}
          <div className="gb-share__acts"><button className="gb-share__act"><span>Add to Notes</span><i className="ph ph-note " aria-hidden="true" /></button></div>
        </div>
      </div></div>
  </div>),

  ShareStoryMeal: (<div className="sc sc--ink pb" data-theme="dark"><div className="gb-story">
      <div className="cr-photo gb-story__bg"><img src="/scooch/birria-overhead.webp" alt="" /></div>
      <div className="gb-story__wash" />
      <div style={{position: "absolute",top: "56px",left: "16px",right: "16px",zIndex: "6",display: "flex",justifyContent: "space-between"} as CSSProperties}>
        <a className="cr-icon-btn cr-glass cr-glass--clear" href="/scooch/ShareSheet" data-go="ShareSheet" aria-label="Close" style={{color: "#fff"} as CSSProperties}><i className="ph-bold ph-x cr-ico" aria-hidden="true" /></a>
        <span className="cr-row">
          <button className="cr-icon-btn cr-glass cr-glass--clear" aria-label="Text" style={{color: "#fff"} as CSSProperties}><i className="ph ph-text-aa cr-ico" aria-hidden="true" /></button>
          <button className="cr-icon-btn cr-glass cr-glass--clear" aria-label="Swap photo" style={{color: "#fff"} as CSSProperties}><i className="ph ph-image cr-ico" aria-hidden="true" /></button>
        </span>
      </div>
      <div className="gb-story__card" role="img" aria-label="Friday birria, Fri Dec 12, 7:30 PM. 5 at the table at Birria-Landia. scooch.club">
        <span className="gb-story__wm"><svg className="sco-wm sco-wm--svg" viewBox="0 -1510 5200 1650" role="img" aria-label="scooch" style={{height: "12.4px",width: "auto",fill: "#3552a0",verticalAlign: "-1.1px",overflow: "visible"} as CSSProperties}>{shared.PartPath6}{shared.PartG}</svg></span>
        <span className="gb-story__t sco-title">Friday birria</span>
        <span className="gb-story__m">fri dec 12, 7:30 pm</span>
        <div className="gb-story__table"><div className="bn bn--lg bn--brand" role="img" aria-label="5 going: you, Krittika, Matthew, Maya and Priya. You are hosting." data-t3="hero"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 300.0 230.8" width="300.0" height="230.8" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
              <defs>
                <filter id="g3d158b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
                <filter id="g3d158b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
                <filter id="g3d158b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
                <filter id="g3d158b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
                <filter id="g3d158b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
                <filter id="g3d158b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
                <filter id="g3d158b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
                <filter id="g3d158b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
                <filter id="g3d158mute"><feColorMatrix type="saturate" values=".1" /></filter>
                <filter id="g3d158tone"><feColorMatrix type="saturate" values=".92" /></filter>
                <filter id="g3d158eaten"><feColorMatrix type="saturate" values=".88" /></filter>
                <clipPath id="g3c159"><circle cx="150.0" cy="110.8" r="54.3" /></clipPath>
                <clipPath id="g3c160"><circle cx="239.5" cy="98.9" r="25.4" /></clipPath>
                <clipPath id="g3c161"><circle cx="67.4" cy="101.7" r="24.3" /></clipPath>
                <clipPath id="g3c162"><circle cx="204.6" cy="193.5" r="24.5" /></clipPath>
                <clipPath id="g3c163"><circle cx="106.1" cy="183.4" r="26.1" /></clipPath>
              </defs>
              <g data-dish="main0">
                <circle cx="150.0" cy="116.7" r="66.2" fill="var(--g-sh,rgba(70,50,30,.16))" filter="url(#g3d158b7)" />
                <circle cx="150.0" cy="110.8" r="66.2" fill="var(--g-plate,#ffffff)" stroke="var(--g-pline,rgba(60,45,30,.10))" strokeWidth=".6" />
                <path d="M95.7 83.0A61.5 61.5 0 0 1 204.3 83.0" fill="none" stroke="var(--g-hl,transparent)" strokeWidth="3.3" strokeLinecap="round" />
                <g>
                  <image href="/scooch/tacos-dark.webp" x="68.6" y="25.0" width="162.8" height="162.8" preserveAspectRatio="xMidYMid slice" clipPath="url(#g3c159)" />
                  <circle cx="150.0" cy="110.8" r="54.3" fill="none" stroke="rgba(0,0,0,.07)" strokeWidth=".5" />
                </g>
              </g>
              <g data-person="priya" data-status="going" aria-label="Priya, going.">
                <circle className="hit" cx="188.1" cy="37.1" r="29.2" fill="transparent" />
                <circle cx="188.1" cy="39.6" r="26.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d158b3)" />
                <circle cx="188.1" cy="37.1" r="27.1" fill="var(--g-ring,#f5eee2)" />
                <circle cx="188.1" cy="37.1" r="25.2" fill="var(--g-t-crema,#f2ebdf)" />
                <text x="188.1" y="43.3" textAnchor="middle" fontFamily="Inter,-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif" fontWeight="500" fontSize="17.2" fill="var(--g-ti-crema,#7a6a52)" letterSpacing="0.3">PS</text>
              </g>
              <g data-person="maya" data-status="going" aria-label="Maya, going.">
                <circle className="hit" cx="239.5" cy="98.9" r="29.4" fill="transparent" />
                <circle cx="239.5" cy="101.4" r="26.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d158b3)" />
                <circle cx="239.5" cy="98.9" r="27.3" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c160)"><image href="/scooch/a-maya.webp" x="213.1" y="74.0" width="52.9" height="52.9" preserveAspectRatio="xMidYMid slice" filter="url(#g3d158tone)" transform="rotate(-3.0 239.5 98.9)" /></g>
              </g>
              <g data-person="matt" data-status="going" aria-label="Matthew, going.">
                <circle className="hit" cx="67.4" cy="101.7" r="28.3" fill="transparent" />
                <circle cx="67.4" cy="104.1" r="25.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d158b3)" />
                <circle cx="67.4" cy="101.7" r="26.1" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c161)"><image href="/scooch/a-matt.webp" x="42.1" y="77.9" width="50.6" height="50.6" preserveAspectRatio="xMidYMid slice" filter="url(#g3d158tone)" transform="rotate(2.8 67.4 101.7)" /></g>
              </g>
              <g data-person="krit" data-status="going" aria-label="Krittika, going.">
                <circle className="hit" cx="204.6" cy="193.5" r="28.5" fill="transparent" />
                <circle cx="204.6" cy="195.9" r="25.4" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d158b3)" />
                <circle cx="204.6" cy="193.5" r="26.3" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c162)"><image href="/scooch/a-krit.webp" x="179.2" y="169.5" width="50.9" height="50.9" preserveAspectRatio="xMidYMid slice" filter="url(#g3d158tone)" transform="rotate(2.0 204.6 193.5)" /></g>
              </g>
              <g data-person="dani" data-status="going" aria-label="You, host, going.">
                <circle className="hit" cx="106.1" cy="183.4" r="30.1" fill="transparent" />
                <circle cx="106.1" cy="186.0" r="27.1" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d158b3)" />
                <circle cx="106.1" cy="183.4" r="28.0" fill="var(--g-ring,#f5eee2)" />
                <g clipPath="url(#g3c163)"><image href="/scooch/a-dani.webp" x="78.9" y="157.9" width="54.3" height="54.3" preserveAspectRatio="xMidYMid slice" filter="url(#g3d158tone)" transform="rotate(-4.3 106.1 183.4)" /></g>
              </g>
            </svg></div></div>
        <span className="gb-story__m">5 at the table</span>
        <span className="gb-story__place">
          <div className="cr-photo gb-story__ph"><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
          <span className="gb-story__m">birria-landia<br />{"houston st & bowery"}</span>
        </span>
      </div>
      <span className="gb-story__link"><i className="ph-bold ph-link cr-ico--sm" aria-hidden="true" />scooch.club</span>
      <div style={{position: "absolute",left: "16px",right: "16px",bottom: "34px",zIndex: "6",display: "flex",gap: "10px"} as CSSProperties}>
        <button className="cr-btn cr-glass cr-glass--clear" style={{color: "#fff",flex: "none",padding: "0 18px"} as CSSProperties}><i className="ph ph-download-simple cr-ico--sm" aria-hidden="true" />Save</button>
        <a className="cr-btn cr-grow" href="/scooch/MealDecided" data-go="MealDecided" style={{background: "#fff",color: "#000"} as CSSProperties}><i className="ph ph-instagram-logo cr-ico--sm" aria-hidden="true" />Share to story</a>
      </div>
    </div></div>),

  When: (<div className="sc sc--stacked mx ct pb nm" data-theme="light">
    {PartScStackPlanMealFor2}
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
            <a role="tab" className="nm-seg__t" href="/scooch/When" data-go="When" aria-selected="true">Pick a time</a>
            <a role="tab" className="nm-seg__t" href="/scooch/WhenPoll" data-go="WhenPoll" aria-selected="false">Let them vote</a>
          </div>
          <div className="nm-month">
            <b>December</b>
            <button className="nm-flat nm-flat--sm" aria-label="Pick another date"><i className="ph ph-calendar-dots" aria-hidden="true" /></button>
          </div>
          {PartNmDatesDate}
          <div className="nm-times" role="group" aria-label="Time">
            <button className="nm-time" aria-pressed="false">6 PM</button>
            <button className="nm-time" aria-pressed="false">6:30 PM</button>
            <button className="nm-time" aria-pressed="false">7 PM</button>
            <button className="nm-time" aria-pressed="true">7:30 PM</button>
            <button className="nm-time" aria-pressed="false">8 PM</button>
            <button className="nm-time" aria-pressed="false">8:30 PM</button>
            <button className="nm-time" aria-pressed="false">9 PM</button>
            <button className="nm-time nm-time--other" aria-label="Other time"><i className="ph ph-clock" aria-hidden="true" />Other</button>
          </div>
          <div className="nm-hint">
            <span className="nm-stack nm-stack--xs" aria-hidden="true">
              <span className="nm-av" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
              <span className="nm-av" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
            </span>
            <span>Your usual with Maya and Krittika</span>
          </div>
        </div>
        <div className="nm-foot"><a className="nm-cta" href="/scooch/WhereVote" data-go="WhereVote">Choose a place</a></div>
      </div></div>
  </div>),

  WhenPoll: (<div className="sc sc--stacked mx ct pb nm" data-theme="light">
    {PartScStackPlanMealFor2}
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
            <button className="nm-date" aria-pressed="false" aria-label="Fri, Dec 19"><small>FRI</small><b>19</b><span className="nm-date__dot" /></button>
            <button className="nm-date" aria-pressed="true" aria-label="Sat, Dec 20" data-initial="1"><small>SAT</small><b>20</b><span className="nm-date__dot" /></button>
            <button className="nm-date" aria-pressed="false" aria-label="Sun, Dec 21"><small>SUN</small><b>21</b><span className="nm-date__dot" /></button>
            <button className="nm-date" aria-pressed="false" aria-label="Mon, Dec 22"><small>MON</small><b>22</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Tue, Dec 23"><small>TUE</small><b>23</b></button>
            <button className="nm-date" aria-pressed="false" aria-label="Wed, Dec 24"><small>WED</small><b>24</b></button>
          </div>
          <div className="nm-times" role="group" data-multi="1" aria-label="Time">
            <button className="nm-time" aria-pressed="false">6 PM</button>
            <button className="nm-time" aria-pressed="false">6:30 PM</button>
            <button className="nm-time" aria-pressed="true">7 PM</button>
            <button className="nm-time" aria-pressed="false">7:30 PM</button>
            <button className="nm-time" aria-pressed="false">8 PM</button>
            <button className="nm-time" aria-pressed="false">8:30 PM</button>
            <button className="nm-time" aria-pressed="false">9 PM</button>
            <button className="nm-time nm-time--other" aria-label="Other time"><i className="ph ph-clock" aria-hidden="true" />Other</button>
          </div>
          <div className="nm-h nm-h--row"><span>Times to vote on</span><span className="nm-h__r">3 of 3</span></div>
          <div className="nm-opts">
            <div className="nm-opt">
              <span className="nm-opt__n">1</span>
              <span className="nm-opt__t">Fri, Dec 19, 7:30 PM</span>
              <button className="nm-flat nm-flat--sm" aria-label="Remove Fri, Dec 19, 7:30 PM"><i className="ph ph-x" aria-hidden="true" /></button>
            </div>
            <div className="nm-opt">
              <span className="nm-opt__n">2</span>
              <span className="nm-opt__t">Sat, Dec 20, 7 PM</span>
              <button className="nm-flat nm-flat--sm" aria-label="Remove Sat, Dec 20, 7 PM"><i className="ph ph-x" aria-hidden="true" /></button>
            </div>
            <div className="nm-opt">
              <span className="nm-opt__n">3</span>
              <span className="nm-opt__t">Sun, Dec 21, 6:30 PM</span>
              <button className="nm-flat nm-flat--sm" aria-label="Remove Sun, Dec 21, 6:30 PM"><i className="ph ph-x" aria-hidden="true" /></button>
            </div>
          </div>
          <div className="nm-card"><a className="nm-line" href="/scooch/WhenPoll" data-go="WhenPoll" aria-label="Vote closes Fri 5:30 PM">
              <span className="nm-line__ic"><i className="ph ph-clock" aria-hidden="true" /></span>
              <span className="nm-line__t">Vote closes</span>
              <span className="nm-line__v">Fri 5:30 PM</span>
              <i className="ph-bold ph-caret-right" aria-hidden="true" />
            </a></div>
        </div>
        <div className="nm-foot"><a className="nm-cta" href="/scooch/WhereVote" data-go="WhereVote">Choose a place</a></div>
      </div></div>
  </div>),

  WhereHere: (<div className="sc sc--stacked mx ct pb nm" data-theme="light">{PartScStackPlanMealFor2}{PartScSheetScNewMealWhoMaya}</div>),

  WhereVote: (<div className="sc sc--stacked mx ct gx-fadebar pb nm" data-theme="light">
    {PartScStackPlanMealFor2}
    <div className="sc__sheet sc__sheet--large nm-sh"><div className="cr-sheet nm-sheet">
        <span className="cr-sheet__grabber" />
        <div className="nm-head">
          <a className="nm-flat" href="/scooch/Discard" data-go="Discard" aria-label="Close"><i className="ph-bold ph-x" aria-hidden="true" /></a>
          <span className="nm-head__t">New meal</span>
          <span className="nm-head__sp" />
        </div>
        {PartNmScrollWhoMayaKrittika}
        <div className="nm-foot"><a className="nm-cta" href="/scooch/Preview" data-go="Preview">Review</a></div>
      </div></div>
  </div>),

  Who: (<div className="sc sc--stacked mx ct pb nm" data-theme="light">
    {PartScStackPlanMealFor2}
    <div className="sc__sheet sc__sheet--large nm-sh"><div className="cr-sheet nm-sheet">
        <span className="cr-sheet__grabber" />
        <div className="nm-head">
          <a className="nm-flat" href="/scooch/Main" data-go="Main" aria-label="Close"><i className="ph-bold ph-x" aria-hidden="true" /></a>
          <span className="nm-head__t">New meal</span>
          <span className="nm-head__sp" />
        </div>
        {PartNmScrollWhoComing}
        <div className="nm-foot"><span className="nm-cta is-off" role="button" aria-disabled="true">Choose a time</span></div>
      </div></div>
  </div>),

  WhoCrew: (<div className="sc sc--stacked mx ct pb nm" data-theme="light">{PartScStackPlanMealFor2}{PartScSheetScNewMealWho}</div>),

  WhoCrew__dark: (<div className="sc sc--stacked mx ct pb nm" data-theme="dark">{PartScStackPlanMealFor2}{PartScSheetScNewMealWho}</div>),

  WhoNoMatch: (<div className="sc sc--stacked mx ct pb nm" data-theme="light">
    {PartScStackPlanMealFor}
    <div className="sc__sheet sc__sheet--large nm-sh"><div className="cr-sheet nm-sheet">
        <span className="cr-sheet__grabber" />
        <div className="nm-head">
          <a className="nm-flat" href="/scooch/Who" data-go="Who" aria-label="Close"><i className="ph-bold ph-x" aria-hidden="true" /></a>
          <span className="nm-head__t">New meal</span>
          <span className="nm-head__sp" />
        </div>
        <div className="nm-scroll">
          <h2 className="nm-q">Who's coming?</h2>
          <div className="nm-sticky"><div className="nm-to" role="group" aria-label="To">
              <span className="nm-to__l">To</span>
              <span className="nm-to__toks">
                <span className="nm-to__q">Theo</span>
                <span className="nm-caret" aria-hidden="true" />
                <a className="nm-to__clear" href="/scooch/Who" data-go="Who" aria-label="Clear search"><i className="ph-fill ph-x-circle" aria-hidden="true" /></a>
              </span>
            </div></div>
          <div className="nm-empty"><b>No one called “Theo”</b><span>Send them a link and they can join from the web.</span></div>
          <div className="nm-list">
            <a className="nm-person nm-person--link" href="/scooch/ShareSheet" data-go="ShareSheet">
              <span className="nm-av nm-av--44 nm-av--disc"><i className="ph ph-link-simple" aria-hidden="true" /></span>
              <span className="nm-person__t"><b>Invite with a link</b><small>For anyone not on scooch yet</small></span>
            </a>
            <a className="nm-person nm-person--link" href="/scooch/Contacts" data-go="Contacts">
              <span className="nm-av nm-av--44 nm-av--disc nm-av--ink"><i className="ph ph-address-book" aria-hidden="true" /></span>
              <span className="nm-person__t"><b>Add from contacts</b><small>Only the people you pick are shared</small></span>
            </a>
          </div>
        </div>
        {PartNmKbQwertyuiopasdfghjklzxcvbnmSpacesearch}
      </div></div>
  </div>),

  WhoOne: (<div className="sc sc--stacked mx ct pb nm" data-theme="light">
    {PartScStackPlanMealFor2}
    <div className="sc__sheet sc__sheet--large nm-sh"><div className="cr-sheet nm-sheet">
        <span className="cr-sheet__grabber" />
        <div className="nm-head">
          <a className="nm-flat" href="/scooch/Discard" data-go="Discard" aria-label="Close"><i className="ph-bold ph-x" aria-hidden="true" /></a>
          <span className="nm-head__t">New meal</span>
          <span className="nm-head__sp" />
        </div>
        <div className="nm-scroll">
          <h2 className="nm-q">Who's coming?</h2>
          <div className="nm-sticky"><div className="nm-to" role="group" aria-label="To">
              <span className="nm-to__l">To</span>
              <span className="nm-to__toks">
                <a className="nm-tok" href="/scooch/Who" data-go="Who" aria-label="Remove Maya"><span className="nm-av" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span><span>Maya</span></a>
                <span className="nm-caret" data-initial="1" aria-hidden="true" />
              </span>
            </div></div>
          <div className="nm-h">Your tables</div>
          {PartNmTablesFridayBirria}
          <div className="nm-h">Friends</div>
          <div className="nm-list" role="group" data-multi="1">
            <a className="nm-person" href="/scooch/Who" data-go="Who" aria-pressed="true" aria-label="Maya, 9 meals together, selected">
              <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
              <span className="nm-person__t"><b>Maya</b><small>9 meals together</small></span>
              <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
            </a>
            <a className="nm-person" href="/scooch/WhoSeated" data-go="WhoSeated" aria-pressed="false" aria-label="Krittika, 7 meals together">
              <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
              <span className="nm-person__t"><b>Krittika</b><small>7 meals together</small></span>
              <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
            </a>
            <button className="nm-person" aria-pressed="false" aria-label="Matthew, 6 meals together">
              <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
              <span className="nm-person__t"><b>Matthew</b><small>6 meals together</small></span>
              <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
            </button>
            <button className="nm-person" aria-pressed="false" aria-label="Priya, Joins by link">
              <span className="nm-av nm-av--44 nm-av--txt" aria-hidden="true">PS</span>
              <span className="nm-person__t"><b>Priya</b><small>Joins by link</small></span>
              <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
            </button>
            <button className="nm-person" aria-pressed="false" aria-label="Ren, 4 meals together">
              <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
              <span className="nm-person__t"><b>Ren</b><small>4 meals together</small></span>
              <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
            </button>
            <button className="nm-person" aria-pressed="false" aria-label="Jonah, 3 meals together">
              <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-jonah.webp" alt="" /></span>
              <span className="nm-person__t"><b>Jonah</b><small>3 meals together</small></span>
              <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
            </button>
            <button className="nm-person" aria-pressed="false" aria-label="Sihan, No meals yet">
              <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-sihan.webp" alt="" /></span>
              <span className="nm-person__t"><b>Sihan</b><small>No meals yet</small></span>
              <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
            </button>
            <a className="nm-person nm-person--link" href="/scooch/ShareSheet" data-go="ShareSheet">
              <span className="nm-av nm-av--44 nm-av--disc"><i className="ph ph-link-simple" aria-hidden="true" /></span>
              <span className="nm-person__t"><b>Invite with a link</b><small>For anyone not on scooch yet</small></span>
            </a>
          </div>
        </div>
        <div className="nm-foot"><a className="nm-cta" href="/scooch/When" data-go="When">Choose a time</a></div>
      </div></div>
  </div>),

  WhoSearch: (<div className="sc sc--stacked mx ct pb nm" data-theme="light">
    {PartScStackPlanMealFor2}
    <div className="sc__sheet sc__sheet--large nm-sh"><div className="cr-sheet nm-sheet">
        <span className="cr-sheet__grabber" />
        <div className="nm-head">
          <a className="nm-flat" href="/scooch/Who" data-go="Who" aria-label="Close"><i className="ph-bold ph-x" aria-hidden="true" /></a>
          <span className="nm-head__t">New meal</span>
          <span className="nm-head__sp" />
        </div>
        <div className="nm-scroll">
          <h2 className="nm-q">Who's coming?</h2>
          <div className="nm-sticky"><div className="nm-to" role="group" aria-label="To">
              <span className="nm-to__l">To</span>
              <span className="nm-to__toks">
                <span className="nm-to__q">ma</span>
                <span className="nm-caret" aria-hidden="true" />
                <a className="nm-to__clear" href="/scooch/Who" data-go="Who" aria-label="Clear search"><i className="ph-fill ph-x-circle" aria-hidden="true" /></a>
              </span>
            </div></div>
          <div className="nm-h">Friends</div>
          <div className="nm-list" role="group" data-multi="1">
            <a className="nm-person" href="/scooch/WhoOne" data-go="WhoOne" aria-pressed="false" aria-label="Maya, 9 meals together">
              <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
              <span className="nm-person__t"><b><mark>Ma</mark>ya</b><small>9 meals together</small></span>
              <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
            </a>
            <button className="nm-person" aria-pressed="false" aria-label="Matthew, 6 meals together">
              <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
              <span className="nm-person__t"><b><mark>Ma</mark>tthew</b><small>6 meals together</small></span>
              <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
            </button>
          </div>
          <a className="nm-person nm-person--link" href="/scooch/ShareSheet" data-go="ShareSheet">
            <span className="nm-av nm-av--44 nm-av--disc"><i className="ph ph-link-simple" aria-hidden="true" /></span>
            <span className="nm-person__t"><b>Invite with a link</b><small>For anyone not on scooch yet</small></span>
          </a>
        </div>
        {PartNmKbQwertyuiopasdfghjklzxcvbnmSpacesearch}
      </div></div>
  </div>),

  WhoSeated: (<div className="sc sc--stacked mx ct pb nm" data-theme="light">
    {PartScStackPlanMealFor2}
    <div className="sc__sheet sc__sheet--large nm-sh"><div className="cr-sheet nm-sheet">
        <span className="cr-sheet__grabber" />
        <div className="nm-head">
          <a className="nm-flat" href="/scooch/Discard" data-go="Discard" aria-label="Close"><i className="ph-bold ph-x" aria-hidden="true" /></a>
          <span className="nm-head__t">New meal</span>
          <span className="nm-head__sp" />
        </div>
        <div className="nm-scroll">
          <h2 className="nm-q">Who's coming?</h2>
          <div className="nm-sticky"><div className="nm-to" role="group" aria-label="To">
              <span className="nm-to__l">To</span>
              <span className="nm-to__toks">
                <button className="nm-tok" aria-label="Remove Maya"><span className="nm-av" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span><span>Maya</span></button>
                <a className="nm-tok" href="/scooch/WhoOne" data-go="WhoOne" aria-label="Remove Krittika"><span className="nm-av" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span><span>Krittika</span></a>
                <span className="nm-caret" data-initial="1" aria-hidden="true" />
              </span>
            </div></div>
          <div className="nm-h">Your tables</div>
          {PartNmTablesFridayBirria}
          <div className="nm-h">Friends</div>
          <div className="nm-list" role="group" data-multi="1">
            <a className="nm-person" href="/scooch/WhoOne" data-go="WhoOne" aria-pressed="true" aria-label="Maya, 9 meals together, selected">
              <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
              <span className="nm-person__t"><b>Maya</b><small>9 meals together</small></span>
              <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
            </a>
            <a className="nm-person" href="/scooch/WhoOne" data-go="WhoOne" aria-pressed="true" aria-label="Krittika, 7 meals together, selected">
              <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
              <span className="nm-person__t"><b>Krittika</b><small>7 meals together</small></span>
              <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
            </a>
            <button className="nm-person" aria-pressed="false" aria-label="Matthew, 6 meals together">
              <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
              <span className="nm-person__t"><b>Matthew</b><small>6 meals together</small></span>
              <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
            </button>
            <a className="nm-person" href="/scooch/WhoThree" data-go="WhoThree" aria-pressed="false" aria-label="Priya, Joins by link">
              <span className="nm-av nm-av--44 nm-av--txt" aria-hidden="true">PS</span>
              <span className="nm-person__t"><b>Priya</b><small>Joins by link</small></span>
              <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
            </a>
            <button className="nm-person" aria-pressed="false" aria-label="Ren, 4 meals together">
              <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
              <span className="nm-person__t"><b>Ren</b><small>4 meals together</small></span>
              <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
            </button>
            <button className="nm-person" aria-pressed="false" aria-label="Jonah, 3 meals together">
              <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-jonah.webp" alt="" /></span>
              <span className="nm-person__t"><b>Jonah</b><small>3 meals together</small></span>
              <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
            </button>
            <button className="nm-person" aria-pressed="false" aria-label="Sihan, No meals yet">
              <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-sihan.webp" alt="" /></span>
              <span className="nm-person__t"><b>Sihan</b><small>No meals yet</small></span>
              <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
            </button>
            <a className="nm-person nm-person--link" href="/scooch/ShareSheet" data-go="ShareSheet">
              <span className="nm-av nm-av--44 nm-av--disc"><i className="ph ph-link-simple" aria-hidden="true" /></span>
              <span className="nm-person__t"><b>Invite with a link</b><small>For anyone not on scooch yet</small></span>
            </a>
          </div>
        </div>
        <div className="nm-foot"><a className="nm-cta" href="/scooch/When" data-go="When">Choose a time</a></div>
      </div></div>
  </div>),

  WhoThree: (<div className="sc sc--stacked mx ct pb nm" data-theme="light">
    {PartScStackPlanMealFor2}
    <div className="sc__sheet sc__sheet--large nm-sh"><div className="cr-sheet nm-sheet">
        <span className="cr-sheet__grabber" />
        <div className="nm-head">
          <a className="nm-flat" href="/scooch/Discard" data-go="Discard" aria-label="Close"><i className="ph-bold ph-x" aria-hidden="true" /></a>
          <span className="nm-head__t">New meal</span>
          <span className="nm-head__sp" />
        </div>
        <div className="nm-scroll">
          <h2 className="nm-q">Who's coming?</h2>
          <div className="nm-sticky"><div className="nm-to" role="group" aria-label="To">
              <span className="nm-to__l">To</span>
              <span className="nm-to__toks">
                <button className="nm-tok" aria-label="Remove Maya"><span className="nm-av" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span><span>Maya</span></button>
                <button className="nm-tok" aria-label="Remove Krittika"><span className="nm-av" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span><span>Krittika</span></button>
                <a className="nm-tok" href="/scooch/WhoSeated" data-go="WhoSeated" aria-label="Remove Priya"><span className="nm-av nm-av--txt" aria-hidden="true">PS</span><span>Priya</span></a>
                <span className="nm-caret" data-initial="1" aria-hidden="true" />
              </span>
            </div></div>
          <div className="nm-h">Your tables</div>
          {PartNmTablesFridayBirria}
          <div className="nm-h">Friends</div>
          <div className="nm-list" role="group" data-multi="1">
            <button className="nm-person" aria-pressed="true" aria-label="Maya, 9 meals together, selected">
              <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
              <span className="nm-person__t"><b>Maya</b><small>9 meals together</small></span>
              <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
            </button>
            <a className="nm-person" href="/scooch/WhoOne" data-go="WhoOne" aria-pressed="true" aria-label="Krittika, 7 meals together, selected">
              <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
              <span className="nm-person__t"><b>Krittika</b><small>7 meals together</small></span>
              <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
            </a>
            <button className="nm-person" aria-pressed="false" aria-label="Matthew, 6 meals together">
              <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
              <span className="nm-person__t"><b>Matthew</b><small>6 meals together</small></span>
              <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
            </button>
            <a className="nm-person" href="/scooch/WhoSeated" data-go="WhoSeated" aria-pressed="true" aria-label="Priya, Joins by link, selected">
              <span className="nm-av nm-av--44 nm-av--txt" aria-hidden="true">PS</span>
              <span className="nm-person__t"><b>Priya</b><small>Joins by link</small></span>
              <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
            </a>
            <button className="nm-person" aria-pressed="false" aria-label="Ren, 4 meals together">
              <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
              <span className="nm-person__t"><b>Ren</b><small>4 meals together</small></span>
              <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
            </button>
            <button className="nm-person" aria-pressed="false" aria-label="Jonah, 3 meals together">
              <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-jonah.webp" alt="" /></span>
              <span className="nm-person__t"><b>Jonah</b><small>3 meals together</small></span>
              <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
            </button>
            <button className="nm-person" aria-pressed="false" aria-label="Sihan, No meals yet">
              <span className="nm-av nm-av--44" aria-hidden="true"><img src="/scooch/a-sihan.webp" alt="" /></span>
              <span className="nm-person__t"><b>Sihan</b><small>No meals yet</small></span>
              <span className="nm-check" aria-hidden="true"><i className="ph-bold ph-check" aria-hidden="true" /></span>
            </button>
            <a className="nm-person nm-person--link" href="/scooch/ShareSheet" data-go="ShareSheet">
              <span className="nm-av nm-av--44 nm-av--disc"><i className="ph ph-link-simple" aria-hidden="true" /></span>
              <span className="nm-person__t"><b>Invite with a link</b><small>For anyone not on scooch yet</small></span>
            </a>
          </div>
        </div>
        <div className="nm-foot"><a className="nm-cta" href="/scooch/When" data-go="When">Choose a time</a></div>
      </div></div>
  </div>),
};
