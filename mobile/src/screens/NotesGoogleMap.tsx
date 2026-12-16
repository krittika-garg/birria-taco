/// <reference types="google.maps" />
import { useEffect, useRef } from 'react';
import type { MyNote } from '../api/endpoints';
import { pinElement, placed } from './notePin';

const KEY = import.meta.env.VITE_GOOGLE_MAPS_KEY as string;
// HTML pins need a map ID. DEMO_MAP_ID works for testing; make your own in Google Cloud (it also sets the map's style).
const MAP_ID = (import.meta.env.VITE_GOOGLE_MAP_ID as string | undefined) ?? 'DEMO_MAP_ID';
const NYC = { lat: 40.7306, lng: -73.9866 };

let loading: Promise<void> | null = null;
/** Adds Google's script once. It must come from Google at runtime: it can't be bundled. */
function loadGoogle(): Promise<void> {
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(KEY)}&v=weekly&loading=async&callback=__crumbMaps`;
    script.async = true;
    (window as unknown as Record<string, () => void>).__crumbMaps = () => resolve();
    script.onerror = () => {
      loading = null;
      reject(new Error('Google Maps did not load'));
    };
    document.head.append(script);
  });
  return loading;
}

/** Your notes on a full-screen Google map: photo notes as photo pins, the rest as dots. */
export default function NotesGoogleMap({ notes, onPick }: { notes: MyNote[]; onPick: (note: MyNote) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<google.maps.Map | null>(null);
  const markerLib = useRef<google.maps.MarkerLibrary | null>(null);
  const markers = useRef<google.maps.marker.AdvancedMarkerElement[]>([]);
  const latest = useRef({ notes, onPick });

  useEffect(() => {
    latest.current = { notes, onPick };
    if (map.current) draw();
  });

  function draw() {
    const m = map.current;
    const lib = markerLib.current;
    if (!m || !lib) return;
    markers.current.forEach((marker) => (marker.map = null));
    const shown = placed(latest.current.notes);
    markers.current = shown.map(
      (note) =>
        new lib.AdvancedMarkerElement({ map: m, position: { lat: note.lat, lng: note.lon }, content: pinElement(note, latest.current.onPick), title: note.placeName }),
    );
    if (shown.length) {
      const bounds = new google.maps.LatLngBounds();
      shown.forEach((n) => bounds.extend({ lat: n.lat, lng: n.lon }));
      m.fitBounds(bounds, 90);
      if ((m.getZoom() ?? 0) > 15) m.setZoom(15);
    }
  }

  useEffect(() => {
    let alive = true;
    loadGoogle()
      .then(() => Promise.all([google.maps.importLibrary('maps'), google.maps.importLibrary('marker')]))
      .then(([maps, marker]) => {
        if (!alive || !box.current) return;
        markerLib.current = marker as google.maps.MarkerLibrary;
        map.current = new (maps as google.maps.MapsLibrary).Map(box.current, {
          center: NYC,
          zoom: 12,
          mapId: MAP_ID,
          disableDefaultUI: true,
          clickableIcons: false,
          gestureHandling: 'greedy',
        });
        draw();
      })
      .catch(() => {});
    return () => {
      alive = false;
      markers.current.forEach((marker) => (marker.map = null));
      map.current = null;
    };
    // draw reads the latest notes from a ref, so this runs once.
  }, []);

  // Google sets its own position on the box it's given, so give it an inner one.
  return (
    <div className="notes-map" role="region" aria-label="Map of your notes">
      <div ref={box} className="notes-map-inner" />
    </div>
  );
}
