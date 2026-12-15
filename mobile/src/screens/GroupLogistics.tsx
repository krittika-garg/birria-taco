import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { GroupSheet } from './GroupSheet';
import type { Group } from '../api/endpoints';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export function ShareText({ label, text }: { label: string; text: string }) {
  const [result, setResult] = useState<'copied' | 'manual'>();
  async function share() {
    setResult(undefined);
    try {
      if (navigator.share) return await navigator.share({ text });
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setResult('copied');
    } catch { setResult('manual'); }
  }
  return <>
    <button type="button" className="meal-more" onClick={share}><i className="ph ph-export" />{label}</button>
    {result === 'copied' && <p className="meal-note" role="status">Copied to clipboard</p>}
    {result === 'manual' && <textarea className="meal-copy" aria-label="Copy message" readOnly value={text} onFocus={e => e.target.select()} />}
  </>;
}

// This account's own records. The server knows only membership and votes.
const statuses = ['Going', 'Maybe', 'Can’t go'] as const;
type Answer = { choice: typeof statuses[number]; plus: boolean; schedule: number; source?: string; revision?: number };
type Book = Record<string, Answer>;
const storageKey = (user: string) => 'scooch.replies.' + user;
export function books(user: string): Record<string, Book> {
  try { return JSON.parse(localStorage.getItem(storageKey(user)) ?? '{}') ?? {}; }
  catch { return {}; }
}

function store(user: string, id: string, book?: Book) {
  const data = books(user);
  delete data[id];
  const kept = Object.entries(data).slice(-19);
  if (book) kept.push([id, book]);
  localStorage.setItem(storageKey(user), JSON.stringify(Object.fromEntries(kept)));
}

export function forgetReplies(user: string, id: string) {
  try { store(user, id); } catch { /* The server leave already succeeded. */ }
}

export function SavedReplies({ user, id, schedule = 0 }: { user: string; id: string; schedule?: number }) {
  const rows = Object.entries(books(user)[id] ?? {});
  if (!rows.length) return null;
  return <details className="meal-reply">
    <summary className="meal-more">Saved RSVPs<i className="ph ph-caret-down" /></summary>
    {rows.map(([name, reply]) => <p key={name} className="meal-note">
      @{name} · {reply.schedule === schedule ? reply.choice + (reply.plus ? ' · +1 requested' : '') : 'Ask again'}
    </p>)}
  </details>;
}

function response(link: URLSearchParams, members: string[]) {
  const name = link.get('reply');
  const answer = statuses.find(s => s === link.get('answer'));
  const schedule = Number(link.get('schedule'));
  const source = link.get('source');
  const revision = Number(link.get('revision'));
  const version = source && /^[0-9a-f]{16}$/.test(source) && Number.isSafeInteger(revision) && revision > 0
    ? { source, revision } : {};
  return name && members.includes(name) && answer && Number.isSafeInteger(schedule)
    ? { name, answer: { choice: answer, plus: answer === 'Going' && link.get('plus') === '1', schedule, ...version } }
    : undefined;
}

// Scope the counter to one guest on one device for one dinner. Two devices
// have no shared clock or authority, so a conflicting answer needs human review.
function revisionAfter(previous?: Answer) {
  const source = previous?.source ?? Array.from(crypto.getRandomValues(new Uint8Array(8)),
    byte => byte.toString(16).padStart(2, '0')).join('');
  return { source, revision: (previous?.revision ?? 0) + 1 };
}

function answerText(answer: Answer) {
  return answer.choice + (answer.plus ? ' · +1 requested' : '');
}

function ReviewReply({ name, incoming, saved, accept }: {
  name: string; incoming: Answer; saved?: Answer; accept: () => void;
}) {
  const ordered = !!saved?.source && saved.source === incoming.source;
  const older = ordered && (incoming.revision ?? 0) < (saved.revision ?? 0);
  const duplicate = saved && answerText(saved) === answerText(incoming);
  const renewed = duplicate && ordered && (incoming.revision ?? 0) > (saved.revision ?? 0);
  const conflict = ordered && incoming.revision === saved?.revision && !duplicate;
  return <>
    <strong>Reply for @{name}</strong>
    {saved && <div className="meal-answer"><span>Saved here</span><b>{answerText(saved)}</b></div>}
    {!duplicate && <div className="meal-answer"><span>From link</span><b>{answerText(incoming)}</b></div>}
    <p className="meal-note">{older ? 'You already recorded a newer reply.' :
      renewed ? 'A newer link has the same answer. Confirm to keep it as the latest reply.' :
      duplicate ? 'This reply is already recorded.' :
      conflict ? 'This link conflicts with the saved reply. Check with the guest.' :
      saved ? 'Check which reply is current before replacing it.' : 'Check who sent this link before saving it here.'}</p>
    {!older && (!duplicate || renewed) && !conflict && <button className="btn primary" onClick={accept}>
      {renewed ? 'Confirm latest' : saved ? 'Replace reply' : 'Record reply'}
    </button>}
  </>;
}

function Choices({ answer, change }: { answer?: Answer; change: (choice: Answer['choice'], plus: boolean) => void }) {
  return <>
    <div className="meal-mode" role="group" aria-label="Response">
      {statuses.map(value => <button key={value} aria-pressed={answer?.choice === value} onClick={() => { if (answer?.choice !== value) change(value, false); }}>{value}</button>)}
    </div>
    {answer?.choice === 'Going' && <label className="meal-extra">
      <input type="checkbox" checked={answer.plus} onChange={e => change('Going', e.target.checked)} />Request a plus one
    </label>}
  </>;
}

export function Guestbook({ group, user, schedule = 0, title, when, pending, cover, faces, children, onChange }: {
  group: Group; user: string; schedule?: number; title?: string; when?: string;
  pending?: string[]; onChange?: () => void; cover: number; faces: ReactNode; children: ReactNode;
}) {
  const { pathname, hash, state } = useLocation();
  const navigate = useNavigate();
  const host = user === group.host;
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const members = group.members.filter(n => n !== group.host);
  const [book, setBook] = useState<Book>(() => books(user)[group.id] ?? {});
  const [error, fail] = useState(false);
  const [note, setNote] = useState('');
  const imported = host && hash.startsWith('#reply=') ? response(new URLSearchParams(hash.slice(1)), members) : undefined;
  const clear = () => navigate(pathname, { replace: true, state: !title ? { ...state, reviewOnly: true } : state });
  const [recorded, showRecorded] = useState('');
  useEffect(() => {
    function sync(e: StorageEvent) {
      if (e.key !== null && e.key !== storageKey(user)) return;
      setBook(books(user)[group.id] ?? {});
      onChange?.();
      showRecorded('');
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [group.id, user, onChange]);

  function record(name: string, answer?: Answer) {
    const next = books(user)[group.id] ?? {};
    if (JSON.stringify(book[name]) !== JSON.stringify(next[name])) {
      setBook(next);
      onChange?.();
      showRecorded('');
      return;
    }
    if (answer) next[name] = answer;
    else delete next[name];
    try {
      store(user, group.id, next);
      setBook(next);
      onChange?.();
      fail(false);
      if (imported?.name === name) {
        showRecorded('@' + name + ' · ' + answer?.choice + ' saved here');
        clear();
      } else showRecorded('');
    } catch { fail(true); }
  }
  const mine = book[user];
  const saved = imported && book[imported.name];
  const current = members.filter(name => book[name]?.schedule === schedule);
  const counts = statuses.map(choice => current.filter(name => book[name].choice === choice).length);
  const label = mine && mine.schedule === schedule ? mine.choice : mine ? 'Confirm again' : 'Reply to the host';
  const share = mine && new URLSearchParams({ reply: user, answer: mine.choice, plus: mine.plus ? '1' : '0', schedule: String(schedule) });
  if (share && mine.source && mine.revision) {
    share.set('source', mine.source);
    share.set('revision', String(mine.revision));
  }
  const message = mine && ['@' + user + ' · ' + mine.choice + (mine.plus ? ' · Can I bring someone?' : ''), title, when,
    note.trim(), location.origin + location.pathname + '#'+ share].filter(Boolean).join('\n');

  return <>
    {error && <p role="alert">Couldn’t save the response on this device.</p>}
    {host && hash.startsWith('#reply=') && <section className="meal-receipt">
      {imported && imported.answer.schedule === schedule ?
        <ReviewReply name={imported.name} incoming={imported.answer} saved={saved?.schedule === schedule ? saved : undefined}
          accept={() => record(imported.name, imported.answer)} /> : <p>{imported ? 'This reply is for an earlier plan.' : 'No matching guest for this reply.'}</p>}
      <button className="btn link" onClick={clear}>Dismiss</button>
    </section>}
    {recorded && !hash && <p className="meal-receipt-note" role="status">{recorded}</p>}
    <button type="button" aria-haspopup="dialog" className="meal-people" onClick={() => { showRecorded(''); setOpen(true); }}>
      {faces}
      <span>{host ? 'You’re hosting' : 'Hosted by @' + group.host}
        <small>{host ? (members.length ? 'RSVPs · ' + current.length + ' of ' + members.length : 'Guest list') : label}</small>
      </span>
      <i className="ph ph-caret-right" />
    </button>
    {open && <GroupSheet heading={host ? 'Guests' : 'Your RSVP'} cover={cover} close={close}>
      <div className="meal-scroll meal-roster">
        <div className="meal-table" aria-hidden="true">
          <div className="meal-center">{children}</div>
          {group.members.slice(0, 6).map(name => <span className="cr-avatar" key={name}>{name.charAt(0).toUpperCase()}</span>)}
        </div>
        <strong className="meal-identity">{title ?? 'Hosted by @' + group.host}</strong>
        {when && <p className="meal-date">{when}</p>}
        {error && <p role="alert">Couldn’t save the response on this device.</p>}
        {host ? <>
          <div className="meal-stats">{statuses.map((s, i) => <div key={s}><b>{counts[i]}</b>{s}</div>)}</div>
          <p className="meal-note">Guest replies on this device. Record what people tell you.</p>
        </> : <>
          <div className="meal-response">
            {mine && mine.schedule !== schedule && <p className="meal-note">The plan changed. Can you still make it?</p>}
            <Choices answer={mine?.schedule === schedule ? mine : undefined} change={(choice, plus) => record(user, { choice, plus, schedule, ...revisionAfter(mine) })} />
            <textarea className="meal-copy" aria-label="Message to host" maxLength={240} value={note}
              placeholder="Add a note or dietary request" onChange={e => setNote(e.target.value)} />
            <p className="meal-note">{mine?.schedule === schedule ? 'Your RSVP is saved here. ' : ''}Share as @{user} with @{group.host}. Your note goes in the message only.</p>
            {mine?.schedule === schedule && message && <ShareText key={message} label="Share reply" text={message} />}
          </div>
          <Link className="meal-more" to="/me/taste" state={{ from: pathname }}><i className="ph ph-fork-knife" />My dietary preferences</Link>
        </>}
        <h2>Joined · {group.members.length}</h2>
        <div className="meal-response">
          <p className="meal-more">@{group.host}<span>Host</span></p>
          {members.map(n => {
            const reply = book[n];
            const outdated = reply && reply.schedule !== schedule;
            if (!host) return <p className="meal-more" key={n}>@{n}{user === n && <span>You</span>}</p>;
            return <details key={n}>
              <summary className="meal-more">@{n}<span>{outdated ? 'Ask again' : reply?.choice ?? 'No reply'}{!outdated && reply?.plus && ' · +1 requested'}</span>
                <i className="ph ph-caret-down" /></summary>
              {outdated && <p className="meal-note">Previously {reply.choice}. The plan changed.</p>}
              <Choices answer={outdated ? undefined : reply} change={(choice, plus) => record(n, { choice, plus, schedule })} />
              {(!reply || outdated || reply.choice === 'Maybe') && <ShareText label="Ask about dinner"
                text={['@' + n + ', can you make it?', title, when].filter(Boolean).join(' · ')} />}
              {reply && <button className="btn link" onClick={() => record(n)}>Clear reply</button>}
            </details>;
          })}
        </div>
        {host && !!pending?.length && <>
          <h2>Private checklist</h2>
          <div className="meal-response">{pending.map(name => <p className="meal-more" key={name}>@{name}</p>)}</div>
        </>}
      </div>
    </GroupSheet>}
  </>;
}
