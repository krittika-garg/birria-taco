import { createContext, useContext, useState, type ReactNode, type Dispatch, type SetStateAction } from 'react';
import { setTasteOverrides, setTasteRestrictions, type TasteProfile } from '../api/endpoints';
import {
  ALLERGIES,
  CUISINES,
  DIETS,
  TASTE_LEVELS,
  vocabLabel,
  type TasteLevel,
} from '../api/vocab';
import './TasteEditor.css';

type Overrides = Partial<Record<string, TasteLevel>>;
type SaveState = { status: 'idle' | 'saving' | 'saved'; error: string };

type Draft = Partial<Pick<TasteProfile, 'overrides' | 'restrictions'>>;
const DraftContext = createContext<[Draft, Dispatch<SetStateAction<Draft>>] | null>(null);

// Mounted inside the signed-in shell, keyed by account. Never persist health data.
export function TasteDraft({ children }: { children: ReactNode }) {
  const state = useState<Draft>({});
  return <DraftContext.Provider value={state}>{children}</DraftContext.Provider>;
}

const IDLE: SaveState = { status: 'idle', error: '' };
const LEVEL_LABELS: Record<TasteLevel, string> = { love: 'Love', like: 'Like', meh: 'Meh', avoid: 'Avoid' };

/** The overrides that are set, as sorted entries, for comparing two maps. */
const setEntries = (o: Overrides) =>
  Object.entries(o)
    .filter(([, level]) => level !== undefined)
    .sort(([a], [b]) => a.localeCompare(b));

const sameOverrides = (a: Overrides, b: Overrides) =>
  JSON.stringify(setEntries(a)) === JSON.stringify(setEntries(b));

const sameSet = (a: readonly string[], b: readonly string[]) =>
  a.length === b.length && a.every((x) => b.includes(x));

const toggle = <T,>(list: T[], item: T) =>
  list.includes(item) ? list.filter((x) => x !== item) : [...list, item];

/**
 * Edit cuisine overrides and diet/allergy restrictions. Each part saves on
 * its own; both PUTs replace everything, so the whole draft is sent.
 */
export function TasteEditor({ profile }: { profile: TasteProfile }) {
  // The last profile the server confirmed.
  const [saved, setSaved] = useState(profile);
  const standalone = useState<Draft>({});
  const [draft, update] = useContext(DraftContext) ?? standalone;
  const { overrides = saved.overrides, restrictions = saved.restrictions } = draft;
  const { diet, allergies } = restrictions;
  const [cuisineSave, setCuisineSave] = useState<SaveState>(IDLE);
  const [restrictionSave, setRestrictionSave] = useState<SaveState>(IDLE);

  const cuisinesChanged = !sameOverrides(overrides, saved.overrides);
  const restrictionsChanged =
    !sameSet(diet, saved.restrictions.diet) || !sameSet(allergies, saved.restrictions.allergies);

  // Cuisines with a saved override first, then the rest, each in vocabulary order.
  const rows = [...CUISINES].sort(
    (a, b) => Number(saved.overrides[b] !== undefined) - Number(saved.overrides[a] !== undefined),
  );

  function setLevel(cuisine: string, level: string) {
    setCuisineSave(IDLE);
    const next = { ...overrides };
    if (level === '') delete next[cuisine];
    else next[cuisine] = level as TasteLevel;
    update(d => ({ ...d, overrides: sameOverrides(next, saved.overrides) ? undefined : next }));
  }

  function changeDiet(next?: TasteProfile['restrictions']) {
    setRestrictionSave(IDLE);
    const unchanged = !next || (sameSet(next.diet, saved.restrictions.diet) && sameSet(next.allergies, saved.restrictions.allergies));
    update(d => ({ ...d, restrictions: unchanged ? undefined : next }));
  }

  async function saveCuisines() {
    setCuisineSave({ status: 'saving', error: '' });
    try {
      const body: Overrides = Object.fromEntries(setEntries(overrides));
      const next = await setTasteOverrides(body);
      setSaved((s) => ({ ...next, restrictions: s.restrictions }));
      update(d => d.overrides === overrides ? { ...d, overrides: undefined } : d);
      setCuisineSave({ status: 'saved', error: '' });
    } catch (err) {
      setCuisineSave({ status: 'idle', error: err instanceof Error ? err.message : 'Could not save' });
    }
  }

  async function saveRestrictions() {
    setRestrictionSave({ status: 'saving', error: '' });
    try {
      const next = await setTasteRestrictions({ diet, allergies });
      setSaved((s) => ({ ...next, overrides: s.overrides }));
      update(d => d.restrictions === restrictions ? { ...d, restrictions: undefined } : d);
      setRestrictionSave({ status: 'saved', error: '' });
    } catch (err) {
      setRestrictionSave({ status: 'idle', error: err instanceof Error ? err.message : 'Could not save' });
    }
  }

  return (
    <div className="stack taste-editor">
      <section className="card stack" aria-labelledby="taste-restrictions">
        <header className="taste-save">
          <div className="row">
            <h2 id="taste-restrictions" className="display small">Diet & allergies</h2>
            {restrictionsChanged && restrictionSave.status !== 'saving' &&
              <button type="button" aria-label="Discard diet and allergies" onClick={() => changeDiet()}>Discard</button>}
            <button type="button" className="btn primary" aria-label="Save diet and allergies"
              disabled={!restrictionsChanged || restrictionSave.status === 'saving'}
              aria-busy={restrictionSave.status === 'saving'} onClick={saveRestrictions}>
              {restrictionSave.status === 'saving' ? 'Saving…' : 'Save'}
            </button>
          </div>
          {restrictionSave.error && <p role="alert" className="error">{restrictionSave.error}</p>}
          {restrictionSave.status === 'saved' && <p role="status" className="muted small">Saved</p>}
        </header>
        <h3 className="small taste-subhead">Dietary preferences</h3>
        <div className="taste-chips">
          {DIETS.map((d) => (
            <button
              key={d}
              type="button"
              className="taste-chip"
              disabled={restrictionSave.status === 'saving'}
              aria-pressed={diet.includes(d)}
              onClick={() => changeDiet({ diet: toggle(diet, d), allergies })}
            >
              {vocabLabel(d)}
            </button>
          ))}
        </div>
        <h3 className="small taste-subhead">Allergies</h3>
        <div className="taste-chips">
          {ALLERGIES.map((a) => (
            <button
              key={a}
              type="button"
              className="taste-chip"
              disabled={restrictionSave.status === 'saving'}
              aria-pressed={allergies.includes(a)}
              onClick={() => changeDiet({ diet, allergies: toggle(allergies, a) })}
            >
              {vocabLabel(a)}
            </button>
          ))}
        </div>
      </section>

      <section className="card stack" aria-labelledby="taste-cuisines">
        <header className="taste-save">
          <div className="row">
            <h2 id="taste-cuisines" className="display small">Cuisines</h2>
            {cuisinesChanged && cuisineSave.status !== 'saving' &&
              <button type="button" aria-label="Discard cuisines" onClick={() => {
                setCuisineSave(IDLE);
                update(d => ({ ...d, overrides: undefined }));
              }}>Discard</button>}
            <button
              type="button"
              className="btn primary"
              aria-label="Save cuisines"
              aria-busy={cuisineSave.status === 'saving'}
              disabled={!cuisinesChanged || cuisineSave.status === 'saving'}
              onClick={saveCuisines}
            >
              {cuisineSave.status === 'saving' ? 'Saving…' : 'Save'}
            </button>
          </div>
          {cuisineSave.error && <p role="alert" className="error">{cuisineSave.error}</p>}
          {cuisineSave.status === 'saved' && <p role="status" className="muted small">Saved</p>}
        </header>
        <p className="muted small">Your choices override your rankings.</p>
        <ul className="taste-rows">
          {rows.map((cuisine) => (
            <li key={cuisine} className="taste-row">
              <span>{cuisine}</span>
              <select
                disabled={cuisineSave.status === 'saving'}
                aria-label={cuisine}
                value={overrides[cuisine] ?? ''}
                onChange={(e) => setLevel(cuisine, e.target.value)}
              >
                <option value="">No preference</option>
                {TASTE_LEVELS.map((level) => (
                  <option key={level} value={level}>{LEVEL_LABELS[level]}</option>
                ))}
              </select>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
