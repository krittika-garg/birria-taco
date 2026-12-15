# V2 · Planning a meal

A host starts with either a place or a group of friends. A guest needs the proposed time and place before joining, then needs a clear way to weigh in. Once the group picks a place, the useful actions change to getting there and remembering the date. The host still arranges any reservation separately.

## Evidence and limits

| Reference | Observation and interpretation |
|---|---|
| A · [Luma create](https://mobbin.com/flows/6ee14a90-2007-4007-9763-9f17f90cc315?tab=screens&utm_source=chatgpt&utm_medium=ai-assistant&utm_source_platform=mcp) | The same event appears as a compact row with artwork, host, title, time and location, then as a prominent square cover with grouped fields in the editor. One place choice keeps the address and search together. |
| B · [Luma management](https://mobbin.com/flows/3218a4cd-cccc-4364-90a8-dcef7d8a135d?tab=screens&utm_source=chatgpt&utm_medium=ai-assistant&utm_source_platform=mcp) and [registration](https://mobbin.com/flows/dc9085b2-fae1-48f7-a5be-ebafa1af2757?tab=screens&utm_source=chatgpt&utm_medium=ai-assistant&utm_source_platform=mcp) | Event identity persists as actions change. [Luma’s registration guidance](https://help.luma.com/p/event-registration-process) also connects confirmation with adding the date to a calendar. |
| C · [Partiful invitations](https://mobbin.com/flows/fa2023d7-38ef-4094-a6c6-dbe5518addf6?tab=screens&utm_source=chatgpt&utm_medium=ai-assistant&utm_source_platform=mcp) and [RSVP](https://mobbin.com/flows/92248b28-16b6-42b0-b240-8e9beccea570?tab=screens&utm_source=chatgpt&utm_medium=ai-assistant&utm_source_platform=mcp) | Choosing recipients, sending a link and responding are distinct actions. Scooch keeps a private reminder list. The host chooses recipients again in the system share sheet. |
| D · [Partiful polling](https://mobbin.com/flows/1cec9074-afa0-48e2-b169-2e3d2cc26926?tab=screens&utm_source=chatgpt&utm_medium=ai-assistant&utm_source_platform=mcp) | A host finalizes group input. [Partiful’s scheduling model](https://help.partiful.com/en-us/articles/15525423-using-find-a-time-to-poll-guests-on-date-and-time) asks about dates. Scooch votes on restaurants instead. |

The [CHI social event study](https://www.cs.cmu.edu/~jasonh/publications/chi2006-wip-whisper-submitted.pdf) distinguishes reaching consensus from coordinating arrival. [OutWithFriendz](https://researchers.mq.edu.au/en/publications/understanding-group-event-scheduling-via-the-outwithfriendz-mobil/) studied group suggestions and voting across more than 300 events. [Muchnik et al.](https://pubmed.ncbi.nlm.nih.gov/23929980/) found prior online ratings could bias later ratings. Applying this finding to guest ballots is a hypothesis. The host needs the tally to close the vote. Other guests see it after choosing. No Scooch interviews or behavioral outcomes were measured.

## Live control index

Routes below are relative to `/scooch/live`. [Groups](../../mobile/src/screens/Groups.tsx), [GroupPlan](../../mobile/src/screens/GroupPlan.tsx), [JoinGroup](../../mobile/src/screens/JoinGroup.tsx) and [GroupDetail](../../mobile/src/screens/GroupDetail.tsx) share [Groups.css](../../mobile/src/screens/Groups.css).

| Screen and source | Intent, placement and states | Basis |
|---|---|---|
| Meals · Groups · `/groups` | Header has one Plan a meal button. The first visit puts it below a dinner image and invitation prompt. Loading and retry leave creation available. Recent device plans remain usable on a failed read. | A |
| MealCard · GroupPlan | Tap an active row to open `/groups/:id`. Square art, initials, host, title, date and place share one target. A room without a local title shows known participants or Your table, a short group suffix and the voting deadline. On this device lists remaining snapshots with available directions and calendar actions. | A, B |
| Cover and Faces · GroupPlan | A matched development venue photo may replace the illustrated place setting. Five colorways persist through the link. Initials come from people in the returned membership or selected following list. Names remain available in text. | A, B |
| PlanMeal and Composer · GroupPlan | Feed and Meals open one modal. `/groups?plan=1` also accepts name, venue and saved references from a restaurant, rank result or visit. A prefilled name follows place edits until customized. The name is required. Shuffle changes only the artwork. No group write on open. | A |
| People and location · Composer | Disclosure rows collapse the cover for room. Who’s coming? shows following with full-row checkboxes and a selection count. Empty following still permits link sharing. Where allows free text or Lists in the same row. A saved selection retains its restaurant ID. Typing a different name drops stale IDs. Loading, empty and failed reads stay inline. | A, C |
| Date and submission · Composer | Spoken local date over a native date and time input. Default is the next 7 PM. Past times fail inline. The vote window is separate. A fixed Create meal footer enables with a name and time. Busy blocks a second write. Server failure preserves fields. Device storage failure surfaces in the room. | A |
| Dismissal · Composer | Close, Escape, backdrop, Back and downward header drag use the same guard. Keep editing preserves fields. Discard abandons them. A linked restaurant returns to its origin when opened from the app. Direct links without an origin stay in Meals. | A, [Apple sheets](https://developer.apple.com/design/human-interface-guidelines/sheets) |
| Invite · Groups | Host action next to Calendar in the open room. Prefer system share, fall back to copy and then a press-and-hold link. A cancelled share sends no success signal. Pending suggestions appear privately below the roster. | B, C |
| Invitation · JoinGroup · `/join/:token` | Cover, title, time, optional place, signed-in identity, Join meal and Not now. Login preserves the link. A malformed preview drops to a generic invitation. Join sends one request, then opens the room. An expired invite returns to Meals. Retry handles other failures. | B, C |
| Room · GroupDetail | Meals returns to the list. The countdown shows voting time left. A linked place opens `/venue/:venue`. Guest Calendar sits beside the title. The roster expands to joined names. Leave group drops the guest’s local snapshot after server success. Missing or expired groups offer a return and any saved plan. | A, B, C |
| Location and recovery · GroupDetail | Share my location requests GPS only after a tap. NeighborhoodPicker supports manual entry and denied permission. Status shows success or failure. Empty results can widen to 10 km. Vote from Lists and the pinned saved place can contribute a direct choice. An empty library links to Search. | D |
| Vote and close · GroupDetail | Info explains the vote, cuisine rationale and midpoint when supplied. Each restaurant is one replaceable choice with name, optional image, cuisine, average travel time, checkmark and eligible tally. Poll every 10 seconds while open. Host locks a leader or enters winner selection. A conflict can open tie selection. Back to voting cancels selection. | D |
| Decision and Arrival · GroupDetail and GroupPlan | Result replaces the ballot and announces the choice. Directions opens Apple Maps by name. Calendar downloads an ICS event when a date exists. Log this meal waits for any known scheduled start. I ate here opens `/post` with matching place context. Cancel returns to the decision. Neither the decision nor that confirmation publishes anything. | B, D |

## Motion and checks

Mobbin supplied static sequences. The transitions below are local choices. We inspected the running web app and sampled its animation frames. We did not measure native competitor timings.

- A 420 ms upward sheet keeps the previous surface visible. Header drag follows the pointer, releases past 86 CSS pixels and closes over 220 ms. Picker expansion shrinks the cover over 250 ms. Shuffling turns its icon over 350 ms and fades art in over 180 ms.
- Ballot rows and the winning cover settle over 400 ms with a 40 ms stagger on the first three rows. The decision scrolls back to the cover. Reduced motion skips these transforms, keeps dismissal functional and permits shared navigation fades.
- Run `npx vitest run src/screens/Groups.test.tsx src/screens/GroupDetail.test.tsx src/screens/JoinGroup.test.tsx` in mobile. Check the [browser journey](../../mobile/README.md#browser-journey) separately. Use two accounts to verify explicit joining and vote changes. Test native sharing, date entry, calendar import and map resolution on a physical phone before claiming iOS parity.

See the [backend handoff](../scooch-backend.md#what-stays-on-the-device) for access boundaries and missing services.
