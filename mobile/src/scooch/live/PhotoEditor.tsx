import { useEffect, useRef, useState } from 'react';
import { PostPhoto } from './DevicePostCard';
import type { DevicePost, PhotoNote } from './postStore';

export function PhotoEditor({ post, index, close, done }: {
  post: DevicePost; index: number; close: () => void;
  done: (index: number, position: number, note?: PhotoNote, photo?: ArrayBuffer) => void;
}) {
  const [square, crop] = useState(false);
  const [mono, filter] = useState(false);
  const [busy, wait] = useState(false);
  const [error, fail] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);
  const [position, move] = useState(index);
  const [caption, write] = useState(post.photoNotes?.[index]?.caption ?? '');
  const [favorite, mark] = useState(!!post.photoNotes?.[index]?.favorite);
  useEffect(() => { ref.current?.showModal(); }, []);
  const order = [...post.photos];
  order.splice(position, 0, ...order.splice(index, 1));

  async function save() {
    const note = { caption: caption.trim(), favorite };
    if (!square && !mono) return done(index, position, note);
    wait(true);
    try {
      const img = ref.current!.querySelector('img')!;
      await img.decode();
      const canvas = document.createElement('canvas');
      const side = Math.min(img.naturalWidth, img.naturalHeight);
      canvas.width = square ? side : img.naturalWidth;
      canvas.height = square ? side : img.naturalHeight;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(img, (canvas.width - img.naturalWidth) / 2, (canvas.height - img.naturalHeight) / 2);
      if (mono) {
        const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const d = pixels.data;
        for (let i = 0; i < d.length; i += 4) d[i] = d[i+1] = d[i+2] = .2126*d[i] + .7152*d[i+1] + .0722*d[i+2];
        ctx.putImageData(pixels, 0, 0);
      }
      const result = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/jpeg', .9));
      if (!result) throw Error();
      done(index, position, note, await result.arrayBuffer());
    } catch { fail(true); wait(false); }
  }
  return <dialog ref={ref} aria-label="Edit photo" className="plate-editor" onClose={close} onCancel={e => { if (busy) e.preventDefault(); }}>
    <header>
      <button disabled={busy} onClick={() => ref.current?.close()}>Cancel</button>
      <b>{position === 0 ? 'Cover photo' : 'Photo ' + (position + 1)}</b>
      <button disabled={busy} onClick={save}>Done</button>
    </header>
    <figure data-square={square} data-mono={mono}>
      <PostPhoto photo={post.photos[index]} alt="Editing" />
    </figure>
    <nav aria-label="Photo adjustments">
      <button aria-pressed={square} onClick={() => crop(!square)}>Square crop</button>
      <button aria-pressed={mono} onClick={() => filter(!mono)}>Black and white</button>
    </nav>
    {error && <small role="alert">Couldn’t adjust the photo. Try again.</small>}
    <label>Photo caption
      <input maxLength={120} placeholder="What’s on the plate?" value={caption} onChange={e => write(e.target.value)} />
    </label>
    <button aria-pressed={favorite} onClick={() => mark(!favorite)}>
      <i aria-hidden="true" className={(favorite ? 'ph-fill' : 'ph') + ' ph-heart'} /> Favorite dish
    </button>
    {post.photos.length > 1 && <small>Tap to move this photo</small>}
    {post.photos.length > 1 && <div aria-label="Photo order" role="group">
      {order.map((photo, i) => <button key={i} aria-pressed={position === i}
        aria-label={'Move to position ' + (i + 1)} onClick={() => move(i)}>
        <PostPhoto alt="" photo={photo} />
      </button>)}
    </div>}
  </dialog>;
}
