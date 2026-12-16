# Scooch UI and backend handoff

## Which UI writes real data?

**`/scooch/live` opens the account app.** It shares Crumb’s session. Sign in with a username and password to return to the requested page, or to Feed by default. New accounts can start For you with an optional neighborhood, plan a meal, search for places or friends, or take the taste quiz. An invitation takes precedence over the quiz. Signing out affects both apps. SMS and Apple sign-in are unavailable.

[AppRoutes](../mobile/src/App.tsx) mounts five account tabs with [typed endpoints](../mobile/src/api/endpoints.ts). Old links still work. Under `/scooch/live`, `Main`, `FeedFollowing` and `following` open Feed. `Meals` and `Plan` open Meals without creating a group. `Lists`, `ListsWant`, `Search`, `Profile`, `Settings` and `FindFriends` open their account counterparts. See [aliases](../mobile/src/scooch/live/routes.ts).

**`/scooch/all` lists the design preview.** Its 373 states include fictional records. Direct links to other boards under `/scooch/live/<BoardID>` can still show examples. Only explicit [account bindings](../mobile/src/scooch/live/LiveBoard.tsx) on those boards access account data. Never send fixture IDs to account endpoints or replace a failed read with sample results.

| Account routes under `/scooch/live` | What works | Backend gaps |
|---|---|---|
| Feed · `/feed`, `/post` | Following reads up to 20 rankings. For you blends them in the browser with up to eight catalog picks from taste, rankings and the selected area. Prediction supplies a place name. Taste match loads on demand. Plan from a ranking or log a visit. The browser stores your own posts, private visits, comments, likes and bookmarks. | FEED, POST, VISIT, STORY, PICKS. No public posts, media service, shared reactions, shared replies, stories or server-side For you service. |
| Tonight · `/tonight` | Keep one idea on this device for 24 hours or review a question, restaurant and optional photo before sharing. Activity reopens a kept idea. | No public story, shared inbox, recipient tracking, automatic invitation or server retention. |
| Meals · `/groups`, `/join/:token`, `/groups/:id` | Create meal starts a two-hour group. The host shares the link. Guests explicitly join or leave. Members share a neighborhood or location, vote from suggestions or Lists and may change their choice. The host confirms the named winner. | PLAN, INV, RSVP, SLATE, BALLOT. No durable shared schedule, send receipts, guaranteed seats, booking, vetoes or waitlists. |
| Lists · `/list`, `/want`, `/saved/:saved`, `/rank` | Search Visited and Want to try, browse on a map, edit notes, mark visited, compare or tie, view rank and confirm removal. Removing a saved row also removes its rank. | LIB, VISIT, COLL, RANK. The server stores visited status and ranking. Repeat visits stay local. Collections and reranking need endpoints. |
| You · `/me`, `/friends`, `/settings`, `/me/taste`, `/wrapped` | Top ranks, saved count, followers and following, follow by username, unfollow, taste and diet edits, badges, Your year and confirmed sign-out on one or all devices. | PEOPLE, PRIV, TASTE, RECAP. Public profiles, privacy defaults and meal recaps remain open. |
| Search · `/search`, `/browse`, `/venue/:venue`, `/nearby` | Name or neighborhood lookup, list/map switch, save to Want to try, manual entry, [read-only menu](../places/README.md#optional-venue-menus), directions and nearby notes with undo. | SEARCH, LIB. Concurrent saves may duplicate. Menu ingestion, refresh, public photos and note history need services. |

### What stays on the device

- [Meal plans](../mobile/src/screens/GroupPlan.tsx) open from Feed or Meals, or via `/groups?plan=1&name=…&venue=…&saved=…` with optional restaurant references. Create meal and Create poll each open a real group. Local storage under `scooch.plans.v1.<username>` keeps up to 20 snapshots, including the title, time, intended guests, cover, pin and observed decision. Reopening Meals after voting closes still offers a calendar file and directions when details exist. A suggested restaurant appears in the calendar description until a decision supplies the location. Another browser may see only a group with participants and the voting deadline.
- [Time polls](../mobile/src/screens/GroupTimes.tsx) add two or three ISO instants to that snapshot. The last instant is the sorting key. While `times` exists none is an appointment. The host sends a forwardable `/join/update#meal=…` snapshot without a membership token. [Guests](../mobile/src/screens/GuestTimes.tsx) send availability manually, using a `/groups/:id#reply=~times&…` fragment. The host checks the sender and records it explicitly on the originating device. Fragments are editable and convey no authority. The seat target and named availability records stay with the host. Finalization clears the responses, advances the schedule and requires sharing and a fresh RSVP. Closing the poll does not extend the server’s two-hour group lifetime. Other devices cannot discover local edits, closure or cancellation without a new link.
- Availability values use UTC instants. A leading `?` marks Maybe so an older reader can reject an unknown option instead of counting it as Yes. Reject conflicting answers for the same slot. `replyBy` is optional, earlier than the first date and advisory. Confirming a time clears it. `solo` omits extra-seat requests and rejects incompatible guest reply links. Seat targets and host corrections stay local. `reservation` contains a private occasion and request, cleared with a changed booking. It is never sent to the restaurant. Neither availability nor a restaurant vote adds a confirmed seat.
- For a group without a meal snapshot, **Table name on this device** stores the label and group deadline under `scooch.tables.<username>` in local storage. It is omitted from invite links, ignored after group expiry and removed on successful leave when browser storage is available. The server has no synchronized rename or private table labels. Keep a personal label separate from a future shared title.
- [Guest replies](../mobile/src/screens/GroupLogistics.tsx) keep the account’s records for up to 20 groups under `scooch.replies.<username>`. A membership is not an RSVP. A message can include an optional note plus an untrusted `/groups/:id#reply=…` link with handle, answer, plus-one request and schedule version. The note stays out of the URL and storage. Only a host can import a matching member’s reply, with explicit confirmation. New links carry a random identifier and counter scoped to one guest, meal and browser. Reject older confirmed revisions from that source. Neither field verifies identity or orders replies from different devices. Manual changes, cleared replies and counts stay on this device. The host’s device marks earlier answers for reconfirmation after a schedule change. Guests need a newly shared invitation or an itinerary update. The server needs authoritative RSVP, approval and notification services.
- [Signed-out replies](../mobile/src/screens/GroupGuest.tsx) on a recent invitation use a different, unverified sender flow. The guest previews and transfers a message with a `/groups/:id#reply=~guest&…` link. The URL carries the choice, request, random meal reference, schedule and invitation versions, and a random source and counter for the open form. It excludes their name, message and join token. A host on the creating device checks the sender separately, supplies a name, and explicitly records the answer. The local record uses a separate key starting with `~`. A reopen can create a new guest source. Matching names need manual reconciliation. RSVP links are readable, replayable user input. Never use them to authenticate, grant membership, claim a seat or log a visit.
- Meet here skips the ballot on devices with that invitation’s details. It does not reserve a table or write a decision. Editing or sharing a cancellation does not change the group on the server. Expired links with a preview can save the original details locally. A winning saved ID can identify the branch only through an exact match in the account’s own list. The decision service should return a stable public venue ID.
- The share sheet or clipboard carries a bearer link. Its optional `#meal=` fragment contains readable, untrusted presentation data including title, time, artwork index, place name, public venue ID, decision mode, revisions, a random meal reference, host handle, group ID, optional restaurant street and an optional note selected in the share preview. It excludes intended guests, private saved IDs, device coordinates, ballots and vote counts. Treat the entire link as sensitive. Membership and the result come from the server. Invalid preview data falls back to a generic invitation. A signed-out visitor returns to the invitation after login. A guest list selection sends nothing.
- [Dinner logistics](../mobile/src/screens/GroupDinner.tsx) support a private booking note or walk-in choice and an external search. There is no live inventory, cancellation or venue contact service. A change of time or place clears the note and asks guests to confirm again. A moved destination supersedes the original ballot only on the devices that accepted the change. A plus-one request adds no confirmed seat. Only a host marking Count +1 adds it to the device estimate. It sends no approval, reserves no seat and does not change a previous booking note.
- `/join/update#meal=…` is an unverified itinerary or cancellation snapshot. It contains neither a join token nor a guest list. A random reference associates a saved copy with later messages. Sign in, compare and explicitly accept. An older revision cannot replace the saved plan. On a fresh device this creates only a local copy. A subsequent explicit join promotes a matching temporary ID to the actual group ID. A local alias keeps previous visits reachable. The client never merges distinct group IDs on the basis of a name, date or matching reference. Neither acceptance nor cancellation changes group membership, the server decision, a reservation, the recipient’s calendar or any other device. Links cannot be revoked. Production needs an authoritative host revision, delivery controls and server-side acknowledgements.
- [Comment threads](../mobile/src/scooch/live/discussion.ts) accept legacy strings and current local rows with stable id, text, optional parent, timestamp, edited and marked flags. Ranking drafts belong to the exact reaction snapshot. Visit drafts use a separate localStorage key per account and post, so typing never rewrites photos. Posted visit comments update in an IndexedDB read/write transaction. Clearing ranking activity also clears ranking drafts. Deleting a visit removes its draft. Device storage is unencrypted, persists across sign-out and can be lost. Keep private drafts local. Before a network release, require durable owner, public event, parent and version IDs, idempotent create, conditional edit/delete, paged retrieval, moderation, blocking and audience enforcement. Never automatically publish an existing local comment. The explicit share action exports only the selected text, with no recipient or delivery status.
- [Ranking activity](../mobile/src/scooch/live/feedStore.ts) snapshots the public ranking tuple (username, restaurantId, rankedAt), resolved place name, bucket, last action time and local reactions under `scooch:feed:<viewer>` in localStorage. Saved and Comments can outlive the latest 20 rankings. Removing all reactions and comments clears that snapshot. Data is unencrypted and browser storage can be lost. A bookmark preserves a recommendation, separate from saving a branch to Want to try. A restaurantId from someone else's ranking cannot identify the viewer’s saved restaurant. Share sends a venue link where known or a search URL with the name only.
- The service must issue durable event IDs, canonical branch links and viewer visibility. Enforce revocation on unfollow, blocking or deletion before making snapshots shared or syncing across devices. Add per-viewer bookmark and like mutations, paged retrieval and authorized comment create, edit, moderation and delete. Keep existing local comments private unless users explicitly choose to publish. A visit can carry the local meal reference and opted-in companion labels. Confirming attendance or inviting someone requires separate services and consent.
- [Meal recap](../mobile/src/scooch/live/Album.tsx) reads the signed-in user’s visit ID at `/album/:id`. The meal link finds an existing visit by `fromMeal`. Sharing a card hands the system a new JPEG of the visible date, restaurant and selected photos, never the account-private route. No album object is created on the server. A shared version needs unique meal and attendee visit keys, attendee visibility, contributor ownership, consent and revocation, deletion, abuse review and cover updates that cannot replace a concurrent edit or resurrect removed images. Do not migrate local photos automatically. Downloaded copies cannot be recalled.
- [Visit journal](../mobile/src/scooch/live/postStore.ts) uses IndexedDB `scooch-device-posts` keyed by username and post ID. `/post` accepts optional name, venue and saved IDs or `?edit=<id>`. Saved visits include date, caption, photos, companions, dishes, privacy choice and local comments. Editing, deleting and adding comments update this browser only. A private visit appears in Private visits. Other visits appear in your own feed. Both stay off followers’ feeds. One interrupted editor draft can survive Back in the same session. A ranking or group decision never creates a post.
- [Post composer](../mobile/src/scooch/live/PostComposer.tsx) reads saved visits, rankings, venue details, menu and Following. Free-text dishes and companions stay local. Companion labels never invite or notify anyone. Preview renders the entry without active links or private notes. The first of up to six ordered JPEGs is the cover. [Photo processing](../mobile/src/scooch/live/visitPhotos.ts) redraws the selected images without original metadata, limiting the longest edge to 1600 px or 960 px in compact mode. Cropping and monochrome changes are baked into the stored image. A photo caption and favorite flag follow each image through reorder, removal and undo.
- Before remote posting, require explicit opt-in, server-side ownership and audience checks, versioned edits, idempotent saves and deletion. Validate and re-encode media, associate each caption and favorite with a stable media ID, store order separately, and expire abandoned uploads. Exclude private notes from shared payloads and never upload device drafts or local history automatically.
- These stores persist across sign-out and depend on the browser profile and origin. Account scoping prevents normal cross-account reads in the UI. It provides no encryption or protection against local access. Clearing site data removes this history. Obtain consent and verify account ownership before migrating any local data to shared services.
- [MapLibre](../mobile/src/scooch/live/PlaceMap.tsx) uses OpenFreeMap tiles on demand. The public host sees the client IP and requested map area. Pins and user notes stay in the client. The list remains usable without WebGL, coordinates or tile service. Apple Maps directions leave the app. A restaurant name alone may resolve to another branch.

## V6 privacy and discovery

- **Account changes in another tab.** The browser client resets a stale identity to the app landing route when the stored username changes. Storage events, visibility, focus and page restoration all trigger a check. It suppresses stale requests and responses, including late token refreshes. This discards unsaved edits in the displaced tab. Same-account token rotation keeps the screen. Server authorization remains mandatory. No endpoint or token format changed.

- **Filtering the Feed.** A person can hide all rankings from an author via the overflow on a ranking or the followed person’s profile. `scooch.hidden.<username>` persists until reversed. It filters author rows in For you and Following before prediction and photo requests. A catalog suggestion can still feature the restaurant. It does not change what the server sends or what the author can see. The profile, previously saved activity and group membership remain available. In Settings → Privacy, use Show to reverse it or Manage following to unfollow through the existing API.
- **Clear ranking activity.** Settings → Privacy removes only the active account’s `scooch:feed:<username>` after confirmation. It checks for changed records first and tells other open tabs to refresh when browser storage events are delivered. Lists, visits, draft text and hidden rankings have independent lifetimes. Account-scoped storage is unencrypted. Real blocking must enforce visibility on the server across profiles, rankings, invitations and interactions. Reporting needs private evidence intake, an operator workflow and verifiable outcomes. No moderation, public deletion, report delivery or suspension is implied by local filtering.
- **Picks.** With a fresh account, skip the quiz, open Feed → Picks and choose a neighborhood under “Where should we look?”. Try a populated NYC area in the dev sandbox. A user who has ranked a favorite with a known branch can use it as the center. Use Options or Why this pick? → Skip today or Not for me. Undo inline or restore via Settings → Privacy → Manage Picks. Ranking exclusions there remove only a signal used for Picks. Read paths are GET `/restaurants`, `/rankings`, `/taste-profile`, `/neighborhoods` and `/venues` with up to 50 candidates. Area and distance narrow the results. Feedback in `scooch.picks.<username>` stays in this browser. There are no external recommendation writes or changes to taste data. Explicitly saving a restaurant still uses the existing library API. A future service needs consent, stable branch identifiers, ranking explanations, expiring skips and synchronized exclusion controls.
- **Manual itinerary.** A sign-in from `/join/update#meal=…` returns to review before acceptance. It never submits a group join. Anyone with a copy of a shared link can read the fragment. Treat links as untrusted and avoid including them in logs.

## V7 meal drafts and restaurant voting

- [Unsent meals](../mobile/src/screens/GroupDrafts.tsx) use one localStorage record per account and unfinished meal under `scooch.mealDrafts.<username>.<random-id>`. After the first change a draft includes the proposed time in local wall time, title, intended guests, note, image choice and restaurant identifiers. It survives sign-out on this browser. Discard removes it, and successful creation with a stored plan clears it. A concurrent change offers Save a copy. Never upload existing drafts without consent.
- [Explore restaurants](../mobile/src/scooch/live/GroupDiscover.tsx) opens from an active ballot at `/groups/:id/discover`. The private comparison view uses `?short=1`. Shortlisted venue IDs and one [vote receipt](../mobile/src/screens/GroupVote.tsx) use sessionStorage under `scooch.shortlist.<username>.<group>` and `scooch.voteRow.<username>.<group>`. They stay in this tab across reload. No guest list or itinerary travels in these links.
- **Voting.** The group ballot can send a catalog `venue_id` directly without changing Lists. Catalog votes join a matching saved place in `tally`, including when someone saves it later. Remaining catalog choices use `catalog_tally` and `my_vote_venue_id`. Check both that field and `my_vote` before undoing a switch.
- **Save & vote** in Explore restaurants can create a real Want to try entry before the separate vote request. The save survives a failed vote. The API groups votes by name and area and can return a representative different from the submitted ID. Undo resubmits the former choice. A first vote cannot be withdrawn. The UI checks the current tally before creating a save or undoing. Shared shortlists, atomic writes, authoritative street-level winners and a cross-device record of the exact choice need service work.

## V7 first use and retained data

Signup checks the existing 3–30 character handle syntax locally and treats POST `/register` as authoritative. A 409 keeps the pending destination. Switching auth modes clears the password. The first-use area selection lives in session memory and reuses the Feed discovery reads. It grants no location or contact access. Review privacy on the sign-out confirmation discloses local retention. Visit summaries open only on request through the owner-scoped browser store. No server account deletion, cross-device draft sync, recovery or SMS service is involved.

## V5 account boundaries

- Registration and login call the existing username/password APIs. Setup choices route to existing features. No new identity, recovery or SMS endpoint was added. A meal link preserves the fragment through auth without auto-joining. Referral links do not grant access or create relationships.
- Edit profile stores display name, bio and a centered 256 px JPEG thumbnail in local storage under `scooch.profile.<username>`. This browser keeps saved data through sign-out. Switching accounts reads a separate key. Browser storage is accessible to local device users and is cleared with site data. Clear both fields and remove the photo to erase the record. Failed writes keep the draft open. No image is uploaded. Friends still see the original handle. Share profile sends only this public handle and the friend link. A meal invitation can switch accounts using the existing single-device logout and a preserved return route. No credentials or local profile data are put in links. The future PEOPLE service needs stable IDs, audience controls, image validation, deletion and explicit permission before publishing any local data.


- Preferences use the existing independent diet and cuisine updates. Pending edits live only inside the signed-in tab shell. Switching tabs preserves them. Signing out, changing account or reloading drops them. Discard never writes. Do not persist allergy drafts in device storage.
- Your year uses the current user's existing recap. It counts added places including bookmarks. The top spot is a name. Only the development photo catalog resolves it to an image, and only for one exact saved match. Return a stable venue ID with the recap before connecting a production image service. Missing, ambiguous and failed images leave usable titles and counts.
- Exact username follows call existing APIs. Undo issues a new follow. The initials in user circles come from handles. Directory search, public profile photos, recap sharing, cross-device meal names and calendar synchronization still need services. GPS requires a secure context and permission. The HTTP phone preview supports saved-place notes and meal neighborhood selection without GPS.

## Local NYC demo

With Docker and the project's Python dependencies, run `python -m dev.seed --local`
from the root. In another terminal run `cd mobile && npm ci && npm run dev`.
Open `/scooch/live/login` and use **dani** with the printed password. Try
Lists → Semma → Menu highlights, Feed → Taste match, Meals →
choose the active group, and Search → Tacombi. The group expires after two hours.

Each run creates a disposable MongoDB 7 container on loopback and runs the menu
migration first. Stopping the API removes the sandbox. No URI input, deploy
hook, production client import or change to the standard catalog seed.
Run `python -m dev.e2e` after the [browser setup](../mobile/README.md#browser-journey)
to test a separate fresh database and deployment guards.

The [sample](../dev/menus.py) links 14 NYC inspection records across all five
boroughs to selected dishes. Selection draws on [NYT list coverage](https://secretnyc.co/new-york-times-top-nyc-restaurants-2025/),
[Michelin](https://guide.michelin.com/us/en/new-york-state/new-york/restaurant/thai-diner)
and the design. Prices are optional snapshots. Some sources cover a chain,
catering or delivery. Confirm directly before ordering.

Accounts, rankings, notes, follows and votes are fictional and created through
the existing Flask routes. The standard loaders handle geography and venues.
The demo writes menu snapshots and photo references directly. Backend work remaining
includes sourcing, validating and refreshing menus, dish matching and
personalized discovery.

### Development photos

[Photo references](../dev/photos.json) use the inspection ID and exact dish
name. Each pair holds the remote image URL and its source page. The seed
rejects missing or extra venues and dish names. Tap a dish photo for its
source. Restaurant menu photos can be shared across a chain's locations.
Remote images require internet access and may change or disappear.

Only the sandbox registers authenticated `GET /dev/photos`. Its saved ID map
covers the fictional accounts created at startup. Feed uses a menu photo
from the ranked venue as an illustration. The author did not upload it.
The Vite development client reads the map once per page load. The production
build strips the request and never imports the catalog. The standalone design
preview and For you examples keep their original art.

### Inline posts

Activity and existing `/feed?item=…` or `/feed?post=…` links put the matching
ranking or public device visit first in For you. A comment alert opens only
its own thread. Back returns to Activity. Hidden or unavailable items leave
the remaining feed usable. The selected dish travels with the restaurant,
share and planning actions. Photo position stays in memory for this session.

Development menu photos carry source width and height after the image and
credit URLs. The lead image sets a stable frame across each carousel.
A production feed needs authorized venue and media IDs, dimensions, credits
and dish names with each post. Do not use the seed lookup in production.

### Simulated Activity

In a fresh sandbox, open Activity in the Vite development client as `dani`.
Three recent events sit above five older ones. After 30 seconds a simulated
like arrives in this browser. Open a row to see its post or follower, then
return. Use a fresh browser context to replay without disturbing existing data.

Only this sandbox registers authenticated `GET /dev/activity`. Other accounts
get an empty response. [Portraits and credits](../dev/portraits/README.md)
belong to fictional diners. [Delivery times, comments and likes](../dev/activity.py)
are simulated. The posts, ranking IDs, venues and follow links come from the
disposable seed. Activity reads a snapshot, so later edits to rankings and
follows do not refresh it. Opened IDs and the arrival schedule stay in the
browser. Production still needs permission-checked events, profile media,
read state and delivery. There are no notification writes or outbound alerts.

### Comment notifications

Open Maya’s question about Semma as Dani. The alert carries an event ID,
the exact ranking tuple and a comment ID. Navigation carries the target ID,
never the body or portrait. Back returns to the originating row. Another
account receives no sample comments. Likes on other diners’ comments store
IDs in the same account and ranking record as local replies. No comment,
reaction or draft is sent to another diner. Clearing ranking activity removes
those local additions. Reloading the sandbox with a new ranking creates a
different thread.

Replace the development preview with authenticated comment and reaction
reads keyed by stable post and comment IDs. Check access on every deep
link, including after account changes. Return the target with its ancestors,
a cursor for surrounding replies, the authorized author profile, reaction
count and viewer state. Omit a deleted or blocked target and preserve any
draft. Require owner checks and version checks for edits and deletions.
Deduplicate retried sends and likes, then return the canonical row and count.
Only a successful server write should create an incoming alert.

## Next integration and review

See the [planning screen index](scooch-design/planning.md) and [feed and journal index](scooch-design/social.md) for UI behavior and verification.

Start with a public feed projection. Return stable event and post IDs, a permitted place name, author and media in one read. Exclude private notes. Implement authorized comment and reaction writes keyed by post ID and verify visibility with two accounts. Today [preview comments](../mobile/src/scooch/PreviewFeed.tsx) stay on the screen, reactions use the in-memory client and sharing may open the device share sheet. None publishes to the live feed.

The [board index](scooch-boards.csv) tracks original design intent and work IDs. The API proposals below omit the local `/api` prefix. Hide unsupported actions in production and test authorization, success, retry and cancellation before release.

### Interaction references

- [Luma event creation](https://mobbin.com/flows/6ee14a90-2007-4007-9763-9f17f90cc315?tab=screens&utm_source=chatgpt&utm_medium=ai-assistant&utm_source_platform=mcp) puts existing plans first and creation within reach. [Partiful invitations](https://mobbin.com/flows/4bf25b48-6147-4b82-860b-ccc2076bb634?tab=screens&utm_source=chatgpt&utm_medium=ai-assistant&utm_source_platform=mcp) keep Invite on the event. [Partiful polls](https://mobbin.com/flows/1cec9074-afa0-48e2-b169-2e3d2cc26926?tab=screens&utm_source=chatgpt&utm_medium=ai-assistant&utm_source_platform=mcp) separate guest input from the host’s final choice.
- Compare restaurant selection with [Beli](https://mobbin.com/flows/4122b78f-1550-4ec0-bf56-96b046cb9813?tab=screens&utm_source=chatgpt&utm_medium=ai-assistant&utm_source_platform=mcp) and [OpenTable](https://mobbin.com/flows/9f77a046-e8f2-4a42-a385-e94a99ea0fc1?tab=screens&utm_source=chatgpt&utm_medium=ai-assistant&utm_source_platform=mcp), and social interactions with [Instagram](https://mobbin.com/flows/04421fc7-b6a3-4509-8447-cb6cb91ead2e?tab=screens&utm_source=chatgpt&utm_medium=ai-assistant&utm_source_platform=mcp).
- Check [tab placement](https://mobbin.com/screens/a7322900-5308-4cdb-b639-48f9b01b53b2?utm_source=chatgpt&utm_medium=ai-assistant&utm_source_platform=mcp) and [Apple’s Liquid Glass guidance](https://developer.apple.com/videos/play/wwdc2025/219/) on a physical device. Browser screenshots alone cannot verify motion or native rendering.

## Preview without a server

The types live in [contracts.ts](../mobile/src/api/scooch/contracts.ts). Pass only the operations a component needs. Create a preview instance once per demo or test and discard it when the account changes. Keep it isolated from the account service. Never retry an account failure through the preview client.

~~~ts
import type { LibraryApi } from './api/scooch/contracts';
import { createPreview } from './api/scooch/preview';

const lists: Pick<LibraryApi, 'library' | 'save'> = createPreview();
await lists.save('v6');
const rows = await lists.library();

const cold = createPreview({ empty: true });
const delayed = createPreview({ latencyMs: 600 });
const offline = createPreview({ failures: { feed: 'offline' } });
const soldOut = createPreview({ full: true });
~~~

The preview starts with Dani, Maya and Ren. Try r3 for an unranked visit, r4 for Want to try, v6 for a new save and m1 for an invite. Re-read the returned plan version after each write. Data resets on reload. The preview uses one page, one comparison, fixed people and sample reasons. It does not model production ranking, recommendation quality, identity, permissions, delivery, real time or durable storage. A null image, price, walk time or match means unavailable. Never fabricate a percentage or show a broken image.

| Module | Implemented in memory |
|---|---|
| Library | library, save, logVisit, startRank, compare, unrank, collections, putCollection |
| Discovery | search, place, picks, pass, preferences, updatePreferences |
| Social | feed, react, profile, follow, inbox, markRead |
| Planning | plans, plan, rsvp, vote |

Eight typed operations reject with `ScoochError('unimplemented')` until supplied by a separate adapter or an explicit screen fixture. They are createPlan, publish, reply, upload, report, guestInvite, registerDevice and recap. Never show a sent, published or verified state on that error. Other features below are design requirements only. Add their narrow interfaces when a screen needs them.

## Design inventory

The preview covers 373 design states. The 23 rows marked Deferred in the index depend on phone enrollment, SMS challenges, phone change, SMS deletion verification or message delivery. No Twilio, OTP, SMS recovery or phone collection. The diagrams and descriptions in the index describe the original design. The current preview uses sample identities and link-only web flows. Keep password login for real users. Require a real verification method before exposing account deletion or guest claims to live traffic. IDENT, DEL, MSG and WEB below describe future work. Native widgets, notification surfaces and Apple sign-in remain illustrative. Supported browsers can open the system share sheet.

## Existing code to reuse

- **HTTP and auth.** Keep mobile/src/api/client.ts for tokens, refresh and failure handling. Keep wire conversions in the API layer, following endpoints.ts. Existing password login, registration, logout and logout-all remain available.
- **Places.** server/venues.py supports prefix, neighborhood and proximity search. server/restaurants.py supports owner CRUD, filters and nearby. The mobile wrappers cover list, create, detail, update and remove. Existing personal rows use the raw venue_id field. NewRestaurant takes venueId. PUT preserves venue_id, coordinates, notes, cuisine, city, name and rating explicitly. A stale full-row update can overwrite concurrent edits. A PUT without venue_id unlinks a row. DELETE also drops its ranking.
- **Personalization.** server/taste.py supports quiz, profile, overrides and restrictions. GET /users/{username}/similarity requires a followed user. GET /predicted-score?restaurant_id=… only scores a visible personal restaurant. Feed displays a qualitative taste match from getSimilarity separately from the 0–10 prediction. Existing badges, nearby notes and annual Wrapped stay usable. Notes are separate from post replies and Tonight.
- **Groups.** server/groups.py expires groups after two hours. meetup.py offers location, midpoint, recommendations and a cuisine pick. votes.py replaces one restaurant vote per person and stores a meal when the host decides. The live host sends exactly one of `restaurant_id` and `venue_id` to `/groups/{id}/decide` so a late vote cannot change the named winner. A decision with a venue ID supplies a branch for directions even when a guest has no local plan. A conflict refreshes the ballot. Preserve current links and historical decisions. Do not reinterpret a historical decision as a pending invitation.
- **Social.** follows.py covers follow, unfollow and lists of usernames. GET /feed in server/feed.py returns at most 20 followed ranking events with user and timestamp. getFeed reads these events. No public place projection, post content or pagination. Fetching another user's personal restaurant by ID is owner-restricted.

## Proposed work by feature

Each row describes an independently reviewable outcome and a check for the engineer implementing it. Split multi-operation rows into a read, a write and edge cases. The work item IDs match the index.

### Personal library and discovery

| ID | Change and suggested API | Acceptance check |
|---|---|---|
| LIB | Keep the existing /restaurants and /rankings join. Add an idempotent save by user and venue plus a status-only update. Preserve unlinked manual entries and notes. Audit duplicates before any unique index. | Two retries create one save. Converting to visited keeps the same restaurant ID. A filtered list can display ranks 1, 2 and 9. |
| VISIT | Add POST /visits and GET /me/visits. Link owner, personal row, optional venue and plan, timestamp with zone, dishes, companions, audience and media. A private log is independent of publishing. | Repeated visits share a rank. Retrying one request cannot double-log it. Discarded drafts do not publish. |
| RANK | Reuse /rank-sessions and /rank-sessions/{id}/answer. Require visited status server-side. Add rerank mode and DELETE /rankings/{restaurantId}. Preserve old rank until commit. Define how old comparisons are superseded. | Existing start rejects duplicates. A new rerank atomically replaces the entry. Stale versions fail, ties and expired sessions recover, unranking retains visits. |
| SEARCH | Extend /venues and /venues/{id} with price band, time-zone-aware hours, photo attribution, tags and location. Add bounded map search, permission-filtered friend ranks and GET /search for people and lists. Add a reviewed venue submission path for missing places. | Denied GPS permits neighborhood search. Unknown hours stay unknown. Distinguish estimates from walk directions. Hide inaccessible results and their counts. |
| COLL | Add /collections with owner, title, note, visibility, ordered venue IDs and separate bookmarks. Allow owner edits and membership changes. | An unfollow or visibility change removes access even through an old saved link. |
| TASTE | Extend /taste-profile for budget, starting cuisines, recent and negative signals, summaries, exclusions and reset. Keep explicit diet and allergy settings separate from inferred taste. | Excluding a place changes future suggestions without changing its rank. A reset preserves safety settings. |
| PICKS | Add GET /me/picks and PUT or DELETE /me/passes/{venueId}. Generate catalog candidates, exclude saved and passed venues, rank by allowed taste signals, include a reason and optional calibrated match. Record reason and expiry for a pass. | Cold start returns explainable candidates or a rank-first prompt. Opted-out friends never appear in reasons. Undo restores eligibility. Do not relabel a 0–10 score as a probability. |

### Feed, people and safety

| ID | Change and suggested API | Acceptance check |
|---|---|---|
| PEOPLE | Add GET /profiles/{id}, PATCH /me/profile, handle availability, avatar, bio, counts, visible ranks, shared meals, crews and lookup. Map current usernames to stable IDs before renames. Contact matching needs explicit opt-in and revocation. | Rename keeps follow and invite edges. Strangers receive only visible fields. Denying contacts still permits manual search. |
| PRIV | Add GET and PATCH /me/privacy for post and list defaults, invitation permissions, replies, recap consent and independent inbound and outbound recommendation switches. Centralize visibility checks. | Changing consent invalidates cached feeds, direct reads, search, group reasons and recaps. |
| FEED | Keep the existing /feed following read. Add GET /v2/feed?tab=following or forYou with opaque cursor, stable event IDs, public author, venue, rank at event, denominator, tags, caption, media, reaction and reply state. Following is chronological. For you ranks eligible friends and second-degree posts within audience limits. | No personal notes, hidden posts or duplicate events across pages. Empty following has a real empty state. A deleted post disappears on refresh. |
| INBOX | Add GET /activity, read markers and server-derived pending actions with typed targets. Return chronological event rows and leave active table summaries in Meals. | Reading an invite does not RSVP. Acting clears the task on both devices. Muting pushes leaves pending tasks visible. |
| SAFE | Add blocks, mutes, follower removal, default hidden-word filtering, confidential reports by target, moderator decisions, takedowns, suspensions and status notices. Enforce role checks and audit access. | Reporters stay anonymous to the subject. Blocked users cannot interact through stale links. Resolve host blocking and guest removal together. |
| POST | Add /posts, desired-state reactions, reply threads, caption edits, audience changes, tag removal and deletion. Link visit or recap and emit inbox events after commit. | Repeated reaction does not double count. Removing a tag updates the post and related visibility. Only authorized users may edit or delete. |
| STORY | Add opt-in friends-only /tonight posts, replies, deletion and server-side expiry after 24 hours. Never infer attendance from location. | Expired items cannot be fetched directly even before physical cleanup. |
| MEDIA | Add upload authorization, completion, image validation, metadata stripping, thumbnails, source credits and access-controlled meal albums with removal. Clean abandoned uploads. | Nonmembers cannot fetch private media. Removed photos stop appearing in posts and recaps. |
| RECAP | Extend annual Wrapped with period and meal summaries, attendance aggregates, opted-in friend names, generated cards, pins, share and audience controls. | Friends who opt out contribute only anonymous counts. Recheck visibility when sharing. |

### Meals and guest voting

| ID | Change and suggested API | Acceptance check |
|---|---|---|
| PLAN | Add /plans before decision with durable ID, host, title, time zone, schedule or up to three poll options, location, limits, phase, revision and deadlines. Support host transfer, cancellation, reschedule, mute, repeat and past meals. Model booking as external handoff. | Poll counts stay hidden until close. A schedule survives group expiry. Relevant edits invalidate stale choices and notify affected guests once. |
| WHEN | Attach UTC instants, organizer zone and stable option IDs to a plan revision. Accept explicit none or a set of slots per authenticated member or scoped guest. Deduplicate responses and close the poll atomically on the chosen option. | Stale or closed ballots cannot change results. Choice survives group expiry. Only the host sees individual availability. Guests can respond again after a change. A time choice neither books nor confirms attendance. |
| INV | Add plan invitations, revocable links, safe previews, send receipts, retry and host-only rate-limited nudges. Use a local unsent draft for 24 hours if enabled. | A retry does not send twice. An invalidated invite exposes no roster. No invite without a time or poll. |
| RSVP | Add versioned PUT /plans/{id}/rsvp, note, plus-one approval, join requests, waitlist offers, expiry, guest removal and late ETA. Reserve capacity atomically. | Two concurrent accepts for the final seat cannot both win. Leaving retracts votes. Replay returns the confirmed state. Animate only after the first successful yes. |
| SLATE | Extend group_pick.py and meetup.py to produce versioned venue options, explanations, travel estimates, budget, time constraints and wildcard. Recheck when attendees change. Avoid exposing individual restrictions. | Diverse cuisines unless a cuisine was specified. Unknown ingredient information is never a safety guarantee. Explain no-match and manual fallback. |
| BALLOT | Add versioned PUT /plans/{id}/votes/{venueId} with approve, veto or clear, and a host close/decision operation. One veto per voter including host. Two vetoes remove an option. Support undo, late changes, duo and all-out cases. | Reject stale slate writes. Recompute after a departure. Ties use group score then host choice. All out permits host hand-pick. Closing twice creates one decision. |

### Identity, delivery and platform

| ID | Change and suggested API | Acceptance check |
|---|---|---|
| IDENT | Keep password auth. Add verification challenges, resend limits, Apple sign-in, account linking, age gate, phone change, recovery and resumable onboarding. | Expired and reused codes fail. Existing account data survives linking. Do not silently merge by display name. |
| WEB | Add minimal public invitation preview, scoped guest sessions, 18+ attestation, guest preferences, RSVP, voting, guest erasure and verified claim. | Expired, full, cancelled and already-decided links have distinct safe states. Claim twice retains one seat and one ballot. |
| MSG | Queue consented guest texts only for vote open, decision, cancellation and time/place change. Record delivery, STOP and retries. | Deduplicate by event and recipient. Check opt-out at send time. Use a fake provider in CI. |
| DEL | Add account export, fresh verification, scheduled deletion, cancellation on verified return and a purge job after 30 days. Cover uploads, guest records, tokens and derived data. | A cancelled request survives the scheduled purge. A completed purge invalidates old sessions and media links. Decide retention exceptions before rollout. |
| PUSH | Add device registration, notification preferences, quiet hours, per-meal mute, digests, time-sensitive reminders and deep links. Use a transactional event queue with deduplication. | No push to revoked devices. Cancel scheduled reminders after a change. Check access when opening a stale notification. |
| IOS | Supply small authorized widget snapshots and live-activity start/update/end events. Native app owns permissions, rendering, Dynamic Island and token lifecycle. | Cancellation ends the activity and hidden details stay off the lock screen. Web retains the in-app equivalent. |
| OPS | Extend /health with a separate public client policy for minimum version, optional updates and scheduled maintenance. | A transient policy failure does not force an update. Track rollout errors by client version. |
| UI | Local gestures, sheets, typography, accessibility, permission primers, photo edits, static help, system share and error rendering reuse parent operations. | No dedicated endpoint per variant. Verify keyboard navigation, reduced motion, offline retry and accessibility at increased text sizes. |

## Small changes and release checks

1. Pick one operation. Agree on an example success and failure before coding. Use the existing live flows as regression cases. Resolve stable identity and visibility before feed writes. Build plans before guests and votes. Add delivery only after committed events exist.
2. Add a focused failing behavior test. Replace one feature dependency at a time. The narrow TypeScript interfaces stay separate from Flask JSON. Keep user-provided text as text. Never render API responses as HTML.
3. Add server code in a feature namespace registered by server/endpoints.py. Derive the acting user from auth. Validate ownership and audience on reads and writes. Document models and errors in Flask-RESTX. Use opaque IDs, UTC timestamps, consistent cursor ordering and a version on mutable plans. Scope idempotency keys to actor and operation. Replay the original result and reject changed bodies with the same key.
4. Keep migration additive. Backfill with a resumable job, compare counts and validate unique constraints before enforcing them. Retain old routes during rollout. Use 401 for authentication, 403 or concealed 404 for access, 409 for version or capacity, 410 for an expired link and 429 with retry delay. Refetch after conflicts. Restore optimistic UI on failure.
5. Run the mobile CI checks, make ci-fast and the [browser journey](../mobile/README.md#browser-journey). For a server implementation, add API tests with a second user, validate OpenAPI and run make ci against isolated MongoDB. Record latency, failures, retries and conflicts by operation without tokens, numbers, invite URLs, exact location or dietary details. Revert the adapter independently if errors rise.

Course references include [modularity and interfaces](https://www.thedevopscourse.com/devops/basics), [incremental development](https://www.thedevopscourse.com/devops/incr), [automated testing](https://www.thedevopscourse.com/devops/test) and [CI/CD](https://www.thedevopscourse.com/devops/cicd).

### V8 · Saving a recommendation

A post bookmark and a like are independent, account-scoped local records. Each may retain its own public venue, address and dish name. A post bookmark alone never writes a restaurant. The explicit account action checks the signed-in user's restaurants by venue ID and calls the existing restaurant creation API only for an absent, identified venue. Removing a local bookmark leaves the account restaurant and its list memberships alone. An ambiguous name opens search.

For multi-device recovery, provide a stable public event ID, verified branch and stable menu item identifier on the authorized event projection. A selected dish means the viewer chose it. It does not imply the ranking author ordered it. Archive writes need independent upserts/removals keyed by owner, event and action. Add idempotent account saves for a venue to avoid concurrent check-then-create races. Return availability when a place is removed, merged or no longer visible. The existing development-only catalog and transient planner state cannot provide this contract in production. No new endpoint, remote delivery, ingestion or messaging service was added.

### V8 · Shared dining guides

[Guide](../mobile/src/scooch/live/Guide.tsx) puts a public title and up to twelve venue IDs with optional dish names in the readable fragment of `/list?guide=1#guide=…`. The recipient signs in and the client resolves the current venues and menu entries. Keeping the guide saves a local copy. Saving an individual stop to the account is a separate action. Private list notes, ranks, profile fields and credentials stay out of this link.

Anyone with the link and app access can forward the snapshot. Changing or deleting the original list cannot invalidate a copy. For revocable guides, replace the snapshot with a server identifier, authorize each read, and define ownership, version and revocation behavior. The current API has no shared guide record.

### V9 · Resetting manual preferences

Taste & diet resets only the current account's manual cuisine choices via `PUT /taste-profile/overrides` with an empty overrides object. Undo replays the previous choices within the same editor session. Both operations recheck `GET /taste-profile` for changed overrides first. This comparison leaves a race between read and write. Atomic protection requires a server revision or conditional write. No quiz data, restrictions or rankings are removed. No device-local preference backup survives a reload.

### Device settings and profile in V9

The optional public handle shortcut uses `scooch.rememberHandle` in browser storage. Forget username removes it. Continuing requires a password. This feature never stores a password or grants account access. The joined month uses `scooch.joined.<handle>` from successful registration in this browser. Other devices and older accounts need authoritative creation timestamps from a future profile read. Website, image, bio, and display name stay in this browser. Share profile includes the handle only.

`scooch.display.<handle>` stores contrast, motion, hidden counts and smaller photo settings. Hardware and system permissions remain browser controlled. No new endpoint, identity recovery, SMS, or second factor is available. A future account service would need authenticated profile updates, field visibility and reconciled device settings before advertising cross-device sync.

### Additional V9 handoffs

- Time polls exchange availability via explicit links. A host reviews and records an answer. The app cannot authenticate a reply author, synchronize responses automatically or send reminder notifications. Use signed invitation and response IDs with server-side revision checks before automating this.
- Activity is a chronological list of events on this browser. Active tables belong in Meals. A future notification inbox needs account access control, deduplication, read status, retention and a stable event target.
- Photo edits, favorite dishes on photos, private visit notes, post bookmark folders and comment reactions affect browser data. No remote audience, engagement totals or moderation service is implied. Add visibility rules and authenticated media handling before publishing any visit content.
