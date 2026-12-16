import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { listMyNotes, type MyNote, type OwnNote } from '../api/endpoints';
import { Icon } from '../components/Icon';
import { Segmented } from '../components/Segmented';
import { Sheet } from '../components/Sheet';
import { usePosition } from '../location/usePosition';
import { spring } from '../motion';
import { LeaveNote } from './Nearby';
import './Nearby.css';
import './Notes.css';

// Map code is big: load it only when the map is shown. Google Maps when a key is set, else the free OpenFreeMap one.
const NotesMap = lazy(() => (import.meta.env.VITE_GOOGLE_MAPS_KEY ? import('./NotesGoogleMap') : import('./NotesMap')));

type View = 'map' | 'calendar';
const VIEWS: { value: View; label: string; icon: 'map' | 'calendar' }[] = [
  { value: 'map', label: 'Map', icon: 'map' },
  { value: 'calendar', label: 'Calendar', icon: 'calendar' },
];

/** Local yyyy-mm-dd, so a note lands on the day it was written where you are. */
export const dayKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const DAY_MS = 86_400_000;
/** Notes stay active this long, then move to the archive. */
export const ACTIVE_DAYS = 90;

type Shelf = 'active' | 'archive';

/** Your notes on a map, or as dots by day. The + leaves a new one. */
export function Notes() {
  const [view, setView] = useState<View>('map');
  const [notes, setNotes] = useState<MyNote[]>([]);
  const [error, setError] = useState('');
  const [adding, setAdding] = useState(false);
  const [picked, setPicked] = useState<MyNote | null>(null);
  const [shelf, setShelf] = useState<Shelf>('active');

  useEffect(() => {
    let active = true;
    listMyNotes()
      .then((list) => active && setNotes(list))
      .catch(() => active && setError('Couldn’t load your notes.'));
    return () => {
      active = false;
    };
  }, []);

  // shortcut: a new note has no coordinates until GET /notes returns them; refetch once the backend lands.
  const added = (note: OwnNote) => setNotes((list) => [...list, { ...note, lat: null, lon: null }]);
  const onMap = view === 'map';
  // Fixed for the visit: a note that expires while the page is open stays until the next load.
  const [now] = useState(() => Date.now());
  const active = notes.filter((n) => new Date(n.expiresAt).getTime() > now);

  return (
    <main className={onMap ? 'notes on-map' : 'notes screen'}>
      <h1 className="sr-only">Notes</h1>
      {onMap ? (
        <>
          <Suspense fallback={<div className="notes-map" aria-busy="true" />}>
            <NotesMap notes={active} onPick={setPicked} />
          </Suspense>
          <p className="notes-chip glass" role="status">
            {error || `${active.length} active ${active.length === 1 ? 'note' : 'notes'}`}
          </p>
          <AnimatePresence>
            {picked && (
              <motion.article key={picked.id} className="notes-card glass" initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }} transition={spring.snappy}>
                {picked.photoUrl && <img src={picked.photoUrl} alt="" />}
                <div className="stack tight">
                  <strong>{picked.placeName}</strong>
                  <p className="nearby-note-text">{picked.text}</p>
                  <span className="muted small">{new Date(picked.createdAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric' })}</span>
                </div>
                <button className="round-btn glass" aria-label="Close note" onClick={() => setPicked(null)}>
                  <Icon name="close" size={16} />
                </button>
              </motion.article>
            )}
          </AnimatePresence>
        </>
      ) : (
        <>
          {error && <p className="muted" role="status">{error}</p>}
          <Segmented legend="Which notes" value={shelf} onChange={setShelf}
            options={[{ value: 'active', label: `Active (${active.length})` }, { value: 'archive', label: 'Archive' }]} />
          {shelf === 'active' ? <ActiveDots notes={active} /> : <Archive notes={notes} />}
        </>
      )}

      <div className="notes-dock">
        <div className="notes-switch glass" role="radiogroup" aria-label="View">
          {VIEWS.map((v) => (
            <button key={v.value} type="button" role="radio" aria-checked={view === v.value} aria-label={v.label}
              onClick={() => setView(v.value)}>
              {view === v.value && <motion.span layoutId="notes-switch" className="notes-switch-on" transition={spring.snappy} />}
              <Icon name={v.icon} size={22} />
            </button>
          ))}
        </div>
        <button className="round-btn accent glass notes-add" aria-label="New note" onClick={() => setAdding(true)}>
          <Icon name="plus" size={22} />
        </button>
      </div>

      <AnimatePresence>
        {adding && (
          <Sheet title="New note" onClose={() => setAdding(false)}>
            <NewNote onLeft={(note) => { added(note); setAdding(false); }} />
          </Sheet>
        )}
      </AnimatePresence>
    </main>
  );
}

function NewNote({ onLeft }: { onLeft: (note: OwnNote) => void }) {
  const position = usePosition({ allowPicker: false });
  return <LeaveNote here={position.status === 'ready' ? position.where : null} onLeft={onLeft} withPhoto />;
}

/** The last 90 days, one dot each: what's still active. */
function ActiveDots({ notes }: { notes: MyNote[] }) {
  const today = new Date();
  const days = Array.from({ length: ACTIVE_DAYS }, (_, i) => new Date(today.getFullYear(), today.getMonth(), today.getDate() - (ACTIVE_DAYS - 1) + i));
  return (
    <div className="stack">
      <p className="muted small notes-caption">Notes move to your archive {ACTIVE_DAYS} days after you leave them.</p>
      <DayDots label={`Last ${ACTIVE_DAYS} days`} days={days} notes={notes} />
      {notes.length === 0 && <p className="muted">No active notes. Tap + to leave one.</p>}
    </div>
  );
}

/** Every year you've left notes in, newest first. */
function Archive({ notes }: { notes: MyNote[] }) {
  const thisYear = new Date().getFullYear();
  const first = Math.min(thisYear, ...notes.map((n) => new Date(n.createdAt).getFullYear()));
  const years = Array.from({ length: thisYear - first + 1 }, (_, i) => thisYear - i);
  return (
    <div className="stack notes-archive">
      {years.map((year) => {
        const days = Array.from({ length: new Date(year, 1, 29).getDate() === 29 ? 366 : 365 }, (_, i) => new Date(year, 0, i + 1));
        const inYear = notes.filter((n) => new Date(n.createdAt).getFullYear() === year);
        return (
          <section key={year} className="stack" aria-label={String(year)}>
            <span className="year-pill">{year}</span>
            <DayDots label={`${year}, ${inYear.length} notes`} days={days} notes={inYear} />
          </section>
        );
      })}
    </div>
  );
}

/** One dot per day. Days with notes are tappable and show them below. */
function DayDots({ label, days, notes }: { label: string; days: Date[]; notes: MyNote[] }) {
  const [picked, setPicked] = useState<string | null>(null);
  const byDay = new Map<string, MyNote[]>();
  for (const note of notes) {
    const key = dayKey(new Date(note.createdAt));
    byDay.set(key, [...(byDay.get(key) ?? []), note]);
  }
  const today = dayKey(new Date());
  const shown = picked ? byDay.get(picked) ?? [] : [];

  return (
    <>
      <ol className="year-dots" aria-label={label}>
        {days.map((day) => {
          const key = dayKey(day);
          const count = byDay.get(key)?.length ?? 0;
          const cls = `${key > today ? 'later' : ''} ${key === today ? 'today' : ''}`.trim();
          return (
            <li key={key} className={cls || undefined}>
              {count ? (
                <button type="button" className={picked === key ? 'has on' : 'has'} aria-pressed={picked === key}
                  aria-label={`${day.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}: ${count} ${count === 1 ? 'note' : 'notes'}`}
                  onClick={() => setPicked(picked === key ? null : key)} />
              ) : (
                <span />
              )}
            </li>
          );
        })}
      </ol>
      {shown.length > 0 && (
        <ul className="group-list notes-day">
          {shown.map((note) => (
            <li key={note.id}>
              {note.photoUrl && <img src={note.photoUrl} alt="" className="notes-day-photo" />}
              <strong>{note.placeName}</strong>
              <p className="nearby-note-text">{note.text}</p>
              <span className="muted small">{expiryText(note.expiresAt)}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function expiryText(expiresAt: string): string {
  const days = Math.ceil((new Date(expiresAt).getTime() - Date.now()) / DAY_MS);
  if (days <= 0) return 'Archived';
  return days === 1 ? 'Moves to archive tomorrow' : `Moves to archive in ${days} days`;
}
