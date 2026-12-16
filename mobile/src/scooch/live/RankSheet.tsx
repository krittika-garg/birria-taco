import { Photo } from './Photo';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Answer, Bucket, Restaurant } from '../../api/endpoints';
import type { Phase } from '../../screens/Rank';

type Props = {
  phase: Exclude<Phase, { kind: 'loading' | 'pick' }>;
  busy: boolean;
  begin: (place: Restaurant, bucket: Bucket) => void;
  answer: (answer: Answer) => void;
};

const labels = { liked: 'Would go back', fine: 'Once was enough', disliked: 'Skip it' };

export function RankSheet({ phase, busy, begin, answer }: Props) {
  const [choice, select] = useState<Bucket>();
  const { place } = phase;
  return <>
    <div className="sc__stack" aria-hidden="true"><Photo id={place.venue_id} /></div>
    <main className="sc__sheet sc__sheet--large rank-sheet">
      <div className="cr-sheet">
        <header className="cr-sheet__head">
          <span className="cr-t-headline cr-grow">{place.name}</span>
          <Link className="cr-icon-btn" to="/list" aria-label="Close" replace><i className="ph-bold ph-x cr-ico" /></Link>
        </header>
        {phase.kind === 'bucket' && <>
          <Photo id={place.venue_id} size={108} />
          <h1 className="pa-serif cr-t-title2">How was it?</h1>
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
              <button key={r._id} className="cr-press" disabled={busy} onClick={() => answer(i ? 'worse' : 'better')}>
                <span className="cr-photo"><Photo id={r.venue_id} /></span>
                <span className="cr-scrim" />
                <span className="hero-over"><b>{r.name}</b><small>{r.cuisine}</small></span>
              </button>)}
          </div>
          <button className="cr-btn cr-btn--lg" disabled={busy} onClick={() => answer('same')}>Too close to call</button>
        </>}
        {phase.kind === 'done' && <>
          <Photo id={place.venue_id} size={140} />
          <span className="rk rk--moment" aria-hidden="true"><span className="rk__n">{phase.position + 1}</span></span>
          <h1 className="pa-serif cr-t-title2" role="status">{place.name} lands at #{phase.position + 1}</h1>
          <Link className="cr-btn cr-btn--primary cr-btn--lg" to="/list" replace>Back to my list</Link>
        </>}
      </div>
    </main>
  </>;
}
