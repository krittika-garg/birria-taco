import { applyComment, StaleComment, writeVisitDraft, type Change, type SavedMessage } from './discussion';

// Device-only posts until the API supports post IDs, media and audience enforcement.
// Accept only public place metadata. A private Restaurant object never enters a draft.
export interface DevicePost {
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

// Read and write in one transaction. Comments may have changed while the
// visit editor was open, and a removed visit must never be resurrected.
async function modify(owner: string, id: string, change: (stored: DevicePost | undefined) => DevicePost) {
  let next: DevicePost | undefined;
  let failure: unknown;
  await run('readwrite', store => {
    const read = store.get([owner, id]);
    read.onsuccess = () => {
      try {
        next = change(read.result);
        store.put({ ...next, owner });
      } catch (error) { failure = error; }
    };
    return read;
  });
  if (failure) throw failure;
  return next!;
}

export const savePost = (owner: string, post: DevicePost, editing = false) =>
  modify(owner, post.id, current => {
    if (!current && editing) throw new StaleComment();
    return { ...post, comments: current?.comments ?? post.comments };
  });

export async function changeVisitComment(owner: string, id: string, action: Change) {
  const post = await modify(owner, id, current => {
    if (!current) throw new StaleComment();
    return { ...current, comments: applyComment(current.comments, action) };
  });
  return post.comments;
}

export async function deletePost(owner: string, id: string) {
  await run('readwrite', store => store.delete([owner, id]));
  try { writeVisitDraft(owner, id); } catch { /* Browser storage is unavailable. */ }
}
