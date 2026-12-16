import { useState } from 'react';
import type { Session } from '../../api/client';
import { useAuth } from '../../auth/useAuth';

// Returning from a meal or venue must restore the space above the photo.
// Only Home keeps open IDs, scoped to this login. No writing goes into history.
const opened = new WeakMap<Session, Set<string>>();

export function PostCaption({ text, feedId, preview }: { text?: string; feedId?: string; preview?: boolean }) {
  const { session } = useAuth();
  const [expanded, setExpanded] = useState(() => !!(feedId && session && opened.get(session)?.has(feedId)));
  const note = text?.trim();
  if (!note) return null;

  const lines = note.split('\n');
  const maxLines = feedId ? 3 : 5;
  const limit = feedId ? 100 : 180;
  const long = !preview && (lines.length > maxLines || [...note].length > limit + 10);
  let visible = note;
  if (long && !expanded) {
    const lead = lines.slice(0, maxLines).join(' ').replace(/\s+/g, ' ').trimEnd();
    const chars = [...lead];
    const snippet = chars.slice(0, limit).join('');
    visible = (chars.length > limit ? snippet.replace(/\s+\S*$/, '') : lead) + '…';
  }
  return <p className="post-caption" dir="auto">{visible}
    {long && <button aria-expanded={expanded} onClick={e => {
      if (feedId && session) {
        if (expanded) opened.get(session)?.delete(feedId);
        else opened.set(session, (opened.get(session) ?? new Set<string>()).add(feedId));
      }
      const paragraph = e.currentTarget.parentElement;
      setExpanded(!expanded);
      if (expanded) requestAnimationFrame(() => paragraph?.scrollIntoView?.({ block: 'nearest' }));
    }}>{expanded ? 'Show less' : 'Read more'}</button>}
  </p>;
}
