import { useCallback, useState } from 'react';
import { useHref, useLocation, useNavigate } from 'react-router-dom';
import { GroupSheet } from './GroupSheet';
import { books, store, ReviewReply, Choices, ShareText, type Answer } from './GroupLogistics';
import { mealReference, whenLabel, plans, type Plan, type Invitation } from './GroupPlan';

// An RSVP has no bearer token. The sender's name and optional message stay
// out of the URL, as do the suggested guest list and exact street.
export function GuestReply({ invite }: { invite: Invitation }) {
  const [open, show] = useState(false);
  const close = useCallback(() => show(false), []);
  const [answer, choose] = useState<Answer>();
  const [name, identify] = useState('');
  const [note, write] = useState('');
  const [review, preview] = useState(false);
  const [source, renew] = useState(() => mealReference().slice(0, 16));
  const [revision, advance] = useState(0);
  const { room, host } = invite.handoff!;
  const path = useHref('/groups/' + room);
  const zone = new Intl.DateTimeFormat('en-US', { timeZoneName: 'short' }).formatToParts(new Date(invite.when)).find(p => p.type === 'timeZoneName');
  const when = whenLabel(invite.when) + (zone ? ' ' + zone.value : '');
  const fields = new URLSearchParams({ source, revision: String(revision),
    schedule: String(invite.schedule ?? 0), ref: invite.reference!, version: String(invite.revision ?? 0),
    answer: answer?.choice ?? '', plus: answer?.plus ? '1' : '0' });
  const message = [name.trim() + ' · ' + answer?.choice, answer?.plus && 'Could I bring one more person?',
    invite.title, when, invite.pin.name && (invite.fixed ? invite.pin.name : 'Suggested · ' + invite.pin.name), note.trim()].filter(Boolean).join('\n');
  return <>
    <button className="btn primary" aria-haspopup="dialog" onClick={() => { preview(false); show(true); }}>
      {revision ? 'Edit guest reply' : 'Reply as a guest'}
    </button>
    {open && <GroupSheet heading={review ? 'Review reply' : 'Can you make it?'} close={close} cover={invite.cover}>
      <div className="meal-scroll meal-tools meal-guest-form" key={String(review)}>
        {review ? <>
          <h2>For @{host}</h2>
          <p className="guest-message">{message}</p>
          <p className="meal-note">Send the message and link privately for the host to record. Clearing this form won’t recall a message.</p>
          <ShareText label={typeof navigator.share === 'function' ? 'Share reply' : 'Copy reply'} text={message + '\n' + location.origin + path + '#reply=~guest&' + fields} />
          <button className="btn" onClick={() => preview(false)}>Edit reply</button>
          <button className="btn link" onClick={() => {
            identify(''); write(''); choose(undefined); advance(0); renew(mealReference().slice(0, 16)); history.back();
          }}>Clear this form</button>
        </> : <>
          <h2>{invite.title}</h2>
          <p>{when}</p>
          <Choices answer={answer} change={(choice, plus) => choose({ choice, plus, schedule: invite.schedule ?? 0 })} />
          <input className="meal-copy" aria-label="Your name" placeholder="Your name" maxLength={48} value={name} onChange={e => identify(e.target.value)} />
          <textarea aria-label="Message for the host" className="meal-copy" value={note} maxLength={240}
            placeholder="Suggest a time or ask about food or access" onChange={e => write(e.target.value)} />
          <p className="meal-note">You’ll share this yourself. Joining the vote requires an account.</p>
          <button className="btn primary" disabled={!answer || !name.trim()} onClick={() => { advance(n => n + 1); preview(true); }}>Review reply</button>
        </>}
      </div>
    </GroupSheet>}
  </>;
}

// The host supplies the label from the sender, never from an account lookup.
export function GuestReview({ plan, owner }: { plan: Plan; owner: string }) {
  const { hash, pathname, state } = useLocation();
  const navigate = useNavigate();
  const dismiss = () => navigate(pathname, { replace: true, state });
  const [error, fail] = useState('');
  const [name, identify] = useState('');
  const [book, refresh] = useState(() => books(owner)[plan.id] ?? {});
  const fields = new URLSearchParams(hash.slice(1));
  const source = fields.get('source');
  const key = '~' + source;
  const saved = book[key];
  const guest = saved?.guest ?? name.trim();
  const answer = fields.get('answer');
  const revision = Number(fields.get('revision'));
  const schedule = plan.schedule ?? 0;
  const [opened] = useState(Date.now);
  const invalid = !source || !/^[a-f0-9]{16}$/.test(source) || !Number.isSafeInteger(revision) || revision <= 0 ||
    !plan.reference || fields.get('ref') !== plan.reference || fields.get('reply') !== '~guest' ||
    (answer !== 'Going' && fields.get('plus') === '1') || !['0', '1'].includes(fields.get('plus') ?? '') || !['Going', 'Maybe', 'Can’t go'].includes(answer ?? '');
  const stale = plan.cancelled || fields.get('version') !== String(plan.revision ?? 0) ||
    fields.get('schedule') !== String(schedule) || Date.parse(plan.when) + 10800000 <= opened;
  const sameName = !saved && Object.values(book).some(r => r.guest?.toLowerCase() === guest.toLowerCase());
  const incoming: Answer = { guest, schedule, choice: answer as Answer['choice'], source: source ?? '', revision,
    plus: answer === 'Going' && fields.get('plus') === '1' };
  function accept(confirmed: Answer) {
    if (invalid || stale || !guest || sameName) return;
    const latest = plans(owner).find(p => p.id === plan.id);
    const current = books(owner)[plan.id] ?? {};
    if (!latest || latest.cancelled || latest.revision !== plan.revision || latest.reference !== plan.reference ||
      Date.parse(plan.when) + 10800000 <= Date.now()) return fail('This plan changed. Ask for a new reply.');
    if (JSON.stringify(book) !== JSON.stringify(current)) {
      refresh(current);
      return fail('Guest replies changed. Check again before recording.');
    }
    try {
      store(owner, plan.id, { ...current, [key]: confirmed });
      navigate(pathname, { replace: true, state: { ...state, recordedGuest: key } });
    } catch { fail('Couldn’t save here. Try again.'); }
  }
  return <section className="meal-receipt guest-review">
    {invalid ? <p>Incomplete reply or different meal. Check with the sender.</p> :
      stale ? <p>This reply is for an earlier plan. Check with the guest.</p> :
      <>
        {!saved && <>
          <p className="meal-note">Confirm who sent this reply.</p>
          <input className="meal-copy" aria-label="Guest name" value={name} maxLength={48} placeholder="Guest name" onChange={e => identify(e.target.value)} />
        </>}
        {sameName ? <p role="alert">Already listed. Edit their saved reply in Guests, or add a surname for another person.</p> :
          guest ? <ReviewReply name={key} incoming={incoming} saved={saved?.schedule === schedule ? saved : undefined} accept={accept} /> :
          <strong>{answer}{incoming.plus && ' · +1 requested'}</strong>}
      </>}
    {error && <p role="alert">{error}</p>}
    <button className="btn link" onClick={dismiss}>Dismiss</button>
  </section>;
}
