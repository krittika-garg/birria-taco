# Scooch live design index (V9)

Start with the task or search this page for the route, file, component or control. Routes are relative to `/scooch/live`. Source paths start at [mobile/src](../../mobile/src). The owner named in each row maintains the screen decisions. [Navigation](navigation.md) owns shared appearance, motion and interruption handling. The flow owner documents exceptions and what each action actually does.

## Version record

| Version | Review status | What can be reproduced |
| --- | --- | --- |
| V1 | **HOLD** after frame review | The reviewed frames showed a blank backdrop on post entry, the wrong background on meal creation, and competing text during a place transition. There is no distinct V1 Git snapshot. Earlier screenshots describe observations only. |
| V2 | **HOLD** after independent review | Commit `faae27e` is the reproducible checkpoint. The review found that a tab detour dropped the selected map, a shared destination changed the highlighted tab, and some confirmations closed abruptly. |
| V3 | **V2 regression checks passed** | Commit `18eb7cf`. The integrated review verified origin-aware selection, retained map choice, dismissal and draft recovery. Visual review still found uneven header baselines, a clipped focus outline, mismatched confirmation sheets and a loading message behind the visit editor. |
| V4 | **Integrated browser review passed** | Commit `95272cf`. The final correction delayed markers until the map style loaded. The browser review left physical phone behavior, assistive technology, production imagery and cross-device scheduling open. |
| V5 | **Independent review passed** | Follow a meal from a shared link through joining, planning, choosing a place and recording a visit. Check the exact return destination after opening an action from Activity, a post, a person or a group. The owner pages distinguish server state from device history and isolated tests. |
| V6 | **Independent review passed** | Start from a ranking or Picks, open a dinner, check a changed venue, record an attended visit and return to its album. Check the Privacy controls across tabs. Seeded service records, private device history and manual handoffs have different lifetimes. |
| V7 | **Independent review passed** | Choose a neighborhood or follow a ranking into a dish, write a local reply, plan a meal, shortlist privately and vote from a second account. Repeat with developer photos absent. The vote reaches the API. The browser blends For you, keeps Tonight and stores comments locally. |
| V8 | **Independent review passed** | Turn a private list into a guide, open the exact guide after sign-in and plan a meal. Reply as a guest and confirm an extra seat on the host device. Test a ranking save separately from saving the place in Lists. Browser tests intercepted link sharing. |
| V9 | **Browser review with documented gaps** | Open an Activity row and return, filter a list, review a time poll, edit photos and revisit a private entry, then update display preferences. Compare browser behavior on narrow and regular screens. Native camera, OS sharing, password recovery, second-factor authentication and cross-device synchronization of local data remain outside this verification. |

## Route and source inventory

| Task and route | Owner | Source and searchable components | Control families |
| --- | --- | --- | --- |
| Enter or resume an invite, `/login` | [Account](account.md) | `screens/Login.tsx` Login, `scooch/Welcome.tsx` Welcome | Welcome, sign-in alternatives, credentials, error and return destination |
| Route and protect account screens, `*` | [Navigation](navigation.md) | `App.tsx` App, AppRoutes, LoggedIn, Alias | Redirects, session boundary, fallback, basename |
| Navigate and return | [Navigation](navigation.md) | `scooch/live/Tabs.tsx` Tabs, `scooch/TabBar.tsx` TabBar, `scooch/live/useNavigationMotion.ts` useNavigationMotion, pullSheet, dismissPanel | Lens, tab links, safe area, scroll, focus, push, pull and dismissal. [Confirmation and header contract](navigation.md#v4-shared-interface) |
| Open old links, `/:page`, `/following`, `/FeedFollowing`, `/Plan` | [Navigation](navigation.md) | `scooch/live/LiveBoard.tsx` LiveBoard, `scooch/live/routes.ts`, `scooch/Slot.tsx` Bindings, Slot, LibrarySlot, `scooch/Scooch.tsx` Scooch, Layer, Catalogue | Alias resolution and explicit account slots. See board boundary below |
| Shared visual identity | [Navigation](navigation.md) | `scooch/Brand.tsx` PartSvg, PartPath6, PartG, PartScoWmScooch, `components/Cookie.tsx` Cookie, CookieDot | Wordmark, illustration, decorative state |
| Resolve data and media | [Navigation](navigation.md) | `scooch/live/Load.tsx` Load, `scooch/live/Photo.tsx` Photo, DemoPhoto | Pending, retry, missing image, development sources |
| Reopen a post or draft, `/activity` | [Navigation](navigation.md) | `scooch/live/Activity.tsx` Activity, Timeline, historyFor, `scooch/live/activityPortraits.ts` activityPortraits, `scooch/live/AccountHeading.tsx` Heading, `scooch/live/inbox.css` | Chronological visit and reaction rows, direct thread links, contextual Back, empty and partial failure |
| Find bookmarked posts and likes from You, `/feed?saved=1`, `/feed?liked=1` | [Account](account.md) | `scooch/live/Profile.tsx`, `scooch/live/Feed.tsx`, `scooch/live/routes.ts` feedArchive | Local bookmark count, Bookmarks, Likes, search and return |
| Open a legacy comment archive, `/feed?comments=1` | [Social](social.md) | `scooch/live/Comments.tsx` LiveComments, Comments, Sheet, `scooch/live/CommentLine.tsx` Conversation, CommentLine, `scooch/live/useCommentSheet.ts` useCommentSheet, `scooch/live/discussion.ts`, `scooch/live/comments.css` | Drafts, replies, edit, Mmm, copy, share preview, plan, delete and undo |
| Discover food on For you and Following, `/feed`, `/feed?following=1` | [Navigation](navigation.md#v7-discovery) | `scooch/live/FoodStream.tsx` FoodStream, Around, Suggestion, FoodTitle, Dishes, useFeedVenue, `scooch/live/discovery.ts` blend, discover, `scooch/live/foodStream.css` | Menu photography, source links, cuisine and neighborhood, account filters, direct planning, cross-screen restore |
| Suggest a place to eat, `/tonight` | [Navigation](navigation.md#v7-discovery) | `scooch/live/Tonight.tsx` Tonight, Choose, Composer, Kept, `scooch/live/tonightStore.ts` useTonight, `scooch/live/tonight.css`, `scooch/live/SharePlace.tsx`, `scooch/live/share.css`, `scooch/live/CopyText.tsx` CopyText, selectCopy | Check the address, keep one private idea, review recipients manually, resume through Activity, expire and delete |
| Read following activity, `/feed` | [Social](social.md) | `scooch/live/Feed.tsx` Feed, AccountFeed, Prediction, Ranking, `scooch/live/KeepPlace.tsx` KeepPlace, `scooch/live/BookmarkFolder.tsx` BookmarkFolder, `scooch/live/keepPlace.css`, `scooch/live/feedStore.ts`, `scooch/live/SharePlace.tsx` SharePlace, `scooch/ActivityPost.tsx` FeedHeader, ActivityPost | Header, plan and log entry, friend discovery, ranking, comments |
| Review personal visits on Feed and You | [Social](social.md) | `scooch/live/DevicePostCard.tsx` DevicePostCard, MyVisits, Visits, PostPhoto | Visit, media, repeat visit, edit, delete, device storage |
| Return to dinner, `/album/:id` | [Social](social.md) | `scooch/live/MealAlbumLink.tsx` MealAlbumLink, MealLink, `scooch/live/Album.tsx` Album, Recap, Viewer, PhotoSelection, `scooch/live/RecapCard.tsx` RecapCard, `scooch/live/visitPhotos.ts` | Local album, photo selection, cover, removal, 9:16 image preview, system share, plan again |
| Log or edit a visit, `/post` | [Social](social.md) | `scooch/live/PostComposer.tsx` PostComposer, Editor, `scooch/live/PhotoEditor.tsx` PhotoEditor, `scooch/live/VisitNote.tsx` VisitNote, `scooch/live/VisitPicker.tsx` VisitPicker, `scooch/live/postStore.ts` | Venue, date, companions, photo, caption, visibility, discard |
| Plan, invite or manage meals, `/groups`, `/groups?plan=1` | [Planning](planning.md) | `screens/Groups.tsx` Groups, Invite, StartGroup, `screens/GroupPlan.tsx` Calendar, Cover, Faces, TableHeading, MealCard, PlanMeal, Composer, Arrival, `screens/GroupSheet.tsx` GroupSheet, `screens/GroupDrafts.tsx` DraftRows, useDraft | Meal card, date/time, place, participants, invite, submit. Includes shared Feed entry |
| Find a time, `/groups/:id`, `/join/update#meal=…` | [Planning](planning.md) | `screens/GroupTimes.tsx` PollRoom, Review, readAvailability, `screens/GuestTimes.tsx` GuestTimes, PreviewTimes, TimeChoices, Availability | Propose dates, transfer replies, resolve conflicts and confirm one time |
| Explore with a meal, `/groups/:id/discover` | [Places](places.md) | `scooch/live/GroupDiscover.tsx` GroupDiscover, Discover, Explore, Restaurant, `screens/GroupVote.tsx` VenueVote, UndoVote, Shortlist | Menu gallery, branch comparison, private shortlist, filters, live ballot, switching votes and return |
| Respond and decide, `/groups/:id`, `/join/:token` | [Planning](planning.md) | `screens/GroupDetail.tsx` GroupDetail, MealRoom, Itinerary, `screens/JoinGroup.tsx` JoinGroup, MealAccount, `screens/GroupGuest.tsx` GuestReply, GuestReview, `screens/GuestTimes.tsx` GuestTimes, PreviewTimes, TimeChoices, Availability, `screens/GuestTimes.css`, `screens/GroupLogistics.tsx` HostChoices, EditGuest, GuestRow, ShareText, SavedReplies, Choices, Guestbook, ReviewReply | Room, invitation, votes, location, refresh and errors |
| Get a table, change or cancel dinner, `/join/update` | [Planning](planning.md) | `screens/GroupDinner.tsx` DinnerTools, DinnerHeading, SaveError, OtherBranches, ArrivalMessage, CancelMeal, SharePreview, ShareChange | Branch selection, external booking search, local note, manual updates and late arrival |
| Search or add, `/search`, `/browse` | [Places](places.md) | `scooch/live/Places.tsx` Search, RecentVenues, FriendsLiked, `scooch/live/catalog.ts` readCatalog, filterCatalog, catalogResults, `scooch/live/CatalogFilters.tsx`, `scooch/live/SearchPicker.tsx` SearchPicker, PlaceQuery, AccountSearch, Result, Thumbnail, ManualPlace, `screens/List.tsx` AddForm | Query, neighborhood, results, manual fallback |
| Pick a location across flows | [Places](places.md) | `components/VenuePicker.tsx` VenuePicker, PickedVenue, `location/NeighborhoodPicker.tsx` NeighborhoodPicker | Suggestions, selection, change place and location permission |
| Choose and refine, `/search?picks=1` | [Places](places.md) | `scooch/live/Picks.tsx` Picks, PickSettings, Explore, Results, PickCard, Why, `scooch/live/pickModel.ts`, `scooch/live/Branch.tsx` Branch | Evidence, distance, branch identity, hidden places and rank exclusions |
| Share restaurant choices, `/list?guide=1#guide=…` | [Places](places.md) | `scooch/live/Guide.tsx` SendGuide, Compose, DishChoice, Guide, Reading, Stop | Private curation, read-only guide, map, selective save and planning |
| Revisit saved places, `/list`, `/want` | [Places](places.md) | `scooch/live/Places.tsx` MyLists, Lists, ListFilters, Suggestions, SavedRow, `scooch/live/Collections.tsx` Collections, SaveSelection, ListEditor, Membership, Cover, `scooch/live/ListStarters.tsx` ListStarters, PasteList, Neighborhoods, `scooch/live/listStarters.css`, `scooch/Ranking.tsx` NumberBadge | Visited, Want to try, Custom, filters, membership, row, rank |
| Pan and select, `?map=1` on Lists or Search | [Places](places.md) | `scooch/live/Places.tsx` OpenMap, MapUnavailable, `scooch/live/PlaceMap.tsx` PlaceMap, Canvas, `scooch/live/mapViewport.ts` hasVisiblePin | Map, pins, card, offscreen recovery, return to list |
| Inspect and act, `/venue/:venue`, `/saved/:saved` | [Places](places.md) | `scooch/live/Places.tsx` Place, Details, LastOrder, `scooch/live/VenueMenu.tsx`, `scooch/live/ConfirmVisit.tsx`, `scooch/live/placeActions.ts` | Hero, back, overflow, menu, notes, save, log and plan |
| Rank a visit, `/rank` | [Places](places.md) | `screens/Rank.tsx` Rank, `scooch/live/RankSheet.tsx` RankSheet | Verdict, comparison, completion, next task |
| Manage feed privacy and review visits, `/privacy`, `/privacy?visits=1` | [Account](account.md#v6-privacy) | `scooch/live/Privacy.tsx` Privacy, RankingOptions, ProfileVisibility, HiddenNotice, `scooch/live/hiddenRankings.ts` useHiddenRankings, `scooch/live/feedStore.ts` useReactionReset, clearReactions | Hide and undo, recovery, managing follows and Picks, local ranking history removal |
| View profile and account, `/me`, `/friends`, `/settings`, `/settings?page=display`, `/settings?page=help`, `/settings?page=badges` | [Account](account.md) | `scooch/live/Profile.tsx` Profile, Row, Settings, DeviceSettings, Diet, `scooch/live/preferences.ts` usePreferences, preference, togglePreference, `scooch/live/AccountHeading.tsx` Heading, `scooch/live/EditProfile.tsx` EditProfile, Portrait, `scooch/live/People.tsx` People, Connections, Directory, PersonHeader, RecentPeople, AccountSearch, InviteFriend, Recent, RecentPlace, PeoplePicker, `screens/Me.tsx` Friends, `components/MeBadges.tsx` MeBadges | Identity, connections, preferences, account actions and sign-out |
| Set preferences, `/onboarding`, `/me/taste` | [Account](account.md) | `screens/Onboarding.tsx` Onboarding, FirstRun, Quiz, Result, `screens/TasteDiet.tsx` TasteDiet, `components/TasteEditor.tsx` TasteEditor, TasteDraft | Quiz, account-scoped draft, save and discard |
| Read or leave local notes, `/nearby` | [Account](account.md) | `screens/Nearby.tsx` Nearby, NearbyHeader, NotesHere, LeaveNote | Location, note, refresh, cooldown |
| Review the year, `/wrapped` | [Account](account.md) | `screens/Wrapped.tsx` Wrapped, YearStory | Story, progress and exit |

## Board boundary

[Board inventory](../scooch-boards.csv) and [screen registry](../../mobile/src/scooch/screens.json) index the design boards in `scooch/views`. The authenticated router can display legacy boards through LiveBoard. Only its explicit bindings use account data. Preview fixtures and the standalone catalogue are outside live coverage. Shared modules can also contain non-live exports, including List, Me, Stat, Verdict, RankedRows and RankPhoto. The live router omits BottomNav. See [backend handoff](../scooch-backend.md) for capability gaps.

## Coverage check

From the repository root run this read-only inventory after a route or component change. Investigate each reported name. Add a row or explain a preview-only exclusion, then inspect nested controls against the [shared family index](navigation.md) and the owner page. The check covers literal routes, live modules, named React functions and common literal controls. It cannot recognize dynamically generated controls, verify interaction quality or prove API support.

```sh
python3 - <<'PY'
from pathlib import Path
import re
src = Path('mobile/src')
docs = Path('docs/scooch-design')
index = (docs / 'README.md').read_text().split('## Coverage check')[0]
shared = (docs / 'navigation.md').read_text()
missing = set()
for page in set(re.findall(r'\]\(([a-z]+\.md)\)', index)):
    if not (docs / page).is_file():
        missing.add(page)
for route in re.findall(r'<Route path="([^"]+)"', (src / 'App.tsx').read_text()):
    if f'`{route}`' not in index:
        missing.add(route)
files = {src / name for name in re.findall(r'`([\w/]+\.tsx)`', index)}
files.update(p for p in (src / 'scooch/live').glob('*.tsx') if '.test.' not in p.name)
for path in files:
    name = str(path.relative_to(src))
    if name not in index or not path.exists():
        missing.add(name)
        continue
    code = path.read_text()
    for widget in re.findall(r'\bfunction ([A-Z]\w*)', code):
        if not re.search(r'\b' + widget + r'\b', index):
            missing.add(f'{name} {widget}')
    for control in re.findall(r'<(button|a|Link|details|dialog|summary|select|input|option|label|form|textarea|fieldset|progress|time)\b|(?:type|role)="([\w-]+)"', code):
        key = ''.join(control)
        if f'`{key}`' not in shared:
            missing.add(f'{name} {key}')
print(sorted(missing) or 'No unmatched entries')
PY
```

For each changed row run the owning suite and capture the user journey with a signed-in development account in Chrome and WebKit at 320 and 390 CSS pixels. Include the initiating state, a moving frame, settled state, interruption, return, and reduced motion. Record which cases actually ran.
