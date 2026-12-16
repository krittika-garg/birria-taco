import { useRef, useState } from 'react';
import { PostPhoto } from './DevicePostCard';
import { PhotoEditor } from './PhotoEditor';
import type { DevicePost, PhotoNote } from './postStore';
import { addVisitPhotos } from './visitPhotos';
import './mediaStrip.css';

type Plate = { photo: ArrayBuffer; note?: PhotoNote };

export function MediaStrip({ post, patch, busy, setBusy, setError }: {
  post: DevicePost; patch: (change: Partial<DevicePost>) => void; busy: boolean;
  setBusy: (busy: boolean) => void; setError: (message: string) => void;
}) {
  const tray = useRef<HTMLDivElement>(null);
  const library = useRef<HTMLInputElement>(null);
  const camera = useRef<HTMLInputElement>(null);
  const [editing, edit] = useState<number>();
  const [removed, remember] = useState<(Plate & { index: number })[]>([]);
  const plates: Plate[] = post.photos.map((photo, i) => ({ photo, note: post.photoNotes?.[i] }));

  function update(order: Plate[], focus: number) {
    patch({ photos: order.map(item => item.photo), photoNotes: order.some(item => item.note) ? order.map(item => item.note) : undefined });
    edit(undefined);
    setError('');
    requestAnimationFrame(() => {
      const button = tray.current?.querySelectorAll('button')[focus];
      button?.focus({ preventScroll: true });
      button?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
    });
  }
  async function add(input: HTMLInputElement) {
    const files = Array.from(input.files ?? []);
    input.value = '';
    if (!files.length) return;
    setBusy(true);
    setError('');
    try {
      const photos = await addVisitPhotos(post.photos, files);
      update(photos.map((photo, i) => ({ photo, note: plates[i]?.note })), plates.length);
      remember([]);
    } catch (error) { setError((error as Error).message); }
    finally { setBusy(false); }
  }
  return <>
    <div className="visit-media" ref={tray} aria-busy={busy}>
      {!!plates.length && <div className="visit-tray">
        {plates.map(({ photo, note }, i) => <button key={i} disabled={busy} aria-haspopup="dialog"
          aria-label={'Edit photo ' + (i + 1) + (i === 0 ? ', cover' : '')} onClick={() => edit(i)}>
          <PostPhoto photo={photo} alt={'Photo ' + (i + 1)} />
          <i aria-hidden="true" className="ph ph-pencil-simple" />
          {note?.favorite && <i aria-hidden="true" className="ph-fill ph-heart" />}
        </button>)}
      </div>}
      {plates.length < 6 && <div className="visit-attach">
        <button disabled={busy} aria-label="Add photos" onClick={() => library.current?.click()}>
          <i aria-hidden="true" className="ph ph-images" />{busy ? 'Preparing…' : 'Add photos'}
        </button>
        <button disabled={busy} aria-label="Take a photo" onClick={() => camera.current?.click()}>
          <i aria-hidden="true" className="ph ph-camera" />Camera
        </button>
      </div>}
      <input hidden ref={camera} type="file" accept="image/*" capture="environment" onChange={e => void add(e.target)} />
      <input hidden ref={library} type="file" accept="image/*" multiple onChange={e => void add(e.target)} />
    </div>
    {!!removed.length && <div className="visit-undo">
      <span role="status">{removed.length === 1 ? 'Photo removed' : removed.length + ' photos removed'}</span>
      <button disabled={busy} onClick={() => {
        const last = removed[removed.length - 1];
        const order = [...plates];
        order.splice(last.index, 0, last);
        update(order, last.index);
        remember(removed.slice(0, -1));
      }}>Undo</button>
    </div>}
    {editing !== undefined && <PhotoEditor post={post} index={editing} close={() => edit(undefined)}
      remove={() => {
        remember([...removed, { ...plates[editing], index: editing }]);
        update(plates.filter((_, i) => i !== editing), Math.max(0, editing - 1));
      }}
      done={(position, note, photo = plates[editing].photo) => {
        const order = plates.filter((_, i) => i !== editing);
        order.splice(position, 0, { photo, note: note.caption || note.favorite ? note : undefined });
        update(order, position);
      }} />}
  </>;
}
