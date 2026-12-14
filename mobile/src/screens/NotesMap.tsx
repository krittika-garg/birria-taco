import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { MyNote } from '../api/endpoints';

const NYC: L.LatLngTuple = [40.7306, -73.9866];

/** Your notes as pins on a light street map. */
export default function NotesMap({ notes }: { notes: MyNote[] }) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const pins = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    const m = L.map(box.current!, { zoomControl: false, attributionControl: true }).setView(NYC, 12);
    // shortcut: OSM's public tiles are fine for dev and light use only; move to a paid tile host before launch.
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap',
    }).addTo(m);
    map.current = m;
    pins.current = L.layerGroup().addTo(m);
    return () => {
      m.remove();
      map.current = null;
    };
  }, []);

  useEffect(() => {
    const layer = pins.current;
    if (!layer || !map.current) return;
    layer.clearLayers();
    const placed = notes.filter((n): n is MyNote & { lat: number; lon: number } => n.lat !== null && n.lon !== null);
    for (const note of placed) {
      L.marker([note.lat, note.lon], { icon: L.divIcon({ className: 'note-pin', iconSize: [18, 18] }), title: note.placeName })
        .bindPopup(`<strong>${escape(note.placeName)}</strong><br>${escape(note.text)}`)
        .addTo(layer);
    }
    if (placed.length) map.current.fitBounds(L.latLngBounds(placed.map((n) => [n.lat, n.lon])), { padding: [40, 40], maxZoom: 15 });
  }, [notes]);

  return <div ref={box} className="notes-map" role="region" aria-label="Map of your notes" />;
}

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
