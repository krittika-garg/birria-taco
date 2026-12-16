import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { addRestaurant, getRankings, listRestaurants, type Restaurant, type Status, type Venue } from '../api/endpoints';
import { CookieMark } from '../components/Cookie';
import { Empty, ErrorNote, LoadingRows } from '../components/Feedback';
import { Icon } from '../components/Icon';
import { PlaceText, PlaceTile, tint } from '../components/PlaceText';
import { Screen } from '../components/Screen';
import { Segmented } from '../components/Segmented';
import { Sheet } from '../components/Sheet';
import { QuizCard } from '../components/QuizCard';
import { PickedVenue, VenuePicker } from '../components/VenuePicker';
import { rise } from '../motion';

export function List() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [scores, setScores] = useState<Map<string, number>>(new Map());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [adding, setAdding] = useState(false);
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<Status>('visited');
  const [reloads, setReloads] = useState(0);

  useEffect(() => {
    let active = true;
    Promise.all([listRestaurants(), getRankings()])
      .then(([list, rankings]) => {
        if (!active) return;
        setRestaurants(list);
        setScores(new Map(rankings.map((r) => [r.restaurant_id, r.score])));
        setError('');
      })
      .catch((err) => active && setError(err instanceof Error ? err.message : 'Could not load your list'))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [reloads]);

  const ranked = restaurants
    .filter((r) => scores.has(r._id))
    .sort((a, b) => scores.get(b._id)! - scores.get(a._id)!);
  // Numbered before searching, so a search never changes a place's rank.
  const positions = new Map(ranked.map((r, i) => [r._id, i + 1]));
  const matches = (r: Restaurant) => r.name.toLowerCase().includes(search.trim().toLowerCase());
  const wanted = restaurants.filter((r) => r.status === 'want_to_try' && !scores.has(r._id));
  const unranked = restaurants.filter((r) => r.status !== 'want_to_try' && !scores.has(r._id));

  const inTab = tab === 'visited' ? [...ranked, ...unranked] : wanted;
  const shown = { ranked: ranked.filter(matches), unranked: unranked.filter(matches), wanted: wanted.filter(matches) };
  const ready = !loading && !error;

  return (
    <Screen title="My list" action={
      <button className="round-btn accent glass" aria-label="Add a place" onClick={() => setAdding(true)}><Icon name="plus" size={22} /></button>
    }>
      <QuizCard />
      <div className="search">
        <Icon name="search" size={18} />
        <input type="search" placeholder="Search restaurants" aria-label="Search restaurants"
          value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <Segmented legend="Which places to show" value={tab} onChange={setTab} options={[
        { value: 'visited', label: ready ? `Been (${shown.ranked.length + shown.unranked.length})` : 'Been' },
        { value: 'want_to_try', label: ready ? `Want to try (${shown.wanted.length})` : 'Want to try' },
      ]} />

      {loading && <LoadingRows />}
      {error && <ErrorNote message={error} onRetry={() => { setError(''); setLoading(true); setReloads((n) => n + 1); }} />}
      {ready && (
        <div key={tab} className="stack loose">
          {inTab.length === 0 ? (
            <Empty title={tab === 'visited' ? 'No crumbs yet' : 'Nowhere on the menu yet'}
              text={tab === 'visited' ? 'Add the last place you ate at, then rank it.' : "Save a place you've been meaning to try."}>
              <button className="btn primary" onClick={() => setAdding(true)}>Add your {tab === 'visited' ? 'first place' : 'first pick'}</button>
            </Empty>
          ) : !inTab.some(matches) && (
            <Empty title="No matching restaurants" text="Try a different search." />
          )}

          {tab === 'visited' && shown.unranked.length > 0 && (
            <section aria-labelledby="unranked-title">
              <h2 id="unranked-title" className="title">Ready to rank</h2>
              <ul className="shelf">
                {shown.unranked.map((r, i) => (
                  <motion.li key={r._id} {...rise(i)}>
                    <Link className={`shelf-card ${tint(r)}`} aria-label={`Rank ${r.name}`} to={`/rank?id=${r._id}`}>
                      <PlaceText place={r} />
                      <span className="pill">Rank it</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </section>
          )}

          {tab === 'visited' && shown.ranked.length > 0 && (
            <section aria-labelledby="ranked-title">
              <h2 id="ranked-title" className="title">Ranked</h2>
              <ol className="rows">
                {shown.ranked.map((r, i) => {
                  const position = positions.get(r._id)!;
                  const top = position === 1;
                  return (
                    <motion.li key={r._id} className={top ? `top-place ${tint(r)}` : 'place'} {...rise(i)}>
                      <span className="position"><span className="sr-only">Number </span>{position}</span>
                      {!top && <PlaceTile place={r} />}
                      <PlaceText place={r} />
                      <span className="score">
                        {top && <CookieMark size={124} />}
                        <span><span className="sr-only">Score </span>{scores.get(r._id)!.toFixed(1)}</span>
                      </span>
                    </motion.li>
                  );
                })}
              </ol>
            </section>
          )}

          {tab === 'want_to_try' && shown.wanted.length > 0 && (
            <ul className="rows">
              {shown.wanted.map((r, i) => (
                <motion.li key={r._id} className="place" {...rise(i)}><PlaceTile place={r} /><PlaceText place={r} /></motion.li>
              ))}
            </ul>
          )}
        </div>
      )}

      <AnimatePresence>
        {adding && (
          <Sheet key="add" title="Add a place" onClose={() => setAdding(false)}>
            <AddForm initialStatus={tab} onAdded={(status) => {
              setAdding(false);
              setTab(status);
              setSearch('');
              setReloads((n) => n + 1);
            }} />
          </Sheet>
        )}
      </AnimatePresence>
    </Screen>
  );
}

export function AddForm({ onAdded, initial, live, initialStatus = 'visited' }: {
  live?: boolean;
  onAdded: (status: Status) => void;
  /** Scooch passes the typed name; its pages style the plain form below. */
  initial?: string;
  initialStatus?: Status;
}) {
  const [name, setName] = useState(initial ?? '');
  const scooch = initial !== undefined;
  const [city, setCity] = useState('New York');
  const [cuisine, setCuisine] = useState('');
  const [status, setStatus] = useState<Status>(initialStatus);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  // Search the catalog by default; manual entry is the fallback.
  const [manual, setManual] = useState(initial !== undefined);
  const [venue, setVenue] = useState<Venue | null>(null);

  async function submit(event: FormEvent) {
    event.preventDefault();
    // Enter in the search box isn't a save.
    if (busy || (!venue && !manual)) return;
    setBusy(true);
    setError('');
    try {
      await addRestaurant(
        venue ? { name: venue.name, city: 'New York', status, venueId: venue.id } : { name, city, cuisine, status },
      );
      onAdded(status);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save it');
      setBusy(false);
    }
  }

  if (live) return <form className="cr-col" style={{ gap: 14 }} onSubmit={submit}>
    <div className="cr-col" style={{ padding: '8px 16px 4px', alignItems: 'center', gap: 6 }}>
      <span className="sz-moment" aria-hidden="true"><i className="ph ph-map-pin-simple-area" /></span>
      <span className="cr-t-title3">Add a place to your list</span>
    </div>
    <label className="cr-field"><span className="cr-field__label">Name</span>
      <input className="cr-field__input" required value={name} onChange={e => setName(e.target.value)} /></label>
    <label className="cr-field"><span className="cr-field__label">City</span>
      <input className="cr-field__input" required value={city} onChange={e => setCity(e.target.value)} /></label>
    <div className="cr-field">
      <span className="cr-field__label">Cuisine</span>
      <div className="cr-chips">
        {['Mexican', 'Street food', 'Other'].map(c => <button key={c} type="button" className="cr-chip cr-press"
          aria-pressed={cuisine === c} onClick={() => setCuisine(cuisine === c ? '' : c)}>
          <i className="ph-bold ph-check cr-ico--sm" aria-hidden="true" />{c}
        </button>)}
      </div>
    </div>
    <button className="cr-btn cr-press cr-btn--primary cr-btn--lg" disabled={busy}>Add place</button>
    {error && <p role="alert">{error}</p>}
  </form>;

  return (
    <form className="stack loose" onSubmit={submit}>
      {venue ? (
        <PickedVenue venue={venue} onChange={() => setVenue(null)} />
      ) : !manual ? (
        <VenuePicker onPick={setVenue} onManual={(typed) => { setName(typed); setManual(true); }} />
      ) : (
        <>
          {scooch ? <>
            <label className="field">Name<input value={name} onChange={(e) => setName(e.target.value)} required /></label>
            <label className="field">City<input value={city} onChange={(e) => setCity(e.target.value)} required /></label>
            <label className="field">Cuisine<input value={cuisine} onChange={(e) => setCuisine(e.target.value)} /></label>
          </> : <>
            <div className="fields">
              <label><span>Name</span><input value={name} onChange={(e) => setName(e.target.value)} autoComplete="off" required /></label>
              <label><span>City</span><input value={city} onChange={(e) => setCity(e.target.value)} required /></label>
              <label><span>Cuisine</span><input value={cuisine} onChange={(e) => setCuisine(e.target.value)} placeholder="Optional" /></label>
            </div>
            <button type="button" className="text-btn" onClick={() => setManual(false)}>Search instead</button>
          </>}
        </>
      )}
      {(venue || manual) && (scooch ? <fieldset className="segmented">
        <legend className="sr-only">Have you been?</legend>
        <label><input type="radio" checked={status === 'visited'} onChange={() => setStatus('visited')} /> Been there</label>
        <label><input type="radio" checked={status === 'want_to_try'} onChange={() => setStatus('want_to_try')} /> Want to try</label>
      </fieldset> : (
        <Segmented legend="Have you been?" value={status} onChange={setStatus} options={[
          { value: 'visited', label: 'Been there' },
          { value: 'want_to_try', label: 'Want to try' },
        ]} />
      ))}
      {error && (scooch ? <p role="alert" className="error">{error}</p> : <ErrorNote message={error} />)}
      {(venue || manual) && <button className="btn primary" disabled={busy}>{scooch ? 'Save' : busy ? 'Saving…' : 'Save'}</button>}
    </form>
  );
}
