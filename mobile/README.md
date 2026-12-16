# Crumb (mobile web app)

The frontend for birria-taco: a React + TypeScript app built with Vite. It runs in a
phone's browser and can be added to the home screen.

## Scooch with your account

Run the API and Vite as described below. Open `/scooch/live` or use **Open Scooch** on the login or Me page. This is the Claude design connected to the same account and data as Crumb. The five tabs share the preview layouts. Account controls write to the configured API. Sample interactions reset when the board session ends. The [handoff](../docs/scooch-backend.md) identifies the live subset and differences from the design preview.

### Browser journey

With Docker, Google Chrome and the Python dependencies from requirements.txt available, install Playwright and Pillow in a development environment. From the repo root, run the following with the default relative API URL.

~~~sh
python -m pip install playwright Pillow
(cd mobile && npm ci && VITE_API_URL=/api npm run build)
PYTHONPATH=. python mobile/e2e_scooch.py
~~~

The test compares Welcome and Lists geometry and four screenshot pairs against the standalone preview. Each RGB channel may differ by at most two levels for browser rounding. It checks the RSVP avatar animation and the absence of server writes from a sample vote. It starts a disposable MongoDB 7 container, seeds two venues, serves the production build and Flask on loopback, and drives mobile Chrome with two new accounts. It tests signup, quiz, saving, comparisons, reloads, note undo, voting, invites, following, a simulated 503 and retry, preferences, Wrapped, logout, sign-in and removal. It uses simulated coordinates and removes its container on exit. The normal mobile CI job runs Vitest without Docker.

## Scooch UI preview

Run `npm ci` and `npm run dev` in mobile. Open the printed URL with
`/scooch` appended. The development login page also has an **Explore Scooch**
link. No Flask, MongoDB or credentials are required for the preview. Normal
Crumb routes retain their existing authentication and data.

| Path under /scooch | What to try |
|---|---|
| /all | Filter all 373 screen states by name or section. Includes edge states caused by events outside the app. |
| /Main | Feed → Lists → Picks → bookmark Hamburger America → Want to try |
| /Lists | Search your lists → Mexican → clear the chip. Log a visit → verdict → choose a winner → Just save. |
| /Meals | Plan a meal → Friday birria crew → time → vote on places → review → simulated send |
| /MealInvite | I'm in → Seat saved → Your vote is open. Repeat with reduced motion enabled. |
| /MealVote | Approve, veto, tap again to undo. A second veto requires clearing the first. |
| /WebRSVP | Confirm age → Going → preferences → guest ballot. No phone prompt. |
| /Welcome | Continue with a sample identity or switch to the existing username login |
| /PhotoCredits | Attribution supplied with the design. The app uses the original JPEGs supplied in the export. |

### How to change it

- Start in `src/scooch/Scooch.tsx` for routing and `screens.json` for the mapping
  to feature modules. The screen names match the [design inventory](../docs/scooch-boards.csv).
  Each exported entry in `views/` is JSX. The markup and theme were converted from the design.
  Common pieces live in shared.tsx or at the top of the feature that reuses them.
  Edit the TSX directly. There is no runtime HTML loader or external design account.
- Use `data-go` and a matching href for a named destination. Prefer a typed handler for
  new behavior. controls.ts and actions.ts handle local controls and label-based
  fallbacks on the imported screens. motion.ts handles entrance and seat animations.
- The [backend handoff](../docs/scooch-backend.md) identifies proposed API changes
  and acceptance checks. `src/api/scooch` contains the typed contracts, sample
  records and failure scenarios. Inject one client per session. Never use a production
  account or real personal data in the preview.

### Boundaries

The main feed and lists are curated examples. Search, adding a pick, reactions,
comparison results, RSVP and sample ballots exercise in-memory operations.
Many links use the same example detail. Counts, filtered results and secondary
states are illustrative. A new invite, upload, reply, post, report, account change
or calendar action can display the corresponding design state without performing
the operation. Changes reset on reload. The iOS, lock-screen and notification
views are visual examples in a browser. No SMS, Apple account, device or delivery
provider is connected. Use the normal app for real data.

For review, run `npm test -- src/scooch src/api/scooch`. The inventory test renders
every state and checks destinations, image paths and SMS exclusions. Flow tests
exercise key paths. Use `make mobile` from the repo root for the full mobile gate.

## Run it

You need Node 22 or newer. Start the API first, from the repo root:

~~~
./local.sh
~~~

Then, in another terminal:

~~~
cd mobile
npm install
npm run dev
~~~

Open the URL Vite prints (http://localhost:5173). In dev, every request to `/api/...`
is forwarded to the Flask server on port 8000, so you don't need any extra setup.

### On your phone

The recommended way is a [cloudflared](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/)
quick tunnel. It needs no account, works on campus Wi-Fi that keeps devices from
reaching each other, and gives you an HTTPS address, which browsers require before
they share your location. With `./local.sh` running, start each of these in its own
terminal:

~~~
npm run dev:tunnel
cloudflared tunnel --url http://localhost:5173
~~~

Open the `https://….trycloudflare.com` address cloudflared prints on your phone.
**That address is public while the tunnel runs**: anyone who has it can reach your
dev server and, through `/api`, your local API. So use local data only, and stop
cloudflared (Ctrl+C) when you're done. Check that `mobile/.env.local` doesn't set
`VITE_API_URL`, or the app you open will use that deployed API instead of the local
one. `npm run dev` doesn't accept tunnel addresses.

Without a tunnel, open the "Network" URL Vite prints while your phone is on the same
Wi-Fi. Browsers only share your location with HTTPS pages (and localhost), so over
plain http on your phone, Nearby can't find you and Groups and Add a place fall back
to picking a neighborhood. The HTTPS dev server gets around that:

~~~
npm run dev:https
~~~

Open the `https://` "Network" URL it prints. The certificate is self-signed, so
your phone warns you the first time: accept it (on iPhone, tap "Show Details", then
"visit this website"; on Android, "Advanced", then "Proceed"). Then allow location
when the app asks. `npm run dev` stays plain http.

To point the app at a deployed API instead, set `VITE_API_URL`, for example in
`mobile/.env.local`:

~~~
VITE_API_URL=https://youruser.pythonanywhere.com
~~~

## Checks

These are the scripts the repo's mobile CI job runs:

~~~
npm run lint
npm run typecheck
npm test
~~~

`npm run build` makes the production bundle in `dist/`.

## Where each screen's data comes from

| Screen | Data |
|---|---|
| Log in / Sign up | Real: `/login`, `/register` |
| My list, Add a place | Real: `/restaurants`, `/rankings`, `/venues` |
| Onboarding quiz, Taste & diet | Real: `/taste-quiz`, `/taste-profile`, `/taste-profile/overrides` and `/restrictions` |
| Rank ("Which cookie crumbles?") | Real: `/rank-sessions` and its `/answer` endpoint |
| Nearby: notes from people you follow, leave a note | Real: `/notes/nearby`, `/notes`, `/restaurants` (needs GPS: see "Run it") |
| Groups: create, invite, join, share location, vote, decide | Real: `/groups`, `/groups/join/<token>`, `/groups/<id>/location`, `/pick`, `/suggestions`, `/vote`, `/votes`, `/decide` |
| Me: places, followers, following, log out everywhere | Real: `/restaurants`, `/users/<name>/followers` and `/following`, `/logout/all` |
| Me: follow and unfollow friends | Real: `/users/<name>/follow` |
| Me: badges, note count | Real: `/users/<name>/badges`, `/users/<name>/notes/count` |
| Palate Wrapped | Real: `/users/<name>/wrapped` |

Signed-in account controls use `src/api/endpoints.ts`. Both the standalone preview and the example content in signed-in layouts use fixtures.

## How it's laid out

- `src/api/client.ts`: the only code that calls `fetch`. It adds the access token,
  and when a request gets a `401` it refreshes the token once and retries. Requests
  that fail at the same moment share one refresh, since a refresh token only works
  once.
- `src/api/endpoints.ts`: one typed function per endpoint.
- `src/screens/`: one file per screen, with tests beside them.
- `src/components/Cookie.tsx`: the tappable cookie used in ranking, and the drawn cookie (logo, faces, badges).
- `src/components/Sheet.tsx`: the bottom sheet. Render it inside `<AnimatePresence>` so it can slide out.
- `src/motion.ts`: the durations, easings and springs every animation uses.
- `design/references.md`: the real apps each screen's layout was modeled on, and why.
- `src/styles.css`: colors and type (Libre Caslon Display + Figtree, both in `src/fonts/`).
- `src/motion.ts`: the shared animation timings, tuned to feel like iOS.
