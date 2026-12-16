import { useEffect, useRef, useState } from 'react';
import type { Message } from './discussion';

export type Action = 'reply' | 'edit' | 'more' | 'mark';
type LineProps = {
  own?: boolean; owner: string; active?: string; disabled: boolean; act: (row: Message, action: Action) => void;
};

function date(at: number) {
  const now = new Date(), stamp = new Date(at);
  return now.toDateString() === stamp.toDateString()
    ? stamp.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })
    : stamp.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: now.getFullYear() !== stamp.getFullYear() ? 'numeric' : undefined });
}

export function CommentLine({ own, row, owner, active, disabled, act, reply = false }: LineProps & { row: Message; reply?: boolean }) {
  const timer = useRef<number>(undefined);
  const start = useRef({x: 0, y: 0});
  const [more, setMore] = useState(false);
  const long = row.text.trim().length > 220 || row.text.split('\n').length > 5;
  const stop = () => window.clearTimeout(timer.current);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return <article className="response" data-reply={reply} data-id={row.id} data-active={row.id === active}>
    <span className="cr-avatar" aria-hidden="true">{owner[0]?.toUpperCase()}</span>
    <div>
      <div className="response-by"><b>You</b>{own && <span>Author</span>}
        {!!row.at && <time dateTime={new Date(row.at).toISOString()}>{date(row.at)}</time>}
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
        onDoubleClick={() => !disabled && act(row, 'mark')}>{row.text}</p>
      {long && <button aria-expanded={more} onClick={() => setMore(!more)}>{more ? 'Show less' : 'Read more'}</button>}
      {own && row.marked && <small className="author-liked"><i aria-hidden="true" className="ph-fill ph-heart" />Liked by author</small>}
      <div className="response-tools">
        <button disabled={disabled} onClick={() => act(row, 'reply')}>Reply</button>
        <button disabled={disabled} onClick={() => act(row, 'edit')}>Edit</button>
        <button disabled={disabled} aria-label="Comment options" onClick={() => act(row, 'more')}>
          <i className="ph ph-dots-three" />
        </button>
      </div>
    </div>
    <button disabled={disabled} className="response-mark" aria-label="Mmm" aria-pressed={!!row.marked}
      onClick={() => act(row, 'mark')}><i className={(row.marked ? 'ph-fill' : 'ph') + ' ph-heart'} />{row.marked && <small>1</small>}</button>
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
    const collapsed = hidden > 0 && !expanded.includes(id) && !replies.some(r => r.id === props.active);
    return <div key={id}>
      <CommentLine row={root} {...props} />
      {collapsed && <button className="response-expand" onClick={() => show([...expanded, id])}>
        View {hidden} earlier {hidden === 1 ? 'reply' : 'replies'}
      </button>}
      {(collapsed ? replies.slice(0, 2) : replies).reverse().map(row => <CommentLine reply key={row.id} row={row} {...props} />)}
    </div>;
  });
}
