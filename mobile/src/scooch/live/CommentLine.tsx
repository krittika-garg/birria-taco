import { useEffect, useRef, useState } from 'react';
import type { Message } from './discussion';

export type Action = 'reply' | 'edit' | 'more' | 'mark';
type LineProps = {
  owner: string; postAuthor?: string; portraits?: Record<string, string>; active?: string; disabled: boolean; act: (row: Message, action: Action) => void;
};

function date(at: number) {
  const now = new Date(), stamp = new Date(at);
  const mins = Math.max(0, Math.floor((+now - at) / 60000));
  if (mins < 60) return mins ? mins + 'm' : 'Now';
  if (mins < 1440) return Math.floor(mins / 60) + 'h';
  if (mins < 10080) return Math.floor(mins / 1440) + 'd';
  return stamp.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: now.getFullYear() !== stamp.getFullYear() ? 'numeric' : undefined });
}

export function CommentFace({ name, portraits }: Pick<LineProps, 'portraits'> & { name: string }) {
  const photo = portraits?.[name];
  return <span className="cr-avatar cr-avatar--photo" aria-hidden="true">
    {photo ? <img src={photo} alt="" /> : name[0]?.toUpperCase()}
  </span>;
}

function CommentLine({ row, owner, postAuthor, portraits, active, disabled, act, parent }: LineProps & { row: Message; parent?: Message }) {
  const who = row.author || owner;
  const likes = (row.likes ?? 0) + Number(!!row.marked);
  const timer = useRef<number>(undefined);
  const start = useRef({x: 0, y: 0});
  const [more, setMore] = useState(false);
  const long = row.text.trim().length > 220 || row.text.split('\n').length > 5;
  const stop = () => window.clearTimeout(timer.current);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return <article className="response" data-reply={!!parent} data-id={row.id} data-active={row.id === active}>
    <CommentFace name={who} portraits={portraits} />
    <div>
      <div className="response-by"><b>{row.author || 'You'}</b>{!!row.at && <time dateTime={new Date(row.at).toISOString()}>{date(row.at)}</time>}
        {who === postAuthor && !!row.author && <span className="comment-author">Author</span>}
        {row.author && owner === postAuthor && row.marked &&
          <span className="author-liked" aria-label="Liked by author"><i aria-hidden="true" className="ph-fill ph-heart" />by author</span>}
        {row.edited && <span>Edited</span>}
      </div>
      <p className={long && !more ? 'cut' : undefined}
        onPointerDown={e => {
          if (disabled || !e.isPrimary || e.button !== 0) return;
          stop();
          start.current = { x: e.clientX, y: e.clientY };
          timer.current = window.setTimeout(() => act(row, 'more'), 480);
        }}
        onPointerMove={e => { if (Math.hypot(e.clientX - start.current.x, e.clientY - start.current.y) > 8) stop(); }}
        onPointerUp={stop} onPointerCancel={stop} onPointerLeave={stop}
        onContextMenu={e => { e.preventDefault(); stop(); if (!disabled) act(row, 'more'); }}
        onDoubleClick={() => !disabled && !row.marked && act(row, 'mark')}>
        {parent && who !== (parent.author || owner) && <span className="reply-name">@{parent.author || owner} </span>}
        {row.text}</p>
      {long && <button aria-expanded={more} onClick={() => setMore(!more)}>{more ? 'Show less' : 'Read more'}</button>}
      <div className="response-tools">
        <button disabled={disabled} onClick={() => act(row, 'reply')}>Reply</button>
        {!row.author && <button disabled={disabled} onClick={() => act(row, 'edit')}>Edit</button>}
        <button disabled={disabled} aria-label="Comment options" onClick={() => act(row, 'more')}>
          <i className="ph ph-dots-three" />
        </button>
      </div>
    </div>
    <button disabled={disabled} className="response-mark" aria-label={'Like comment by ' + (row.author || 'you')} aria-pressed={!!row.marked}
      onClick={() => act(row, 'mark')}><i className={(row.marked ? 'ph-fill' : 'ph') + ' ph-heart'} />{likes > 0 && <small>{likes}</small>}</button>
  </article>;
}

export function Conversation({ rows, ...props }: LineProps & { rows: Message[] }) {
  const [expanded, show] = useState<string[]>([]);
  const index = new Map(rows.map(row => [row.id, row]));
  const groups = new Map<string, Message[]>();
  for (const row of rows) {
    // Keep a single level of indentation while preserving the actual reply
    // target. A surviving child becomes its own root until its parent returns.
    let id = row.id;
    const seen = new Set<string>();
    let parent = row.parent;
    while (parent && index.has(parent) && !seen.has(parent)) {
      seen.add(parent);
      id = parent;
      parent = index.get(id)?.parent;
    }
    if (parent && seen.has(parent)) id = row.id;
    if (!groups.has(id)) groups.set(id, []);
    if (row.id === id) groups.get(id)!.unshift(row);
    else groups.get(id)!.push(row);
  }
  return Array.from(groups, ([id, [root, ...replies]]) => {
    const hidden = replies.length - 2;
    const replying = replies.find(r => r.id === props.active);
    const pinned = replies.slice(2).some(r => r === replying || r.id === replying?.parent);
    const canFold = hidden > 0 && !pinned;
    const collapsed = canFold && !expanded.includes(id);
    return <div key={id}>
      <CommentLine row={root} {...props} />
      {collapsed && <button className="response-expand" onClick={() => show([...expanded, id])}>
        View {hidden} earlier {hidden === 1 ? 'reply' : 'replies'}
      </button>}
      {(collapsed ? replies.slice(0, 2) : replies).reverse().map(row =>
        <CommentLine parent={index.get(row.parent!)} key={row.id} row={row} {...props} />)}
      {canFold && !collapsed &&
        <button className="response-expand" onClick={() => show(expanded.filter(n => n !== id))}>Show fewer replies</button>}
    </div>;
  });
}
