/** Note photos are square, like map pins. */
export const PHOTO_PX = 1080;

/** Center-crops an image file to a square JPEG data: URL, at most PHOTO_PX wide. */
export async function squarePhoto(file: File): Promise<string> {
  const image = await createImageBitmap(file);
  const side = Math.min(image.width, image.height);
  const out = Math.min(side, PHOTO_PX);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = out;
  canvas.getContext('2d')!.drawImage(image, (image.width - side) / 2, (image.height - side) / 2, side, side, 0, 0, out, out);
  image.close();
  return canvas.toDataURL('image/jpeg', 0.82);
}
