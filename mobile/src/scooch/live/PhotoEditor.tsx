import { useLayoutEffect, useRef, useState } from 'react';
import { PostPhoto } from './DevicePostCard';
import type { DevicePost, PhotoNote } from './postStore';
import { adjustPhoto } from './visitPhotos';

export function PhotoEditor({ post, index, close, done, remove }: {
  post: DevicePost; index: number; close: () => void; remove: () => void;
  done: (position: number, note: PhotoNote, photo?: ArrayBuffer) => void;
}) {
  const [square, crop] = useState(false);
  const [offset, pan] = useState(.5);
  const [mono, filter] = useState(false);
  const [busy, wait] = useState(false);
  const [error, fail] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);
  const drag = useRef(0);
  const [position, move] = useState(index);
  const [caption, write] = useState(post.photoNotes?.[index]?.caption ?? '');
  const [favorite, mark] = useState(!!post.photoNotes?.[index]?.favorite);
  const [ratio, aspect] = useState(1);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    const thumb = dialog.parentElement?.querySelectorAll('.visit-tray button')[index];
    dialog.showModal();
    if (!thumb || !dialog.animate || document.querySelector('[data-display~=motion]') ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = thumb.getBoundingClientRect();
    const end = dialog.getBoundingClientRect();
    const x = start.left + start.width / 2 - end.left - end.width / 2;
    const y = start.top + start.height / 2 - end.top - end.height / 2;
    dialog.animate([{ transform: `translate(${x}px,${y}px) scale(${start.width / end.width})`, opacity: .35 }, {}],
      { duration: 300, easing: 'cubic-bezier(.2,.8,.25,1)' });
  }, [index]);
  const cropPosition = `${offset * 100}% ${offset * 100}%`;
  const order = [...post.photos];
  order.splice(position, 0, ...order.splice(index, 1));

  async function save() {
    const note = { caption: caption.trim(), favorite };
    if (!square && !mono) return done(position, note);
    wait(true);
    try {
      done(position, note, await adjustPhoto(ref.current!.querySelector('img')!, square, offset, mono));
    } catch { fail(true); wait(false); }
  }
  return <dialog ref={ref} aria-label="Edit photo" className="plate-studio" onClose={close}
    onKeyDown={e => e.stopPropagation()} onCancel={e => { if (busy) e.preventDefault(); }}>
    <header tabIndex={-1} autoFocus>
      <button disabled={busy} onClick={() => ref.current?.close()}>Cancel</button>
      <b>{position === 0 ? 'Cover photo' : 'Photo ' + (position + 1)}</b>
      <button disabled={busy} onClick={save}>Done</button>
    </header>
    <figure onLoad={e => {
      const img = e.target as HTMLImageElement;
      aspect(img.naturalWidth / img.naturalHeight);
    }}>
      <div data-square={square} data-mono={mono} style={{ objectPosition: cropPosition }}
        onPointerDown={e => {
          if (!square || !e.isPrimary || busy) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = ratio > 1 ? e.clientX : e.clientY;
        }}
        onPointerMove={e => {
          if (!square || busy || !e.currentTarget.hasPointerCapture(e.pointerId) || ratio === 1) return;
          const next = ratio > 1 ? e.clientX : e.clientY;
          const delta = (drag.current - next) / (e.currentTarget.clientWidth * (Math.max(ratio, 1 / ratio) - 1));
          drag.current = next;
          pan(n => Math.min(1, Math.max(0, n + delta)));
        }}>
        <PostPhoto photo={post.photos[index]} alt="Editing" />
      </div>
    </figure>
    <fieldset disabled={busy}>
      {square && ratio !== 1 && <input aria-label="Crop position" type="range" min="0" max="1" step=".001"
        value={offset} onChange={e => pan(e.target.valueAsNumber)} />}
      <nav aria-label="Photo adjustments">
        <button aria-pressed={square} onClick={() => crop(!square)}>
          <i className="ph ph-crop" aria-hidden="true" />Square crop
        </button>
        <button aria-pressed={mono} onClick={() => filter(!mono)}>
          <i className="plate-bw" aria-hidden="true" />Black and white
        </button>
      </nav>
      {error && <small role="alert">Couldn’t adjust the photo. Try again.</small>}
      <div className="plate-label">
        <input aria-label="Photo caption" maxLength={120} placeholder="What’s on the plate?" value={caption} onChange={e => write(e.target.value)} />
        <button aria-label="Favorite dish" aria-pressed={favorite} onClick={() => mark(!favorite)}>
          <i aria-hidden="true" className={(favorite ? 'ph-fill' : 'ph') + ' ph-heart'} />
        </button>
      </div>
      {post.photos.length > 1 && <div className="plate-order" aria-label="Photo order" role="group"
        onPointerMove={e => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const target = Math.floor((e.clientX - rect.left) * order.length / rect.width);
          move(Math.max(0, Math.min(target, order.length - 1)));
        }}>
        {order.map((photo, i) => <button key={i} data-mono={mono && position === i} aria-pressed={position === i}
          style={{ objectPosition: square && position === i ? cropPosition : undefined }}
          aria-label={'Move to position ' + (i + 1)} onClick={() => move(i)}
          onPointerDown={e => {
            if (e.isPrimary && i === position) e.currentTarget.parentElement?.setPointerCapture(e.pointerId);
          }}>
          <PostPhoto alt="" photo={photo} />
        </button>)}
      </div>}
      <div className="plate-manage">
        {post.photos.length > 1 && position !== 0 && <button onClick={() => move(0)}>
          Make cover
        </button>}
        <button onClick={remove}><i className="ph ph-trash" aria-hidden="true" />Remove photo</button>
      </div>
    </fieldset>
  </dialog>;
}
