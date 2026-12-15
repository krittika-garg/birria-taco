import type { MyNote } from '../api/endpoints';

export type Placed = MyNote & { lat: number; lon: number };

export const placed = (notes: MyNote[]) => notes.filter((n): n is Placed => n.lat !== null && n.lon !== null);

/** A map pin as a button: the note's photo, or a red dot. Both map engines use it. */
export function pinElement(note: MyNote, onPick: (note: MyNote) => void): HTMLButtonElement {
  const pin = document.createElement('button');
  pin.type = 'button';
  pin.className = note.photoUrl ? 'note-pin photo' : 'note-pin';
  pin.setAttribute('aria-label', note.placeName);
  if (note.photoUrl) {
    const img = document.createElement('img');
    img.src = note.photoUrl;
    img.alt = '';
    pin.append(img);
  }
  pin.addEventListener('click', (e) => {
    e.stopPropagation();
    onPick(note);
  });
  return pin;
}
