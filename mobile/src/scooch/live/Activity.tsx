import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getVotes, listGroups, type Group, type Votes } from '../../api/endpoints';
import { useAuth } from '../../auth/useAuth';
import { Cover, defaultCover, mealTitle, plans, tableLabels, tableName, whenLabel } from '../../screens/GroupPlan';
import { feedItem, readReactions, useReactionReset } from './feedStore';
import { messages, visitDraft, type SavedMessage } from './discussion';
import { getPosts } from './postStore';
import { Load } from './Load';
import { Heading } from './AccountHeading';
import { getSelectedDish } from './FoodStream';
import { useTonight } from './tonightStore';
import { Photo } from './Photo';
import './inbox.css';

const origin = { from: '/activity', tab: 'feed', returnBack: true };
const clock = (date: Date) => date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

function day(date: Date) {
  const now = new Date();
  if (date.toDateString() === now.toDateString()) return 'Today';
  now.setDate(now.getDate() - 1);
  if (date.toDateString() === now.toDateString()) return 'Yesterday';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// Fetch the member tally, never inspect individual ballots from a raw group.
// A delayed or unavailable tally must not block entry into the room.
function TableUpdate({ group }: { group: Group }) {
  const [votes, set] = useState<Votes>();
  useEffect(() => {
    let active = true;
    getVotes(group.id).then(value => { if (active) set(value); }).catch(() => {});
    return () => { active = false; };
  }, [group.id]);
  if (votes?.decision) return <small>Chose {votes.decision.name}</small>;
  const closes = new Date(group.expiresAt);
  const weekday = day(closes) === 'Today' ? '' : closes.toLocaleDateString('en-US', { weekday: 'short' }) + ' ';
  return <small>
    {!!votes?.voted && <>{votes.voted} of {votes.members} voted · </>}
    <time dateTime={group.expiresAt}>Open until {weekday}{clock(closes)}</time>
  </small>;
}

function ActiveTables({ groups, user }: { groups: Group[]; user: string }) {
  const [now, tick] = useState(Date.now);
  const active = groups.filter(g => Date.parse(g.expiresAt) > now)
    .sort((a, b) => Date.parse(a.expiresAt) - Date.parse(b.expiresAt));
  const next = Date.parse(active[0]?.expiresAt);
  useEffect(() => {
    if (!next) return;
    const timer = setTimeout(() => tick(Date.now()), Math.min(86400000, next - Date.now()));
    return () => clearTimeout(timer);
  }, [next, now]);
  const local = plans(user).sort((a, b) => Date.parse(a.when) - Date.parse(b.when));
  const saved = local.filter(p => !active.some(g => g.id === p.id) && Date.parse(p.when) > now - 86400000);
  if (!active.length && !saved.length) return null;
  const labels = tableLabels(user);
  function row(id: string, group?: Group) {
    const plan = local.find(p => p.id === id);
    const label = plan ? mealTitle(plan) : labels[id]?.title;
    return <Link className="inbox-row" key={id} to={'/groups/' + encodeURIComponent(id)} state={origin}>
      <span className="meal-cover">
        <Cover index={plan?.cover ?? defaultCover(id)}
          venue={plan?.winner ? plan.winningPin?.venue : !plan?.cover ? plan?.pin.venue : undefined} />
      </span>
      <span><strong>{label || (group && tableName(group, user))}</strong>
        {!label && group?.members.length === 1 && <small className="table-id"> {id.slice(-5).toUpperCase()}</small>}
        {plan?.cancelled ? <small>Cancelled</small> : plan && (plan.fixed || plan.winner || !group) ? <>
          {(plan.fixed || plan.winner) && <small>{plan.moved && 'Moved to '}{plan.winner || plan.pin.name}</small>}
          <small>{whenLabel(plan.when)}</small>
        </> : group && <TableUpdate group={group} />}
      </span>
      <i className="ph ph-caret-right" aria-hidden="true" />
    </Link>;
  }
  return <>
    {!!active.length && <section>
      <h2>Active tables</h2>
      {active.map(group => row(group.id, group))}
    </section>}
    {!!saved.length && <section>
      <header><h2>Saved plans</h2><small>Only on this device</small></header>
      {saved.map(plan => row(plan.id))}
    </section>}
  </>;
}

// A single return target per thread. An unfinished reply has priority.
// The address contains no text and old string-only entries still open as posts.
function discussion(rows: SavedMessage[], draft: boolean) {
  const latest = messages(rows).find(m => m.at);
  const label = draft ? 'Continue draft' : latest ? 'View comment' : '';
  return { draft, label, state: label ? { ...origin, comments: true, commentId: draft ? undefined : latest?.id } : origin };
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
    name: row.name, choice: row.bookmark ?? row.favorite,
    photo: row.restaurantId, food: true, time: row.updatedAt,
    thread: discussion(row.comments, !!row.draft),
    icon: row.draft || row.comments.length ? 'chat-circle' : row.saved ? 'bookmark-simple' : 'heart',
    detail: [row.saved && 'Saved', row.liked && 'Liked'].filter(Boolean).concat('@' + row.user).join(' · '),
    to: feedItem(row),
  }));
  const rows = [...visits, ...actions]
    .sort((a, b) => Number(b.thread.draft) - Number(a.thread.draft) || b.time - a.time)
    .map(row => ({ ...row, group: row.thread.draft ? 'Drafts' : day(new Date(row.time)) }));
  return { rows, failed: !posts };
}

export function Activity() {
  const session = useAuth().session!;
  const user = session.username;
  const { idea } = useTonight(user);
  const [revision, refresh] = useState(0);
  useReactionReset(user, () => refresh(r => r + 1));
  return <main className="screen inbox">
    <Heading title="Activity" />
    <Link to="/feed?comments=1" state={origin} className="inbox-row inbox-comments">
      <i className="ph ph-chat-circle" aria-hidden="true" /><span><strong>Comments</strong></span>
      <i className="ph ph-caret-right" aria-hidden="true" />
    </Link>
    {idea && <Link to="/tonight" state={origin} className="inbox-row">
      <i className="ph ph-moon" /><span><strong>{idea.name}</strong><small>Tonight · Only on this device</small></span>
      <i className="ph ph-caret-right" />
    </Link>}
    <div className="inbox-tables">
      <Load pending="Checking active tables…" failure="Couldn’t load active tables." read={listGroups}
        fallback={<ActiveTables groups={[]} user={user} />}>
        {groups => <ActiveTables groups={groups} user={user} />}
      </Load>
    </div>
    <Load key={revision} pending="Checking this device…" read={() => historyFor(user)}>{({ rows, failed }) => <>
      {failed && <p role="alert" className="muted">Couldn’t read visits on this device.</p>}
      {rows.length ? <section>
        {rows.map((row, i) => {
          const date = new Date(row.time);
          return <div key={row.to}>
            {row.group !== rows[i - 1]?.group && <header>
              <h2>{row.group}</h2>
              {!i && <small>Only on this device</small>}
            </header>}
            <Link className="inbox-row" to={row.to} state={row.thread.state}>
              <i className={'ph ph-' + row.icon} aria-hidden="true" />
              <span><strong>{row.name}</strong><small>{row.detail}</small>{row.thread.label && <small className="thread-action">{row.thread.label}</small>}</span>
              <time dateTime={date.toISOString()}>{row.thread.draft && day(date) !== 'Today' ? day(date) : clock(date)}</time>
              <Photo id={row.choice?.venue ?? row.photo} size={42} food={row.food}
                dish={row.choice ? row.choice.dish : row.food && row.photo ? getSelectedDish(session, row.photo) : undefined} link={false} />
            </Link>
          </div>;
        })}
      </section> : !failed && !idea && <section className="inbox-empty">
        <h2>No activity on this device</h2>
        <p className="muted">Save or like a friend’s post to find it here.</p>
        <Link to="/friends" state={origin} className="cr-btn cr-press">Find friends</Link>
      </section>}
    </>}</Load>
  </main>;
}
