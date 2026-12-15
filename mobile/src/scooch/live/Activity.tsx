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
import './inbox.css';

const origin = { from: '/activity', tab: 'feed', returnBack: true };
const actionsList = new Intl.ListFormat('en');
const clock = (date: Date) => date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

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
  return (label ? label[0].toUpperCase() + label.slice(1) + ' ' : '') + '@' + user + '’s post';
}

// A visit date can be backdated. Only the creation ID identifies when the
// entry was added to this device. Never project captions, guests or replies.
async function historyFor(user: string) {
  const posts = await getPosts(user).catch(() => null);
  const visits = (posts ?? []).filter(p => !p.private && Number.isFinite(new Date(+p.id).getTime())).map(p => ({
    name: p.name, choice: undefined, photo: p.venue ?? p.saved, food: false, time: +p.id, icon: 'pencil-simple',
    detail: 'Logged a visit', to: '/feed?post=' + encodeURIComponent(p.id),
    thread: discussion(p.comments ?? [], !!visitDraft(user, p.id)),
  }));
  const actions = readReactions(user).filter(r => Number.isFinite(new Date(r.updatedAt).getTime())).map(row => ({
    name: row.name, choice: row.discussion ?? row.bookmark ?? row.favorite,
    photo: row.restaurantId, food: true, time: row.updatedAt,
    thread: discussion(row.comments, !!row.draft),
    icon: row.draft || row.comments.length ? 'chat-circle' : row.saved ? 'bookmark-simple' : 'heart',
    detail: reactionDetail(row),
    to: feedItem(row),
  }));
  const rows = [...visits, ...actions]
    .map(row => ({ ...row, time: Math.max(row.time, row.thread.time ?? 0) }))
    .sort((a, b) => b.time - a.time);
  return { rows, failed: !posts };
}

// Mobile browsers can delay :active until touchend. Let scrolling cancel the tint.
function rowPress(event: PointerEvent<HTMLAnchorElement>) {
  if (event.pointerType === 'touch') event.currentTarget.toggleAttribute('data-pressed', event.type === 'pointerdown');
}

export function Activity() {
  const session = useAuth().session!;
  const user = session.username;
  const [revision, refresh] = useState(0);
  useEffect(() => watchVisits(user, () => refresh(r => r + 1)), [user]);
  useReactionReset(user, () => refresh(r => r + 1));
  return <main className="screen inbox">
    <Heading title="Activity" />
    <Load key={revision} pending="Checking this device…" read={() => historyFor(user)}>{({ rows, failed }) => <>
      {failed && <p role="alert" className="muted">Couldn’t read visits on this device.</p>}
      {rows.length ? <ol>
        {rows.map(row => {
          const date = new Date(row.time);
          const today = date.toDateString() === new Date().toDateString();
          return <li key={row.to}>
            <Link className="inbox-row inbox-event" to={row.to} state={row.thread.state}
              onPointerDown={rowPress} onPointerUp={rowPress} onPointerCancel={rowPress} onPointerLeave={rowPress}>
              <span className="event-photo" aria-hidden="true">
                <Photo id={row.choice?.venue ?? row.photo} size={46} food={row.food} link={false}
                  dish={row.choice ? row.choice.dish : row.food && row.photo ? getSelectedDish(session, row.photo) : undefined} />
                <i className={'ph ph-' + row.icon} />
              </span>
              <span>
                <strong>{row.name}</strong>
                {row.detail}&nbsp;
                <time dateTime={date.toISOString()}>{today ? clock(date) : date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</time>
                {row.thread.label && (!row.food || row.thread.draft) && <span className="thread-action">{row.thread.label}</span>}
              </span>
            </Link>
          </li>;
        })}
      </ol> : !failed && <section className="inbox-empty">
        <i className="ph ph-bell" aria-hidden="true" />
        <h2>No activity on this device</h2>
        <p className="muted">Save or like a friend’s post to find it here.</p>
        <Link to="/friends" state={origin} className="cr-btn cr-btn--primary cr-press">Find friends</Link>
      </section>}
    </>}</Load>
  </main>;
}
