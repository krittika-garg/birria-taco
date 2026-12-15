import { useCallback, useEffect, useState } from 'react';
import { useHref } from 'react-router-dom';
import { searchVenues, type Venue } from '../api/endpoints';
import { useAuth } from '../auth/useAuth';
import { Load } from '../scooch/live/Load';
import { GroupSheet } from './GroupSheet';
import { books, ShareText } from './GroupLogistics';
import { invitePreview, localDate, mealTitle, useBranch, whenLabel, type Plan, type Pin } from './GroupPlan';

type Save = (next: Plan) => boolean;

export function ShareChange({ plan }: { plan: Plan }) {
  const [open, setOpen] = useState(false);
  const [include, setInclude] = useState(false);
  const close = useCallback(() => { setOpen(false); setInclude(false); }, []);
  const path = useHref('/join/update');
  const host = useAuth().session?.username;
  // Never send a private saved ID, the guest checklist or a join token in an itinerary.
  const pin = plan.winner ? plan.winningPin ?? { name: plan.winner } : plan.pin;
  const preview = { ...plan, fixed: !!plan.winner || plan.fixed, pin, note: include ? plan.note : undefined };
  const street = useBranch(open ? pin : undefined);
  const link = plan.reference ? location.origin + path + invitePreview(preview,
    host && plan.hosting ? { room: plan.id, host, address: street } : undefined) : undefined;
  const label = plan.cancelled ? 'Share cancellation' : 'Share update';
  const text = [(plan.cancelled ? 'Cancelled · ' : 'Updated · ') + mealTitle(plan), whenLabel(plan.when), pin.name, link ?? preview.note];
  return <>
    <button className="meal-more" aria-haspopup="dialog" onClick={() => setOpen(true)}><i className="ph ph-export" />{label}</button>
    {open && <SharePreview plan={preview} host={host} address={street} note={plan.note} toggle={setInclude} close={close}>
      <ShareText key={link} label={link ? 'Share link' : 'Share message'} text={text.filter(Boolean).join('\n')} />
    </SharePreview>}
  </>;
}

export function SharePreview({ plan, host, address, note, toggle, close, join, children }: {
  plan: Plan; host?: string; address?: string; note?: string; toggle: (include: boolean) => void; close: () => void; join?: boolean; children: React.ReactNode;
}) {
  return <GroupSheet heading={join ? 'Invite preview' : plan.cancelled ? 'Cancellation' : 'Meal update'} cover={plan.cover} close={close}>
    <div className="meal-scroll meal-tools">
      <h2>{mealTitle(plan)}</h2>
      <p>{whenLabel(plan.when)}</p>
      {plan.pin.name && <strong>{!plan.fixed && 'Suggested · '}{plan.pin.name}</strong>}
      {address && <p className="meal-note">{address}</p>}
      {note && <label className="meal-extra"><input type="checkbox" checked={!!plan.note} onChange={e => toggle(e.target.checked)} />
        Include note · {note}</label>}
      <p className="meal-note">{host && <>Includes @{host}. </>}{join ? 'Anyone with the link can reply or join while it’s open. Your checklist stays private.' :
        'Anyone can forward these details. They won’t grant group access.'}</p>
      {children}
    </div>
  </GroupSheet>;
}

export function CancelMeal({ plan, save }: { plan: Plan; save: Save }) {
  const [open, setOpen] = useState(false);
  const [failed, fail] = useState(false);
  const close = useCallback(() => { setOpen(false); fail(false); }, []);
  return <>
    <button className="meal-more" aria-haspopup="dialog" onClick={() => setOpen(true)}>Cancel plans</button>
    {open && <GroupSheet heading="Cancel meal?" close={close}>
      <div className="meal-scroll meal-tools">
        <h2>{mealTitle(plan)}</h2>
        <p>{whenLabel(plan.when)}</p>
        <p className="meal-note">This marks your copy cancelled. You’ll need to tell guests and cancel any reservation yourself. The group stays open.</p>
        {failed && <p role="alert">Couldn’t save here. Try again.</p>}
        <button type="button" className="btn primary" onClick={() => history.back()}>Keep meal</button>
        <button type="button" className="cr-btn cr-btn--danger" onClick={() => {
          if (save({ ...plan, cancelled: true })) history.back();
          else fail(true);
        }}>Cancel on this device</button>
      </div>
    </GroupSheet>}
  </>;
}

export function ArrivalMessage({ name }: { name: string }) {
  const [message, setMessage] = useState('');
  const close = useCallback(() => setMessage(''), []);
  return <>
    <div className="meal-arrivals">
      <button className="meal-arrival" aria-haspopup="dialog" onClick={() => setMessage('15 min')}><i className="ph ph-clock" />Running late</button>
      <button aria-haspopup="dialog" onClick={() => setMessage('I’m here')}><i className="ph ph-hand-waving" />I’m here</button>
    </div>
    {message && <GroupSheet heading="Tell the table" close={close}>
      <div className="meal-scroll meal-tools">
        <h2>{name}</h2>
        <div className="meal-mode" role="group" aria-label="Arrival">
          {['5 min', '15 min', '30 min', 'I’m here'].map(value =>
            <button key={value} aria-pressed={message === value} onClick={() => setMessage(value)}>{value}</button>)}
        </div>
        <p className="meal-note">Share in your group chat. No location attached.</p>
        <ShareText key={message} label="Share arrival" text={message === 'I’m here' ? 'I’m here at ' + name + '!' :
          'I’ll be about ' + message + ' late to ' + name + '. Go ahead and sit down.'} />
      </div>
    </GroupSheet>}
  </>;
}

export function OtherBranches({ query, current, select }: { query: string; current?: string; select: (venue: Venue) => void }) {
  const [ready, show] = useState(!!current);
  useEffect(() => {
    if (current) return;
    const timer = setTimeout(() => show(true), 250);
    return () => clearTimeout(timer);
  }, [current]);
  if (!ready) return null;
  return <Load read={() => searchVenues({ q: query, limit: current ? 12 : 3 })}
    pending="Checking addresses…" failure="Couldn’t load addresses.">{rows => {
    const matches = rows.filter(v => v.address && (!current || (v.id !== current && v.name.toLowerCase() === query.toLowerCase())));
    if (!matches.length) return <p className="meal-note">{current ? 'No other branch found.' : 'No matching branch.'}</p>;
    return matches.map(v => <button type="button" className="meal-place-choice" key={v.id} onClick={() => select(v)}>
      {!current && <strong>{v.name}</strong>}<span>{v.address}</span>
    </button>);
  }}</Load>;
}

type Step = 'book' | 'return' | 'seats' | 'fallback' | 'change' | 'branch' | 'ask';

export function DinnerTools({ plan, name, address, save, members, alternatives }: {
  plan: Plan; name: string; address?: string; save: Save; members?: string[]; alternatives?: string[];
}) {
  const user = useAuth().session!.username;
  const [now, setNow] = useState(Date.now);
  const [step, setStep] = useState<Step>();
  const close = useCallback(() => setStep(undefined), []);
  const [seats, count] = useState(1);
  const [when, setWhen] = useState(localDate(new Date(plan.when)));
  const [place, setPlace] = useState(name);
  const [changeBranch, compare] = useState(false);
  const current = plan.winner ? plan.winningPin?.venue : plan.pin.venue;
  const [branch, choose] = useState<Venue>();
  const [failed, fail] = useState(false);
  const [ask, setAsk] = useState('Is there a step-free entrance and a table we can reach without stairs?');
  const host = plan.hosting;
  const table = plan.table;
  const time = whenLabel(plan.when);
  const booking = table === 'walk-in' ? 'Walking in' : table ? 'Booked for ' + table : 'Get a table';
  const replies = books(user)[plan.id] ?? {};
  const coming = Object.entries(replies).filter(([guest, reply]) =>
    (reply.guest || !members || members.includes(guest)) && reply.schedule === (plan.schedule ?? 0) && reply.choice === 'Going');
  const included = coming.filter(([, r]) => r.plus && r.counted).length;
  const extras = coming.filter(([, r]) => r.plus && !r.counted).length;
  const partySize = 1 + coming.length + included;
  const query = new URLSearchParams({ q: [name, address, 'reservations'].filter(Boolean).join(' ') });
  function commit(next: Plan) {
    if (save(next)) history.back();
    else fail(true);
  }
  function move(pin: Pin) {
    const target = new Date(when);
    if (!pin.name || !(target.getTime() > Date.now())) return setNow(Date.now());
    const changed = pin.name !== name || !!pin.venue;
    commit({ ...plan, when: target.toISOString(), table: undefined, schedule: (plan.schedule ?? 0) + 1,
      ...(changed && { fixed: true, pin, winner: undefined, winningPin: undefined, moved: true }) });
  }
  return <>
    {!address && <button className={plan.winner ? 'btn primary' : 'meal-more'} aria-haspopup="dialog" onClick={() => setStep('branch')}>
      <i className="ph ph-map-pin" />Choose the branch<i className="ph ph-caret-right" />
    </button>}
    {host && <button className="meal-book" aria-haspopup="dialog" onClick={() => {
      count(typeof table === 'number' ? table : partySize);
      setWhen(localDate(new Date(plan.when)));
      setPlace(name);
      compare(false);
      choose(undefined);
      fail(false);
      setStep('book');
    }}>
      <i className="ph ph-calendar-check" />
      <span><strong>{booking}</strong><small>{!table ? coming.length ? partySize + ' going including you' : 'No guests confirmed' : 'Your private note'}</small></span>
      <i className="ph ph-caret-right" />
    </button>}
    {!host && <button className="meal-more" aria-haspopup="dialog" onClick={() => setStep('ask')}>
      <i className="ph ph-chat-circle" />Ask about access or food<i className="ph ph-caret-right" />
    </button>}
    {step && <GroupSheet heading={{
      book: 'Get a table', return: 'Got a table?', seats: 'How many seats?', fallback: 'No table?', change: 'Change plans',
      branch: 'Choose the branch', ask: 'Ask the host',
    }[step]} cover={plan.cover} close={close}>
      <div className="meal-scroll meal-tools" key={step}>
        <h2>{name}</h2>
        <p>{time}{address && <><br />{address}</>}</p>
        {failed && <p role="alert">Couldn’t save here. Try again.</p>}
        {step === 'book' && <>
          <p className="meal-note">{partySize} going including you{included ? ' · ' + included + ' guest ' + (included === 1 ? 'seat' : 'seats') + ' included' : ''}{extras ? ' · ' + extras + ' extra ' + (extras === 1 ? 'seat' : 'seats') + ' requested' : ''}. Check access and dietary needs with the restaurant.</p>
          <a className="btn primary" href={'https://www.google.com/search?' + query} target="_blank" rel="noreferrer"
            onClick={() => setStep('return')}>Find booking options<i className="ph ph-arrow-up-right" /></a>
        </>}
        {(step === 'book' || step === 'return') && <>
          <button className="btn" onClick={() => setStep('seats')}>I booked it</button>
          <button className="btn" onClick={() => setStep('fallback')}>No table</button>
          {address && <button className="btn link" onClick={() => { compare(true); setStep('change'); }}>Change branch</button>}
          {table && <button className="btn link" onClick={() => commit({ ...plan, table: undefined })}>Clear my note</button>}
        </>}
        {step === 'seats' && <>
          <div className="meal-counter">
            <button aria-label="Remove seat" disabled={seats <= 1} onClick={() => count(seats - 1)}>−</button>
            <strong aria-live="polite">{seats} {seats === 1 ? 'seat' : 'seats'}</strong>
            <button aria-label="Add seat" onClick={() => count(seats + 1)}>+</button>
          </div>
          <p className="meal-note">A private note about a booking you made elsewhere. This won’t reserve a table.</p>
          <button className="btn primary" onClick={() => commit({ ...plan, table: seats })}>Save booking note</button>
        </>}
        {step === 'fallback' && <>
          <button className="btn" onClick={() => setStep('change')}>Change time or place</button>
          <button className="btn" onClick={() => commit({ ...plan, table: 'walk-in' })}>Walk in instead</button>
          <p className="meal-note">Tell your guests about any changes. Check with the restaurant before walking in.</p>
        </>}
        {step === 'change' && <>
          <div className="meal-fields">
            <label className="meal-time"><i className="ph ph-clock" />
              <time dateTime={when}>{when ? whenLabel(when) : 'Choose a time'}</time>
              <input aria-label="New time" type="datetime-local" value={when} onChange={e => setWhen(e.target.value)} />
            </label>
            <label><i className="ph ph-map-pin" /><input aria-label="New place" value={place} maxLength={100} onChange={e => { choose(undefined); compare(false); setPlace(e.target.value); }} /></label>
            {address && place === name && <button aria-expanded={changeBranch} onClick={() => {
              choose(undefined); compare(!changeBranch);
            }}>Change branch<i className="ph ph-caret-down" /></button>}
            {branch ? <p className="meal-branch-selected"><i className="ph-fill ph-check-circle" />{branch.address}</p> :
              changeBranch || (place.trim().length > 1 && place.trim() !== name) ? <OtherBranches key={place} query={place.trim()}
                current={changeBranch ? current : undefined} select={v => {
                  setPlace(v.name); choose(v); compare(false);
                }} /> : alternatives?.filter(v => v !== name).slice(0, 2).map(v =>
                <button key={v} onClick={() => setPlace(v)}>Try {v}</button>)}
          </div>
          <p className="meal-note">{!(Date.parse(when) > now) ? 'Choose a future time.' :
            !branch && place.trim() !== name ? 'Only the name will be saved. Choose a result to include the street.' :
            'This changes your plan here. Share the update and ask guests to confirm again.'}</p>
          <button className="btn primary" disabled={!place.trim() || !(Date.parse(when) > now) ||
            (!branch && place.trim() === name && Date.parse(when) === Date.parse(plan.when))} onClick={() => move({ name: place.trim(), venue: branch?.id })}>Save new plan</button>
        </>}
        {step === 'branch' && <>
          <p className="meal-note">Match the street address before choosing. This updates your copy.</p>
          <Load read={() => searchVenues({ q: name, limit: 12 })}>{rows => {
            const matches = rows.filter(v => v.address && v.name.toLowerCase() === name.toLowerCase());
            return matches.length ? matches.map(v => <button key={v.id} className="meal-more" onClick={() => {
              const pin = { name: v.name, venue: v.id };
              commit(plan.winner ? { ...plan, winningPin: pin } : { ...plan, pin });
            }}>{v.address}<i className="ph ph-caret-right" /></button>) : <p>No matching branches. Check with your group.</p>;
          }}</Load>
        </>}
        {step === 'ask' && <>
          <textarea aria-label="Question for host" className="meal-copy" maxLength={240} value={ask} onChange={e => setAsk(e.target.value)} />
          <p className="meal-note">Send privately. Confirm any requirements directly with the restaurant.</p>
          {ask.trim() && <ShareText key={ask} label="Share question" text={name + ' · ' + ask.trim()} />}
        </>}
        {['seats', 'change', 'fallback', 'return'].includes(step) && <button className="btn link" onClick={() => setStep(step === 'change' ? 'fallback' : 'book')}>Back</button>}
      </div>
    </GroupSheet>}
  </>;
}
