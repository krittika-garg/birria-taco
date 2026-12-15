import { Photo } from './Photo';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { RankPhoto } from '../Ranking';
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
  const [choice, select] = useState<Bucket>('liked');
  const step = phase.kind === 'bucket' ? 2 : phase.kind === 'compare' ? 3 : 4;
  return <>
    <div className="sc__stack" aria-hidden="true">
      <div className="cr-photo" style={{ height: 300, aspectRatio: 'auto', borderRadius: 0 }}>
        <Photo id={phase.place.venue_id}><img src="/scooch/r-birria-landia.jpg" alt="" /></Photo>
      </div>
    </div>
    <main className="sc__sheet sc__sheet--large">
    <div className="cr-sheet" style={{ paddingBottom: 34 }}>
      <span className="cr-sheet__grabber" />
      <header className="cr-sheet__head">
        <Link className="cr-icon-btn cr-glass cr-lens" to="/list" aria-label="Back">
          <i className="ph ph-caret-left cr-ico" />
        </Link>
        <span className="cr-t-headline cr-grow cr-ellipsis" style={{ textAlign: 'center' }}>{phase.place.name}</span>
        <Link className="cr-icon-btn cr-glass cr-lens" to="/list" aria-label="Close"><i className="ph-bold ph-x cr-ico" /></Link>
      </header>
      {step < 4 && <div className="cr-progress" aria-label={'Step ' + step + ' of 4'}>
        {[1, 2, 3, 4].map(i => <i key={i} style={i <= step ? { background: 'var(--label)' } : undefined} />)}
      </div>}
      {phase.kind === 'bucket' && <>
        <div className="cr-row" style={{ gap: 12 }}>
          <div className="cr-photo" style={{ width: 56, height: 56, borderRadius: 12 }}>
            <Photo id={phase.place.venue_id}><img src="/scooch/r-birria-landia.jpg" alt="Illustrative photo" /></Photo>
          </div>
          <span className="cr-col"><span className="cr-t-title2 pa-serif">How was it?</span>
            <span className="cr-t-foot">{phase.place.cuisine || phase.place.city}</span></span>
        </div>
        <div className="cr-col verdicts" role="radiogroup" aria-label="How was it?">
          {(Object.keys(labels) as Bucket[]).map(bucket =>
            <button className="cr-row cr-press" role="radio" aria-checked={choice === bucket}
              disabled={busy} key={bucket} onClick={() => select(bucket)}>
              <span className="pa-dot" /><span className="cr-t-headline cr-grow">{labels[bucket]}</span>
              {choice === bucket && <i className="ph-fill ph-check-circle cr-ico" />}
            </button>)}
        </div>
        <span className="cr-grow" />
        <button className="cr-btn cr-press cr-btn--primary cr-btn--lg" disabled={busy}
          onClick={() => begin(phase.place, choice)}>Next</button>
      </>}
      {phase.kind === 'compare' && <>
        <span className="cr-t-title2 pa-serif" style={{ textAlign: 'center' }}>Which was better?</span>
        <div className="duel" key={phase.asked}>
          {[phase.place, phase.other].map((r, i) =>
            <button key={r._id} className="cr-press" disabled={busy} onClick={() => answer(i ? 'worse' : 'better')}>
              <span className="cr-photo"><Photo id={r.venue_id}><img src={i ? '/scooch/r-tacombi.jpg' : '/scooch/r-birria-landia.jpg'} alt="Illustrative photo" /></Photo></span>
              <span className="cr-scrim" />
              <span className="hero-over"><b>{r.name}</b><small>{r.cuisine}</small></span>
            </button>)}
          <span className="cr-glass">or</span>
        </div>
        <button className="cr-btn cr-btn--sm" style={{ alignSelf: 'center' }} disabled={busy}
          onClick={() => answer('same')}>Too close to call</button>
        <Link className="btn link" to="/list">Place it later</Link>
      </>}
      {phase.kind === 'done' && <>
        <RankPhoto name={phase.place.name} venue={phase.place.venue_id}>
          <span className="cr-verdict cr-verdict--back cr-verdict--over">{labels[choice]}</span>
        </RankPhoto>
        <span className="rk rk--moment"><span className="rk__n">{phase.position + 1}</span></span>
        <strong style={{ textAlign: 'center' }}>{phase.place.name} lands at #{phase.position + 1}</strong>
        <span className="cr-grow" />
        <Link className="cr-btn cr-btn--primary cr-btn--lg" to="/list">Back to my list</Link>
      </>}
    </div>
    </main>
  </>;
}
