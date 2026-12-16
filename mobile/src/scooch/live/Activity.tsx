import { activityPortraits } from './activityPortraits';
import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react';
import { api, type Session } from '../../api/client';
import { useHiddenRankings } from './hiddenRankings';
import { Link } from 'react-router-dom';
import { useAuth } from '../../auth/useAuth';
import { eventKey, feedItem, readReactions, useReactionReset, type Reaction, type RankingEvent } from './feedStore';
import { messages, visitDraft, type Message, type SavedMessage } from './discussion';
import { watchVisits, getPosts } from './postStore';
import { Load } from './Load';
import { Heading } from './AccountHeading';
import { getSelectedDish } from './FoodStream';
import { Photo } from './Photo';
import { Portrait, readDetails } from './EditProfile';
import { PostPhoto } from './DevicePostCard';
import './inbox.css';

const origin = { from: '/activity', tab: 'feed', returnBack: true };
const actionsList = new Intl.ListFormat('en');
const clock = (date: Date) => date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

// Use local calendar boundaries, including short and long daylight-saving days.
function dayGroup(time: number, now: Date) {
  const midnight = (days: number) => +new Date(now.getFullYear(), now.getMonth(), now.getDate() - days);
  if (time >= midnight(0)) return 'Today';
  if (time >= midnight(1)) return 'Yesterday';
  return time >= midnight(6) ? 'Last 7 days' : 'Earlier';
}

function stamp(date: Date, group: string, now: Date) {
  const minutes = Math.floor((+now - +date) / 60000);
  if (group === 'Today' && minutes >= 0) return minutes < 1 ? 'now' : minutes < 60 ? minutes + 'm' : Math.floor(minutes / 60) + 'h';
  if (group === 'Today' || group === 'Yesterday') return clock(date);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric',
    year: now.getFullYear() === date.getFullYear() ? undefined : 'numeric' });
}

// A single return target per thread. An unfinished reply has priority.
// The address contains no text and old string-only entries still open as posts.
function discussion(rows: SavedMessage[], draft: boolean) {
  const latest = messages(rows).find(m => m.at);
  const label = draft ? 'Continue draft' : latest ? 'View comment' : '';
  return { label, draft, time: latest?.at, state: label ? { ...origin, comments: true, commentId: draft ? undefined : latest?.id } : origin };
}

function reactionDetail({ saved, liked, comments, user }: Reaction, owner: string) {
  const actions = [];
  if (saved) actions.push('saved');
  if (liked) actions.push('liked');
  if (comments.length) actions.push('commented on');
  const label = actionsList.format(actions);
  return <>{label && 'You ' + label + ' '}<span className="event-handle">{user === owner ? 'your' : '@' + user + '’s'}</span> post</>;
}

type Notice = {
  id: string; user: string; time: number; read: boolean;
} & ({ kind: 'follow'; ranking?: never } | { kind: 'rank' | 'like' | 'comment'; comments?: Message[]; commentId?: string; ranking: RankingEvent & { name: string } });
type Demo = { incoming: Notice[]; next?: Notice; portraits: Record<string, string> };

// Reuse the immutable demo during a detail push, so Back can paint immediately.
// Receipts, local posts, and reactions are always read again. A new login gets
// a different session object, even when the username stays the same.
const previews = new WeakMap<Session, Promise<Demo | null>>();

// Only seeded development accounts can supply notifications. Keep identities, photos
// and ranking payloads out of persistent storage. Opening a row never updates a server.
async function preview(session: Session) {
  if (!import.meta.env.DEV || import.meta.env.TEST) return;
  const request = previews.get(session) ?? api<Demo>('/dev/activity').catch(() => null);
  previews.set(session, request);
  const demo = await request;
  if (!demo) previews.delete(session);
  if (!demo?.incoming?.length) return;
  activityPortraits.set(session, demo.portraits);
  return demo;
}

export async function threadPreview(session: Session, key: string) {
  const event = (await preview(session))?.incoming.find(n => n.kind === 'comment' && eventKey(n.ranking) === key);
  return event?.kind === 'comment' ? event.comments : undefined;
}

async function sample(session: Session) {
  if (!import.meta.env.DEV || import.meta.env.TEST) return;
  const demo = await preview(session);
  if (!demo) return;
  const key = 'scooch.dev.activity.' + session.username;
  const read = () => {
    try { return JSON.parse(localStorage.getItem(key) || '{}'); } catch { return {}; }
  };
  const receipt = read();
  const opens = new Set<string>(Array.isArray(receipt?.opened) ? receipt.opened : []);
  const arrival: number = Number.isFinite(receipt?.arrival) ? receipt.arrival : Date.now() + 30000;
  function save() {
    try { localStorage.setItem(key, JSON.stringify({ arrival, opened: [...opens] })); } catch { /* Ephemeral preview */ }
  }
  if (arrival !== receipt?.arrival) save();
  const incoming = demo.next ? [{ ...demo.next, time: arrival }, ...demo.incoming] : demo.incoming;
  return { incoming, next: demo.next, portraits: demo.portraits, arrival, opens, mark(id: string) { opens.add(id); save(); } };
}

function noticeRow(n: Notice, owner: string) {
  const ranking = n.ranking;
  const comment = n.kind === 'comment' ? n.comments?.find(m => m.id === n.commentId) : undefined;
  return {
    notice: n, author: n.user, time: n.time, icon: comment ? 'chat-circle' : n.kind === 'like' ? 'heart' : n.kind === 'follow' ? 'user-plus' : '',
    to: ranking ? feedItem(ranking) : '/friends?user=' + encodeURIComponent(n.user),
    name: n.user, photo: ranking?.restaurantId, food: true, choice: undefined, upload: undefined,
    detail: comment ? <><span className="inbox-sr">commented on your post </span>“{comment.text}”<b>{ranking?.name}</b></> : ranking ? <>{n.kind === 'like' ? <>liked your post <span className="inbox-sr">about </span></> : 'ranked '}
      <b>{ranking.name.replaceAll('-', '‑')}</b></> : 'started following you',
    thread: { draft: false, label: '', state: ranking ? { ...origin, ranking, rankingOwner: owner, comments: !!comment, commentId: comment?.id } : origin },
  };
}

// A visit date can be backdated. Only the creation ID identifies when the
// entry was added to this device. Never project captions, guests or replies.
async function historyFor(session: Session) {
  const user = session.username;
  const [posts, demo] = await Promise.all([getPosts(user).catch(() => null), sample(session)]);
  const visits = (posts ?? []).filter(p => !p.private && Number.isFinite(new Date(+p.id).getTime())).map(p => ({
    author: user, upload: p.photos[0], name: p.name, choice: undefined, photo: p.venue ?? p.saved, food: false, time: +p.id,
    icon: p.comments?.length ? 'chat-circle' : 'fork-knife',
    detail: 'You logged a visit', to: '/feed?post=' + encodeURIComponent(p.id),
    thread: discussion(p.comments ?? [], !!visitDraft(user, p.id)),
  }));
  const actions = readReactions(user).filter(r => {
    if (!Number.isFinite(new Date(r.updatedAt).getTime())) return false;
    if (r.saved || r.liked || r.draft) return true;
    // The original alert already returns to this reply. Keep its place
    // instead of inserting a second copy of the same dish on Back.
    const latest = messages(r.comments)[0];
    return latest && !(latest.parent && demo?.incoming.some(n => n.kind === 'comment' &&
      n.commentId === latest.parent && eventKey(n.ranking) === eventKey(r)));
  }).map(row => ({
    author: row.user, upload: undefined, name: row.name, choice: row.discussion ?? row.bookmark ?? row.favorite,
    photo: row.restaurantId, food: true, time: row.updatedAt,
    thread: discussion(row.comments, !!row.draft),
    icon: row.comments.length ? 'chat-circle' : row.saved ? 'bookmark-simple' : 'heart',
    detail: reactionDetail(row, user),
    to: feedItem(row),
  }));
  const rows = [...visits, ...actions]
    .map(row => ({ ...row, notice: undefined, time: Math.max(row.time, row.thread.time ?? 0) }))
    .sort((a, b) => b.time - a.time);
  return { rows, demo, portrait: readDetails(user).photo, failed: !posts };
}

// Mobile browsers can delay :active until touchend. Let scrolling cancel the tint.
function rowPress(event: PointerEvent<HTMLAnchorElement>) {
  if (event.pointerType === 'touch') event.currentTarget.toggleAttribute('data-pressed', event.type === 'pointerdown');
}

function Timeline({ rows: history, failed, portrait, demo }: Awaited<ReturnType<typeof historyFor>>) {
  const session = useAuth().session!;
  const user = session.username;
  const { names } = useHiddenRankings();
  const [now, setNow] = useState(() => new Date());
  const [keepDates, setKeepDates] = useState(false);
  const due = demo?.next && demo.arrival > +now ? demo.arrival : undefined;
  const list = useRef<HTMLOListElement>(null);
  const before = useRef<{ anchor: Element; y: number } | null>(null);
  useEffect(() => {
    let retry: number | undefined;
    const tick = (deadline = 0) => {
      // A touch browser can hit-test again on release. Never move the pressed
      // row out from under the finger before its click has been dispatched.
      if (list.current?.querySelector('.inbox-row:is(:active, [data-pressed])')) {
        retry = window.setTimeout(() => tick(deadline), 150);
        return;
      }
      const anchor = list.current?.querySelector('.inbox-row');
      if (anchor) before.current = { anchor, y: anchor.getBoundingClientRect().top };
      // Browser timers may fire just before the millisecond boundary.
      const time = Math.max(Date.now(), deadline);
      if (due && time >= due && anchor?.closest('main')?.scrollTop) setKeepDates(true);
      setNow(new Date(time));
    };
    const timer = setInterval(tick, 60000);
    const arrival = due ? setTimeout(() => tick(due), Math.max(0, due - Date.now())) : undefined;
    return () => { clearInterval(timer); clearTimeout(arrival); clearTimeout(retry); };
  }, [due]);
  useLayoutEffect(() => {
    const prior = before.current;
    before.current = null;
    const row = list.current?.querySelector<HTMLElement>('.inbox-row');
    if (!prior || !row || prior.anchor === row) return;
    // Keep the old content under the reader’s finger, including in WebKit.
    const page = list.current?.closest('main');
    if (page?.scrollTop) {
      page.scrollTop += prior.anchor.getBoundingClientRect().top - prior.y;
    } else if (!row.closest('[data-display~=motion]') && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      const divider = row.parentElement?.nextElementSibling?.querySelector('h2');
      const reveal = (element: HTMLElement) => element.animate?.([
        { marginBottom: -element.offsetHeight + 'px', clipPath: 'inset(0 0 100%)', opacity: 0 },
        { marginBottom: '0px', clipPath: 'inset(0)', opacity: 1 },
      ], { duration: 280, easing: 'cubic-bezier(.32,.72,0,1)' });
      if (divider && prior.anchor.getBoundingClientRect().top - prior.y > row.offsetHeight) reveal(divider);
      reveal(row);
    }
  }, [now]);
  const notices = demo?.incoming.filter(n => n.time <= +now && (!n.ranking || (names && !names.includes(n.user)))) ?? [];
  const rows = [...history, ...notices.map(n => noticeRow(n, user))].sort((a, b) => b.time - a.time);
  const unread = (n?: Notice) => n && !n.read && !demo?.opens.has(n.id);
  // Keep recent arrivals together through Back, without displacing newer local actions.
  // Keep the same day boundary when someone opens the second alert first.
  const initial = notices.some(n => n.id !== demo?.next?.id && unread(n));
  const boundary = rows.map(({ notice: n }) => !!(unread(n) || (initial && n?.read === false))).lastIndexOf(true);
  // Switching from dates to New/Earlier removes separators between visible
  // rows. Keep date sections until re-entry when the reader is scrolled.
  const fresh = (initial || !keepDates) && boundary >= 0 && rows.slice(0, boundary + 1).every(row => row.notice?.read === false);
  const groups = rows.map((row, index) => {
    const day = dayGroup(row.time, now);
    if (!fresh) return day;
    return index <= boundary ? 'New' : 'Earlier';
  });
  const upcoming = demo && demo.arrival > +now && demo.next?.ranking;
  return <>
      {upcoming && <span hidden><Photo id={upcoming.restaurantId} food link={false} priority
        dish={getSelectedDish(session, upcoming.restaurantId)} /></span>}
      {failed && <p role="alert" className="muted">Couldn’t read visits on this device.</p>}
      {rows.length ? <ol ref={list} className={rows.length <= 2 ? 'sparse' : undefined}>
        {rows.map((row, index) => {
          const date = new Date(row.time);
          const group = groups[index];
          const day = dayGroup(row.time, now);
          const notice = row.notice;
          const highlighted = unread(notice);
          const tone = Array.from(row.author).reduce((n, c) => (n * 37 + c.charCodeAt(0)) % 5, 0);
          return <li key={notice?.id ?? row.to}>
            {(group !== groups[index - 1]) && <h2>{group}</h2>}
            <Link className="inbox-row inbox-event" data-draft={row.thread.draft || undefined}
              to={row.to} state={demo && !notice && row.food ? { ...row.thread.state, rankingOwner: user } : row.thread.state} data-incoming={notice?.kind}
              data-unread={highlighted || undefined}
              onClick={() => { if (notice && highlighted) demo?.mark(notice.id); }}
              onPointerDown={rowPress} onPointerUp={rowPress} onPointerCancel={rowPress} onPointerLeave={rowPress}>
              <span className="event-photo" data-tone={tone} aria-hidden="true">
                <Portrait name={row.author} photo={(user === row.author && portrait) || demo?.portraits[row.author] || ''} />
                {row.icon && <i className={'ph ph-' + (row.thread.draft ? 'pencil-simple' : row.icon)} />}
              </span>
              <span className="event-copy">
                {highlighted && <span className="inbox-sr">Unread </span>}
                <span className="event-byline">
                  <strong>{row.name}</strong>
                  <time dateTime={date.toISOString()} aria-label={date.toLocaleString('en-US')}>{stamp(date, group === 'Earlier' && day !== 'Today' ? group : day, now)}</time>
                </span>
                <span className="event-description">{row.detail}</span>
                {row.thread.label && (!row.food || row.thread.draft) && <span className="thread-action">{row.thread.label}</span>}
              </span>
              {row.upload ? <PostPhoto photo={row.upload} alt="" /> :
                <Photo square id={row.choice?.venue ?? row.photo} food={row.food} link={false}
                  dish={row.choice ? row.choice.dish : row.food && row.photo ? getSelectedDish(session, row.photo) : undefined} />}
            </Link>
          </li>;
        })}
      </ol> : !failed && <section className="inbox-empty">
        <div className="event-mark" aria-hidden="true"><i className="ph ph-bell" /><i className="ph ph-heart" /></div>
        <h2>No activity on this device</h2>
        <p className="muted">Your saves, likes, comments and visits will appear here.</p>
        <Link to="/friends" state={origin} className="cr-btn cr-btn--primary cr-press">Find friends</Link>
      </section>}
  </>;
}

export function Activity() {
  const session = useAuth().session!;
  const user = session.username;
  const [revision, refresh] = useState(0);
  useEffect(() => watchVisits(user, () => refresh(r => r + 1)), [user]);
  useReactionReset(user, () => refresh(r => r + 1));
  return <main className="screen inbox">
    <Heading title="Activity" />
    <Load key={revision} pending="Checking this device…" read={() => historyFor(session)}>{value => <Timeline {...value} />}</Load>
  </main>;
}
