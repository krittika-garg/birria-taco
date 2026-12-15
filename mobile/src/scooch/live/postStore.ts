import { applyComment, StaleComment, writeVisitDraft, type Change, type SavedMessage } from './discussion';

// Device-only posts until the API supports post IDs, media and audience enforcement.
// Accept only public place metadata. A private Restaurant object never enters a draft.
export interface PhotoNote { caption: string; favorite: boolean }

export interface DevicePost {
  revision?: number; // Legacy visits start at zero. Comments have their own merge rules.
  photoNotes?: (PhotoNote | undefined)[];
  privateNote?: string;
  labels?: string;
  id: string;
  name: string;
  venue?: string;
  fromMeal?: string;
  ranked?: boolean;
  saved?: string;
  date: string;
  caption: string;
  companions: string;
  dishes: string[];
  // WebKit private sessions can reject Blob writes. Store JPEG bytes instead.
  photos: ArrayBuffer[];
  comments: SavedMessage[];
  private: boolean;
}

function run<T>(mode: IDBTransactionMode, operation: (store: IDBObjectStore) => IDBRequest<T>) {
  return new Promise<T>((resolve, reject) => {
    const request = indexedDB.open('scooch-device-posts', 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore('posts', { keyPath: ['owner', 'id'] }).createIndex('owner', 'owner');
    };
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const tx = db.transaction('posts', mode);
      db.close();
      tx.onabort = () => reject(tx.error);
      try {
        const result = operation(tx.objectStore('posts'));
        tx.oncomplete = () => resolve(result.result);
      } catch (error) {
        reject(error);
      }
    };
  });
}

export const getPosts = (owner: string): Promise<DevicePost[]> =>
  run('readonly', store => store.index('owner').getAll(owner)).then(posts => posts.reverse());

export const getPost = (owner: string, id: string): Promise<DevicePost | undefined> =>
  run('readonly', store => store.get([owner, id]));

// Invalidate other tabs without writing private visit data to localStorage.
// The transaction check still protects writes when notification is unavailable.
const channel = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel('scooch-visits');
function signal(owner: string, id: string) {
  channel?.postMessage({ owner, id });
}

export function watchVisits(owner: string, refresh: () => void, id?: string) {
  function receive({ data }: MessageEvent) {
    if (data?.owner === owner && (!id || data.id === id)) refresh();
  }
  channel?.addEventListener('message', receive);
  return () => channel?.removeEventListener('message', receive);
}

export class VisitConflict extends Error {
  constructor() { super('This visit changed or was deleted in another tab.'); }
}

// Read and write in one transaction. Comments may have changed while the
// visit editor was open, and a removed visit must never be resurrected.
async function modify(owner: string, id: string, change: (stored: DevicePost | undefined) => DevicePost | undefined) {
  let next: DevicePost | undefined;
  let failure: unknown;
  await run('readwrite', store => {
    const read = store.get([owner, id]);
    read.onsuccess = () => {
      try {
        next = change(read.result);
        if (next) store.put({ ...next, owner });
        else store.delete([owner, id]);
      } catch (error) { failure = error; }
    };
    return read;
  });
  if (failure) throw failure;
  return next;
}

export async function savePost(owner: string, post: DevicePost, editing = false) {
  const next = await modify(owner, post.id, current => {
    if (editing ? !current || current.revision !== post.revision : current) throw new VisitConflict();
    return { ...post, revision: (current?.revision ?? 0) + 1, comments: current?.comments ?? post.comments };
  });
  signal(owner, post.id);
  return next!;
}

export async function changeVisitComment(owner: string, id: string, action: Change) {
  const post = await modify(owner, id, current => {
    if (!current) throw new StaleComment();
    return { ...current, comments: applyComment(current.comments, action) };
  });
  return post!.comments;
}

export async function deletePost(owner: string, id: string, revision?: number) {
  await modify(owner, id, current => {
    if (!current || current.revision !== revision) throw new VisitConflict();
    return undefined;
  });
  signal(owner, id);
  try { writeVisitDraft(owner, id); } catch { /* Browser storage is unavailable. */ }
}
