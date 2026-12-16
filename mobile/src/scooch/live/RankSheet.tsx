import { Branch } from './Branch';
import { Photo } from './Photo';
import { useRef, useState } from 'react';
import { placeActions, verdicts as labels } from './placeActions';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import type { Answer, Bucket, Restaurant } from '../../api/endpoints';
import type { Phase } from '../../screens/Rank';

type Props = {
  phase: Exclude<Phase, { kind: 'loading' | 'pick' }>;
  busy: boolean;
  begin: (place: Restaurant, bucket: Bucket) => void;
  answer: (answer: Answer) => void;
  initial?: Bucket;
  another?: Restaurant;
  error: string;
};

export function RankSheet({ phase, busy, begin, answer, error, initial, another }: Props) {
  const [choice, select] = useState(initial);
  const { place } = phase;
  const { state } = useLocation();
  const navigate = useNavigate();
  const prompt = useRef<HTMLDialogElement>(null);
  const leave = () => state?.returnBack ? navigate(-1) : navigate('/list', { replace: true });
  const { plan, post } = placeActions(place.name, place.venue_id, place._id, phase.kind === 'done' ? phase.position + 1 : undefined);
  return <>
    <div className="sc__stack" aria-hidden="true"><Photo id={place.venue_id} /></div>
    <main className="sc__sheet sc__sheet--large rank-sheet">
      <div className="cr-sheet" aria-busy={busy} data-phase={phase.kind}>
        <header className="cr-sheet__head">
          <button className="cr-icon-btn" aria-label="Close" disabled={busy} onClick={() => phase.kind === 'compare' ? prompt.current?.showModal() : leave()}>
            <i className="ph-bold ph-x cr-ico" />
          </button>
          <span className="cr-t-headline">{phase.kind === 'done' ? 'Rank saved' : phase.kind === 'compare' ? 'Compare visits' : place.name}</span>
        </header>
        {error && <p role="alert" className="error">{error}</p>}
        {phase.kind === 'bucket' && <>
          <div className="rank-image"><Photo id={place.venue_id} /></div>
          <h1 className="pa-serif cr-t-title2">How was it?</h1>
          <small className="rank-address">{place.venue_id ? <Branch place={place} /> : [place.cuisine, place.city].filter(Boolean).join(", ")}</small>
          <fieldset className="cr-col verdicts" aria-label="How was it?">
            {(Object.keys(labels) as Bucket[]).map(bucket =>
              <label className="cr-row cr-t-headline" key={bucket}>
                {labels[bucket]}
                <input type="radio" name="verdict" checked={choice === bucket} disabled={busy} onChange={() => select(bucket)} />
              </label>)}
          </fieldset>
          <button className="cr-btn cr-press cr-btn--primary cr-btn--lg" disabled={busy || !choice}
            onClick={() => choice && begin(place, choice)}>Next</button>
        </>}
        {phase.kind === 'compare' && <>
          <h1 className="pa-serif cr-t-title2">Which was better?</h1>
          <div className="duel" key={phase.asked}>
            {[place, phase.other].map((r, i) =>
              <button key={r._id} className="cr-press" aria-pressed={phase.bitten === (i ? 'old' : 'new')} disabled={busy} onClick={() => answer(i ? 'worse' : 'better')}>
                <span className="cr-photo" data-initial={r.name.trim().charAt(0)} aria-hidden="true"><Photo id={r.venue_id} /></span>
                <span className="duel-name"><b>{r.name}</b><small>{place.name === phase.other.name ? <Branch place={r} /> : r.cuisine}</small></span>
              </button>)}
          </div>
          <button className="cr-btn cr-btn--lg" disabled={busy} onClick={() => answer('same')}>Too close to call</button>
        </>}
        {phase.kind === 'done' && <>
          <div className="rank-image"><Photo id={place.venue_id} /></div>
          <h1 className="pa-serif cr-t-title2 rk--moment" role="status">{place.name} lands at #{phase.position + 1}</h1>
          <div className="venue-actions">
            <Link replace to={post} state={{ returnBack: true }}><i className="ph ph-pencil-simple" />Write a post</Link>
            <Link replace to={plan} state={{ returnBack: true }}><i className="ph ph-calendar-blank" />Plan a meal</Link>
          </div>
          {another && <Link className="cr-btn" to={'/rank?id=' + encodeURIComponent(another._id)}
            state={{ returnBack: true }} replace>Rank {another.name}</Link>}
          <Link className="cr-btn cr-btn--primary cr-btn--lg" to="/list" replace>Back to my list</Link>
        </>}
      </div>
      <dialog ref={prompt} className="venue-panel" aria-label="Stop comparing?" closedby="any">
        <h2>Stop comparing?</h2>
        <p>The visit stays in Lists. You’ll start the comparisons over next time.</p>
        <div className="cr-col">
          <button className="cr-btn" onClick={() => prompt.current?.close()}>Keep comparing</button>
          <button className="cr-btn cr-btn--danger" onClick={leave}>Stop for now</button>
        </div>
      </dialog>
    </main>
  </>;
}
