# Crumb (mobile web app)

The frontend for birria-taco: a React + TypeScript app built with Vite. It runs in a
phone's browser and can be added to the home screen.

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
To try it on your phone, open the "Network" URL Vite prints while your phone is on
the same Wi-Fi.

Browsers only share your location with HTTPS pages (and localhost), so over plain
http on your phone, Nearby can't find you and Groups and Add a place fall back to
picking a neighborhood. To test location on your phone, run the HTTPS dev server
instead:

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

Every screen calls the real API through `src/api/endpoints.ts`; there's no mock data
left.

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
