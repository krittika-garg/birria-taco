import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { listMyNotes, type MyNote, type OwnNote } from '../api/endpoints';
import { Icon } from '../components/Icon';
import { Screen } from '../components/Screen';
import { Sheet } from '../components/Sheet';
import { usePosition } from '../location/usePosition';
import { spring } from '../motion';
import { LeaveNote } from './Nearby';
import './Nearby.css';
import './Notes.css';

// Leaflet is big: load it only when the map is shown.
const NotesMap = lazy(() => import('./NotesMap'));

type View = 'map' | 'calendar';
const VIEWS: { value: View; label: string; icon: 'map' | 'calendar' }[] = [
  { value: 'map', label: 'Map', icon: 'map' },
  { value: 'calendar', label: 'Calendar', icon: 'calendar' },
];

/** Local yyyy-mm-dd, so a note lands on the day it was written where you are. */
export const dayKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Your notes on a map, or as a year of dots. The + leaves a new one. */
export function Notes() {
  const year = new Date().getFullYear();
  const [view, setView] = useState<View>('map');
  const [notes, setNotes] = useState<MyNote[]>([]);
  const [error, setError] = useState('');
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    let active = true;
    listMyNotes(year)
      .then((list) => active && setNotes(list))
      .catch(() => active && setError('Couldn’t load your notes.'));
    return () => {
      active = false;
    };
  }, [year]);

  // shortcut: a new note has no coordinates until GET /notes returns them; refetch once the backend lands.
  const added = (note: OwnNote) => setNotes((list) => [...list, { ...note, lat: null, lon: null }]);

  return (
    <Screen title="Notes">
      {error && <p className="muted" role="status">{error}</p>}
      {view === 'map' ? (
        <Suspense fallback={<div className="notes-map" aria-busy="true" />}>
          <NotesMap notes={notes} />
        </Suspense>
      ) : (
        <YearDots year={year} notes={notes} />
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
    </Screen>
  );
}

function NewNote({ onLeft }: { onLeft: (note: OwnNote) => void }) {
  const position = usePosition({ allowPicker: false });
  return <LeaveNote here={position.status === 'ready' ? position.where : null} onLeft={onLeft} />;
}

/** One dot per day of the year. Days with notes are tappable and show them below. */
function YearDots({ year, notes }: { year: number; notes: MyNote[] }) {
  const [picked, setPicked] = useState<string | null>(null);
  const byDay = new Map<string, MyNote[]>();
  for (const note of notes) {
    const key = dayKey(new Date(note.createdAt));
    byDay.set(key, [...(byDay.get(key) ?? []), note]);
  }
  const today = dayKey(new Date());
  const days = Array.from({ length: new Date(year, 1, 29).getDate() === 29 ? 366 : 365 }, (_, i) => new Date(year, 0, i + 1));
  const shown = picked ? byDay.get(picked) ?? [] : [];

  return (
    <div className="stack">
      <span className="year-pill">{year}</span>
      <ol className="year-dots" aria-label={`${year}, ${notes.length} notes`}>
        {days.map((day) => {
          const key = dayKey(day);
          const count = byDay.get(key)?.length ?? 0;
          const cls = `${key > today ? 'later' : ''} ${key === today ? 'today' : ''}`.trim();
          return (
            <li key={key} className={cls || undefined}>
              {count ? (
                <button type="button" className={picked === key ? 'has on' : 'has'} aria-pressed={picked === key}
                  aria-label={`${day.toLocaleDateString(undefined, { month: 'long', day: 'numeric' })}: ${count} ${count === 1 ? 'note' : 'notes'}`}
                  onClick={() => setPicked(picked === key ? null : key)} />
              ) : (
                <span />
              )}
            </li>
          );
        })}
      </ol>
      {notes.length === 0 && <p className="muted">No notes yet this year. Tap + to leave your first.</p>}
      {shown.length > 0 && (
        <ul className="group-list notes-day">
          {shown.map((note) => (
            <li key={note.id} className="stack tight">
              <strong>{note.placeName}</strong>
              <p className="nearby-note-text">{note.text}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
