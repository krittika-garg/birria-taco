import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { ApiError } from '../api/client';
import {
  MAX_NOTE_LENGTH,
  createNote,
  deleteNote,
  listRestaurants,
  nearbyNotes,
  type FoundNote,
  type LatLon,
  type OwnNote,
  type Restaurant,
} from '../api/endpoints';
import { placeLatLon } from '../location/places';
import { enableHint, usePosition } from '../location/usePosition';
import { Icon } from '../components/Icon';
import { squarePhoto } from './notePhoto';
import './Nearby.css';

/** Never poll faster than this. */
const REFRESH_MS = 60_000;
/** Seconds to wait after a 429 that didn't say how long. */
const DEFAULT_WAIT_S = 60;
const MAX_NOTES = 5;
const MAX_PLACE_NAME = 80;
const DAY_MS = 86_400_000;
const HERE = 'here';

function messageOf(err: unknown, fallback: string): string {
  return err instanceof Error && err.message ? err.message : fallback;
}

/** The seconds to wait when err is a 429, else null. */
function waitOf(err: unknown): number | null {
  return err instanceof ApiError && err.status === 429 ? (err.retryAfter ?? DEFAULT_WAIT_S) : null;
}

function leftAgo(createdAt: string, now: number): string {
  const days = Math.max(0, Math.floor((now - new Date(createdAt).getTime()) / DAY_MS));
  if (days === 0) return 'left today';
  if (days === 1) return 'left 1 day ago';
  return `left ${days} days ago`;
}

/**
 * Notes from people you follow, near where you are, and a form to leave one.
 * Needs real GPS: there's no neighborhood fallback here, so notes can't be
 * read or left "here" from a location you didn't actually visit.
 */
export function Nearby() {
  const position = usePosition({ allowPicker: false });
  const here = position.status === 'ready' ? position.where : null;

  return (
    <main className="screen nearby">
      <header className="stack tight">
        <h1 className="display">Nearby</h1>
        <p className="muted">Notes from people you follow, left within 150 m of you.</p>
      </header>

      <section className="stack" aria-labelledby="nearby-notes-title">
        {here ? (
          <NotesHere where={here} />
        ) : position.status === 'unavailable' || position.status === 'needs-pick' ? (
          <div className="stack">
            <h2 id="nearby-notes-title" className="display small">Nearby needs your location</h2>
            <p className="muted">{enableHint(position.problem)}</p>
            <button className="btn" onClick={position.locate}>Try again</button>
          </div>
        ) : (
          <>
            <h2 id="nearby-notes-title" className="display small">Notes here</h2>
            <p className="muted" role="status">{position.slow ? 'Still finding you…' : 'Finding you…'}</p>
          </>
        )}
      </section>

      <LeaveNote here={here} />
    </main>
  );
}

function NotesHere({ where }: { where: LatLon }) {
  const { lat, lon } = where;
  const [notes, setNotes] = useState<FoundNote[] | null>(null);
  // When the notes arrived: their ages are counted from then.
  const [fetchedAt, setFetchedAt] = useState(0);
  const [loading, setLoading] = useState(true);
  // Bumped each time a fetch settles, to restart the auto-refresh timer.
  const [settled, setSettled] = useState(0);
  const [error, setError] = useState('');
  // Seconds left before the server takes another request, after a 429.
  const [wait, setWait] = useState(0);
  // Only the latest request's answer counts, and none after unmounting.
  const request = useRef(0);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const run = useCallback(() => {
    const id = ++request.current;
    const current = () => alive.current && id === request.current;
    return nearbyNotes({ lat, lon })
      .then((list) => {
        if (!current()) return;
        setNotes(list.slice(0, MAX_NOTES));
        setFetchedAt(Date.now());
      })
      .catch((err: unknown) => {
        if (!current()) return;
        const seconds = waitOf(err);
        if (seconds !== null) setWait(Math.max(1, Math.ceil(seconds)));
        else setError(messageOf(err, 'Could not load notes'));
      })
      .finally(() => {
        if (!current()) return;
        setLoading(false);
        setSettled((n) => n + 1);
      });
  }, [lat, lon]);

  const refresh = useCallback(() => {
    setLoading(true);
    setError('');
    void run();
  }, [run]);

  // Fetch on open, and again if the position changes.
  useEffect(() => {
    void run();
  }, [run]);

  // Auto-refresh a minute after the last fetch settled; paused while waiting out a 429.
  useEffect(() => {
    if (loading || wait > 0) return;
    const timer = setTimeout(refresh, REFRESH_MS);
    return () => clearTimeout(timer);
  }, [loading, wait, settled, refresh]);

  // Count the 429 wait down each second.
  const waiting = wait > 0;
  useEffect(() => {
    if (!waiting) return;
    const timer = setInterval(() => setWait((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(timer);
  }, [waiting]);

  return (
    <>
      <div className="row">
        <h2 id="nearby-notes-title" className="display small">Notes here</h2>
        <button className="btn small" onClick={refresh} disabled={loading || wait > 0}>
          Refresh
        </button>
      </div>

      {wait > 0 && (
        <p className="error" role="alert">Slow down, try again in {wait}s</p>
      )}
      {error && (
        <div className="stack">
          <p className="error" role="alert">{error}</p>
          <button className="btn" onClick={refresh} disabled={loading}>Retry</button>
        </div>
      )}
      {notes === null && loading && !error && wait === 0 && (
        <p className="muted" role="status">Loading notes…</p>
      )}
      {notes !== null && notes.length === 0 && !error && (
        <p className="muted">No notes here. Leave the first one.</p>
      )}
      {notes !== null && notes.length > 0 && (
        <ul className="cards" aria-label="Notes near you">
          {notes.map((note) => (
            <li key={note.id} className="card nearby-note">
              <span className="card-title">
                {note.placeName}
                {note.neighborhood && <span className="muted nearby-hood"> · {note.neighborhood.name}</span>}
              </span>
              <p className="nearby-note-text">{note.text}</p>
              <span className="muted small">
                by @{note.author} · {leftAgo(note.createdAt, fetchedAt)} · about {note.distanceM} m away
              </span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/** The note form. onLeft hears about each note it leaves; withPhoto adds a photo picker (the Notes tab). */
export function LeaveNote({ here, onLeft, withPhoto = false }: { here: LatLon | null; onLeft?: (note: OwnNote) => void; withPhoto?: boolean }) {
  // Saved places that have a location: the only ones a note can be left at.
  const [places, setPlaces] = useState<Restaurant[] | null>(null);
  const [placesError, setPlacesError] = useState('');
  const [placesTry, setPlacesTry] = useState(0);
  const [choice, setChoice] = useState('');
  const [placeName, setPlaceName] = useState('');
  const [text, setText] = useState('');
  const [photo, setPhoto] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState('');
  const [lastId, setLastId] = useState('');

  async function undo() {
    setSending(true);
    setError('');
    try {
      await deleteNote(lastId);
      setDone('Note removed.');
      setLastId('');
    } catch (err) {
      setError(messageOf(err, 'Could not remove the note'));
    } finally {
      setSending(false);
    }
  }

  useEffect(() => {
    let active = true;
    listRestaurants()
      .then((list) => {
        if (active) setPlaces(list.filter((r) => placeLatLon(r) !== null));
      })
      .catch((err: unknown) => {
        if (active) setPlacesError(messageOf(err, 'Could not load your saved places'));
      });
    return () => {
      active = false;
    };
  }, [placesTry]);

  const options = [...(places ?? []).map((p) => p._id), ...(here ? [HERE] : [])];
  // Default to the first saved place, else "here"; drop a choice that went away.
  const selected = options.includes(choice) ? choice : (options[0] ?? '');
  const atHere = selected === HERE;
  const trimmed = text.trim();
  const name = placeName.trim();
  const over = text.length > MAX_NOTE_LENGTH;
  const canSend =
    !sending &&
    selected !== '' &&
    trimmed.length > 0 &&
    !over &&
    (!atHere || (name.length >= 1 && name.length <= MAX_PLACE_NAME));

  function retryPlaces() {
    setPlacesError('');
    setPlacesTry((n) => n + 1);
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!canSend) return;
    setSending(true);
    setError('');
    setDone('');
    setLastId('');
    try {
      const note =
        atHere && here
          ? await createNote({ text: trimmed, lat: here.lat, lon: here.lon, placeName: name, photo: photo || undefined })
          : await createNote({ text: trimmed, restaurantId: selected, photo: photo || undefined });
      setText('');
      setPhoto('');
      setPlaceName('');
      setLastId(note.id);
      setDone(`Note left at ${note.placeName}. Friends who follow you will see it nearby.`);
      onLeft?.(note);
    } catch (err) {
      const seconds = waitOf(err);
      setError(
        seconds !== null ? `Slow down, try again in ${Math.ceil(seconds)}s` : messageOf(err, 'Could not leave the note'),
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="stack nearby-panel" aria-labelledby="leave-note-title">
      <h2 id="leave-note-title" className="display small">Leave a note</h2>

      {placesError && (
        <div className="stack">
          <p className="error" role="alert">{placesError}</p>
          <button className="btn" onClick={retryPlaces}>Retry loading places</button>
        </div>
      )}
      {places === null && !placesError && <p className="muted" role="status">Loading your places…</p>}
      {places !== null && options.length === 0 && (
        <p className="muted">Save a place with a location, or turn on location, to leave a note.</p>
      )}

      {options.length > 0 && (
        <form className="stack" onSubmit={submit}>
          <label className="field nearby-field">
            Where
            <select value={selected} onChange={(e) => setChoice(e.target.value)}>
              {(places ?? []).map((p) => (
                <option key={p._id} value={p._id}>{p.name}</option>
              ))}
              {here && <option value={HERE}>Here (your current location)</option>}
            </select>
          </label>

          {atHere && (
            <label className="field nearby-field">
              Place name
              <input
                value={placeName}
                onChange={(e) => setPlaceName(e.target.value)}
                maxLength={MAX_PLACE_NAME}
                placeholder="What is this spot called?"
              />
            </label>
          )}

          {!withPhoto ? null : photo ? (
            <div className="note-photo">
              <img src={photo} alt="Your photo" />
              <button type="button" className="round-btn glass" aria-label="Remove photo" onClick={() => setPhoto('')}>
                <Icon name="close" size={16} />
              </button>
            </div>
          ) : (
            <label className="note-photo-add">
              <Icon name="plus" size={20} /> Add a photo
              <input type="file" accept="image/*" className="sr-only" onChange={async (e) => {
                const file = e.target.files?.[0];
                e.target.value = '';
                if (!file) return;
                try {
                  setPhoto(await squarePhoto(file));
                } catch {
                  setError('Could not read that photo');
                }
              }} />
            </label>
          )}

          <label className="field nearby-field">
            Your note
            <textarea value={text} onChange={(e) => setText(e.target.value)} rows={4} />
          </label>
          <span className={over ? 'small nearby-counter over' : 'small nearby-counter'} aria-live="polite">
            {text.length} / {MAX_NOTE_LENGTH}
          </span>

          {error && <p className="error" role="alert">{error}</p>}
          {done && <p className="nearby-done" role="status">{done}</p>}

          {lastId && <button className="btn link" type="button" disabled={sending} onClick={undo}>Undo note</button>}
          <button className="btn primary" type="submit" disabled={!canSend}>
            {sending ? 'Leaving…' : 'Leave note'}
          </button>
        </form>
      )}
    </section>
  );
}
