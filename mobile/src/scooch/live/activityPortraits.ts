import { demoCatalog } from './Photo';
import { api, type Session } from '../../api/client';
import type { Message } from './discussion';
import { eventKey, type RankingEvent } from './feedStore';

export const activityPortraits = new WeakMap<Session, Record<string, string>>();

export type Notice = {
  id: string; user: string; time: number; read: boolean;
} & ({ kind: 'follow'; ranking?: never } | { kind: 'rank' | 'like' | 'comment'; comments?: Message[]; commentId?: string; ranking: RankingEvent & { name: string } });
type Demo = { incoming: Notice[]; next?: Notice; portraits: Record<string, string> };

// Reuse the immutable demo during a detail push, so Back can paint immediately.
// Receipts, local posts, and reactions are always read again. A new login gets
// a different session object, even when the username stays the same.
const previews = new WeakMap<Session, Promise<Demo | null>>();

// Only seeded development accounts can supply notifications. Keep identities, photos
// and ranking payloads out of persistent storage. Opening a row never updates a server.
export async function preview(session: Session) {
  if (!import.meta.env.DEV || import.meta.env.TEST) return;
  const request = previews.get(session) ?? api<Demo>('/dev/activity').catch(() => null);
  previews.set(session, request);
  const demo = await request;
  if (!demo) previews.delete(session);
  if (!demo?.incoming?.length) return;
  activityPortraits.set(session, demo.portraits);
  return demo;
}

export async function postPreview(session: Session, key: string, id: string) {
  const demo = await preview(session);
  if (!demo) return {};
  const event = demo.incoming.find(n => n.kind === 'comment' && eventKey(n.ranking) === key);
  const photos = await demoCatalog();
  const caption = photos?.venues[photos.saved[id]]?.caption;
  return {
    comments: event?.kind === 'comment' ? event.comments : undefined,
    caption: caption && eventKey(caption) === key ? caption.text : undefined,
  };
}
