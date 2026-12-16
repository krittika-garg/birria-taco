import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CancelMeal, ShareChange } from './GroupDinner';
import { GuestTimes, slotOf } from './GuestTimes';
import { Cover, mealTitle, slotLabel, type Availability, type Plan } from './GroupPlan';

type Save = (plan: Plan) => boolean;

// Links represent a choice, not identity. Match changes by the random form
// source only. The host must confirm who sent the first message.
export function readAvailability(plan: Plan, hash: string) {
  const params = new URLSearchParams(hash.slice(1));
  const source = params.get('source') ?? '';
  const revision = Number(params.get('revision'));
  const raw = params.get('times');
  const times = raw === 'none' ? [] : (raw ?? '').split(',');
  if (params.get('reply') !== '~times' || Array.from(params.keys()).length !== 6 ||
      !plan.reference || params.get('ref') !== plan.reference || params.get('version') !== String(plan.revision ?? 0) ||
      !/^[a-f0-9]{16}$/.test(source) || !Number.isSafeInteger(revision) || revision <= 0 ||
      new Set(times.map(slotOf)).size !== times.length || times.some(t => !plan.times?.includes(slotOf(t))))
    return 'Ask for a reply to the current poll.';
  const previous = plan.availability?.find(a => a.source === source);
  if (previous && previous.revision >= revision) {
    if (previous.removed) return 'This reply was removed.';
    if (previous.revision > revision) return 'A newer reply is saved here.';
    return previous.times.join() === times.join() ? 'This reply is already recorded.' : 'Conflicting replies. Ask for a new one.';
  }
  return { source, revision, times, previous: previous?.removed ? undefined : previous };
}

const responseLabel = (value: string) => (value.startsWith('?') ? 'Maybe: ' : 'Yes: ') + slotLabel(slotOf(value));

function Review({ plan, save }: { plan: Plan; save: Save }) {
  const { hash, pathname } = useLocation();
  const parsed = readAvailability(plan, hash);
  const [guest, name] = useState('');
  const [message, show] = useState('');
  const [done, finish] = useState(false);
  const goBack = <Link replace className="btn" to={pathname}>{done ? 'View results' : 'Dismiss'}</Link>;
  if (done || typeof parsed === 'string') return <>
    <p role="status">{typeof parsed === 'string' && !done ? parsed : 'Availability saved on this device.'}</p>{goBack}
  </>;
  const { source, revision, previous, times } = parsed;
  const sender = previous?.guest ?? guest.trim();
  const answers = plan.availability ?? [];
  const duplicate = !previous && answers.some(a => !a.removed && a.guest.toLowerCase() === sender.toLowerCase());
  function record() {
    const answer: Availability = { guest: sender, source, revision, times };
    if (!save({ ...plan, availability: [...answers.filter(a => a.source !== source), answer] }))
      show('Couldn’t save on this device. Try again.');
    else finish(true);
  }
  return <section className="meal-review-time">
    <h2>{previous ? 'Replace ' + sender + '’s reply?' : 'Who sent this?'}</h2>
    {!previous && <input aria-label="Guest name" placeholder="Guest name" maxLength={40} value={guest} onChange={e => name(e.target.value)} />}
    {previous && <p className="meal-note">Previous reply: {previous.times.map(responseLabel).join(' / ') || 'None work'}</p>}
    <div className="meal-slot-list">{times.length ? times.map(t => <time key={t}>{responseLabel(t)}</time>) : 'None work'}</div>
    {duplicate && <p role="alert">That name is already in the poll. Remove the earlier reply first or add a last name.</p>}
    {message && <p role="alert">{message}</p>}
    <button className="btn primary" disabled={!sender || duplicate} onClick={record}>{previous ? 'Replace availability' : 'Record availability'}</button>
    {goBack}
  </section>;
}

export function PollRoom({ plan, save }: { plan: Plan; save: Save }) {
  const { hash } = useLocation();
  const rows = plan.availability ?? [];
  const answers = rows.filter(a => !a.removed);
  const [choice, choose] = useState('');
  const [now, tick] = useState(Date.now);
  const confirm = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (choice) confirm.current?.scrollIntoView?.({ block: 'nearest' });
  }, [choice]);
  const next = plan.times?.find(t => Date.parse(t) > now);
  useEffect(() => {
    if (!next) return;
    const timer = setTimeout(() => tick(Date.now()), Math.min(86400000, Date.parse(next) - now + 1));
    return () => clearTimeout(timer);
  }, [next, now]);
  const [error, fail] = useState('');
  const review = hash.startsWith('#reply=');
  const missing = answers.filter(a => !a.times.map(slotOf).includes(choice)).map(a => a.guest);
  const [removing, remove] = useState('');
  const overlap = plan.times?.some(t => Date.parse(t) > now && answers.every(a => a.times.includes(t)));
  const hint = !next ? 'Edit to suggest new dates.' : !answers.length ? 'Open reply links on this device.' :
    !overlap ? 'No time works for everyone yet.' : '';
  return <>
    <div className="meal-poll-head">
      <div className="meal-cover"><Cover index={plan.cover} venue={!plan.cover ? plan.pin.venue : undefined} dish={plan.pin.dish} priority /></div>
      <div><span className="meal-kicker">Time poll</span>
        <h1 className="display">{mealTitle(plan)}</h1>{plan.pin.name && <p>{plan.pin.name}</p>}</div>
    </div>
    {review && !next ? <><p role="status">All proposed times have passed.</p><Link replace className="btn" to={'/groups/' + plan.id}>Dismiss</Link></> : review ? <Review plan={plan} save={save} /> : !plan.hosting ? <>
      <div className="meal-slot-list">{plan.times?.map(t => <time key={t}>{slotLabel(t)}</time>)}</div>
      <GuestTimes invite={plan} />
    </> : <>
      {plan.replyBy && <p className="meal-note">Replies requested by {slotLabel(plan.replyBy)}</p>}
      {next && <ShareChange plan={plan} />}
      <section className="meal-results">
        <h2>{!next ? 'All times passed' : answers.length ? answers.length + (answers.length === 1 ? ' reply' : ' replies') : 'Find a time'}{answers.length > 0 && <span aria-hidden="true">Yes</span>}</h2>
        {hint && <p className="meal-note">{hint}</p>}
        {plan.times?.map(slot => {
          const names = answers.filter(a => a.times.includes(slot)).map(a => a.guest);
          const maybe = answers.filter(a => a.times.includes('?' + slot)).map(a => a.guest);
          const expired = Date.parse(slot) <= now;
          return <button key={slot} disabled={expired} aria-pressed={choice === slot} onClick={() => choose(choice === slot ? '' : slot)}>
            <i aria-hidden="true" className={choice === slot ? 'ph ph-check' : ''} />
            <span>{slotLabel(slot)}{expired ? <small>Passed</small> : !!names.length && <small>{names.join(', ')}</small>}
              {!expired && !!maybe.length && <small>Maybe: {maybe.join(', ')}</small>}</span>
            {!!answers.length && <strong aria-label={names.length + ' yes'}>{names.length}</strong>}
          </button>;
        })}
      </section>
      {!!choice && <>
        <p className="meal-note" role="status">{missing.length > 0 && <>Unavailable for this time: {missing.join(', ')}. </>}This closes the poll. Share your decision with guests.</p>
        <button ref={confirm} className="btn primary" disabled={Date.parse(choice) <= now} onClick={() => {
          if (Date.parse(choice) <= Date.now()) return fail('Choose a future time.');
          if (!save({ ...plan, times: undefined, availability: undefined, replyBy: undefined, when: choice, schedule: (plan.schedule ?? 0) + 1 }))
            fail('Couldn’t save this time. Try again.');
        }}>Confirm time</button>
      </>}
      {!!answers.length && <section className="meal-replies" aria-label="Guest replies">
        <h2>Guests</h2>
        {answers.map(a => {
          const yes = a.times.filter(t => !t.startsWith('?')).length;
          const maybe = a.times.length - yes;
          const summary = [yes && yes + ' yes', maybe && maybe + ' maybe'].filter(Boolean).join(', ');
          return <div key={a.source}>
            <span><strong>{a.guest}</strong><small>{summary || 'None work'}</small></span>
            {removing === a.source ? <div className="meal-remove" ref={node => node?.scrollIntoView?.({ block: 'nearest' })}>
              <button onClick={() => remove('')}>Keep</button>
              <button onClick={() => {
                if (save({ ...plan, availability: rows.map(row => row === a ? { ...row, guest: '', times: [], removed: true } : row) }))
                  remove('');
                else fail('Couldn’t remove this reply. Try again.');
              }}>Confirm removal</button>
            </div> : <button aria-label={'Remove reply from ' + a.guest} onClick={() => remove(a.source)}>Remove</button>}
          </div>;
        })}
      </section>}
      {error && <p role="alert">{error}</p>}
      <CancelMeal plan={plan} save={save} />
    </>}
  </>;
}
