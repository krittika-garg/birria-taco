import { useEffect, useRef, useState } from 'react';
import { PostPhoto } from './DevicePostCard';

// Only the reviewed photos, place, date and optional dish enter an exported card. Render a fresh JPEG, never the source files.
async function card(name: string, date: string, photos: ArrayBuffer[], dish: string) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext('2d')!;
  const plain = !photos.length;
  const paper = '#fbf6ee', blue = '#243a91';
  ctx.fillStyle = plain ? blue : paper;
  ctx.fillRect(0, 0, 1080, 1920);
  if (plain) {
    // A place setting when the diner has no photo to share.
    ctx.strokeStyle = paper;
    ctx.lineWidth = 5;
    for (const radius of [492, 470, 412]) {
      ctx.beginPath();
      ctx.ellipse(540, 910, radius, radius + 102, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.textAlign = 'center';
  }
  ctx.fillStyle = plain ? paper : blue;
  const x = plain ? 540 : 64, width = plain ? 730 : 952;
  ctx.font = '500 40px sans-serif';
  ctx.fillText(date, x, plain ? 176 : 112, width);
  ctx.fillStyle = plain ? paper : '#211d19';
  ctx.font = 'bold 100px Georgia, serif';
  const lines = [''];
  for (const word of name.split(/\s+/)) {
    const last = lines.length - 1;
    const text = (lines[last] + ' ' + word).trim();
    if (last < 2 && lines[last] && ctx.measureText(text).width > width) lines.push(word);
    else lines[last] = text;
  }
  const first = plain ? 945 - (lines.length - 1) * 53 - (dish ? 48 : 0) : 248;
  lines.forEach((line, i) => ctx.fillText(line, x, first + 106 * i, width));
  ctx.font = 'bold 58px Georgia, serif';
  ctx.fillText('scooch', x, 1830);
  const heading = first - (plain ? 0 : 28) + lines.length * 106;
  if (dish) {
    ctx.font = 'italic 52px Georgia, serif';
    ctx.fillText(dish, x, heading, width);
  }
  const top = heading + (dish ? 50 : 0);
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

export function RecapCard({ dishes, name, date, photos, picks, set, close }: {
  dishes: string[]; picks: ArrayBuffer[]; set: (photos: ArrayBuffer[]) => void;
  name: string; date: string; photos: ArrayBuffer[]; close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [dish, choose] = useState('');
  const [error, fail] = useState('');
  const [image, ready] = useState<{ url: string; file: File }>();
  useEffect(() => { ref.current?.showModal(); }, []);
  useEffect(() => {
    let url = '', active = true;
    card(name, date, picks, dish).then(file => {
      if (!active) return;
      url = URL.createObjectURL(file);
      ready({ file, url });
    }).catch(() => { if (active) fail('Couldn’t prepare this card. Try again.'); });
    return () => { active = false; if (url) URL.revokeObjectURL(url); };
  }, [picks, name, date, dish]);
  function select(photo: ArrayBuffer) {
    fail('');
    ready(undefined);
    set(picks.includes(photo) ? picks.filter(p => p !== photo) : [...picks, photo]);
  }
  return <dialog ref={ref} className="album-card" aria-label="Recap card" onClose={close}>
    <header><button aria-label="Close card" onClick={close}><i className="ph ph-x" /></button>
      <h2>Recap card</h2></header>
    {!!dishes.length && <div className="card-caption" role="group" aria-label="Dish on card">
      {['', ...dishes].map(value => <button key={value} aria-pressed={dish === value} onClick={event => {
        if (dish === value) return;
        fail(''); ready(undefined); choose(value);
        event.currentTarget.scrollIntoView?.({ inline: 'nearest', block: 'nearest' });
      }}>{value || 'None'}</button>)}
    </div>}
    <div className="card-paper" aria-busy={!image && !error}>
      {image && <img alt={'Card for ' + name} src={image.url} />}
    </div>
    {photos.length > 0 && <div className="card-choices">{photos.map((photo, i) =>
      <button key={i} aria-label={'Include photo ' + (i + 1)} aria-pressed={picks.includes(photo)}
        disabled={!picks.includes(photo) && picks.length === 3} onClick={() => select(photo)}>
        <PostPhoto photo={photo} alt="" />
        {picks.includes(photo) && <b aria-hidden="true">{picks.indexOf(photo) + 1}</b>}
      </button>)}</div>}
    {error && <p role="alert">{error}</p>}
    <footer>{image && <>
      <a className="cr-btn" download="scooch.jpg" href={image.url}>Save image</a>
      {navigator.canShare?.({ files: [image.file] }) && <button className="cr-btn cr-btn--primary" onClick={async () => {
        try { await navigator.share({ files: [image.file] }); }
        catch (e) { if ((e as Error).name !== 'AbortError') fail('Couldn’t share. Save the image instead.'); }
      }}>Share card</button>}
    </>}</footer>
  </dialog>;
}
