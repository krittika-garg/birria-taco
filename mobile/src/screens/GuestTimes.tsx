import { useCallback, useEffect, useState } from 'react';
import { useHref } from 'react-router-dom';
import { mealReference, type Invitation } from './GroupPlan';
import { GroupSheet } from './GroupSheet';
import { ShareText } from './GroupLogistics';
import './GuestTimes.css';

const day = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
const time = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZoneName: 'short' });
// A tentative choice uses a distinct wire value so older hosts reject
// an unsupported ballot instead of counting it as definite.
export const slotOf = (value: string) => value.replace(/^\?/, '');
const label = (iso: string) => day.format(new Date(iso)) + ' at ' + time.format(new Date(iso));

export function GuestTimes({ invite }: { invite: Invitation }) {
  const { times, handoff, reference, revision = 0 } = invite;
  if (!times?.length || !handoff || !reference || invite.cancelled) return null;
  return <Availability key={[reference, revision, handoff.room, ...times].join('/')}
    title={invite.title} slots={times} host={handoff.host} room={handoff.room} reference={reference} version={revision} />;
}

function Availability({ slots, host, room, reference, version, title }: {
  slots: string[]; host: string; room: string; reference: string; version: number; title: string;
}) {
  const path = useHref('/groups/' + room);
  const [open, show] = useState(false);
  const close = useCallback(() => show(false), []);
  const [name, identify] = useState('');
  const [chosen, choose] = useState<string[]>();
  const [source, renew] = useState(() => mealReference().slice(0, 16));
  const [revision, advance] = useState(0);
  const [review, preview] = useState(false);
  const [now, tick] = useState(Date.now);
  const next = slots.find(t => Date.parse(t) > now);
  useEffect(() => {
    if (!next) return;
    const sync = () => tick(Date.now());
    const timer = setTimeout(sync, Math.min(86400000, Date.parse(next) - Date.now() + 1));
    document.addEventListener('visibilitychange', sync);
    return () => { clearTimeout(timer); document.removeEventListener('visibilitychange', sync); };
  }, [next, now]);
  const stale = chosen?.some(t => Date.parse(slotOf(t)) <= now);
  const ready = chosen && !stale && next && name.trim();
  const message = [name.trim(), title, chosen?.length ? 'My availability' : 'None of these times work',
    ...(chosen ?? []).map(t => (t.startsWith('?') ? 'Maybe: ' : 'Yes: ') + label(slotOf(t)))].join('\n');
  const fields = new URLSearchParams({ ref: reference, version: String(version), source,
    revision: String(revision), times: chosen?.join(',') || 'none' });
  const checking = !!(review && ready);
  return <>
    {next ? <button className="btn primary" aria-haspopup="dialog" onClick={() => { preview(false); show(true); }}>
      {chosen || name ? 'Edit availability' : 'Choose times'}
    </button> : <p role="status">All proposed times have passed. Ask @{host} for new dates.</p>}
    {open && <GroupSheet heading={checking ? 'Review availability' : 'When are you free?'} close={close}>
      <div className="meal-scroll availability" key={String(checking)}>
        {!checking && <small>{title}</small>}
        {!next ? <p role="alert">All proposed times have passed.</p> : checking ? <>
          <blockquote>{message}</blockquote>
          <p>Send privately to @{host}.</p>
          <ShareText label={typeof navigator.share === 'function' ? 'Share availability' : 'Copy availability'}
            text={message + '\n' + location.origin + path + '#reply=~times&' + fields} />
          <button className="btn" onClick={() => preview(false)}>Edit choices</button>
          <button className="btn link" onClick={() => {
            identify(''); choose(undefined); advance(0); renew(mealReference().slice(0, 16)); history.back();
          }}>Clear this form</button>
        </> : <>
          {stale && <p role="alert">A time has passed. Check your choices again.</p>}
          <TimeChoices slots={slots} now={now} chosen={chosen} choose={choose} />
          <label>Your name<input autoComplete="off" maxLength={40} placeholder="How the host knows you" value={name}
            onChange={e => identify(e.target.value)} /></label>
          <button className="btn primary" disabled={!ready} onClick={() => { tick(Date.now()); advance(n => n + 1); preview(true); }}>
            Review availability
          </button>
        </>}
      </div>
    </GroupSheet>}
  </>;
}

function TimeChoices({ slots, now, chosen, choose }: {
  slots: string[]; now: number; chosen?: string[]; choose: (times?: string[]) => void;
}) {
  return <div className="time-choices">
    {slots.map(slot => {
      const date = new Date(slot);
      const past = +date <= now;
      return <div key={slot} className="time-option">
        <time dateTime={slot}>{day.format(date)}<strong>{time.format(date)}</strong></time>
        {past ? 'Passed' : ['Yes', 'Maybe'].map((word, i) => {
          const value = i ? '?' + slot : slot;
          const selected = !!chosen?.includes(value);
          return <button type="button" key={word} aria-pressed={selected} aria-label={word + ' ' + label(slot)}
            onClick={() => {
              const list = (chosen ?? []).filter(v => slotOf(v) !== slot && Date.parse(slotOf(v)) > Date.now());
              if (!selected) list.push(value);
              choose(list.length ? list.sort((a, b) => slotOf(a).localeCompare(slotOf(b))) : undefined);
            }}>{word}</button>;
        })}
      </div>;
    })}
    <button type="button" aria-pressed={chosen?.length === 0} onClick={() => choose(chosen?.length === 0 ? undefined : [])}>
      None work<i aria-hidden="true">{chosen?.length === 0 && '✓'}</i>
    </button>
  </div>;
}

export function PreviewTimes({ options }: { options: string[] }) {
  const [now] = useState(Date.now);
  const [chosen, choose] = useState<string[]>();
  if (new Set(options).size !== options.length || options.some(t => !(Date.parse(t) > now)))
    return <p>Set different future dates to preview the poll.</p>;
  return <TimeChoices slots={options.map(t => new Date(t).toISOString()).sort()} now={now} chosen={chosen} choose={choose} />;
}
