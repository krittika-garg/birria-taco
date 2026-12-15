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
                <span className="muted small">{[r.cuisine, r.city].filter(Boolean).join(' · ')}</span>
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

export function AddForm({ onAdded, initial, live }: { live?: boolean; onAdded: () => void; initial?: string }) {
  const [name, setName] = useState(initial ?? '');
  const [saving, setSaving] = useState(false);
  const [city, setCity] = useState('New York');
  const [cuisine, setCuisine] = useState('');
  const [status, setStatus] = useState<Status>('visited');
  const [error, setError] = useState('');
  // Search the catalog by default; manual entry is the fallback.
  const [manual, setManual] = useState(initial !== undefined);
  const [venue, setVenue] = useState<Venue | null>(null);

  async function submit(event: FormEvent) {
    event.preventDefault();
    // Enter in the search box isn't a save.
    if (saving || (!venue && !manual)) return;
    setSaving(true);
    try {
      await addRestaurant(
        venue ? { name: venue.name, city: 'New York', status, venueId: venue.id } : { name, city, cuisine, status },
      );
      onAdded();
    } catch (err) {
      setSaving(false);
      setError(err instanceof Error ? err.message : 'Could not save it');
    }
  }

  function addManually(typed: string) {
    setName(typed);
    setManual(true);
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
    <button className="cr-btn cr-press cr-btn--primary cr-btn--lg" disabled={saving}>Add place</button>
    {error && <p role="alert">{error}</p>}
  </form>;

  return (
    <form className="card stack" onSubmit={submit}>
      {venue ? (
        <PickedVenue venue={venue} onChange={() => setVenue(null)} />
      ) : !manual ? (
        <VenuePicker onPick={setVenue} onManual={addManually} />
      ) : (
        <>
          <label className="field">Name<input value={name} onChange={(e) => setName(e.target.value)} required /></label>
          <label className="field">City<input value={city} onChange={(e) => setCity(e.target.value)} required /></label>
          <label className="field">Cuisine<input value={cuisine} onChange={(e) => setCuisine(e.target.value)} /></label>
          {initial === undefined && <button type="button" className="btn link" onClick={() => setManual(false)}>Search instead</button>}
        </>
      )}
      {(venue || manual) && <fieldset className="segmented">
        <legend className="sr-only">Have you been?</legend>
        <label><input type="radio" checked={status === 'visited'} onChange={() => setStatus('visited')} /> Been there</label>
        <label><input type="radio" checked={status === 'want_to_try'} onChange={() => setStatus('want_to_try')} /> Want to try</label>
      </fieldset>}
      {error && <p role="alert" className="error">{error}</p>}
      {(venue || manual) && <button className="btn primary" disabled={saving}>Save</button>}
    </form>
  );
}
