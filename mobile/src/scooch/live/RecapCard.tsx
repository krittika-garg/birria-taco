import { useEffect, useRef, useState } from 'react';
import { PostPhoto } from './DevicePostCard';

// Only these three fields can reach an exported card. Render a fresh JPEG, never the source files.
async function card(name: string, date: string, photos: ArrayBuffer[]) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#fbf6ee';
  ctx.fillRect(0, 0, 1080, 1920);
  ctx.fillStyle = '#243a91';
  ctx.font = '500 40px sans-serif';
  ctx.fillText(date, 64, 112, 952);
  ctx.fillStyle = '#211d19';
  ctx.font = 'bold 100px Georgia, serif';
  const lines = [''];
  for (const word of name.split(/\s+/)) {
    const last = lines.length - 1;
    const text = (lines[last] + ' ' + word).trim();
    if (last < 2 && lines[last] && ctx.measureText(text).width > 952) lines.push(word);
    else lines[last] = text;
  }
  lines.forEach((line, i) => ctx.fillText(line, 64, 248 + 106 * i, 952));
  ctx.font = 'bold 58px Georgia, serif';
  ctx.fillText('scooch', 64, 1830);
  const top = 220 + lines.length * 106;
  for (const [i, photo] of photos.entries()) {
    const image = new Image();
    image.src = URL.createObjectURL(new Blob([photo], { type: 'image/jpeg' }));
    try {
      await image.decode();
      const bottom = 1730;
      const split = photos.length === 1 ? bottom : bottom - (photos.length === 2 ? 628 : 500);
      const w = i && photos.length === 3 ? 466 : 952;
      const h = i ? bottom - split - 20 : split - top;
      const scale = Math.max(w / image.width, h / image.height);
      const sw = w / scale, sh = h / scale;
      ctx.drawImage(image, (image.width - sw) / 2, (image.height - sh) / 2, sw, sh, i === 2 ? 550 : 64, i ? split + 20 : top, w, h);
    } finally { URL.revokeObjectURL(image.src); }
  }
  return new Promise<File>((resolve, reject) => canvas.toBlob(blob =>
    blob ? resolve(new File([blob], 'scooch.jpg', { type: blob.type })) : reject(), 'image/jpeg', .92));
}

export function RecapCard({ name, date, photos, picks, set, close }: {
  picks: ArrayBuffer[]; set: (photos: ArrayBuffer[]) => void;
  name: string; date: string; photos: ArrayBuffer[]; close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [error, fail] = useState('');
  const [image, ready] = useState<{ url: string; file: File }>();
  useEffect(() => { ref.current?.showModal(); }, []);
  useEffect(() => {
    let url = '', active = true;
    if (!picks.length) return;
    card(name, date, picks).then(file => {
      if (!active) return;
      url = URL.createObjectURL(file);
      ready({ file, url });
    }).catch(() => { if (active) fail('Couldn’t prepare this card. Pick another photo.'); });
    return () => { active = false; if (url) URL.revokeObjectURL(url); };
  }, [picks, name, date]);
  function select(photo: ArrayBuffer) {
    fail('');
    ready(undefined);
    set(picks.includes(photo) ? picks.filter(p => p !== photo) : [...picks, photo]);
  }
  return <dialog ref={ref} className="album-card" aria-label="Recap card" onClose={close}>
    <header><button aria-label="Close card" onClick={close}><i className="ph ph-x" /></button>
      <h2>Recap card</h2></header>
    <div className="card-paper" aria-busy={!!picks.length && !image && !error}>
      {!picks.length && <p>Choose up to 3 photos</p>}
      {image && <img alt={'Card for ' + name} src={image.url} />}
    </div>
    {(photos.length > 1 || !picks.length) && <div className="card-choices">{photos.map((photo, i) =>
      <button key={i} aria-label={'Include photo ' + (i + 1)} aria-pressed={picks.includes(photo)}
        disabled={!picks.includes(photo) && picks.length === 3} onClick={() => select(photo)}>
        <PostPhoto photo={photo} alt="" />
      </button>)}</div>}
    <p>{error || 'Ask before sharing photos of others. Copies can’t be recalled.'}</p>
    <footer>{image && <>
      <a className="cr-btn cr-btn--primary" download="scooch.jpg" href={image.url}>Save image</a>
      {navigator.canShare?.({ files: [image.file] }) && <button className="cr-btn cr-btn--primary" onClick={async () => {
        try { await navigator.share({ files: [image.file] }); }
        catch (e) { if ((e as Error).name !== 'AbortError') fail('Couldn’t share. Save the image instead.'); }
      }}>Share card</button>}
    </>}</footer>
  </dialog>;
}
