import { Slot } from '../Slot';
import type { CSSProperties } from 'react';
import * as shared from './shared';

const PartDivSignInSign = (<div>
  <div className="cr-list__head">Sign in</div>
  <div className="cr-list">
    <div className="cr-row-item">
      <span className="cr-grow">Sign in with Apple</span>
      <span className="cr-row-item__value">Connected</span>
      <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
    </div>
    <a className="cr-row-item" href="/scooch/EditProfile" data-go="EditProfile">
      <span className="cr-grow">Username</span>
      <span className="cr-row-item__value">@dani</span>
      <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
    </a>
  </div>
</div>);
const PartScStackDaniDani = (<div className="sc__stack" style={{background: "var(--bg-grouped)"} as CSSProperties}><div className="sc" style={{position: "absolute",inset: "0"} as CSSProperties}>
    <div className="sc__scroll" style={{gap: "14px"} as CSSProperties}>
      {shared.PartScTopDani}
      <div className="cr-row" style={{gap: "16px",marginTop: "-6px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--lg cr-avatar--photo" aria-hidden="true" style={{width: "84px",height: "84px"} as CSSProperties}><img src="/scooch/a-dani.jpg" alt="" /></span>
        <span className="cr-col cr-grow" style={{gap: "3px"} as CSSProperties}>
          <span className="sco-title f2-pname">Dani Reyes</span>
          <span className="cr-t-sub-em">42 ranked</span>
          <span className="f2-follow"><span>84 following</span><span>91 followers</span></span>
        </span>
      </div>
      <span className="cr-t-sub" style={{color: "var(--label)",marginTop: "-4px"} as CSSProperties}>birria evangelist. will travel for consomé</span>
      <div className="cr-row">
        <a className="cr-btn cr-btn--sm cr-grow" href="/scooch/EditProfile" data-go="EditProfile">Edit profile</a>
        <a className="cr-btn cr-btn--sm cr-grow" href="/scooch/Taste" data-go="Taste">Your taste</a>
        <a className="cr-btn cr-btn--sm cr-grow" href="/scooch/Recap" data-go="Recap">Your table</a>
      </div>
      {shared.PartCrCardF2FriendProfile}
      <nav className="feed-tabs" aria-label="Profile">
        <a aria-current="page" href="/scooch/Profile" data-go="Profile">Posts</a>
        <a href="/scooch/Lists" data-go="Lists">Ranked</a>
        <a href="/scooch/Lists" data-go="Lists">Want to try</a>
      </nav>
      <div className="mini-grid rk-grid" style={{margin: "0 -16px",borderRadius: "0"} as CSSProperties}>
        <a href="/scooch/Post" data-go="Post" style={{position: "relative",display: "block"} as CSSProperties}>
          <div className="cr-photo "><img src="/scooch/r-birria-landia.jpg" alt="Birria-Landia truck at night" /></div>
          <span className="rk-cap">
            <span className="rk rk--tile" role="img" aria-label="Ranked 2"><span className="rk__n" aria-hidden="true">2</span></span>
            <span className="rk-cap__name">Birria-Landia</span>
          </span>
        </a>
        <a href="/scooch/Post" data-go="Post" style={{position: "relative",display: "block"} as CSSProperties}>
          <div className="cr-photo "><img src="/scooch/ramen-lift.jpg" alt="Ramen noodles lifted from a bowl" /></div>
          <span className="rk-cap">
            <span className="rk rk--tile" role="img" aria-label="Ranked 4"><span className="rk__n" aria-hidden="true">4</span></span>
            <span className="rk-cap__name">Ippudo</span>
          </span>
        </a>
        <a href="/scooch/Post" data-go="Post" style={{position: "relative",display: "block"} as CSSProperties}>
          <div className="cr-photo "><img src="/scooch/r-vanessas.jpg" alt="Cooks at the Vanessa's Dumpling House stoves" /></div>
          <span className="rk-cap">
            <span className="rk rk--tile" role="img" aria-label="Ranked 3"><span className="rk__n" aria-hidden="true">3</span></span>
            <span className="rk-cap__name">Vanessa's</span>
          </span>
        </a>
        <a href="/scooch/Post" data-go="Post" style={{position: "relative",display: "block"} as CSSProperties}>
          <div className="cr-photo "><img src="/scooch/r-joes.jpg" alt="A cheese slice at Joe's Pizza" /></div>
          <span className="rk-cap">
            <span className="rk rk--tile" role="img" aria-label="Ranked 8"><span className="rk__n" aria-hidden="true">8</span></span>
            <span className="rk-cap__name">Joe's Pizza</span>
          </span>
        </a>
        <a href="/scooch/Post" data-go="Post" style={{position: "relative",display: "block"} as CSSProperties}>
          <div className="cr-photo "><img src="/scooch/r-tacombi.jpg" alt="Tacombi dining room lit up at night" /></div>
          <span className="rk-cap">
            <span className="rk rk--tile" role="img" aria-label="Ranked 1"><span className="rk__n" aria-hidden="true">1</span></span>
            <span className="rk-cap__name">Tacombi</span>
          </span>
        </a>
        <a href="/scooch/Post" data-go="Post" style={{position: "relative",display: "block"} as CSSProperties}>
          <div className="cr-photo "><img src="/scooch/r-prince.jpg" alt="Prince Street Pizza square slice" /></div>
          <span className="rk-cap">
            <span className="rk rk--tile" role="img" aria-label="Ranked 7"><span className="rk__n" aria-hidden="true">7</span></span>
            <span className="rk-cap__name">Prince Street Pizza</span>
          </span>
        </a>
        <a href="/scooch/Post" data-go="Post" style={{position: "relative",display: "block"} as CSSProperties}>
          <div className="cr-photo "><img src="/scooch/r-jongro.jpg" alt="Pork belly on a Korean barbecue grill" /></div>
          <span className="rk-cap">
            <span className="rk rk--tile" role="img" aria-label="Ranked 5"><span className="rk__n" aria-hidden="true">5</span></span>
            <span className="rk-cap__name">Jongro BBQ</span>
          </span>
        </a>
        <a href="/scooch/Post" data-go="Post" style={{position: "relative",display: "block"} as CSSProperties}>
          <div className="cr-photo "><img src="/scooch/r-tompkins.jpg" alt="Tompkins Square Bagels counter" /></div>
          <span className="rk-cap">
            <span className="rk rk--tile" role="img" aria-label="Ranked 14"><span className="rk__n" aria-hidden="true">14</span></span>
            <span className="rk-cap__name">Tompkins Square Bagels</span>
          </span>
        </a>
        <a href="/scooch/Post" data-go="Post" style={{position: "relative",display: "block"} as CSSProperties}>
          <div className="cr-photo "><img src="/scooch/r-halal.jpg" alt="Halal Guys cooks at the grill" /></div>
          <span className="rk-cap">
            <span className="rk rk--tile" role="img" aria-label="Ranked 6"><span className="rk__n" aria-hidden="true">6</span></span>
            <span className="rk-cap__name">The Halal Guys</span>
          </span>
        </a>
      </div>
    </div>
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote2}
  </div></div>);
const PartCrSheetHeadEditProfile = (<div className="cr-sheet__head">
  <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Profile" data-go="Profile" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
  <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Edit profile</span>
  <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Profile" data-go="Profile" aria-label="Done" style={{background: "var(--ink)",color: "var(--on-ink)"} as CSSProperties}><i className="ph-bold ph-check " aria-hidden="true" /></a>
</div>);
const PartDivMealsMealUpdatesVote = (<div>
  <div className="cr-list__head">Meals</div>
  <div className="cr-list">
    <div className="cr-row-item"><span className="cr-grow">Meal updates</span><button className="cr-switch" role="switch" aria-checked="true" aria-label="Meal updates" /></div>
    <div className="cr-row-item">
      <span className="cr-col cr-grow"><span>Vote reminders</span><span className="cr-t-foot">Time Sensitive</span></span>
      <button className="cr-switch" role="switch" aria-checked="true" aria-label="Vote reminders" />
    </div>
    <div className="cr-row-item"><span className="cr-grow">Asks to join</span><button className="cr-switch" role="switch" aria-checked="true" aria-label="Asks to join" /></div>
    <div className="cr-row-item">
      <span className="cr-col cr-grow"><span>Live Activities</span><span className="cr-t-foot">Starts 1 hour before</span></span>
      <button className="cr-switch" role="switch" aria-checked="true" aria-label="Live Activities" />
    </div>
  </div>
</div>);
const PartDivPeopleRepliesAnd = (<div>
  <div className="cr-list__head">People</div>
  <div className="cr-list">
    <div className="cr-row-item"><span className="cr-grow">Replies and tags</span><button className="cr-switch" role="switch" aria-checked="true" aria-label="Replies and tags" /></div>
    <a className="cr-row-item" href="/scooch/NotifSettings" data-go="NotifSettings">
      <span className="cr-grow">Reactions</span>
      <span className="cr-row-item__value">Daily digest</span>
      <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
    </a>
    <a className="cr-row-item" href="/scooch/NotifSettings" data-go="NotifSettings">
      <span className="cr-grow">New followers</span>
      <span className="cr-row-item__value">Daily digest</span>
      <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
    </a>
    <div className="cr-row-item">
      <span className="cr-grow">Rank it, the morning after</span>
      <button className="cr-switch" role="switch" aria-checked="true" aria-label="Rank it, the morning after" />
    </div>
    <div className="cr-row-item"><span className="cr-grow">Friends' posts</span><button className="cr-switch" role="switch" aria-checked="false" aria-label="Friends' posts" /></div>
  </div>
</div>);
const PartScScrollAudienceWhoCan = (<div className="sc__scroll" style={{paddingTop: "104px",gap: "20px"} as CSSProperties}>
  <div>
    <div className="cr-list__head">Audience</div>
    <div className="cr-list">
      <div className="cr-row-item">
        <span className="cr-grow">Who can see your posts</span>
        <span className="cr-row-item__value">Followers</span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </div>
      <div className="cr-row-item">
        <span className="cr-grow">Who can see your lists</span>
        <span className="cr-row-item__value">Followers</span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </div>
      <div className="cr-row-item">
        <span className="cr-grow">Who can invite you</span>
        <span className="cr-row-item__value">People you follow</span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </div>
    </div>
  </div>
  <div>
    <div className="cr-list__head">Tonight and replies</div>
    <div className="cr-list">
      <div className="cr-row-item">
        <span className="cr-col cr-grow"><span>Tonight posts</span><span className="cr-t-foot">Friends only, gone after 24 hours</span></span>
        <button className="cr-switch" role="switch" aria-checked="false" aria-label="Tonight posts" />
      </div>
      <div className="cr-row-item">
        <span className="cr-grow">Who can reply</span>
        <span className="cr-row-item__value">Friends</span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </div>
    </div>
  </div>
  <div>
    <div className="cr-list__head">Recaps</div>
    <div className="cr-list"><div className="cr-row-item">
        <span className="cr-grow">Appear in friends' recaps</span>
        <button className="cr-switch" role="switch" aria-checked="false" aria-label="Appear in friends' recaps" />
      </div></div>
  </div>
  <div>
    <div className="cr-list__head">Safety</div>
    <div className="cr-list">
      <a className="cr-row-item" href="/scooch/HiddenWords" data-go="HiddenWords">
        <span className="cr-grow">Hidden words</span>
        <span className="cr-row-item__value">On</span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </a>
      <a className="cr-row-item" href="/scooch/Privacy" data-go="Privacy">
        <span className="cr-grow">Muted</span>
        <span className="cr-row-item__value">1</span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </a>
      <a className="cr-row-item" href="/scooch/RemoveConfirm" data-go="RemoveConfirm">
        <span className="cr-grow">Followers</span>
        <span className="cr-row-item__value">91</span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </a>
    </div>
  </div>
  <div>
    <div className="cr-list__head">Blocked</div>
    <div className="cr-list">
      <div className="cr-row-item" style={{gap: "12px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties} aria-hidden="true">SB</span>
        <span className="cr-grow">@spicy_bot_44</span>
        <button className="cr-btn cr-btn--sm" style={{background: "var(--fill-2)"} as CSSProperties}>Unblock</button>
      </div>
      <div className="cr-row-item" style={{gap: "12px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties} aria-hidden="true">TR</span>
        <span className="cr-grow">@taco.reviews</span>
        <button className="cr-btn cr-btn--sm" style={{background: "var(--fill-2)"} as CSSProperties}>Unblock</button>
      </div>
    </div>
  </div>
</div>);
const PartBnRim = (<path className="bn-rim" d="M31.6 21.0 C31.6 21.7 31.6 22.4 31.6 23.1 C31.7 23.8 31.7 24.5 31.8 25.2 C31.9 25.9 31.9 26.6 32.0 27.3 C32.1 28.0 32.2 28.6 32.4 29.3 C32.5 29.9 32.6 30.6 32.8 31.2 C32.9 31.8 33.1 32.4 33.2 32.9 C33.4 33.5 33.7 34.0 33.7 34.5 C33.6 35.0 33.3 35.5 32.9 35.9 C32.5 36.3 31.7 36.7 31.1 37.1 C30.5 37.5 29.9 37.8 29.3 38.1 C28.6 38.5 28.0 38.7 27.3 39.0 C26.6 39.2 25.9 39.4 25.2 39.6 C24.6 39.8 23.8 39.9 23.1 40.0 C22.4 40.1 21.7 40.1 21.0 40.1 C20.3 40.1 19.6 40.1 18.9 40.0 C18.1 39.9 17.4 39.8 16.7 39.6 C16.1 39.5 15.4 39.2 14.7 39.0 C14.0 38.7 13.4 38.5 12.8 38.1 C12.1 37.8 11.5 37.4 10.9 37.1 C10.3 36.7 9.7 36.3 9.2 35.8 C8.6 35.4 8.1 34.9 7.6 34.4 C7.1 33.9 6.6 33.4 6.1 32.8 C5.7 32.3 5.3 31.7 4.9 31.1 C4.5 30.5 4.1 29.9 3.8 29.3 C3.5 28.6 3.2 28.0 3.0 27.3 C2.7 26.6 2.5 25.9 2.4 25.2 C2.2 24.6 2.1 23.8 2.1 23.1 C2.0 22.4 2.0 21.7 2.1 21.0 C2.1 20.3 2.2 19.6 2.3 18.9 C2.4 18.2 2.6 17.5 2.8 16.8 C2.9 16.2 3.2 15.5 3.4 14.8 C3.6 14.2 3.9 13.5 4.2 12.9 C4.5 12.3 4.8 11.7 5.2 11.1 C5.5 10.5 5.9 9.9 6.3 9.3 C6.7 8.7 7.2 8.2 7.7 7.7 C8.1 7.1 8.6 6.6 9.2 6.1 C9.7 5.7 10.2 5.2 10.8 4.8 C11.4 4.4 12.0 4.0 12.7 3.7 C13.3 3.4 14.0 3.1 14.6 2.8 C15.3 2.6 16.0 2.4 16.7 2.2 C17.4 2.1 18.1 2.0 18.8 1.9 C19.6 1.8 20.3 1.8 21.0 1.8 C21.7 1.8 22.4 1.8 23.2 1.9 C23.9 2.0 24.6 2.1 25.3 2.3 C26.0 2.4 26.7 2.6 27.4 2.8 C28.0 3.1 28.7 3.4 29.3 3.7 C30.0 4.0 30.6 4.3 31.2 4.7 C31.8 5.1 32.5 5.6 32.9 6.0 C33.3 6.5 33.6 7.0 33.7 7.5 C33.7 8.1 33.3 8.6 33.2 9.2 C33.0 9.8 32.9 10.4 32.7 11.0 C32.6 11.6 32.5 12.2 32.3 12.9 C32.2 13.5 32.1 14.2 32.0 14.9 C31.9 15.5 31.8 16.2 31.8 16.9 C31.7 17.5 31.7 18.2 31.6 18.9 C31.6 19.6 31.6 20.3 31.6 21.0 Z" strokeWidth="0.85" />);
const PartPath = (<path d="M28.5 21.0 C28.5 21.6 28.6 22.2 28.6 22.8 C28.6 23.4 28.6 24.0 28.7 24.6 C28.7 25.1 28.8 25.7 28.9 26.3 C28.9 26.8 29.0 27.4 29.1 27.9 C29.2 28.4 29.3 28.9 29.4 29.4 C29.4 29.9 29.5 30.4 29.6 30.8 C29.7 31.3 29.8 31.7 30.0 32.1 C30.1 32.5 30.4 32.9 30.3 33.3 C30.2 33.6 29.8 34.0 29.4 34.3 C28.9 34.6 28.4 34.9 27.8 35.2 C27.3 35.5 26.8 35.7 26.2 35.9 C25.7 36.2 25.1 36.4 24.5 36.5 C24.0 36.7 23.4 36.8 22.8 36.9 C22.2 37.0 21.6 37.0 21.0 37.1 C20.4 37.1 19.8 37.1 19.2 37.0 C18.6 36.9 18.0 36.8 17.4 36.7 C16.8 36.6 16.2 36.4 15.7 36.2 C15.1 36.0 14.6 35.8 14.0 35.5 C13.5 35.2 12.9 34.9 12.4 34.6 C11.9 34.3 11.4 33.9 11.0 33.6 C10.5 33.2 10.1 32.8 9.6 32.4 C9.2 31.9 8.8 31.5 8.4 31.0 C8.1 30.6 7.7 30.1 7.4 29.6 C7.1 29.0 6.8 28.5 6.5 28.0 C6.3 27.4 6.1 26.9 5.9 26.3 C5.7 25.7 5.5 25.1 5.4 24.6 C5.3 24.0 5.2 23.4 5.2 22.8 C5.1 22.2 5.1 21.6 5.1 21.0 C5.1 20.4 5.2 19.8 5.3 19.2 C5.3 18.6 5.4 18.1 5.6 17.5 C5.7 16.9 5.9 16.3 6.1 15.8 C6.3 15.2 6.5 14.7 6.7 14.1 C7.0 13.6 7.2 13.1 7.6 12.6 C7.9 12.0 8.2 11.5 8.5 11.1 C8.9 10.6 9.3 10.1 9.7 9.7 C10.1 9.3 10.6 8.9 11.0 8.5 C11.5 8.1 12.0 7.8 12.5 7.5 C13.0 7.2 13.5 6.9 14.1 6.6 C14.6 6.4 15.2 6.2 15.7 6.0 C16.3 5.8 16.9 5.6 17.5 5.5 C18.0 5.4 18.6 5.3 19.2 5.3 C19.8 5.2 20.4 5.2 21.0 5.2 C21.6 5.2 22.2 5.2 22.8 5.2 C23.4 5.3 24.0 5.4 24.5 5.5 C25.1 5.6 25.7 5.8 26.3 5.9 C26.8 6.1 27.4 6.3 27.9 6.6 C28.5 6.8 29.1 7.1 29.5 7.4 C30.0 7.7 30.3 8.0 30.4 8.4 C30.4 8.8 30.1 9.2 30.0 9.6 C29.9 10.0 29.8 10.5 29.7 11.0 C29.6 11.4 29.5 11.9 29.4 12.4 C29.3 12.9 29.2 13.5 29.1 14.0 C29.0 14.6 28.9 15.1 28.9 15.7 C28.8 16.3 28.7 16.8 28.7 17.4 C28.6 18.0 28.6 18.6 28.6 19.2 C28.6 19.8 28.5 20.4 28.5 21.0 Z" />);
const PartBnRim2 = (<path className="bn-rim" d="M64.3 21.0 C64.3 21.7 64.3 22.4 64.3 23.1 C64.3 23.8 64.4 24.5 64.5 25.2 C64.5 25.9 64.6 26.6 64.7 27.2 C64.8 27.9 64.9 28.6 65.0 29.2 C65.1 29.8 65.3 30.4 65.4 31.0 C65.6 31.6 65.7 32.2 65.8 32.8 C66.0 33.3 66.4 33.9 66.3 34.4 C66.2 34.9 65.9 35.3 65.5 35.8 C65.0 36.2 64.3 36.7 63.8 37.0 C63.2 37.4 62.5 37.8 61.9 38.1 C61.3 38.4 60.6 38.7 59.9 38.9 C59.3 39.1 58.6 39.3 57.9 39.5 C57.2 39.6 56.5 39.8 55.8 39.9 C55.1 39.9 54.4 40.0 53.7 40.0 C53.0 40.0 52.3 40.0 51.5 39.9 C50.8 39.9 50.1 39.8 49.4 39.6 C48.7 39.5 48.0 39.3 47.3 39.1 C46.7 38.9 46.0 38.6 45.3 38.3 C44.7 38.0 44.0 37.7 43.4 37.3 C42.8 37.0 42.2 36.6 41.6 36.1 C41.1 35.7 40.5 35.2 40.0 34.6 C39.5 34.1 39.1 33.6 38.6 33.0 C38.2 32.4 37.8 31.8 37.5 31.2 C37.1 30.6 36.8 29.9 36.5 29.3 C36.3 28.6 36.0 27.9 35.8 27.3 C35.6 26.6 35.5 25.9 35.3 25.2 C35.2 24.5 35.1 23.8 35.1 23.1 C35.0 22.4 35.0 21.7 35.0 21.0 C35.0 20.3 35.0 19.6 35.1 18.9 C35.2 18.2 35.3 17.5 35.4 16.8 C35.6 16.2 35.8 15.5 36.0 14.8 C36.2 14.1 36.5 13.5 36.7 12.8 C37.0 12.2 37.4 11.6 37.7 11.0 C38.1 10.4 38.5 9.8 38.9 9.2 C39.3 8.7 39.8 8.1 40.3 7.6 C40.8 7.1 41.3 6.6 41.9 6.2 C42.4 5.7 43.0 5.3 43.6 4.9 C44.2 4.5 44.8 4.1 45.4 3.8 C46.0 3.5 46.7 3.2 47.4 2.9 C48.0 2.7 48.7 2.5 49.4 2.3 C50.1 2.1 50.8 2.0 51.5 1.9 C52.2 1.8 53.0 1.7 53.7 1.7 C54.4 1.7 55.1 1.8 55.8 1.9 C56.6 1.9 57.3 2.1 58.0 2.3 C58.7 2.4 59.3 2.7 60.0 2.9 C60.7 3.2 61.3 3.5 62.0 3.8 C62.6 4.1 63.2 4.5 63.8 4.9 C64.4 5.3 65.1 5.8 65.5 6.2 C65.9 6.7 66.2 7.1 66.3 7.7 C66.4 8.2 66.0 8.7 65.8 9.2 C65.7 9.8 65.6 10.4 65.4 11.0 C65.3 11.5 65.2 12.2 65.0 12.8 C64.9 13.4 64.8 14.1 64.7 14.7 C64.6 15.4 64.5 16.1 64.5 16.8 C64.4 17.5 64.3 18.2 64.3 18.9 C64.3 19.6 64.3 20.3 64.3 21.0 Z" strokeWidth="0.85" />);
const PartPath2 = (<path d="M61.2 21.0 C61.2 21.6 61.2 22.2 61.3 22.8 C61.3 23.4 61.3 24.0 61.4 24.6 C61.4 25.1 61.5 25.7 61.5 26.3 C61.6 26.8 61.7 27.4 61.8 27.9 C61.8 28.4 61.9 29.0 62.0 29.5 C62.1 30.0 62.2 30.5 62.4 31.0 C62.5 31.5 62.6 31.9 62.7 32.4 C62.8 32.8 63.1 33.2 63.0 33.6 C63.0 34.0 62.7 34.4 62.3 34.7 C61.9 35.0 61.3 35.3 60.7 35.6 C60.2 35.9 59.6 36.1 59.0 36.3 C58.4 36.4 57.9 36.6 57.3 36.7 C56.7 36.8 56.1 36.9 55.5 36.9 C54.9 37.0 54.3 37.0 53.7 36.9 C53.1 36.9 52.5 36.9 51.9 36.8 C51.3 36.7 50.7 36.6 50.2 36.4 C49.6 36.3 49.0 36.1 48.5 35.9 C47.9 35.7 47.3 35.5 46.8 35.3 C46.3 35.0 45.8 34.7 45.3 34.4 C44.8 34.1 44.3 33.7 43.8 33.4 C43.4 33.0 42.9 32.6 42.5 32.2 C42.1 31.7 41.7 31.3 41.4 30.8 C41.0 30.4 40.7 29.9 40.4 29.4 C40.1 28.9 39.8 28.3 39.6 27.8 C39.3 27.3 39.1 26.7 38.9 26.2 C38.7 25.6 38.5 25.1 38.4 24.5 C38.2 23.9 38.1 23.4 38.0 22.8 C37.9 22.2 37.8 21.6 37.7 21.0 C37.7 20.4 37.7 19.8 37.7 19.2 C37.7 18.6 37.7 18.0 37.8 17.4 C37.9 16.8 38.1 16.2 38.2 15.6 C38.4 15.0 38.6 14.4 38.9 13.9 C39.2 13.3 39.5 12.8 39.8 12.3 C40.1 11.8 40.5 11.3 40.9 10.8 C41.3 10.4 41.7 9.9 42.2 9.5 C42.6 9.1 43.1 8.7 43.6 8.4 C44.1 8.0 44.6 7.7 45.2 7.4 C45.7 7.1 46.2 6.9 46.8 6.6 C47.3 6.4 47.9 6.2 48.4 6.0 C49.0 5.8 49.6 5.7 50.1 5.5 C50.7 5.4 51.3 5.3 51.9 5.2 C52.5 5.2 53.1 5.1 53.7 5.2 C54.3 5.2 54.9 5.2 55.5 5.3 C56.0 5.3 56.6 5.5 57.2 5.6 C57.8 5.7 58.3 5.9 58.9 6.1 C59.4 6.3 60.0 6.6 60.5 6.8 C61.0 7.1 61.6 7.4 62.0 7.7 C62.4 8.0 62.8 8.4 62.9 8.7 C63.0 9.1 62.7 9.5 62.6 9.9 C62.5 10.3 62.4 10.7 62.3 11.1 C62.2 11.6 62.1 12.0 62.0 12.5 C61.9 13.0 61.9 13.5 61.8 14.0 C61.7 14.6 61.6 15.1 61.5 15.7 C61.5 16.2 61.4 16.8 61.4 17.4 C61.3 18.0 61.3 18.6 61.3 19.2 C61.2 19.8 61.2 20.4 61.2 21.0 Z" />);
const PartBnRim3 = (<path className="bn-rim" d="M105.2 21.0 C105.2 21.7 105.1 22.4 105.1 23.1 C105.0 23.8 104.9 24.5 104.7 25.2 C104.6 25.9 104.4 26.6 104.2 27.2 C103.9 27.9 103.7 28.5 103.3 29.2 C103.0 29.8 102.7 30.4 102.3 31.0 C102.0 31.6 101.5 32.2 101.1 32.8 C100.7 33.3 100.2 33.8 99.7 34.4 C99.2 34.9 98.7 35.4 98.2 35.8 C97.6 36.3 97.1 36.7 96.5 37.1 C95.9 37.5 95.3 37.9 94.7 38.2 C94.0 38.6 93.4 38.9 92.7 39.2 C92.0 39.4 91.4 39.7 90.7 39.8 C90.0 40.0 89.2 40.2 88.5 40.3 C87.8 40.4 87.1 40.4 86.4 40.4 C85.6 40.4 84.9 40.4 84.2 40.3 C83.5 40.1 82.8 40.0 82.1 39.8 C81.4 39.6 80.7 39.4 80.0 39.1 C79.4 38.8 78.7 38.5 78.1 38.2 C77.5 37.8 76.9 37.4 76.3 37.0 C75.7 36.6 75.1 36.2 74.6 35.7 C74.1 35.3 73.6 34.8 73.1 34.3 C72.6 33.8 72.1 33.3 71.7 32.7 C71.2 32.2 70.8 31.6 70.5 31.0 C70.1 30.4 69.7 29.8 69.4 29.2 C69.1 28.5 68.8 27.9 68.6 27.2 C68.4 26.6 68.2 25.9 68.0 25.2 C67.9 24.5 67.7 23.8 67.7 23.1 C67.6 22.4 67.5 21.7 67.5 21.0 C67.5 20.3 67.6 19.6 67.6 18.9 C67.7 18.2 67.8 17.5 68.0 16.8 C68.1 16.1 68.3 15.4 68.5 14.8 C68.7 14.1 69.0 13.4 69.3 12.8 C69.5 12.1 69.9 11.5 70.2 10.9 C70.6 10.2 71.0 9.6 71.4 9.1 C71.8 8.5 72.3 7.9 72.8 7.4 C73.3 6.9 73.8 6.4 74.4 6.0 C74.9 5.5 75.5 5.1 76.1 4.7 C76.8 4.4 77.4 4.0 78.0 3.7 C78.7 3.4 79.4 3.2 80.1 3.0 C80.7 2.8 81.4 2.6 82.1 2.4 C82.8 2.3 83.5 2.2 84.2 2.1 C84.9 2.1 85.7 2.0 86.4 2.0 C87.1 2.0 87.8 2.1 88.5 2.1 C89.2 2.2 89.9 2.3 90.6 2.5 C91.3 2.6 92.0 2.8 92.7 3.0 C93.3 3.2 94.0 3.5 94.7 3.8 C95.3 4.1 95.9 4.4 96.5 4.8 C97.2 5.2 97.7 5.6 98.3 6.0 C98.9 6.5 99.4 7.0 99.9 7.5 C100.4 8.0 100.8 8.5 101.3 9.1 C101.7 9.7 102.1 10.3 102.4 10.9 C102.8 11.5 103.1 12.1 103.4 12.8 C103.7 13.4 103.9 14.1 104.2 14.8 C104.4 15.4 104.5 16.1 104.7 16.8 C104.8 17.5 105.0 18.2 105.0 18.9 C105.1 19.6 105.2 20.3 105.2 21.0 Z" strokeWidth="0.85" />);
const PartPath3 = (<path d="M102.2 21.0 C102.2 21.6 102.2 22.2 102.2 22.8 C102.1 23.4 102.1 24.0 102.0 24.6 C101.9 25.2 101.7 25.7 101.6 26.3 C101.4 26.9 101.2 27.5 101.0 28.0 C100.7 28.6 100.5 29.1 100.2 29.7 C99.8 30.2 99.5 30.7 99.1 31.2 C98.7 31.6 98.3 32.1 97.9 32.5 C97.4 32.9 96.9 33.3 96.5 33.7 C96.0 34.0 95.4 34.3 94.9 34.6 C94.4 34.9 93.8 35.1 93.3 35.4 C92.7 35.6 92.2 35.8 91.6 36.0 C91.0 36.1 90.5 36.3 89.9 36.4 C89.3 36.5 88.7 36.6 88.1 36.7 C87.5 36.8 87.0 36.8 86.4 36.8 C85.8 36.8 85.2 36.8 84.6 36.8 C84.0 36.7 83.4 36.7 82.8 36.5 C82.2 36.4 81.6 36.3 81.1 36.1 C80.5 35.9 80.0 35.7 79.4 35.4 C78.9 35.1 78.4 34.9 77.9 34.5 C77.4 34.2 76.9 33.8 76.4 33.5 C76.0 33.1 75.5 32.7 75.1 32.3 C74.7 31.8 74.3 31.4 73.9 30.9 C73.6 30.4 73.2 29.9 72.9 29.4 C72.6 28.9 72.3 28.4 72.0 27.9 C71.8 27.4 71.5 26.8 71.3 26.3 C71.1 25.7 70.9 25.1 70.8 24.6 C70.7 24.0 70.5 23.4 70.5 22.8 C70.4 22.2 70.4 21.6 70.4 21.0 C70.4 20.4 70.4 19.8 70.5 19.2 C70.6 18.6 70.7 18.0 70.8 17.5 C71.0 16.9 71.2 16.3 71.4 15.8 C71.6 15.2 71.8 14.7 72.1 14.1 C72.4 13.6 72.7 13.1 73.0 12.6 C73.3 12.1 73.6 11.6 74.0 11.1 C74.3 10.7 74.7 10.2 75.1 9.8 C75.5 9.3 75.9 8.9 76.4 8.5 C76.8 8.1 77.3 7.7 77.8 7.4 C78.3 7.0 78.8 6.7 79.3 6.4 C79.9 6.1 80.4 5.8 81.0 5.6 C81.5 5.4 82.1 5.2 82.7 5.1 C83.3 5.0 83.9 4.9 84.5 4.8 C85.1 4.8 85.8 4.8 86.4 4.8 C87.0 4.8 87.6 4.9 88.2 5.0 C88.8 5.1 89.3 5.3 89.9 5.4 C90.5 5.6 91.1 5.8 91.6 6.0 C92.2 6.2 92.7 6.5 93.2 6.8 C93.7 7.0 94.3 7.3 94.8 7.6 C95.2 8.0 95.7 8.3 96.2 8.7 C96.7 9.0 97.1 9.4 97.5 9.8 C97.9 10.3 98.3 10.7 98.7 11.2 C99.1 11.6 99.4 12.1 99.7 12.6 C100.0 13.1 100.3 13.6 100.6 14.2 C100.8 14.7 101.0 15.2 101.2 15.8 C101.4 16.4 101.6 16.9 101.7 17.5 C101.9 18.1 102.0 18.6 102.0 19.2 C102.1 19.8 102.2 20.4 102.2 21.0 Z" />);
const PartDivAllergiesAnd = (<div><div className="cr-list">
    <a className="cr-row-item cr-row-item--icon" href="/scooch/Allergies" data-go="Allergies">
      <span className="cr-row-item__icon "><i className="ph ph-shield-check " aria-hidden="true" /></span>
      <span className="cr-grow">Allergies and diet</span>
      <span className="cr-row-item__value"><Slot name="diet">Shellfish</Slot></span>
      <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
    </a>
    <a className="cr-row-item cr-row-item--icon" href="/scooch/Personalization" data-go="Personalization">
      <span className="cr-row-item__icon "><i className="ph ph-sliders-horizontal " aria-hidden="true" /></span>
      <span className="cr-grow">Personalization</span>
      <span className="cr-row-item__value">On</span>
      <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
    </a>
  </div></div>);
const PartDivNotificationsPrivacyAnd = (<div><div className="cr-list">
    <a className="cr-row-item cr-row-item--icon" href="/scooch/NotifSettings" data-go="NotifSettings">
      <span className="cr-row-item__icon "><i className="ph ph-bell " aria-hidden="true" /></span>
      <span className="cr-grow">Notifications</span>
      <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
    </a>
    <a className="cr-row-item cr-row-item--icon" href="/scooch/Privacy" data-go="Privacy">
      <span className="cr-row-item__icon "><i className="ph ph-lock-simple " aria-hidden="true" /></span>
      <span className="cr-grow">Privacy and safety</span>
      <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
    </a>
    <a className="cr-row-item cr-row-item--icon" href="/scooch/Contacts" data-go="Contacts">
      <span className="cr-row-item__icon "><i className="ph ph-address-book " aria-hidden="true" /></span>
      <span className="cr-grow">Contacts</span>
      <span className="cr-row-item__value">12 shared</span>
      <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
    </a>
  </div></div>);
const PartScSheetF2ShareProfile = (<div className="sc__sheet f2-medium"><div className="cr-sheet">
    <span className="cr-sheet__grabber" />
    <div className="cr-sheet__head">
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Profile" data-go="Profile" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
      <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Share profile</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="cr-col" style={{alignItems: "center",gap: "12px",paddingTop: "6px"} as CSSProperties}>
      <span className="cr-avatar cr-avatar--lg cr-avatar--photo" aria-hidden="true" style={{width: "64px",height: "64px"} as CSSProperties}><img src="/scooch/a-dani.jpg" alt="" /></span>
      <span className="cr-t-title3">@dani</span>
      <div className="qr" style={{boxShadow: "0 0 0 .5px var(--separator),var(--shadow-card)"} as CSSProperties}>{shared.PartSvgQRCode}</div>
    </div>
    <div className="cr-row">
      <a href="/scooch/ShareProfileCopied" data-go="ShareProfileCopied" className="cr-btn cr-grow" style={{background: "var(--fill-2)"} as CSSProperties}><i className="ph ph-link cr-ico--sm" aria-hidden="true" />Copy link</a>
      <a href="/scooch/ShareSheet" data-go="ShareSheet" className="cr-btn cr-grow" style={{background: "var(--fill-2)"} as CSSProperties}><i className="ph ph-export cr-ico--sm" aria-hidden="true" />Share</a>
    </div>
  </div></div>);

export default {

  About: (<div className="sc" data-theme="light">
    <i className="pcz pcz--settings pcz-b--About" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Settings" data-go="Settings" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">About</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "20px"} as CSSProperties}>
      <div className="cr-col" style={{alignItems: "center",gap: "8px",padding: "8px 0"} as CSSProperties}>{shared.PartAppIconSco}<span className="cr-t-headline">scooch</span><span className="cr-t-foot">1.0 (42)</span></div>
      <div><div className="cr-list">
          <a className="cr-row-item" href="/scooch/Legal" data-go="Legal"><span className="cr-grow">Legal</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/PhotoCredits" data-go="PhotoCredits"><span className="cr-grow">Photo credits</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
        </div></div>
      <div>
        <div className="cr-list"><a className="cr-row-item cr-row-item--icon" href="/scooch/Previews" data-go="Previews">
            <span className="cr-row-item__icon "><i className="ph ph-flask " aria-hidden="true" /></span>
            <span className="cr-grow">Previews</span>
            <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
          </a></div>
        <div className="cr-list__foot">States you can't reach by tapping</div>
      </div>
    </div>
  </div>),

  Accessibility: (<div className="sc" data-theme="light">
    <i className="pcz pcz--settings pcz-b--Accessibility" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Settings" data-go="Settings" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">Accessibility</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "20px"} as CSSProperties}>
      <div>
        <div className="cr-list__head">Feel</div>
        <div className="cr-list"><div className="cr-row-item"><span className="cr-grow">Haptics</span><button className="cr-switch" role="switch" aria-checked="true" aria-label="Haptics" /></div></div>
      </div>
      <div>
        <div className="cr-list__head">Motion</div>
        <div className="cr-list">
          <div className="cr-row-item"><span className="cr-grow">Reduce Motion</span><span className="cr-row-item__value">Follows iOS</span></div>
          <div className="cr-row-item">
            <span className="cr-grow">Autoplay Tonight stories</span>
            <button className="cr-switch" role="switch" aria-checked="true" aria-label="Autoplay Tonight stories" />
          </div>
        </div>
      </div>
      <div>
        <div className="cr-list__head">Seeing</div>
        <div className="cr-list">
          <a className="cr-row-item" href="/scooch/A11yVote" data-go="A11yVote">
            <span className="cr-grow">Bigger text</span>
            <span className="cr-row-item__value">Follows iOS</span>
            <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
          </a>
          <div className="cr-row-item"><span className="cr-grow">Increase contrast</span><span className="cr-row-item__value">Follows iOS</span></div>
          <div className="cr-row-item"><span className="cr-grow">Photo descriptions</span><button className="cr-switch" role="switch" aria-checked="true" aria-label="Photo descriptions" /></div>
        </div>
      </div>
    </div>
  </div>),

  Account: (<div className="sc" data-theme="light">
    <i className="pcz pcz--settings pcz-b--Account" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Settings" data-go="Settings" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">Account</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "20px"} as CSSProperties}>
      {PartDivSignInSign}
      <div>
        <div className="cr-list__head">Your data</div>
        <div className="cr-list"><a className="cr-row-item" href="/scooch/DataRequested" data-go="DataRequested"><span className="cr-grow">Download your data</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a></div>
      </div>
      <div className="cr-list"><a className="cr-row-item cr-row-item--danger cr-row-item--center" href="/scooch/DeleteAccount" data-go="DeleteAccount">Delete account</a></div>
    </div>
  </div>),

  ActivityReportOutcome: (<div className="sc qa-sc" data-theme="light">
    <div className="qa-nav">
      <a className="qa-nb" href="/scooch/Settings" data-go="Settings" aria-label="Back"><i className="ph ph-caret-left " aria-hidden="true" /></a>
      <span className="qa-nav__t">Reports</span>
      <span className="qa-nav__r" />
    </div>
    <div className="sc__scroll qa-scroll">
      <p className="qa-intro">Only you see these. The people you report never find out it was you.</p>
      <section className="qa-sec">
        <h2 className="qa-h">Reports you made</h2>
        <div className="qa-list">
          <div className="qa-row qa-row--rep is-new">
            <span className="qa-dot" role="img" aria-label="New" />
            <a className="qa-hit" href="/scooch/ReportOutcome" data-go="ReportOutcome" aria-label="Krittika's photo was taken down" />
            <span className="qa-lead"><span className="qa-glyph" aria-hidden="true"><i className="ph ph-image " aria-hidden="true" /></span></span>
            <span className="qa-main">
              <span className="qa-tx"><b>Krittika's photo was taken down</b></span>
              <span className="qa-sub qa-sub--plain">Friday birria album. Taken down Today</span>
            </span>
            <span className="qa-trail qa-chev"><i className="ph ph-caret-right " aria-hidden="true" /></span>
          </div>
          <div className="qa-row qa-row--rep">
            <a className="qa-hit" href="/scooch/ReportOutcomeKept" data-go="ReportOutcomeKept" aria-label="Ren's reply stays up" />
            <span className="qa-lead"><span className="qa-glyph" aria-hidden="true"><i className="ph ph-chat-circle " aria-hidden="true" /></span></span>
            <span className="qa-main"><span className="qa-tx"><b>Ren's reply stays up</b></span><span className="qa-sub qa-sub--plain">On Maya's Birria-Landia post. Reviewed Mon</span></span>
            <span className="qa-trail qa-chev"><i className="ph ph-caret-right " aria-hidden="true" /></span>
          </div>
        </div>
      </section>
      <section className="qa-sec">
        <h2 className="qa-h">About you</h2>
        <div className="qa-list"><div className="qa-row qa-row--rep">
            <a className="qa-hit" href="/scooch/ModRemoved" data-go="ModRemoved" aria-label="Your reply was removed" />
            <span className="qa-lead"><span className="qa-glyph" aria-hidden="true"><i className="ph ph-shield-check " aria-hidden="true" /></span></span>
            <span className="qa-main"><span className="qa-tx"><b>Your reply was removed</b></span><span className="qa-sub qa-sub--plain">On Jonah's Ayat post. You can appeal</span></span>
            <span className="qa-trail qa-chev"><i className="ph ph-caret-right " aria-hidden="true" /></span>
          </div></div>
      </section>
      <div className="qa-foot" />
    </div>
  </div>),

  Allergies: (<div className="sc sz-safe" data-theme="light">
    <i className="pcz pcz--settings pcz-b--Allergies" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Settings" data-go="Settings" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">Allergies and diet</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "18px"} as CSSProperties}>
      <div className="cr-col" style={{gap: "8px"} as CSSProperties}>
        <span className="cr-t-sub-em">Allergies</span>
        <div className="cr-chips">
          <button className="cr-chip sz-severe cr-press cr-chip--hard" aria-pressed="true" data-severity="severe"><i className="ph-bold ph-shrimp" aria-hidden="true" />Shellfish<span className="sz-sev">Severe</span></button>
          <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Peanuts</button>
          <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Tree nuts</button>
          <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Dairy</button>
          <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Gluten</button>
          <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Eggs</button>
          <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Soy</button>
          <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Sesame</button>
          <button className="cr-chip cr-press cr-chip--hard" aria-pressed="false">Other…</button>
        </div>
      </div>
      <div className="cr-card" style={{padding: "12px 14px",display: "flex",flexDirection: "column",gap: "10px"} as CSSProperties}>
        <span className="cr-t-sub-em">Shellfish</span>
        <div className="cr-seg" role="radiogroup" aria-label="Shellfish severity">
          <button role="radio" aria-checked="false" aria-selected="false">Prefer to avoid</button>
          <button role="radio" aria-checked="false" aria-selected="false">Allergic</button>
          <button role="radio" aria-checked="true" aria-selected="true">Severe</button>
        </div>
      </div>
      <div className="cr-col" style={{gap: "8px"} as CSSProperties}>
        <span className="cr-t-sub-em">Diet</span>
        <div className="cr-chips">
          <button className="cr-chip cr-press" aria-pressed="true" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}><i className="ph-bold ph-check cr-ico--sm" aria-hidden="true" />None</button>
          <button className="cr-chip cr-press" aria-pressed="false"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />Vegetarian</button>
          <button className="cr-chip cr-press" aria-pressed="false"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />Vegan</button>
          <button className="cr-chip cr-press" aria-pressed="false"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />Halal</button>
          <button className="cr-chip cr-press" aria-pressed="false"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />Kosher</button>
          <button className="cr-chip cr-press" aria-pressed="false"><i className="ph-bold ph-check cr-ico--sm ph-check" aria-hidden="true" />Pescatarian</button>
        </div>
      </div>
      <span className="cr-t-foot cpx-note"><i className="ph-fill ph-lock-simple cr-ico--sm" aria-hidden="true" />Hosts see your allergy, never your name.</span>
      <span className="cr-t-foot cpx-note"><i className="ph ph-phone cr-ico--sm" aria-hidden="true" />Always tell the restaurant.</span>
    </div>
  </div>),

  BlockConfirm: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--settings pcz-b--BlockConfirm" hidden />
    {shared.PartCrNavMaya}
    {shared.PartScScrollMayaAlvarez}
    <div className="sc__dim" />
    <div role="dialog" aria-label="Block Maya" style={{position: "absolute",left: "8px",right: "8px",bottom: "30px",zIndex: "31",display: "flex",flexDirection: "column",gap: "8px"} as CSSProperties}>
      <div className="cr-glass" style={{background: "var(--glass-fallback)",borderRadius: "24px",overflow: "hidden"} as CSSProperties}>
        <div className="cr-t-foot" style={{textAlign: "center",padding: "14px 18px"} as CSSProperties}>Maya also leaves meals you host.</div>
        <a href="/scooch/Main" data-go="Main" style={{display: "block",padding: "16px",textAlign: "center",fontSize: "17px",color: "var(--label)",borderTop: ".5px solid var(--separator)"} as CSSProperties}>Block Maya</a>
      </div>
      <a className="cr-glass" href="/scooch/FriendProfile" data-go="FriendProfile" style={{background: "var(--glass-fallback)",borderRadius: "24px",padding: "16px",textAlign: "center",fontSize: "17px",fontWeight: "600",color: "var(--label)"} as CSSProperties}>Cancel</a>
    </div>
  </div>),

  BlockConfirmRen: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--settings pcz-b--BlockConfirmRen" hidden />
    {shared.PartCrNav2}
    {shared.PartScScrollMayaRanked}
    <div className="sc__bottom"><div className="cr-composer__field cr-glass" style={{background: "var(--glass-bg)"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.jpg" alt="" /></span>
        <span className="cr-grow">Reply to Maya</span>
        <span className="cr-composer__send" aria-hidden="true" style={{background: "var(--fill)",color: "var(--label-3)"} as CSSProperties}><i className="ph-bold ph-arrow-up cr-ico--sm" aria-hidden="true" /></span>
      </div></div>
    <div className="sc__dim" />
    <div role="dialog" aria-label="Block Ren" style={{position: "absolute",left: "8px",right: "8px",bottom: "30px",zIndex: "31",display: "flex",flexDirection: "column",gap: "8px"} as CSSProperties}>
      <div className="cr-glass" style={{background: "var(--glass-fallback)",borderRadius: "24px",overflow: "hidden"} as CSSProperties}>
        <div className="cr-t-foot" style={{textAlign: "center",padding: "14px 18px"} as CSSProperties}>Ren also leaves meals you host.</div>
        <a href="/scooch/Main" data-go="Main" style={{display: "block",padding: "16px",textAlign: "center",fontSize: "17px",color: "var(--label)",borderTop: ".5px solid var(--separator)"} as CSSProperties}>Block Ren</a>
      </div>
      <a className="cr-glass" href="/scooch/Post" data-go="Post" style={{background: "var(--glass-fallback)",borderRadius: "24px",padding: "16px",textAlign: "center",fontSize: "17px",fontWeight: "600",color: "var(--label)"} as CSSProperties}>Cancel</a>
    </div>
  </div>),

  Contacts: (<div className="sc" data-theme="light">
    <i className="pcz pcz--settings pcz-b--Contacts" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Settings" data-go="Settings" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">Contacts</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "16px"} as CSSProperties}>
      <div className="s2-sec">
        <div className="s2-h">Add from your contacts</div>
        <div className="s2-list s2-cab">
          <div className="s2-cab__q"><i className="ph ph-magnifying-glass cr-ico" aria-hidden="true" /><span>jor</span></div>
          <div className="s2-g s2-p">
            <span className="cr-avatar s2-face " style={{background: "var(--fill-2)",color: "var(--label)",width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties} aria-hidden="true">JL</span>
            <span className="s2-g__c">
              <span className="s2-g__n" style={{fontSize: "16px"} as CSSProperties}>Jordan Lee</span>
              <span className="s2-g__note" style={{color: "var(--label-2)",fontSize: "13px"} as CSSProperties}>mobile</span>
            </span>
            <button className="cr-btn cr-press s2-cab__add"><i className="ph-bold ph-plus cr-ico--sm" aria-hidden="true" />Add</button>
          </div>
        </div>
        <span className="s2-sub" style={{textAlign: "left",padding: "0 4px"} as CSSProperties}>Only people you add are shared</span>
      </div>
      <div className="s2-sec">
        <div className="s2-h">On scooch</div>
        <div className="s2-list">
          <div className="s2-g s2-p">
            <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "44px",height: "44px",fontSize: "15px",flex: "none"} as CSSProperties}><img src="/scooch/a-ren.jpg" alt="" /></span>
            <span className="s2-g__c">
              <span className="s2-g__n" style={{fontSize: "16px"} as CSSProperties}>Ren</span>
              <span className="s2-mut" style={{margin: "0"} as CSSProperties}>
                <span className="cr-pile s2-pile" style={{"--s":"20px"} as CSSProperties}>
                  <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "20px",height: "20px",fontSize: "7px",flex: "none"} as CSSProperties}><img src="/scooch/a-sihan.jpg" alt="" /></span>
                  <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "20px",height: "20px",fontSize: "7px",flex: "none"} as CSSProperties}><img src="/scooch/a-jonah.jpg" alt="" /></span>
                </span>
                <span>eats with Sihan and Jonah</span>
              </span>
            </span>
            <button className="cr-btn cr-press s2-follow">Following</button>
            <a className="cr-icon-btn cr-glass cr-lens s2-planw" href="/scooch/Who" data-go="Who" aria-label="Plan with Ren"><i className="ph ph-fork-knife " aria-hidden="true" /></a>
          </div>
          <div className="s2-g s2-p">
            <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "44px",height: "44px",fontSize: "15px",flex: "none"} as CSSProperties}><img src="/scooch/a-sihan.jpg" alt="" /></span>
            <span className="s2-g__c"><span className="s2-g__n" style={{fontSize: "16px"} as CSSProperties}>Sihan</span>{shared.PartS2MutEatsWith}</span>
            <button className="cr-btn cr-press s2-follow">Following</button>
            <a className="cr-icon-btn cr-glass cr-lens s2-planw" href="/scooch/Who" data-go="Who" aria-label="Plan with Sihan"><i className="ph ph-fork-knife " aria-hidden="true" /></a>
          </div>
          <div className="s2-g s2-p">
            <span className="cr-avatar s2-face " style={{background: "var(--fill-2)",color: "var(--label)",width: "44px",height: "44px",fontSize: "15px",flex: "none"} as CSSProperties} aria-hidden="true">TP</span>
            <span className="s2-g__c">
              <span className="s2-g__n" style={{fontSize: "16px"} as CSSProperties}>Theo Park</span>
              <span className="s2-mut" style={{margin: "0"} as CSSProperties}><span>Follows you</span></span>
            </span>
            <button className="cr-btn cr-press s2-follow">Follow back</button>
          </div>
          <div className="s2-g s2-p">
            <span className="cr-avatar s2-face " style={{background: "var(--fill-2)",color: "var(--label)",width: "44px",height: "44px",fontSize: "15px",flex: "none"} as CSSProperties} aria-hidden="true">AR</span>
            <span className="s2-g__c"><span className="s2-g__n" style={{fontSize: "16px"} as CSSProperties}>Ana Ruiz</span>{shared.PartS2MutEatsWith}</span>
            <button className="cr-btn cr-press s2-follow">Follow</button>
            <a className="cr-icon-btn cr-glass cr-lens s2-planw" href="/scooch/Who" data-go="Who" aria-label="Plan with Ana"><i className="ph ph-fork-knife " aria-hidden="true" /></a>
          </div>
        </div>
      </div>
      {shared.PartS2SecNotOn}
    </div>
  </div>),

  ContactsPrimer: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--settings pcz-b--ContactsPrimer" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Settings" data-go="Settings" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis" />
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll qp-primer">
      <span className="qp-primer__disc" aria-hidden="true"><i className="ph ph-address-book " aria-hidden="true" /></span>
      <h1 className="qp-primer__t">Find friends already on scooch</h1>
      <p className="qp-primer__p">We only look for people who are already here. Nobody gets a message.</p>
    </div>
    <div className="sc__bottom">
      <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/Contacts" data-go="Contacts">Choose contacts</a>
      <a className="cr-btn cr-btn--lg cr-btn--plain" href="/scooch/FindFriends" data-go="FindFriends" style={{color: "var(--label)"} as CSSProperties}>Not now</a>
    </div>
  </div>),

  DataRequested: (<div className="sc" data-theme="light">
    <i className="pcz pcz--settings pcz-b--DataRequested" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Settings" data-go="Settings" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">Account</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "20px"} as CSSProperties}>
      {PartDivSignInSign}
      <div>
        <div className="cr-list__head">Your data</div>
        <div className="cr-list"><div className="cr-row-item"><span className="cr-grow">Download your data</span><span className="cr-row-item__value">Requested</span></div></div>
      </div>
      <div className="cr-list"><a className="cr-row-item cr-row-item--danger cr-row-item--center" href="/scooch/DeleteAccount" data-go="DeleteAccount">Delete account</a></div>
    </div>
    <div className="cr-toast cr-glass" role="status" style={{position: "absolute",left: "16px",right: "16px",bottom: "40px",zIndex: "40",display: "flex",alignItems: "center",gap: "10px",padding: "12px 16px",borderRadius: "22px"} as CSSProperties}><i className="ph-fill ph-envelope-simple cr-ico" aria-hidden="true" /><span className="cr-t-sub-em">Your export is being prepared</span></div>
  </div>),

  DeleteAccount: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--settings pcz-b--DeleteAccount" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Account" data-go="Account" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">Delete account</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "110px",gap: "16px"} as CSSProperties}>
      <span className="cr-t-title2">Delete your account?</span>
      <div className="cr-col" style={{gap: "12px"} as CSSProperties}>
        <div className="cr-row" style={{gap: "12px",alignItems: "flex-start"} as CSSProperties}>
          <i className="ph ph-clock cr-ico" aria-hidden="true" style={{color: "var(--label-2)"} as CSSProperties} />
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}>Gone for good in 30 days</span>
        </div>
        <div className="cr-card gc-hosting" style={{padding: "12px",display: "flex",gap: "12px",alignItems: "center"} as CSSProperties}>
          <div className="cr-photo " style={{width: "52px",height: "52px",aspectRatio: "1",borderRadius: "12px",flex: "none"} as CSSProperties}><img src="/scooch/birria-overhead.jpg" alt="" /></div>
          <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="cr-t-sub-em">Friday birria gets canceled</span></span>
          <a className="cr-btn cr-btn--sm" href="/scooch/CancelAlert" data-go="CancelAlert" style={{background: "var(--fill-2)",color: "var(--label)",flex: "none"} as CSSProperties}>Cancel meal</a>
        </div>
      </div>
      <div>
        <div className="cr-list__head">Also deleted</div>
        <div className="cr-list">
          <div className="cr-row-item cr-row-item--icon"><span className="cr-row-item__icon "><i className="ph ph-list-numbers " aria-hidden="true" /></span><span className="cr-grow">42 ranks</span></div>
          <div className="cr-row-item cr-row-item--icon"><span className="cr-row-item__icon "><i className="ph ph-bookmark-simple " aria-hidden="true" /></span><span className="cr-grow">3 lists</span></div>
          <div className="cr-row-item cr-row-item--icon">
            <span className="cr-row-item__icon "><i className="ph ph-images " aria-hidden="true" /></span>
            <span className="cr-grow">Posts, photos and replies</span>
          </div>
        </div>
      </div>
      <a className="cr-btn cr-btn--lg" href="/scooch/Account" data-go="Account" style={{background: "var(--fill-2)"} as CSSProperties}>Download data</a>
    </div>
    <div className="sc__bottom">
      <a className="cr-btn cr-btn--lg" href="/scooch/DeleteScheduled" data-go="DeleteScheduled" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Delete account</a>
      <a className="cr-btn cr-btn--lg cr-btn--plain" href="/scooch/Account" data-go="Account" style={{color: "var(--label)"} as CSSProperties}>Keep my account</a>
    </div>
  </div>),

  DeleteScheduled: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--settings pcz-b--DeleteScheduled" hidden />
    <div className="sc__scroll" style={{paddingTop: "200px",gap: "14px",alignItems: "center",textAlign: "center"} as CSSProperties}>
      <span className="sz-moment" aria-hidden="true"><i className="ph ph-clock" /></span>
      <span className="cr-t-title2" style={{maxWidth: "300px",textWrap: "balance"} as CSSProperties}>Your account is set to be deleted Jan 9</span>
      <span className="cr-t-sub" style={{maxWidth: "300px"} as CSSProperties}>After that, it can't be recovered.</span>
    </div>
    <div className="sc__bottom">
      <a className="cr-btn cr-press cr-btn--lg" href="/scooch/Welcome" data-go="Welcome" style={{background: "var(--fill-2)"} as CSSProperties}>Done</a>
      <a href="/scooch/PendingDeletion" data-go="PendingDeletion" style={{alignSelf: "center",fontSize: "15px",color: "var(--label)",textDecoration: "underline",padding: "12px 8px",minHeight: "44px"} as CSSProperties}>Sign back in</a>
    </div>
  </div>),

  EditProfile: (<div className="sc sc--stacked" data-theme="light">
    <i className="pcz pcz--settings pcz-b--EditProfile" hidden />
    {PartScStackDaniDani}
    <div className="sc__sheet sc__sheet--large"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        {PartCrSheetHeadEditProfile}
        <div className="cr-col" style={{alignItems: "center",gap: "6px"} as CSSProperties}>
          <span className="cr-avatar cr-avatar--lg cr-avatar--photo" aria-hidden="true" style={{width: "96px",height: "96px"} as CSSProperties}><img src="/scooch/a-dani.jpg" alt="" /></span>
          <button className="cr-btn cr-btn--plain" style={{color: "var(--label)",fontWeight: "600"} as CSSProperties}>Change photo</button>
        </div>
        <label className="cr-field"><span className="cr-field__label">Name</span><input className="cr-field__input" defaultValue="Dani Reyes" /></label>
        <label className="cr-field" style={{position: "relative"} as CSSProperties}>
          <a href="/scooch/EditProfileTaken" data-go="EditProfileTaken" aria-label="Edit username" style={{position: "absolute",inset: "0",zIndex: "2"} as CSSProperties} />
          <span className="cr-field__label">Username</span>
          <input className="cr-field__input" defaultValue="dani" />
          <span className="cr-field__msg">scooch.club/@dani</span>
        </label>
        <label className="cr-field"><span className="cr-field__label">Bio</span><input className="cr-field__input" defaultValue="birria evangelist. will travel for consomé" /></label>
        <label className="cr-field"><span className="cr-field__label">School</span><input className="cr-field__input" defaultValue="NYU" /></label>
      </div></div>
  </div>),

  EditProfileDiscard: (<div className="sc sc--stacked" data-theme="light">
    <i className="pcz pcz--settings pcz-b--EditProfileDiscard" hidden />
    {PartScStackDaniDani}
    <div className="sc__sheet sc__sheet--large"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        {PartCrSheetHeadEditProfile}
        <div className="cr-col" style={{alignItems: "center",gap: "6px"} as CSSProperties}>
          <span className="cr-avatar cr-avatar--lg cr-avatar--photo" aria-hidden="true" style={{width: "96px",height: "96px"} as CSSProperties}><img src="/scooch/a-dani.jpg" alt="" /></span>
          <button className="cr-btn cr-btn--plain" style={{color: "var(--label)",fontWeight: "600"} as CSSProperties}>Change photo</button>
        </div>
        <label className="cr-field"><span className="cr-field__label">Name</span><input className="cr-field__input" defaultValue="Dani Reyes" /></label>
        <label className="cr-field">
          <span className="cr-field__label">Username</span>
          <input className="cr-field__input" defaultValue="dani" />
          <span className="cr-field__msg">scooch.club/@dani</span>
        </label>
        <label className="cr-field"><span className="cr-field__label">Bio</span><input className="cr-field__input" defaultValue="birria evangelist. mulitas truther" /></label>
        <label className="cr-field"><span className="cr-field__label">School</span><input className="cr-field__input" defaultValue="NYU" /></label>
      </div></div>
    <div className="sc__dim" style={{zIndex: "32"} as CSSProperties} />
    <div role="dialog" aria-label="Discard changes?" style={{position: "absolute",left: "8px",right: "8px",bottom: "30px",zIndex: "33",display: "flex",flexDirection: "column",gap: "8px"} as CSSProperties}>
      <div className="cr-glass" style={{background: "var(--glass-fallback)",borderRadius: "24px",overflow: "hidden"} as CSSProperties}>
        <div className="cr-t-foot" style={{textAlign: "center",padding: "14px 18px"} as CSSProperties}>Discard changes?</div>
        <a href="/scooch/Profile" data-go="Profile" style={{display: "block",padding: "16px",textAlign: "center",fontSize: "17px",color: "var(--label)",borderTop: ".5px solid var(--separator)"} as CSSProperties}>Discard changes</a>
      </div>
      <a className="cr-glass" href="/scooch/EditProfile" data-go="EditProfile" style={{background: "var(--glass-fallback)",borderRadius: "24px",padding: "16px",textAlign: "center",fontSize: "17px",fontWeight: "600",color: "var(--label)"} as CSSProperties}>Keep editing</a>
    </div>
  </div>),

  EditProfileTaken: (<div className="sc sc--stacked" data-theme="light">
    <i className="pcz pcz--settings pcz-b--EditProfileTaken" hidden />
    {PartScStackDaniDani}
    <div className="sc__sheet sc__sheet--large"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/EditProfileDiscard" data-go="EditProfileDiscard" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Edit profile</span>
          <button className="cr-icon-btn cr-glass" aria-label="Done" disabled aria-disabled="true" style={{color: "var(--label-3)"} as CSSProperties}><i className="ph-bold ph-check " aria-hidden="true" /></button>
        </div>
        <div className="cr-col" style={{alignItems: "center",gap: "6px"} as CSSProperties}>
          <span className="cr-avatar cr-avatar--lg cr-avatar--photo" aria-hidden="true" style={{width: "96px",height: "96px"} as CSSProperties}><img src="/scooch/a-dani.jpg" alt="" /></span>
          <button className="cr-btn cr-btn--plain" style={{color: "var(--label)",fontWeight: "600"} as CSSProperties}>Change photo</button>
        </div>
        <label className="cr-field"><span className="cr-field__label">Name</span><input className="cr-field__input" defaultValue="Dani Reyes" /></label>
        <label className="cr-field">
          <span className="cr-field__label">Username</span>
          <input className="cr-field__input gc-field--error" defaultValue="birria" aria-invalid="true" />
          <span className="cr-field__msg cr-field__msg--error"><i className="ph-fill ph-warning-circle cr-ico--sm" aria-hidden="true" />{" @birria is taken"}</span>
          <div className="cr-chips gc-handles" aria-label="Available usernames">
            <button className="cr-chip cr-press gc-handle">@dani.birria</button>
            <button className="cr-chip cr-press gc-handle">@birriadani</button>
            <button className="cr-chip cr-press gc-handle">@dani_eats</button>
          </div>
        </label>
        <label className="cr-field"><span className="cr-field__label">Bio</span><input className="cr-field__input" defaultValue="birria evangelist. will travel for consomé" /></label>
        <label className="cr-field"><span className="cr-field__label">School</span><input className="cr-field__input" defaultValue="NYU" /></label>
      </div></div>
  </div>),

  Help: (<div className="sc" data-theme="light">
    <i className="pcz pcz--settings pcz-b--Help" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Settings" data-go="Settings" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">Help and feedback</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "20px"} as CSSProperties}>
      <div>
        <div className="cr-list__head">Common questions</div>
        <div className="cr-list">
          <a className="cr-row-item" href="/scooch/Help" data-go="Help"><span className="cr-grow">How do group picks work?</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/Help" data-go="Help"><span className="cr-grow">Why did a place get filtered out?</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/Help" data-go="Help"><span className="cr-grow">Guests without the app</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/Help" data-go="Help"><span className="cr-grow">Changing or canceling a meal</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/Help" data-go="Help"><span className="cr-grow">How ranking works</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
        </div>
      </div>
      <div>
        <div className="cr-list__head">Get in touch</div>
        <div className="cr-list">
          <a className="cr-row-item cr-row-item--icon" href="/scooch/Help" data-go="Help">
            <span className="cr-row-item__icon "><i className="ph ph-bug " aria-hidden="true" /></span>
            <span className="cr-grow">Report a problem</span>
            <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
          </a>
          <a className="cr-row-item cr-row-item--icon" href="/scooch/Help" data-go="Help">
            <span className="cr-row-item__icon "><i className="ph ph-lightbulb " aria-hidden="true" /></span>
            <span className="cr-grow">Suggest a feature</span>
            <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
          </a>
          <a className="cr-row-item cr-row-item--icon" href="/scooch/Help" data-go="Help">
            <span className="cr-row-item__icon "><i className="ph ph-envelope-simple " aria-hidden="true" /></span>
            <span className="cr-grow">Contact us</span>
            <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
          </a>
        </div>
      </div>
      <div>
        <div className="cr-list"><a className="cr-row-item cr-row-item--icon" href="/scooch/Legal" data-go="Legal">
            <span className="cr-row-item__icon "><i className="ph ph-shield-check " aria-hidden="true" /></span>
            <span className="cr-grow">Safety center</span>
            <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
          </a></div>
        <div className="cr-list__foot">Allergy emergency? Call 911.</div>
      </div>
    </div>
  </div>),

  HiddenWords: (<div className="sc" data-theme="light">
    <i className="pcz pcz--settings pcz-b--HiddenWords" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Privacy" data-go="Privacy" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">Hidden words</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "20px"} as CSSProperties}>
      <div><div className="cr-list"><div className="cr-row-item">
            <span className="cr-grow">Hide offensive replies</span>
            <button className="cr-switch" role="switch" aria-checked="true" aria-label="Hide offensive replies" />
          </div></div></div>
      <div className="cr-list"><a className="cr-row-item" href="/scooch/HiddenWords" data-go="HiddenWords">
          <span className="cr-grow">Hidden replies</span>
          <span className="cr-row-item__value">4</span>
          <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
        </a></div>
    </div>
  </div>),

  Legal: (<div className="sc" data-theme="light">
    <i className="pcz pcz--settings pcz-b--Legal" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Settings" data-go="Settings" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">Legal</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "20px"} as CSSProperties}>
      <div><div className="cr-list">
          <a className="cr-row-item" href="/scooch/Legal" data-go="Legal"><span className="cr-grow">Terms of service</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/Legal" data-go="Legal"><span className="cr-grow">Privacy policy</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/Legal" data-go="Legal"><span className="cr-grow">Allergy disclaimer</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/Legal" data-go="Legal"><span className="cr-grow">Community rules</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/PhotoCredits" data-go="PhotoCredits"><span className="cr-grow">Photo credits</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/Legal" data-go="Legal"><span className="cr-grow">Open-source licenses</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
        </div></div>
      <span className="cr-t-cap" style={{textAlign: "center"} as CSSProperties}>scooch is for 18+</span>
    </div>
  </div>),

  NotTonight: (<div className="sc" data-theme="light">
    <i className="pcz pcz--settings pcz-b--NotTonight" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Personalization" data-go="Personalization" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">Passed</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "20px"} as CSSProperties}>
      <div>
        <div className="cr-list__head">Passed</div>
        <div className="cr-list">
          <div className="cr-row-item" style={{gap: "12px"} as CSSProperties}>
            <div className="cr-photo " style={{width: "44px",height: "44px",aspectRatio: "1",borderRadius: "10px",flex: "none"} as CSSProperties}><img src="/scooch/r-thursday.jpg" alt="Korean fried chicken" /></div>
            <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="cr-ellipsis">Thursday Kitchen</span><span className="cr-t-foot cr-ellipsis">Too far</span></span>
            <button className="cr-btn cr-btn--sm" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Undo</button>
          </div>
          <div className="cr-row-item" style={{gap: "12px"} as CSSProperties}>
            <div className="cr-photo " style={{width: "44px",height: "44px",aspectRatio: "1",borderRadius: "10px",flex: "none"} as CSSProperties}><img src="/scooch/r-halal.jpg" alt="Chicken and rice platter from The Halal Guys" /></div>
            <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="cr-ellipsis">The Halal Guys</span><span className="cr-t-foot cr-ellipsis">Back Dec 20</span></span>
            <button className="cr-btn cr-btn--sm" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Undo</button>
          </div>
          <div className="cr-row-item" style={{gap: "12px"} as CSSProperties}>
            <div className="cr-photo " style={{width: "44px",height: "44px",aspectRatio: "1",borderRadius: "10px",flex: "none"} as CSSProperties}><img src="/scooch/r-diana.jpg" alt="Taqueria Diana storefront on 2nd Ave" /></div>
            <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="cr-ellipsis">Taqueria Diana</span><span className="cr-t-foot cr-ellipsis">Back Dec 24</span></span>
            <button className="cr-btn cr-btn--sm" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Undo</button>
          </div>
        </div>
      </div>
      <div id="left-out"><div>
          <div className="cr-list__head">Left out</div>
          <div className="cr-list"><div className="cr-row-item" style={{gap: "12px"} as CSSProperties}>
              <div className="cr-photo " style={{width: "44px",height: "44px",aspectRatio: "1",borderRadius: "10px",flex: "none"} as CSSProperties}><img src="/scooch/r-tompkins.jpg" alt="Tompkins Square Bagels counter" /></div>
              <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="cr-ellipsis">Tompkins Square Bagels</span><span className="cr-t-foot cr-ellipsis">Still on your list</span></span>
              <button className="cr-btn cr-btn--sm" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Undo</button>
            </div></div>
          <div className="cr-list__foot">Left out places don't shape your picks</div>
        </div></div>
    </div>
  </div>),

  NotifDenied: (<div className="sc" data-theme="light">
    <i className="pcz pcz--settings pcz-b--NotifDenied" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Settings" data-go="Settings" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">Notifications</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "20px"} as CSSProperties}>
      <div className="cr-card" style={{padding: "14px 16px",display: "flex",gap: "12px",alignItems: "flex-start"} as CSSProperties}>
        <i className="ph ph-bell-slash cr-ico" aria-hidden="true" style={{fontSize: "24px",color: "var(--label-2)"} as CSSProperties} />
        <span className="cr-col cr-grow" style={{gap: "6px",alignItems: "flex-start"} as CSSProperties}>
          <span className="cr-t-sub-em">Notifications are off</span>
          <button className="cr-btn cr-btn--sm" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Open Settings</button>
        </span>
      </div>
      <div className="nt-off" style={{opacity: ".45",pointerEvents: "none",display: "flex",flexDirection: "column",gap: "20px"} as CSSProperties}>
        {PartDivMealsMealUpdatesVote}
        {PartDivPeopleRepliesAnd}
        <div>
          <div className="cr-list"><a className="cr-row-item" href="/scooch/NotifSettings" data-go="NotifSettings">
              <span className="cr-grow">Quiet hours</span>
              <span className="cr-row-item__value">11 PM to 9 AM</span>
              <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
            </a></div>
          <div className="cr-list__foot nt-foot">Meals starting within the hour still come through</div>
        </div>
      </div>
    </div>
  </div>),

  NotifSettings: (<div className="sc" data-theme="light">
    <i className="pcz pcz--settings pcz-b--NotifSettings" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Settings" data-go="Settings" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">Notifications</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "20px"} as CSSProperties}>
      {PartDivMealsMealUpdatesVote}
      {PartDivPeopleRepliesAnd}
      <div>
        <div className="cr-list"><a className="cr-row-item" href="/scooch/NotifSettings" data-go="NotifSettings">
            <span className="cr-grow">Quiet hours</span>
            <span className="cr-row-item__value">11 PM to 9 AM</span>
            <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
          </a></div>
        <div className="cr-list__foot nt-foot">Meals starting within the hour still come through</div>
      </div>
    </div>
  </div>),

  PendingDeletion: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--settings pcz-b--PendingDeletion" hidden />
    <div className="sc__scroll" style={{paddingTop: "180px",gap: "14px",alignItems: "center",textAlign: "center"} as CSSProperties}>
      <span className="cr-avatar cr-avatar--lg cr-avatar--photo" aria-hidden="true" style={{width: "84px",height: "84px"} as CSSProperties}><img src="/scooch/a-dani.jpg" alt="" /></span>
      <span className="cr-t-title2">Welcome back, Dani</span>
      <span className="cr-t-sub" style={{maxWidth: "300px"} as CSSProperties}>Your account is set to be deleted Jan 9</span>
    </div>
    <div className="sc__bottom">
      <a className="cr-btn cr-press cr-btn--primary cr-btn--lg" href="/scooch/Main" data-go="Main">Keep my account</a>
      <a className="cr-btn cr-btn--lg" href="/scooch/DeleteScheduled" data-go="DeleteScheduled" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Continue deleting</a>
    </div>
  </div>),

  Personalization: (<div className="sc" data-theme="light">
    <i className="pcz pcz--settings pcz-b--Personalization" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Settings" data-go="Settings" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">Personalization</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "20px"} as CSSProperties}>
      <div>
        <div className="cr-list__head">Learns from</div>
        <div className="cr-list">
          <div className="cr-row-item"><span className="cr-grow">My activity</span><button className="cr-switch" role="switch" aria-checked="true" aria-label="My activity" /></div>
          <div className="cr-row-item"><span className="cr-grow">Friends' rankings</span><button className="cr-switch" role="switch" aria-checked="true" aria-label="Friends' rankings" /></div>
        </div>
      </div>
      <div>
        <div className="cr-list__head">Friends' picks</div>
        <div className="cr-list"><div className="cr-row-item">
            <span className="cr-col cr-grow"><span>Let my ranks shape friends' picks</span><span className="cr-t-foot">Friends may see “Dani ranked it #2”</span></span>
            <button className="cr-switch" role="switch" aria-checked="true" aria-label="Let my ranks shape friends' picks" />
          </div></div>
      </div>
      <div><div className="cr-list">
          <a className="cr-row-item" href="/scooch/NotTonight" data-go="NotTonight">
            <span className="cr-grow">Passed</span>
            <span className="cr-row-item__value">3</span>
            <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
          </a>
          <a className="cr-row-item" href="/scooch/NotTonight" data-go="NotTonight">
            <span className="cr-grow">Left out</span>
            <span className="cr-row-item__value">1</span>
            <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
          </a>
          <a className="cr-row-item" href="/scooch/OnbBudget" data-go="OnbBudget">
            <span className="cr-grow">Usual max</span>
            <span className="cr-row-item__value">Up to $25</span>
            <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
          </a>
          <a className="cr-row-item" href="/scooch/Taste" data-go="Taste"><span className="cr-grow">Your taste</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
        </div></div>
      <div><div className="cr-list"><a className="cr-row-item cr-row-item--danger" href="/scooch/TasteReset" data-go="TasteReset"><span className="cr-grow">Reset your taste</span></a></div></div>
    </div>
  </div>),

  Previews: (<div className="sc" data-theme="light" style={{height: "2240px"} as CSSProperties}>
    <i className="pcz pcz--settings pcz-b--Previews" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/About" data-go="About" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">Previews</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "20px"} as CSSProperties}>
      <a className="cr-row-item" href="/scooch/all" data-go="all">All screens</a>
      <div>
        <div className="cr-list__head">New account</div>
        <div className="cr-list">
          <a className="cr-row-item" href="/scooch/WelcomeInvite" data-go="WelcomeInvite"><span className="cr-grow">Invited by a friend</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/FeedEmpty" data-go="FeedEmpty"><span className="cr-grow">Feed, empty</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/MealsEmpty" data-go="MealsEmpty"><span className="cr-grow">Meals, empty</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/ListsEmpty" data-go="ListsEmpty"><span className="cr-grow">Lists, empty</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/TasteStart" data-go="TasteStart"><span className="cr-grow">Your taste, before ranks</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/LogFirst" data-go="LogFirst"><span className="cr-grow">First rank</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/OnbWidget" data-go="OnbWidget"><span className="cr-grow">Widget tip</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
        </div>
      </div>
      <div>
        <div className="cr-list__head">Someone else's view</div>
        <div className="cr-list">
          <a className="cr-row-item" href="/scooch/ActivityTaggedMatthew" data-go="ActivityTaggedMatthew"><span className="cr-grow">Matthew's Activity, tagged</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/StoryReplyMaya" data-go="StoryReplyMaya"><span className="cr-grow">Maya's Activity, story reply</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/RecapPostFriend" data-go="RecapPostFriend"><span className="cr-grow">Sihan sees the recap</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
        </div>
      </div>
      <div>
        <div className="cr-list__head">Gestures</div>
        <div className="cr-list">
          <a className="cr-row-item" href="/scooch/FeedGestures" data-go="FeedGestures"><span className="cr-grow">Feed, double tap</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/ListsSwipe" data-go="ListsSwipe"><span className="cr-grow">Want to try, swipe</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/RankEdit" data-go="RankEdit"><span className="cr-grow">Ranked, long press</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/RankSwipe" data-go="RankSwipe"><span className="cr-grow">Ranked, swipe</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/PicksContextMenu" data-go="PicksContextMenu"><span className="cr-grow">Picks, long press</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
        </div>
      </div>
      <div>
        <div className="cr-list__head">Edge states</div>
        <div className="cr-list">
          <a className="cr-row-item" href="/scooch/FeedError" data-go="FeedError"><span className="cr-grow">Feed, refresh failed</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/ActivityRecap" data-go="ActivityRecap"><span className="cr-grow">Activity, the day after the recap</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/SendFailed" data-go="SendFailed"><span className="cr-grow">Plan a meal, send failed</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/VoteRollback" data-go="VoteRollback"><span className="cr-grow">Vote, save failed</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/NotifDenied" data-go="NotifDenied"><span className="cr-grow">Notifications off in iOS</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/AlbumDropLimited" data-go="AlbumDropLimited"><span className="cr-grow">Photos, limited access</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/Deleted" data-go="Deleted"><span className="cr-grow">Guests, deleted accounts</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/ActivityReportOutcome" data-go="ActivityReportOutcome"><span className="cr-grow">Activity, report outcome</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/ReportReplyMaya" data-go="ReportReplyMaya"><span className="cr-grow">Report Maya's reply</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/PlanPlaceWarningMild" data-go="PlanPlaceWarningMild"><span className="cr-grow">Place warning, mild</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/VoteDuo" data-go="VoteDuo"><span className="cr-grow">Vote with two</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
        </div>
      </div>
      <div>
        <div className="cr-list__head">Notifications</div>
        <div className="cr-list">
          <a className="cr-row-item" href="/scooch/LockPush" data-go="LockPush"><span className="cr-grow">Lock Screen</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/LiveActivity" data-go="LiveActivity"><span className="cr-grow">Live Activity</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/DynamicIsland" data-go="DynamicIsland"><span className="cr-grow">Dynamic Island</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/BannerJoin" data-go="BannerJoin"><span className="cr-grow">In-app banner</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/Widgets" data-go="Widgets"><span className="cr-grow">Widgets</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/WidgetsXL" data-go="WidgetsXL"><span className="cr-grow">Widget, extra large</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
        </div>
      </div>
      <div>
        <div className="cr-list__head">Larger text</div>
        <div className="cr-list"><a className="cr-row-item" href="/scooch/MealDecided__xl" data-go="MealDecided__xl"><span className="cr-grow">Meal, decided</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a></div>
      </div>
      <div>
        <div className="cr-list__head">Dark mode</div>
        <div className="cr-list">
          <a className="cr-row-item" href="/scooch/Main__dark" data-go="Main__dark"><span className="cr-grow">Feed</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/Place__dark" data-go="Place__dark"><span className="cr-grow">Place</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/MealDecided__dark" data-go="MealDecided__dark"><span className="cr-grow">Meal, decided</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/WhoCrew__dark" data-go="WhoCrew__dark"><span className="cr-grow">Plan a meal</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/Profile__dark" data-go="Profile__dark"><span className="cr-grow">You</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
        </div>
      </div>
    </div>
  </div>),

  Privacy: (<div className="sc" data-theme="light">
    <i className="pcz pcz--settings pcz-b--Privacy" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Settings" data-go="Settings" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">Privacy and safety</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    {PartScScrollAudienceWhoCan}
  </div>),

  ProfileLists: (<div className="sc" data-theme="light">
    <i className="pcz pcz--settings pcz-b--ProfileLists" hidden />
    <div className="sc__scroll" style={{gap: "14px"} as CSSProperties}>
      {shared.PartScTopDani}
      <div className="cr-row" style={{gap: "16px",marginTop: "-6px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--lg cr-avatar--photo" aria-hidden="true" style={{width: "84px",height: "84px"} as CSSProperties}><img src="/scooch/a-dani.jpg" alt="" /></span>
        <span className="cr-col cr-grow" style={{gap: "3px"} as CSSProperties}>
          <span className="sco-title f2-pname">Dani Reyes</span>
          <span className="cr-t-sub-em">42 ranked</span>
          <span className="f2-follow"><span>84 following</span><span>91 followers</span></span>
        </span>
      </div>
      <span className="cr-t-sub" style={{color: "var(--label)",marginTop: "-4px"} as CSSProperties}>birria evangelist. will travel for consomé</span>
      <div className="cr-row">
        <a className="cr-btn cr-btn--sm cr-grow" href="/scooch/EditProfile" data-go="EditProfile">Edit profile</a>
        <a className="cr-btn cr-btn--sm cr-grow" href="/scooch/Taste" data-go="Taste">Your taste</a>
        <a className="cr-btn cr-btn--sm cr-grow" href="/scooch/Recap" data-go="Recap">Your table</a>
      </div>
      {shared.PartCrCardF2FriendProfile}
      <nav className="feed-tabs" aria-label="Profile">
        <a href="/scooch/Profile" data-go="Profile">Posts</a>
        <a href="/scooch/Lists" data-go="Lists">Ranked</a>
        <a href="/scooch/Lists" data-go="Lists">Want to try</a>
        <a aria-current="page" href="/scooch/ProfileLists" data-go="ProfileLists">Lists</a>
      </nav>
      <div className="cr-col" style={{gap: "10px",paddingBottom: "8px"} as CSSProperties}>
        <a className="cr-card f1-listcard" href="/scooch/ListCreated" data-go="ListCreated">
          <span className="f1-listcard__th"><span className="bn f5-plates " aria-hidden="true"><svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}><g>
                  <path className="bn-rim" d="M39.7 21.0 C39.7 21.7 39.7 22.4 39.7 23.1 C39.7 23.8 39.6 24.5 39.5 25.2 C39.4 25.9 39.2 26.6 39.0 27.3 C38.8 28.0 38.5 28.6 38.2 29.3 C37.9 29.9 37.6 30.6 37.2 31.2 C36.8 31.8 36.4 32.4 36.0 32.9 C35.5 33.5 35.0 34.0 34.5 34.5 C34.0 35.0 33.4 35.5 32.9 35.9 C32.3 36.3 31.7 36.7 31.1 37.1 C30.5 37.5 29.9 37.8 29.3 38.1 C28.6 38.5 28.0 38.7 27.3 39.0 C26.6 39.2 25.9 39.4 25.2 39.6 C24.6 39.8 23.8 39.9 23.1 40.0 C22.4 40.1 21.7 40.1 21.0 40.1 C20.3 40.1 19.6 40.1 18.9 40.0 C18.1 39.9 17.4 39.8 16.7 39.6 C16.1 39.5 15.4 39.2 14.7 39.0 C14.0 38.7 13.4 38.5 12.8 38.1 C12.1 37.8 11.5 37.4 10.9 37.1 C10.3 36.7 9.7 36.3 9.2 35.8 C8.6 35.4 8.1 34.9 7.6 34.4 C7.1 33.9 6.6 33.4 6.1 32.8 C5.7 32.3 5.3 31.7 4.9 31.1 C4.5 30.5 4.1 29.9 3.8 29.3 C3.5 28.6 3.2 28.0 3.0 27.3 C2.7 26.6 2.5 25.9 2.4 25.2 C2.2 24.6 2.1 23.8 2.1 23.1 C2.0 22.4 2.0 21.7 2.1 21.0 C2.1 20.3 2.2 19.6 2.3 18.9 C2.4 18.2 2.6 17.5 2.8 16.8 C2.9 16.2 3.2 15.5 3.4 14.8 C3.6 14.2 3.9 13.5 4.2 12.9 C4.5 12.3 4.8 11.7 5.2 11.1 C5.5 10.5 5.9 9.9 6.3 9.3 C6.7 8.7 7.2 8.2 7.7 7.7 C8.1 7.1 8.6 6.6 9.2 6.1 C9.7 5.7 10.2 5.2 10.8 4.8 C11.4 4.4 12.0 4.0 12.7 3.7 C13.3 3.4 14.0 3.1 14.6 2.8 C15.3 2.6 16.0 2.4 16.7 2.2 C17.4 2.1 18.1 2.0 18.8 1.9 C19.6 1.8 20.3 1.8 21.0 1.8 C21.7 1.8 22.4 1.8 23.2 1.9 C23.9 2.0 24.6 2.1 25.3 2.3 C26.0 2.4 26.7 2.6 27.4 2.8 C28.0 3.1 28.7 3.4 29.3 3.7 C30.0 4.0 30.6 4.3 31.2 4.7 C31.8 5.1 32.4 5.6 32.9 6.0 C33.5 6.5 34.0 7.0 34.5 7.5 C34.9 8.1 35.4 8.6 35.8 9.2 C36.2 9.8 36.6 10.4 36.9 11.0 C37.3 11.6 37.6 12.2 37.8 12.9 C38.1 13.5 38.4 14.2 38.6 14.9 C38.8 15.5 39.0 16.2 39.1 16.9 C39.3 17.5 39.4 18.2 39.5 18.9 C39.6 19.6 39.7 20.3 39.7 21.0 Z" strokeWidth="0.85" />
                  <clipPath id="bnc189"><path d="M37.1 21.0 C37.0 21.6 37.0 22.2 36.9 22.8 C36.9 23.4 36.7 24.0 36.6 24.6 C36.5 25.1 36.3 25.7 36.1 26.3 C35.8 26.8 35.6 27.4 35.3 27.9 C35.0 28.4 34.7 28.9 34.4 29.4 C34.0 29.9 33.7 30.4 33.3 30.8 C32.9 31.3 32.5 31.7 32.1 32.1 C31.7 32.5 31.2 32.9 30.8 33.3 C30.3 33.6 29.8 34.0 29.4 34.3 C28.9 34.6 28.4 34.9 27.8 35.2 C27.3 35.5 26.8 35.7 26.2 35.9 C25.7 36.2 25.1 36.4 24.5 36.5 C24.0 36.7 23.4 36.8 22.8 36.9 C22.2 37.0 21.6 37.0 21.0 37.1 C20.4 37.1 19.8 37.1 19.2 37.0 C18.6 36.9 18.0 36.8 17.4 36.7 C16.8 36.6 16.2 36.4 15.7 36.2 C15.1 36.0 14.6 35.8 14.0 35.5 C13.5 35.2 12.9 34.9 12.4 34.6 C11.9 34.3 11.4 33.9 11.0 33.6 C10.5 33.2 10.1 32.8 9.6 32.4 C9.2 31.9 8.8 31.5 8.4 31.0 C8.1 30.6 7.7 30.1 7.4 29.6 C7.1 29.0 6.8 28.5 6.5 28.0 C6.3 27.4 6.1 26.9 5.9 26.3 C5.7 25.7 5.5 25.1 5.4 24.6 C5.3 24.0 5.2 23.4 5.2 22.8 C5.1 22.2 5.1 21.6 5.1 21.0 C5.1 20.4 5.2 19.8 5.3 19.2 C5.3 18.6 5.4 18.1 5.6 17.5 C5.7 16.9 5.9 16.3 6.1 15.8 C6.3 15.2 6.5 14.7 6.7 14.1 C7.0 13.6 7.2 13.1 7.6 12.6 C7.9 12.0 8.2 11.5 8.5 11.1 C8.9 10.6 9.3 10.1 9.7 9.7 C10.1 9.3 10.6 8.9 11.0 8.5 C11.5 8.1 12.0 7.8 12.5 7.5 C13.0 7.2 13.5 6.9 14.1 6.6 C14.6 6.4 15.2 6.2 15.7 6.0 C16.3 5.8 16.9 5.6 17.5 5.5 C18.0 5.4 18.6 5.3 19.2 5.3 C19.8 5.2 20.4 5.2 21.0 5.2 C21.6 5.2 22.2 5.2 22.8 5.2 C23.4 5.3 24.0 5.4 24.5 5.5 C25.1 5.6 25.7 5.8 26.3 5.9 C26.8 6.1 27.4 6.3 27.9 6.6 C28.5 6.8 29.0 7.1 29.5 7.4 C30.1 7.7 30.6 8.0 31.0 8.4 C31.5 8.8 32.0 9.2 32.4 9.6 C32.8 10.0 33.2 10.5 33.6 11.0 C34.0 11.4 34.3 11.9 34.6 12.4 C34.9 12.9 35.2 13.5 35.5 14.0 C35.7 14.6 36.0 15.1 36.2 15.7 C36.4 16.3 36.5 16.8 36.7 17.4 C36.8 18.0 36.9 18.6 37.0 19.2 C37.0 19.8 37.1 20.4 37.1 21.0 Z" /></clipPath>
                  <image href="/scooch/r-birria-landia.jpg" x="2.0" y="2.0" width="38.0" height="38.0" preserveAspectRatio="xMidYMid slice" clipPath="url(#bnc189)" />
                </g></svg></span></span>
          <span className="cr-col cr-grow" style={{minWidth: "0",gap: "2px"} as CSSProperties}><span className="cr-t-headline cr-ellipsis">Late night</span><span className="cr-t-foot">1 place</span></span>
          <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
        </a>
        <a className="cr-card f1-listcard" href="/scooch/ListsWant" data-go="ListsWant">
          <span className="f1-listcard__th"><span className="bn f5-plates " aria-hidden="true"><svg viewBox="0 0 107 42" width="107" height="42" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
                <g>
                  {PartBnRim}
                  <clipPath id="bnc183">{PartPath}</clipPath>
                  <image href="/scooch/r-ayat.jpg" x="2.0" y="2.0" width="38.0" height="38.0" preserveAspectRatio="xMidYMid slice" clipPath="url(#bnc183)" />
                </g>
                <g>
                  {PartBnRim2}
                  <clipPath id="bnc184">{PartPath2}</clipPath>
                  <image href="/scooch/r-ramirez.jpg" x="34.7" y="2.0" width="38.0" height="38.0" preserveAspectRatio="xMidYMid slice" clipPath="url(#bnc184)" />
                </g>
                <g>
                  {PartBnRim3}
                  <clipPath id="bnc185">{PartPath3}</clipPath>
                  <image href="/scooch/r-dolar.jpg" x="67.4" y="2.0" width="38.0" height="38.0" preserveAspectRatio="xMidYMid slice" clipPath="url(#bnc185)" />
                </g>
              </svg></span></span>
          <span className="cr-col cr-grow" style={{minWidth: "0",gap: "2px"} as CSSProperties}>
            <span className="cr-t-headline cr-ellipsis">Want to try</span>
            <span className="cr-t-foot cr-row" style={{gap: "6px"} as CSSProperties}>12 places</span>
          </span>
          <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
        </a>
        <div className="cr-list__head" style={{padding: "6px 0 0"} as CSSProperties}>Saved</div>
        <a className="cr-card f1-listcard" href="/scooch/ListDetailSaved" data-go="ListDetailSaved">
          <span className="f1-listcard__th"><span className="bn f5-plates " aria-hidden="true"><svg viewBox="0 0 107 42" width="107" height="42" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
                <g>
                  {PartBnRim}
                  <clipPath id="bnc186">{PartPath}</clipPath>
                  <image href="/scooch/r-saigon.jpg" x="2.0" y="2.0" width="38.0" height="38.0" preserveAspectRatio="xMidYMid slice" clipPath="url(#bnc186)" />
                </g>
                <g>
                  {PartBnRim2}
                  <clipPath id="bnc187">{PartPath2}</clipPath>
                  <image href="/scooch/r-mamouns.jpg" x="34.7" y="2.0" width="38.0" height="38.0" preserveAspectRatio="xMidYMid slice" clipPath="url(#bnc187)" />
                </g>
                <g>
                  {PartBnRim3}
                  <clipPath id="bnc188">{PartPath3}</clipPath>
                  <image href="/scooch/r-joes.jpg" x="67.4" y="2.0" width="38.0" height="38.0" preserveAspectRatio="xMidYMid slice" clipPath="url(#bnc188)" />
                </g>
              </svg></span></span>
          <span className="cr-col cr-grow" style={{minWidth: "0",gap: "2px"} as CSSProperties}>
            <span className="cr-t-headline cr-ellipsis">Between classes</span>
            <span className="cr-t-foot cr-row" style={{gap: "6px"} as CSSProperties}><span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-sihan.jpg" alt="" /></span>Sihan, 8 places</span>
          </span>
          <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
        </a>
      </div>
    </div>
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote2}
  </div>),

  RemoveConfirm: (<div className="sc" data-theme="light">
    <i className="pcz pcz--settings pcz-b--RemoveConfirm" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Settings" data-go="Settings" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">Privacy and safety</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    {PartScScrollAudienceWhoCan}
    <div className="sc__dim" />
    <div role="dialog" aria-label="Remove follower" style={{position: "absolute",left: "8px",right: "8px",bottom: "30px",zIndex: "31",display: "flex",flexDirection: "column",gap: "8px"} as CSSProperties}>
      <div className="cr-glass" style={{background: "var(--glass-fallback)",borderRadius: "24px",overflow: "hidden"} as CSSProperties}>
        <div className="cr-t-foot" style={{textAlign: "center",padding: "14px 18px"} as CSSProperties}>Jonah won't be told.</div>
        <a href="/scooch/Privacy" data-go="Privacy" style={{display: "block",padding: "16px",textAlign: "center",fontSize: "17px",color: "var(--label)",borderTop: ".5px solid var(--separator)"} as CSSProperties}>Remove follower</a>
      </div>
      <a className="cr-glass" href="/scooch/Privacy" data-go="Privacy" style={{background: "var(--glass-fallback)",borderRadius: "24px",padding: "16px",textAlign: "center",fontSize: "17px",fontWeight: "600",color: "var(--label)"} as CSSProperties}>Cancel</a>
    </div>
  </div>),

  Report: (<div className="sc sc--plain f5-report" data-theme="light">
    <i className="pcz pcz--settings pcz-b--Report" hidden />
    {shared.PartCrNav2}
    {shared.PartScScrollMayaRanked}
    <div className="sc__bottom"><div className="cr-composer__field cr-glass" style={{background: "var(--glass-bg)"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.jpg" alt="" /></span>
        <span className="cr-grow">Reply to Maya</span>
        <span className="cr-composer__send" aria-hidden="true" style={{background: "var(--fill)",color: "var(--label-3)"} as CSSProperties}><i className="ph-bold ph-arrow-up cr-ico--sm" aria-hidden="true" /></span>
      </div></div>
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <button className="cr-icon-btn cr-glass cr-lens" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></button>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Report</span>
          <span style={{width: "44px"} as CSSProperties} />
        </div>
        <span className="cr-t-headline" style={{textAlign: "center"} as CSSProperties}>Why are you reporting Maya's post?</span>
        <span className="cr-t-foot qp-told">Maya won't know it was you.</span>
        <div className="cr-list" style={{background: "var(--surface-2)"} as CSSProperties}>
          <a className="cr-row-item" href="/scooch/ReportSentPost" data-go="ReportSentPost"><span className="cr-grow">Spam or a scam</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/ReportSentPost" data-go="ReportSentPost"><span className="cr-grow">Harassment or bullying</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/ReportSentPost" data-go="ReportSentPost"><span className="cr-grow">Nudity or violence</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/ReportSentPost" data-go="ReportSentPost"><span className="cr-grow">Wrong restaurant info</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/ReportSentPost" data-go="ReportSentPost"><span className="cr-grow">Something else</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
        </div>
        <div className="cr-row">
          <button className="cr-btn cr-grow" style={{background: "var(--fill-2)"} as CSSProperties}><i className="ph ph-speaker-slash cr-ico--sm" aria-hidden="true" />Mute Maya</button>
          <a className="cr-btn cr-grow" href="/scooch/BlockConfirmPost" data-go="BlockConfirmPost" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}><i className="ph ph-prohibit cr-ico--sm" aria-hidden="true" />Block Maya</a>
        </div>
      </div></div>
  </div>),

  ReportOutcome: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--settings pcz-b--ReportOutcome" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/ActivityReportOutcome" data-go="ActivityReportOutcome" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis" />
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "110px",gap: "16px"} as CSSProperties}>
      <span className="cr-t-title1">Krittika's photo was taken down</span>
      <span className="cr-t-sub">From the Friday birria album</span>
      <div className="cr-card" style={{padding: "10px",display: "flex",gap: "12px",alignItems: "center",background: "var(--surface-2)",boxShadow: "none"} as CSSProperties}>
        <div className="cr-photo " style={{width: "64px",height: "64px",aspectRatio: "1",borderRadius: "12px",flex: "none",filter: "blur(4px) grayscale(.6)"} as CSSProperties}><img src="/scooch/tacos-dark.jpg" alt="Removed photo" /></div>
        <span className="cr-col"><b style={{fontSize: "15px"} as CSSProperties}>Krittika</b><span className="cr-t-foot">Fri 8:41 PM</span></span>
      </div>
      <div className="cr-list">
        <div className="cr-row-item"><span className="cr-grow">You reported</span><span className="cr-row-item__value">I'm in this photo</span></div>
        <div className="cr-row-item"><span className="cr-grow">Outcome</span><span className="cr-row-item__value">Taken down</span></div>
      </div>
    </div>
    <div className="sc__bottom"><a className="cr-btn cr-press cr-btn--lg" href="/scooch/ActivityReportOutcome" data-go="ActivityReportOutcome" style={{background: "var(--fill-2)"} as CSSProperties}>Done</a></div>
  </div>),

  ReportOutcomeKept: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--settings pcz-b--ReportOutcomeKept" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/ActivityReportOutcome" data-go="ActivityReportOutcome" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis" />
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "110px",gap: "16px"} as CSSProperties}>
      <span className="cr-t-title1">Ren's reply stays up</span>
      <span className="cr-t-sub">It doesn't break the community rules.</span>
      <div className="cr-card" style={{padding: "14px",display: "flex",gap: "10px",background: "var(--surface-2)",boxShadow: "none"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-ren.jpg" alt="" /></span>
        <span className="cr-col">
          <b style={{fontSize: "15px"} as CSSProperties}>Ren</b>
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}>ok this consomé pic is unfair</span>
          <span className="cr-t-cap">On Maya's Birria-Landia post</span>
        </span>
      </div>
      <div className="cr-list">
        <div className="cr-row-item"><span className="cr-grow">Mute Ren</span><button className="cr-switch" role="switch" aria-checked="false" aria-label="Mute Ren" /></div>
        <a className="cr-row-item cr-row-item--danger" href="/scooch/BlockConfirmRen" data-go="BlockConfirmRen"><span className="cr-grow">Block Ren</span></a>
      </div>
    </div>
    <div className="sc__bottom">
      <a className="cr-btn cr-press cr-btn--lg" href="/scooch/ActivityReportOutcome" data-go="ActivityReportOutcome" style={{background: "var(--fill-2)"} as CSSProperties}>Done</a>
      <a className="cr-btn cr-btn--plain" href="/scooch/Help" data-go="Help">Read the community rules</a>
    </div>
  </div>),

  Settings: (<div className="sc" data-theme="light">
    <i className="pcz pcz--settings pcz-b--Settings" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Profile" data-go="Profile" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">Settings</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "20px"} as CSSProperties}>
      <a className="cr-list cr-row pc-hero-card" href="/scooch/EditProfile" data-go="EditProfile" style={{padding: "12px 16px",gap: "12px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true" style={{width: "52px",height: "52px"} as CSSProperties}><img src="/scooch/a-dani.jpg" alt="" /></span>
        <span className="cr-col cr-grow"><span className="cr-t-headline pc-serif"><Slot name="name">Dani Reyes</Slot></span><span className="cr-t-foot"><Slot name="handle">@dani</Slot></span></span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </a>
      {PartDivAllergiesAnd}
      {PartDivNotificationsPrivacyAnd}
      <div><div className="cr-list"><a className="cr-row-item cr-row-item--icon" href="/scooch/Accessibility" data-go="Accessibility">
            <span className="cr-row-item__icon "><i className="ph ph-person-arms-spread " aria-hidden="true" /></span>
            <span className="cr-grow">Accessibility</span>
            <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
          </a></div></div>
      <div><div className="cr-list">
          <a className="cr-row-item cr-row-item--icon" href="/scooch/Account" data-go="Account">
            <span className="cr-row-item__icon "><i className="ph ph-user-circle " aria-hidden="true" /></span>
            <span className="cr-grow">Account</span>
            <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
          </a>
          <a className="cr-row-item cr-row-item--icon" href="/scooch/Help" data-go="Help">
            <span className="cr-row-item__icon "><i className="ph ph-question " aria-hidden="true" /></span>
            <span className="cr-grow">Help and feedback</span>
            <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
          </a>
          <a className="cr-row-item cr-row-item--icon" href="/scooch/About" data-go="About">
            <span className="cr-row-item__icon "><i className="ph ph-info " aria-hidden="true" /></span>
            <span className="cr-grow">About</span>
            <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
          </a>
          <a className="cr-row-item cr-row-item--icon" href="/scooch/Legal" data-go="Legal">
            <span className="cr-row-item__icon "><i className="ph ph-file-text " aria-hidden="true" /></span>
            <span className="cr-grow">Legal</span>
            <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
          </a>
        </div></div>
      <div className="cr-list"><a className="cr-row-item cr-row-item--danger cr-row-item--center" href="/scooch/SignOutConfirm" data-go="SignOutConfirm">Sign out</a></div>
      <Slot name="settings" /><span className="pc-signoff">
        <svg className="sco-mark" viewBox="150 250 760 560" role="img" aria-label="scooch" style={{height: "16px",width: "auto",display: "block"} as CSSProperties}>{shared.PartPath4}{shared.PartPath5}</svg>
        <span className="cr-t-cap">scooch 1.0 (42)</span>
      </span>
    </div>
  </div>),

  ShareProfile: (<div className="sc sc--stacked" data-theme="light"><i className="pcz pcz--settings pcz-b--ShareProfile" hidden />{PartScStackDaniDani}{PartScSheetF2ShareProfile}</div>),

  ShareProfileCopied: (<div className="sc sc--stacked" data-theme="light">
    <i className="pcz pcz--settings pcz-b--ShareProfileCopied" hidden />
    {PartScStackDaniDani}
    {PartScSheetF2ShareProfile}
    <div className="cr-toast cr-glass" role="status" style={{position: "absolute",left: "16px",right: "16px",bottom: "40px",zIndex: "40",display: "flex",alignItems: "center",gap: "10px",padding: "12px 16px",borderRadius: "22px",height: "auto"} as CSSProperties}><i className="ph-fill ph-link cr-ico" aria-hidden="true" /><span className="cr-t-sub-em">Link copied</span></div>
  </div>),

  SignOutConfirm: (<div className="sc" data-theme="light">
    <i className="pcz pcz--settings pcz-b--SignOutConfirm" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Profile" data-go="Profile" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">Settings</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "20px"} as CSSProperties}>
      <a className="cr-list cr-row" href="/scooch/EditProfile" data-go="EditProfile" style={{padding: "12px 16px",gap: "12px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true" style={{width: "52px",height: "52px"} as CSSProperties}><img src="/scooch/a-dani.jpg" alt="" /></span>
        <span className="cr-col cr-grow"><span className="cr-t-headline">Dani Reyes</span><span className="cr-t-foot">@dani</span></span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </a>
      {PartDivAllergiesAnd}
      {PartDivNotificationsPrivacyAnd}
      <div><div className="cr-list"><a className="cr-row-item cr-row-item--icon" href="/scooch/Accessibility" data-go="Accessibility">
            <span className="cr-row-item__icon "><i className="ph ph-person-arms-spread " aria-hidden="true" /></span>
            <span className="cr-grow">Accessibility</span>
            <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
          </a></div></div>
      <div><div className="cr-list">
          <a className="cr-row-item cr-row-item--icon" href="/scooch/Account" data-go="Account">
            <span className="cr-row-item__icon "><i className="ph ph-user-circle " aria-hidden="true" /></span>
            <span className="cr-grow">Account</span>
            <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
          </a>
          <a className="cr-row-item cr-row-item--icon" href="/scooch/Help" data-go="Help">
            <span className="cr-row-item__icon "><i className="ph ph-question " aria-hidden="true" /></span>
            <span className="cr-grow">Help and feedback</span>
            <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
          </a>
          <a className="cr-row-item cr-row-item--icon" href="/scooch/Legal" data-go="Legal">
            <span className="cr-row-item__icon "><i className="ph ph-file-text " aria-hidden="true" /></span>
            <span className="cr-grow">Legal</span>
            <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
          </a>
        </div></div>
      <div className="cr-list"><a className="cr-row-item cr-row-item--danger cr-row-item--center" href="/scooch/Welcome" data-go="Welcome">Sign out</a></div>
      <span className="cr-t-cap" style={{textAlign: "center"} as CSSProperties}>scooch 1.0 (42)</span>
    </div>
    <div className="sc__dim" />
    <div role="dialog" aria-label="Sign out" style={{position: "absolute",left: "8px",right: "8px",bottom: "30px",zIndex: "31",display: "flex",flexDirection: "column",gap: "8px"} as CSSProperties}>
      <div className="cr-glass" style={{background: "var(--glass-fallback)",borderRadius: "24px",overflow: "hidden"} as CSSProperties}>
        <div className="cr-t-foot" style={{textAlign: "center",padding: "14px 18px"} as CSSProperties}><Slot name="logout">Sign out of @dani?</Slot></div>
        <a href="/scooch/Welcome" data-go="Welcome" style={{display: "block",padding: "16px",textAlign: "center",fontSize: "17px",color: "var(--label)",borderTop: ".5px solid var(--separator)"} as CSSProperties}>Sign out</a>
      </div>
      <a className="cr-glass" href="/scooch/Settings" data-go="Settings" style={{background: "var(--glass-fallback)",borderRadius: "24px",padding: "16px",textAlign: "center",fontSize: "17px",fontWeight: "600",color: "var(--label)"} as CSSProperties}>Cancel</a>
    </div>
  </div>),

  TasteReset: (<div className="sc" data-theme="light">
    <i className="pcz pcz--settings pcz-b--TasteReset" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Settings" data-go="Settings" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">Personalization</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "20px"} as CSSProperties}>
      <div>
        <div className="cr-list__head">Learns from</div>
        <div className="cr-list">
          <div className="cr-row-item"><span className="cr-grow">My activity</span><button className="cr-switch" role="switch" aria-checked="true" aria-label="My activity" /></div>
          <div className="cr-row-item"><span className="cr-grow">Friends' rankings</span><button className="cr-switch" role="switch" aria-checked="true" aria-label="Friends' rankings" /></div>
        </div>
      </div>
      <div>
        <div className="cr-list__head">Friends' picks</div>
        <div className="cr-list"><div className="cr-row-item">
            <span className="cr-col cr-grow"><span>Let my ranks shape friends' picks</span><span className="cr-t-foot">Friends may see “Dani ranked it #2”</span></span>
            <button className="cr-switch" role="switch" aria-checked="true" aria-label="Let my ranks shape friends' picks" />
          </div></div>
      </div>
      <div><div className="cr-list">
          <a className="cr-row-item" href="/scooch/NotTonight" data-go="NotTonight">
            <span className="cr-grow">Passed</span>
            <span className="cr-row-item__value">3</span>
            <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
          </a>
          <a className="cr-row-item" href="/scooch/NotTonight" data-go="NotTonight">
            <span className="cr-grow">Left out</span>
            <span className="cr-row-item__value">1</span>
            <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
          </a>
          <a className="cr-row-item" href="/scooch/Taste" data-go="Taste"><span className="cr-grow">Your taste</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
        </div></div>
      <div><div className="cr-list"><a className="cr-row-item cr-row-item--danger" href="/scooch/TasteReset" data-go="TasteReset"><span className="cr-grow">Reset your taste</span></a></div></div>
    </div>
    <div className="sc__dim" />
    <div className="sc__center"><div className="cr-alert cr-glass" role="alertdialog" style={{background: "var(--glass-fallback)"} as CSSProperties}>
        <div className="cr-alert__body"><span className="cr-t-headline">Reset your taste?</span><span className="cr-t-foot">Your list stays. Picks start fresh.</span></div>
        <div className="cr-alert__actions">
          <a className="cr-btn" href="/scooch/Personalization" data-go="Personalization" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Reset</a>
          <a className="cr-btn" href="/scooch/Personalization" data-go="Personalization" style={{background: "var(--fill-2)",color: "var(--label)",fontWeight: "600"} as CSSProperties}>Cancel</a>
        </div>
      </div></div>
  </div>),
};
