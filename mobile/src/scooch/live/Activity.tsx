import { useEffect, useState, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../auth/useAuth';
import { feedItem, readReactions, useReactionReset, type Reaction } from './feedStore';
import { messages, visitDraft, type SavedMessage } from './discussion';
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

function reactionDetail({ saved, liked, comments, user }: Reaction) {
  const actions = [];
  if (saved) actions.push('saved');
  if (liked) actions.push('liked');
  if (comments.length) actions.push('commented on');
  const label = actionsList.format(actions);
  return <>{label && 'You ' + label + ' '}<span className="event-handle">@{user}’s</span> post</>;
}

// A visit date can be backdated. Only the creation ID identifies when the
// entry was added to this device. Never project captions, guests or replies.
async function historyFor(user: string) {
  const posts = await getPosts(user).catch(() => null);
  const visits = (posts ?? []).filter(p => !p.private && Number.isFinite(new Date(+p.id).getTime())).map(p => ({
    author: user, upload: p.photos[0], name: p.name, choice: undefined, photo: p.venue ?? p.saved, food: false, time: +p.id,
    icon: p.comments?.length ? 'chat-circle' : 'fork-knife',
    detail: 'You logged a visit', to: '/feed?post=' + encodeURIComponent(p.id),
    thread: discussion(p.comments ?? [], !!visitDraft(user, p.id)),
  }));
  const actions = readReactions(user).filter(r => Number.isFinite(new Date(r.updatedAt).getTime())).map(row => ({
    author: row.user, upload: undefined, name: row.name, choice: row.discussion ?? row.bookmark ?? row.favorite,
    photo: row.restaurantId, food: true, time: row.updatedAt,
    thread: discussion(row.comments, !!row.draft),
    icon: row.comments.length ? 'chat-circle' : row.saved ? 'bookmark-simple' : 'heart',
    detail: reactionDetail(row),
    to: feedItem(row),
  }));
  const rows = [...visits, ...actions]
    .map(row => ({ ...row, time: Math.max(row.time, row.thread.time ?? 0) }))
    .sort((a, b) => b.time - a.time);
  return { rows, portrait: readDetails(user).photo, failed: !posts };
}

// Mobile browsers can delay :active until touchend. Let scrolling cancel the tint.
function rowPress(event: PointerEvent<HTMLAnchorElement>) {
  if (event.pointerType === 'touch') event.currentTarget.toggleAttribute('data-pressed', event.type === 'pointerdown');
}

export function Activity() {
  const session = useAuth().session!;
  const user = session.username;
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);
  const [revision, refresh] = useState(0);
  useEffect(() => watchVisits(user, () => refresh(r => r + 1)), [user]);
  useReactionReset(user, () => refresh(r => r + 1));
  return <main className="screen inbox">
    <Heading title="Activity" />
    <Load key={revision} pending="Checking this device…" read={() => historyFor(user)}>{({ rows, failed, portrait }) => <>
      {failed && <p role="alert" className="muted">Couldn’t read visits on this device.</p>}
      {rows.length ? <ol className={rows.length <= 2 ? 'sparse' : undefined}>
        {rows.map((row, index) => {
          const date = new Date(row.time);
          const group = dayGroup(row.time, now);
          const tone = Array.from(row.author).reduce((n, c) => (n * 37 + c.charCodeAt(0)) % 5, 0);
          return <li key={row.to}>
            {(!index || group !== dayGroup(rows[index - 1].time, now)) && <h2>{group}</h2>}
            <Link className="inbox-row inbox-event" data-draft={row.thread.draft || undefined}
              to={row.to} state={row.thread.state}
              onPointerDown={rowPress} onPointerUp={rowPress} onPointerCancel={rowPress} onPointerLeave={rowPress}>
              <span className="event-photo" data-tone={tone} aria-hidden="true">
                <Portrait name={row.author} photo={user === row.author ? portrait : ''} />
                <i className={'ph ph-' + (row.thread.draft ? 'pencil-simple' : row.icon)} />
              </span>
              <span className="event-copy">
                <strong>{row.name}</strong>
                {row.detail}{' '}
                <time dateTime={date.toISOString()} aria-label={date.toLocaleString('en-US')}>{stamp(date, group, now)}</time>
                {row.thread.label && (!row.food || row.thread.draft) && <span className="thread-action">{row.thread.label}</span>}
              </span>
              {row.upload ? <PostPhoto photo={row.upload} alt="" /> :
                <Photo id={row.choice?.venue ?? row.photo} food={row.food} link={false}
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
    </>}</Load>
  </main>;
}
