// Stored messages belong to this account. Other authors arrive read-only. An ID is
// stable across sorting and edits. The V5/V6 journal stored plain strings.
export type Message = {
  id: string; text: string; at?: number; edited?: boolean; parent?: string; marked?: boolean;
  author?: string; likes?: number;
};
export type SavedMessage = Message | string;
export type Draft = { text: string; reply?: string; edit?: { id: string; text: string; before: string } };
export type Change =
  | { type: 'add' | 'restore' | 'delete' | 'mark'; row: Message }
  | { type: 'edit'; row: Message; text: string };

export function messages(rows: SavedMessage[]): Message[] {
  return rows.map((row, i) => typeof row === 'string' ? { id: 'legacy-' + i, text: row } : row);
}

export class StaleComment extends Error {}

// Apply an intent to the latest stored thread. Replacing the array captured
// when the sheet opened would silently undo another tab's work.
export function applyComment(rows: SavedMessage[], change: Change): Message[] {
  const all = messages(rows);
  const { row, type } = change;
  const current = all.find(m => m.id === row.id);
  if ((current?.author || row.author) && type !== 'mark') throw new StaleComment();
  if (type === 'add' || type === 'restore') {
    if (current) return all;
    if (type === 'add' && row.parent && !all.some(m => m.id === row.parent)) throw new StaleComment();
    return [row, ...all].sort((a, b) => (b.at ?? 0) - (a.at ?? 0));
  }
  if (!current || current.text !== row.text) throw new StaleComment();
  if (type === 'delete') return all.filter(m => m !== current);
  return all.map(m => m !== current ? m : change.type === 'edit'
    ? { ...m, text: change.text, edited: true }
    : { ...m, marked: !m.marked });
}

export function validDraft(d: Draft | undefined) {
  return typeof d?.text === 'string' && (!d.edit || typeof d.edit.text === 'string') ? d : undefined;
}

// A keystroke should not write a full photo album to IndexedDB.
const key = (owner: string, id: string) => 'scooch:visit-draft:' + JSON.stringify([owner, id]);
export function visitDraft(owner: string, id: string) {
  try { return validDraft(JSON.parse(localStorage.getItem(key(owner, id)) ?? 'null')); }
  catch { return undefined; }
}
export function writeVisitDraft(owner: string, id: string, draft?: Draft) {
  if (draft) localStorage.setItem(key(owner, id), JSON.stringify(draft));
  else localStorage.removeItem(key(owner, id));
}
