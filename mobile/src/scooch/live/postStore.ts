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
  comments: string[];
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

export const savePost = (owner: string, post: DevicePost) =>
  run('readwrite', store => store.put({ ...post, owner }));

export const deletePost = (owner: string, id: string) =>
  run('readwrite', store => store.delete([owner, id]));
