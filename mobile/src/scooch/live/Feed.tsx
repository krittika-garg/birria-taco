import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getFeed, getPrediction, getSimilarity } from '../../api/endpoints';
import { PartScoWmScoScooch, PartSvg } from '../Brand';
import { Load } from './Load';

const verdict = { liked: 'Would go back', fine: 'Once was enough', disliked: 'Skip it' };

export function Prediction({ id }: { id: string }) {
  return <Load read={() => getPrediction(id)}>{({ name, score, method }) =>
    <div className="cr-col">
      <strong>{name}</strong>
      <span className="cr-t-sub">{score === null ? 'Not enough data to predict your score.' :
        (method === 'ranked' ? 'Your score' : 'Predicted from ' + (method === 'neighbors' ? 'friends' : 'cuisine')) +
        ' · ' + score.toFixed(1) + '/10'}</span>
    </div>}
  </Load>;
}

function TasteMatch({ user }: { user: string }) {
  return <Load read={() => getSimilarity(user)}>{({ score, method, overlap }) =>
    <span className="cr-t-foot">{method === 'none' ? 'Not enough shared tastes yet.' :
      `Taste similarity · ${score.toFixed(2)} (−1 to 1) by ${method === 'tau' ? 'rankings' : 'cuisine'}`} · {overlap} shared places</span>}
  </Load>;
}

export function Feed() {
  const [open, setOpen] = useState('');
  return <main className="sc__scroll" style={{ gap: 12 }}>
    <header className="sc__top">
      <span className="cr-grow">{PartScoWmScoScooch}</span>
      <Link className="cr-icon-btn cr-glass cr-lens" to="/friends" aria-label="Find friends">
        <i className="ph ph-user-plus cr-ico" aria-hidden="true" />
      </Link>
      <Link className="ct-plan qp-plus" to="/groups" aria-label="Plan a meal">
        <i className="ph-bold ph-plus" aria-hidden="true" />
      </Link>
    </header>
    <nav className="feed-tabs" style={{ marginTop: -6 }}><Link to="/feed" aria-current="page">Following</Link></nav>
    <Load read={getFeed}>{events => events.length ? events.map(({ restaurantId, user, bucket, rankedAt }) =>
      <article key={restaurantId} className="post">
        <div className="post__head">
          <span className="cr-avatar cr-avatar--md">{user[0].toUpperCase()}</span>
          <span className="cr-t-sub cr-grow"><b>@{user}</b> ranked a place</span>
          <time className="cr-t-foot" dateTime={rankedAt}>{new Date(rankedAt).toLocaleDateString()}</time>
        </div>
        <div className="cr-card stack" style={{ padding: 16 }}>
          <span className="cr-verdict">{verdict[bucket]}</span>
          {open === restaurantId && <>
            <Prediction id={restaurantId} />
            <TasteMatch user={user} />
          </>}
          <button className="cr-btn cr-btn--sm" aria-expanded={open === restaurantId}
            onClick={() => setOpen(open === restaurantId ? '' : restaurantId)}>
            {open === restaurantId ? 'Hide details' : 'See place & taste match'}
          </button>
        </div>
      </article>) : <div className="empty f2-empty f5-empty">
        <span className="pc-seat">{PartSvg}</span>
        <span className="cr-t-title3 pc-serif">Your table is still filling up</span>
        <span className="cr-t-sub" style={{ maxWidth: 280 }}>Follow friends and their ranks land here.</span>
        <Link className="cr-btn cr-press cr-btn--primary" to="/friends">
          <i className="ph-bold ph-user-plus cr-ico--sm" aria-hidden="true" />Find friends
        </Link>
      </div>}
    </Load>
  </main>;
}
