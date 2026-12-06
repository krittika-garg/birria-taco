import { useState } from 'react';
import { group } from '../mock';

/** Group decide: recommended cuisine plus a vote. Mock data until the endpoints are wired. */
export function Groups() {
  const [myVote, setMyVote] = useState('a');
  const options = group.options.map((o) => ({ ...o, votes: o.othersVotes + (o.id === myVote ? 1 : 0) }));
  const total = Math.max(1, options.reduce((sum, o) => sum + o.votes, 0));
  const leader = [...options].sort((a, b) => b.votes - a.votes)[0];

  return (
    <main className="screen">
      <span className="eyebrow">Group · ends in {group.endsIn}</span>
      <h1 className="display">{group.name}</h1>
      <div className="row start">
        <span className="avatars">
          {group.members.map((m, i) => <span key={m} className={`avatar c${i}`}>{m}</span>)}
        </span>
        <span className="muted">{group.members.length} here · {group.voted} voted</span>
      </div>

      <div className="banner tall">
        <span className="eyebrow light">Best for everyone</span>
        <strong className="display small">{group.pick.cuisine}</strong>
        <span>{group.pick.why} Fair midpoint: {group.pick.midpoint}.</span>
      </div>

      <h2 className="display small">Vote on a spot</h2>
      <ul className="cards">
        {options.map((o) => (
          <li key={o.id}>
            <button className={o.id === myVote ? 'card vote chosen' : 'card vote'} aria-pressed={o.id === myVote} onClick={() => setMyVote(o.id)}>
              <span className="row">
                <span className="stack tight">
                  <span className="card-title">{o.name}</span>
                  <span className="muted small">{o.meta}</span>
                </span>
                <span className="score">{o.votes}</span>
              </span>
              <span className="bar"><span style={{ width: `${(o.votes / total) * 100}%` }} /></span>
            </button>
          </li>
        ))}
      </ul>
      <button className="btn primary">Lock it in: {leader.name}</button>
    </main>
  );
}
