import { useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import type { MyNote } from '../api/endpoints';
import { pinElement, placed } from './notePin';

const NYC: [number, number] = [-73.9866, 40.7306];
// Free vector map in full color, no key. shortcut: OpenFreeMap has no SLA; self-host or pay for tiles if it ever matters.
const STYLE = 'https://tiles.openfreemap.org/styles/liberty';

/** Your notes on a full-screen color map: photo notes as photo pins, the rest as dots. */
export default function NotesMap({ notes, onPick }: { notes: MyNote[]; onPick: (note: MyNote) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);

  useEffect(() => {
    const m = new maplibregl.Map({ container: box.current!, style: STYLE, center: NYC, zoom: 12, attributionControl: { compact: true } });
    map.current = m;
    // Start the credits folded into their (i) button.
    m.once('load', () => box.current?.querySelector('.maplibregl-compact-show')?.classList.remove('maplibregl-compact-show'));
    return () => {
      m.remove();
      map.current = null;
    };
  }, []);

  useEffect(() => {
    const m = map.current;
    if (!m) return;
    const shown = placed(notes);
    const markers = shown.map((note) => new maplibregl.Marker({ element: pinElement(note, onPick) }).setLngLat([note.lon, note.lat]).addTo(m));
    if (shown.length) {
      const bounds = new maplibregl.LngLatBounds();
      shown.forEach((n) => bounds.extend([n.lon, n.lat]));
      m.fitBounds(bounds, { padding: 90, maxZoom: 15, duration: 0 });
    }
    return () => markers.forEach((marker) => marker.remove());
  }, [notes, onPick]);

  return <div ref={box} className="notes-map" role="region" aria-label="Map of your notes" />;
}
