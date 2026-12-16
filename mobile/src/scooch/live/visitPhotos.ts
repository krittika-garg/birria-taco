import { preference } from './preferences';

// Decode once, limit storage cost and strip the original file's GPS metadata.
export async function photoBlob(file: File, limit = 1600) {
  const img = new Image();
  img.src = URL.createObjectURL(file);
  try {
    await img.decode();
    const canvas = document.createElement('canvas');
    const scale = Math.min(1, limit / Math.max(img.width, img.height));
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height);
    return await new Promise<Blob>((resolve, reject) =>
      canvas.toBlob(blob => blob ? resolve(blob) : reject(), 'image/jpeg', .86));
  } finally {
    URL.revokeObjectURL(img.src);
  }
}

export async function addVisitPhotos(existing: ArrayBuffer[], files: File[]) {
  if (files.length + existing.length > 6) throw Error('Choose up to 6 photos.');
  const photos = [...existing];
  for (const file of files) {
    const photo = await (await photoBlob(file, preference('compact') ? 960 : 1600).catch(() => { throw Error('Choose a different photo.'); })).arrayBuffer();
    const bytes = new Uint8Array(photo);
    if (!photos.some(p => p.byteLength === photo.byteLength && new Uint8Array(p).every((n, i) => bytes[i] === n))) {
      photos.push(photo);
    }
  }
  if (photos.length === existing.length) throw Error('These photos are already in your album.');
  return photos;
}

// Object-position and canvas sample the same fraction of the overflowing axis.
export async function adjustPhoto(img: HTMLImageElement, square: boolean, offset: number, mono: boolean) {
  await img.decode();
  const canvas = document.createElement('canvas');
  const { naturalWidth: width, naturalHeight: height } = img;
  canvas.width = square ? Math.min(width, height) : width;
  canvas.height = square ? canvas.width : height;
  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(img, (canvas.width - width) * offset, (canvas.height - height) * offset);
  if (mono) {
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const d = pixels.data;
    for (let i = 0; i < d.length; i += 4) d[i] = d[i+1] = d[i+2] = .2126*d[i] + .7152*d[i+1] + .0722*d[i+2];
    ctx.putImageData(pixels, 0, 0);
  }
  const result = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/jpeg', .9));
  if (!result) throw Error();
  return result.arrayBuffer();
}
