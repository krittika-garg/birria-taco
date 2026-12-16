import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  addRestaurant,
  getRankings,
  listRestaurants,
  type Restaurant,
  type Status,
  type Venue,
} from '../api/endpoints';
import { QuizCard } from '../components/QuizCard';
import { PickedVenue, VenuePicker } from '../components/VenuePicker';

export function List() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [scores, setScores] = useState<Map<string, number>>(new Map());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [adding, setAdding] = useState(false);
  const [search, setSearch] = useState('');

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

  // Ranked places first, best score first; then the rest.
  const sorted = restaurants.filter((r) =>
    r.name.toLowerCase().includes(search.trim().toLowerCase()),
  ).sort(
    (a, b) => (scores.get(b._id) ?? -1) - (scores.get(a._id) ?? -1),
  );

  return (
    <main className="screen">
      <header className="screen-head">
        <h1 className="display">My list</h1>
        <button className="btn small" onClick={() => setAdding(!adding)}>
          {adding ? 'Close' : 'Add a place'}
        </button>
      </header>
      <QuizCard />
      <input
        type="search"
        placeholder="Search restaurants..."
        aria-label="Search restaurants"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {adding && <AddForm onAdded={() => { setAdding(false); setReloads((n) => n + 1); }} />}
      {loading && <p className="muted">Warming up the oven…</p>}
      {error && <p role="alert" className="error">{error}</p>}
      {!loading && !error && restaurants.length === 0 && (
        <div className="empty">
          <p className="display small">No crumbs yet</p>
          <p className="muted">Add the last place you ate at, then rank it.</p>
        </div>
      )}
      {!loading && !error && restaurants.length > 0 && sorted.length === 0 && (
        <div className="empty">
          <p className="display small">No matching restaurants</p>
          <p className="muted">Try a different search.</p>
        </div>
      )}
      <ul className="cards">
        {sorted.map((r) => {
          const score = scores.get(r._id);
          const wantToTry = r.status === 'want_to_try';
          return (
            <li key={r._id} className="card row">
              <div className="stack tight">
                <span className="card-title">{r.name}</span>
                <span className="muted small">{[r.cuisine, r.city].filter(Boolean).join(' in ')}</span>
              </div>
              {score !== undefined ? (
                <span className="score">{score.toFixed(1)}</span>
              ) : wantToTry ? (
                <span className="pill">Want to try</span>
              ) : (
                <Link className="btn small" to={`/rank?id=${r._id}`}>Rank it</Link>
              )}
            </li>
          );
        })}
      </ul>
    </main>
  );
}

export function AddForm({ onAdded, initial, live, saved }: { saved?: Restaurant[]; live?: boolean; onAdded: (status: Status) => void; initial?: string }) {
  const [name, setName] = useState(initial ?? '');
  const [saving, setSaving] = useState(false);
  const [city, setCity] = useState('New York');
  const [cuisine, setCuisine] = useState('');
  const [status, setStatus] = useState<Status>('visited');
  const [error, setError] = useState('');
  // Search the catalog by default; manual entry is the fallback.
  const [manual, setManual] = useState(initial !== undefined);
  const [venue, setVenue] = useState<Venue | null>(null);

  const duplicate = manual && saved?.find(r => r.name.toLowerCase() === name.trim().toLowerCase() &&
    r.city.toLowerCase() === city.trim().toLowerCase());

  async function submit(event: FormEvent) {
    event.preventDefault();
    // Enter in the search box isn't a save.
    if (saving || (!venue && (!manual || !name.trim() || !city.trim()))) return;
    setSaving(true);
    try {
      await addRestaurant(
        venue ? { name: venue.name, city: 'New York', status, venueId: venue.id } : { name: name.trim(), city: city.trim(), cuisine: cuisine.trim(), status },
      );
      onAdded(status);
    } catch (err) {
      setSaving(false);
      setError(err instanceof Error ? err.message : 'Could not save it');
    }
  }

  function addManually(typed: string) {
    setName(typed);
    setManual(true);
  }

  return (
    <form className="card stack manual-entry" onSubmit={submit}>
      {live && <h1 className="cr-t-title3">Add a place</h1>}
      {venue ? (
        <PickedVenue venue={venue} onChange={() => setVenue(null)} />
      ) : !manual ? (
        <VenuePicker onPick={setVenue} onManual={addManually} />
      ) : (
        <>
          <label className="field">Name<input value={name} onChange={(e) => setName(e.target.value)} required /></label>
          <label className="field">City<input value={city} onChange={(e) => setCity(e.target.value)} required /></label>
          <label className="field">Cuisine<input placeholder="Optional" value={cuisine} onChange={(e) => setCuisine(e.target.value)} /></label>
          {initial === undefined && <button type="button" className="btn link" onClick={() => setManual(false)}>Search instead</button>}
        </>
      )}
      {(venue || manual) && <fieldset className="segmented">
        <legend className="sr-only">Have you been?</legend>
        <label><input type="radio" name="visit-status" checked={status === 'visited'} onChange={() => setStatus('visited')} /> Been there</label>
        <label><input type="radio" name="visit-status" checked={status === 'want_to_try'} onChange={() => setStatus('want_to_try')} /> Want to try</label>
      </fieldset>}
      {duplicate && <div role="status">
        You already saved {duplicate.name} in {duplicate.city}.
        <Link className="cr-btn" state={{ returnBack: true, tab: 'search' }} to={'/saved/' + encodeURIComponent(duplicate._id)}>Open saved place</Link>
      </div>}
      {error && <p role="alert" className="error">{error}</p>}
      {(venue || manual) && <button className="btn primary" disabled={saving || (!venue && (!name.trim() || !city.trim()))}>{saving ? 'Saving…' : duplicate ? 'Save as a different place' : 'Save'}</button>}
    </form>
  );
}
