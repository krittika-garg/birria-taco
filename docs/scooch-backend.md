# Scooch UI and backend handoff

## Which UI writes real data?

**/scooch/live** uses the existing Crumb session and the same 373 React boards as the Claude preview. Standard Crumb URLs remain available. Signing out affects both. SMS is deferred. See [menu storage and lookup](../places/README.md#optional-venue-menus).

**/scooch/all** lists the standalone preview. To inspect a particular state with account bindings, open `/scooch/live/<BoardID>` after signing in. [Route aliases](../mobile/src/scooch/live/routes.ts) keep existing links working. A board ID describes a visual state. It does not guarantee a persistent backend operation.

[LiveBoard](../mobile/src/scooch/live/LiveBoard.tsx) binds specific regions of the shared JSX to real account components. Those components and the explicit utility routes in [AppRoutes](../mobile/src/App.tsx) use [typed endpoints](../mobile/src/api/endpoints.ts). Board actions use the in-memory preview client. Never pass example IDs to an account operation. API failures must surface an error and retry. A fixture is never the fallback for a failed account request.

| Live path under /scooch/live | Supported today | Next boundary |
|---|---|---|
| /login, /onboarding | Welcome, username/password registration and login, quiz, authenticated invite return | IDENT. No Apple, phone or guest auth. |
| /search, /browse, /AddPlace, /venue/:venue | Prefix or neighborhood, distance with existing permission, venue details, dated menu highlights, linked save, manual entry | SEARCH, LIB. The client detects a matching venue ID in the current list. Concurrent saves can still duplicate. |
| /list, /want, /ListsSearch, /saved/:saved, /rank | Ranked, Want to try and unranked rows, local name search, private notes, mark visited, rank, compare, tie, confirmed removal | VISIT, COLL, RANK. Visited is a status, not an event log. Delete removes the entire row and rank. |
| /following, /friends | Latest 20 followed rankings, on-demand place name and prediction, similarity, follow by username and unfollow | FEED, PEOPLE, POST, STORY, PICKS. No public post projection or For you ranking. |
| /groups, /join/:token, /groups/:id | Create, copy link, join, leave as guest, location or neighborhood, pick, suggestions, one changeable vote, host decision | PLAN, INV, RSVP, SLATE, BALLOT. Groups expire in two hours. No durable schedule, waitlist, veto or multi-approval. |
| /nearby | Location notes from followed people, create at current or saved place, undo most recent creation while open | A personal notes history needs a read endpoint. Location permission is required to discover nearby notes. |
| /me, /settings, /me/taste, /wrapped | Counts, ranks, friends, badges, cuisine overrides, diet and allergies, annual Wrapped, both logout options | PEOPLE, PRIV, TASTE, RECAP. No editable public profile, global privacy preferences or meal recaps. |

## Local NYC demo

With Docker and the project's Python dependencies, run `python -m dev.seed --local`
from the root. In another terminal run `cd mobile && npm ci && npm run dev`.
Open `/scooch/live/login` and use **dani** with the printed password. Try
Lists → Semma → Venue details, Following → See place & taste match, Meals →
Your group, and Search → Tacombi. The group expires after two hours.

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
personalized discovery. The For you board still uses design examples.

### Development photos

[Photo references](../dev/photos.json) use the inspection ID and exact dish
name. Each pair holds the remote image URL and its source page. The seed
rejects missing or extra venues and dish names. Tap a dish photo for its
source. Restaurant menu photos can be shared across a chain's locations.
Remote images require internet access and may change or disappear.

Only the sandbox registers authenticated `GET /dev/photos`. Its saved ID map
covers the fictional accounts created at startup. Following uses one menu
photo from the ranked venue as an illustration. It is not an uploaded post.
The Vite development client reads the map once per page load. The production
build strips the request and never imports the catalog. The standalone design
preview and For you examples keep their original art.

## Review the data boundaries

- **Feed** opens For you with sample posts, stories, photos, comments and reactions. Following loads real events. Find friends accepts a real username. Suggested people and contact invites are illustrative.
- **Search** starts with the exported examples. Typing a place name searches venues. Open a returned row to save or log it. The neighborhood browser and Nearby notes are below the examples. Manual entry saves a visited restaurant using city because the existing write contract lacks a street address.
- **Lists** shows the account library. Search by name across saved rows. Open a real row for notes, rank, comparison and removal. The illustrated Log a visit, filters, picks, collections, quick saves and map use sample records. A sample save never appears as an account save.
- **Meals** shows the design’s scheduled plans. Start a group below the examples or in New meal for a real two-hour group. Invitations, RSVP, approval and veto on the example plans are local. Real group links use the existing single-choice vote.
- **You** uses account identity and counts. The bio, photos, social activity and taste narrative are examples. Your taste → Starting point → Edit opens real preferences. Settings includes account badges, notes, annual Wrapped and sign-out.
- **Release check**. Account signup explains the presence of examples. Before general release, remove sample actions or bind real operations with visible success, retry and authorization tests. The quiz, notes, voting tools, password forms and Wrapped adapt existing components. Native inputs, available data and omitted SMS flows affect geometry. Visual checks at one mobile size do not establish identical rendering across devices or every animation frame.

**Start the next backend slice with the feed projection.** Return stable event IDs, public venue name and allowed media in one response. Keep private notes out. Then replace the illustrative photo in Feed.tsx with the authorized media and add a two-user visibility test. Continue with idempotent saves, visits and plans. The remaining rows below are proposals, not a list of endpoints to implement from scratch.

Use [the board index](scooch-boards.csv) to look up the primary work item and design intent. Stage means first UI milestone. A board can depend on later work, such as a meal reminder on Lists. Hide missing actions in production. All paths below are suggestions unless described as existing. Paths omit Vite's local /api prefix.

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

The preview covers 373 design states. The 23 rows marked Deferred in the index depend on phone enrollment, SMS challenges, phone change, SMS deletion verification or message delivery. No Twilio, OTP, SMS recovery or phone collection. The diagrams and descriptions in the index describe the original design. The current preview uses sample identities and link-only web flows. Keep password login for real users. Require a real verification method before exposing account deletion or guest claims to live traffic. IDENT, DEL, MSG and WEB below describe future work. Native widgets, notification surfaces, Apple sign-in and system handoffs are illustrative only.

## Existing code to reuse

- **HTTP and auth.** Keep mobile/src/api/client.ts for tokens, refresh and failure handling. Keep wire conversions in the API layer, following endpoints.ts. Existing password login, registration, logout and logout-all remain available.
- **Places.** server/venues.py supports prefix, neighborhood and proximity search. server/restaurants.py supports owner CRUD, filters and nearby. The mobile wrappers cover list, create, detail, update and remove. Existing personal rows use the raw venue_id field. NewRestaurant takes venueId. PUT preserves venue_id, coordinates, notes, cuisine, city, name and rating explicitly. A stale full-row update can overwrite concurrent edits. A PUT without venue_id unlinks a row. DELETE also drops its ranking.
- **Personalization.** server/taste.py supports quiz, profile, overrides and restrictions. GET /users/{username}/similarity requires a followed user. GET /predicted-score?restaurant_id=… only scores a visible personal restaurant. getSimilarity and getPrediction display the signed similarity and 0–10 score separately. Existing badges, nearby notes and annual Wrapped stay usable. Notes are separate from post replies and Tonight.
- **Groups.** server/groups.py expires groups after two hours. meetup.py offers location, midpoint, recommendations and a cuisine pick. votes.py replaces one restaurant vote per person and stores a meal when the host decides. Preserve current links and historical decisions. Do not reinterpret a historical decision as a pending invitation.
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
| INBOX | Add GET /activity, read markers and server-derived pending actions with typed targets. Group low-priority events and derive the next meal from actionable deadlines. | Reading an invite does not RSVP. Acting clears the task on both devices. Muting pushes leaves pending tasks visible. |
| SAFE | Add blocks, mutes, follower removal, default hidden-word filtering, confidential reports by target, moderator decisions, takedowns, suspensions and status notices. Enforce role checks and audit access. | Reporters stay anonymous to the subject. Blocked users cannot interact through stale links. Resolve host blocking and guest removal together. |
| POST | Add /posts, desired-state reactions, reply threads, caption edits, audience changes, tag removal and deletion. Link visit or recap and emit inbox events after commit. | Repeated reaction does not double count. Removing a tag updates the post and related visibility. Only authorized users may edit or delete. |
| STORY | Add opt-in friends-only /tonight posts, replies, deletion and server-side expiry after 24 hours. Never infer attendance from location. | Expired items cannot be fetched directly even before physical cleanup. |
| MEDIA | Add upload authorization, completion, image validation, metadata stripping, thumbnails, source credits and access-controlled meal albums with removal. Clean abandoned uploads. | Nonmembers cannot fetch private media. Removed photos stop appearing in posts and recaps. |
| RECAP | Extend annual Wrapped with period and meal summaries, attendance aggregates, opted-in friend names, generated cards, pins, share and audience controls. | Friends who opt out contribute only anonymous counts. Recheck visibility when sharing. |

### Meals and guest voting

| ID | Change and suggested API | Acceptance check |
|---|---|---|
| PLAN | Add /plans before decision with durable ID, host, title, time zone, schedule or up to three poll options, location, limits, phase, revision and deadlines. Support host transfer, cancellation, reschedule, mute, repeat and past meals. Model booking as external handoff. | Poll counts stay hidden until close. A schedule survives group expiry. Relevant edits invalidate stale choices and notify affected guests once. |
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
