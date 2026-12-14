import { useState } from 'react';
import { motion } from 'motion/react';
import { CookieMark } from '../components/Cookie';
import { Icon } from '../components/Icon';
import { RollingNumber } from '../components/RollingNumber';
import { Screen } from '../components/Screen';
import { spring } from '../motion';
import { group } from '../mock';

/** Group decide: recommended cuisine plus a vote. Mock data until the endpoints are wired. */
export function Groups() {
  const [myVote, setMyVote] = useState('a');
  const options = group.options.map((o) => ({ ...o, votes: o.othersVotes + (o.id === myVote ? 1 : 0) }));
  const total = Math.max(1, options.reduce((sum, o) => sum + o.votes, 0));
  const leader = [...options].sort((a, b) => b.votes - a.votes)[0];

  return (
    <Screen title={group.name}>
      <div className="members">
        <span className="avatars" aria-hidden="true">
          {group.members.map((m, i) => <span key={m} className={`avatar c${i}`}>{m}</span>)}
        </span>
        <span className="footnote">{group.members.length} here · {group.voted} voted<br />Ends in {group.endsIn}</span>
      </div>

      <section className="pick">
        <h2>Best for everyone: {group.pick.cuisine}</h2>
        <p>{group.pick.why} Fair midpoint: {group.pick.midpoint}.</p>
        <span className="pick-cookie"><CookieMark size={150} mood="liked" /></span>
      </section>

      <section aria-labelledby="vote-title">
        <h2 id="vote-title" className="title">Vote on a spot</h2>
        <ul className="stack">
          {options.map((o) => {
            const mine = o.id === myVote;
            return (
              <li key={o.id}>
                <button className="vote" aria-pressed={mine} onClick={() => setMyVote(o.id)}>
                  <motion.span className="vote-fill" aria-hidden="true" initial={false}
                    animate={{ x: `${(o.votes / total) * 100 - 100}%` }} transition={spring.gentle} />
                  <span className="vote-mark">
                    {mine && <motion.span initial={{ scale: 0.3 }} animate={{ scale: 1 }} transition={spring.bouncy}><Icon name="check" size={16} /></motion.span>}
                  </span>
                  <span className="place-text">
                    <span className="headline">{o.name}</span>
                    <span className="footnote">{o.meta}</span>
                  </span>
                  <span className="vote-count"><RollingNumber value={String(o.votes)} label={`${o.votes} ${o.votes === 1 ? 'vote' : 'votes'}`} /></span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
      <button className="btn primary">Lock it in: {leader.name}</button>
    </Screen>
  );
}
