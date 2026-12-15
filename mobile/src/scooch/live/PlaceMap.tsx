import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { LngLatBounds, Map, Marker } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import './placeMap.css';
import { getVenue, searchVenues } from '../../api/endpoints';
import { Load } from './Load';
import { useAuth } from '../../auth/useAuth';
import { Photo } from './Photo';
import { library } from './Places';
import { placeActions } from './placeActions';

type Pin = {
  name: string; detail: string; at: [number, number]; venue?: string | null; saved?: string; rank?: number; want?: boolean;
};

async function points(scope: string, term: string, area: string | null): Promise<Pin[]> {
  const rows = await library();
  if (scope === 'search' && (term || area)) {
    const places = await searchVenues(term ? { q: term } : { neighborhood: area! });
    return places.map(p => {
      const row = rows.find(r => r.place.venue_id === p.id);
      return { name: p.name, detail: p.address, at: [p.location.lon, p.location.lat], venue: p.id,
        saved: row?.place._id, rank: row?.rank, want: row?.place.status === 'want_to_try' };
    });
  }
  return rows.flatMap(({ place, rank }) => {
    const want = !rank && place.status === 'want_to_try';
    if (!place.location || (term ? !place.name.toLowerCase().includes(term.toLowerCase()) :
      scope !== 'search' && want !== (scope === 'want'))) return [];
    const [lon, lat] = place.location.coordinates;
    return [{ name: place.name, detail: place.cuisine || place.city, at: [lon, lat], venue: place.venue_id, saved: place._id, rank, want }];
  });
}

export default function PlaceMap({ scope }: { scope: 'search' | 'list' | 'want' }) {
  const [params] = useSearchParams();
  const term = params.get('q')?.trim() ?? '';
  const area = params.get('area');
  const list = new URLSearchParams(params);
  list.delete('map');
  const label = term || (scope === 'list' ? 'Visited' : scope === 'want' ? 'Want to try' : area ? 'Results' : 'My places');
  return <main className="restaurant-map">
    <Link className="map-list" aria-label="Show list" replace to={'?' + list}><i className="ph ph-list" />List <span className="cr-ellipsis">{label}</span></Link>
    <Load key={String(list)} read={() => points(scope, term, area)}>{pins => pins.length ?
      <Canvas pins={pins} tab={scope === 'search' ? 'search' : 'list'} /> : <p role="status">No places with a location</p>}
    </Load>
  </main>;
}

// Return from a detail or meal to the same viewport. Stay in memory, never in a URL.
type MapTab = 'list' | 'search';
type View = { key: string; owner: string; center: [number, number]; zoom: number; id?: string | null };
const views: Partial<Record<MapTab, View>> = {};

function fit(m: Map, pins: Pin[]) {
  const bounds = pins.reduce((b, p) => b.extend(p.at), new LngLatBounds());
  if (pins.length === 1) {
    m.jumpTo({ center: pins[0].at, zoom: 15 });
    return;
  }
  m.fitBounds(bounds, { padding: { top: 116, bottom: 54, left: 36, right: 86 }, maxZoom: 15, duration: 0 });
}

function Canvas({ pins, tab }: { pins: Pin[]; tab: MapTab }) {
  const { key, state } = useLocation();
  const owner = useAuth().session!.username;
  const [prior] = useState(() => {
    const view = views[tab];
    if (!view || view.owner !== owner || (view.key !== key && view.key !== state?.mapKey)) return;
    return pins.some(p => (p.venue ?? p.saved) === view.id) ? view : undefined;
  });
  const [index, select] = useState(() => prior ? Math.max(0, pins.findIndex(p => (p.venue ?? p.saved) === prior.id)) : 0);
  const [failed, fail] = useState(false);
  const node = useRef<HTMLDivElement>(null);
  const map = useRef<Map | null>(null);
  const markers = useRef<Marker[]>([]);
  const { name, venue, saved, rank, detail, want } = pins[index];
  const path = (saved ? '/saved/' : '/venue/') + encodeURIComponent((saved ?? venue)!);

  const [address, setAddress] = useState<{ id: string; value: string }>();
  useEffect(() => {
    if (!venue || !saved) return;
    let active = true;
    getVenue(venue).then(v => active && setAddress({ id: venue, value: v.address })).catch(() => {});
    return () => { active = false; };
  }, [venue, saved]);

  useEffect(() => {
    if (failed) return;
    let m: Map;
    try {
      m = new Map({
        container: node.current!, style: 'https://tiles.openfreemap.org/styles/positron',
        attributionControl: { compact: false }, dragRotate: false, pitchWithRotate: false, maxPitch: 0,
        center: prior?.center ?? pins[0].at, zoom: prior?.zoom ?? 13,
        transformRequest: url => ({ url, referrerPolicy: 'no-referrer', credentials: 'same-origin' }),
      });
    } catch {
      queueMicrotask(() => fail(true));
      return;
    }
    map.current = m;
    m.touchZoomRotate.disableRotation();
    if (!prior) fit(m, pins);
    const timeout = setTimeout(() => fail(true), 15000);
    m.once('load', () => clearTimeout(timeout));
    m.on('error', () => fail(true));
    m.on('style.load', () => {
      for (const [layer, color] of [['water', '#bedde9'], ['park', '#cee4c9'], ['landuse_residential', '#f1ece3']]) {
        if (m.getLayer(layer)) m.setPaintProperty(layer, 'fill-color', color);
      }
    });
    markers.current = pins.map((p, i) => {
      const button = document.createElement('button');
      button.className = 'venue-pin';
      button.setAttribute('aria-label', p.name);
      const badge = document.createElement('span');
      if (p.rank) badge.textContent = String(p.rank);
      else badge.className = 'ph-fill ph-' + (p.want ? 'bookmark-simple' : 'fork-knife');
      button.append(badge);
      button.onclick = () => {
        select(i);
        if (button.dataset.more) {
          // Open the stack below the floating controls so adjacent pins can separate.
          m.easeTo({ center: p.at, zoom: m.getZoom() + 2, offset: [0, Math.min(40, m.getContainer().clientHeight / 10)] });
        }
      };
      return new Marker({ element: button }).setLngLat(p.at).addTo(m);
    });
    return () => {
      clearTimeout(timeout);
      const active = markers.current.findIndex(marker => marker.getElement().getAttribute('aria-pressed') === 'true');
      const pin = pins[active] ?? pins[0];
      views[tab] = { key, owner, center: m.getCenter().toArray(), zoom: m.getZoom(), id: pin.venue ?? pin.saved };
      map.current = null;
      markers.current = [];
      m.remove();
    };
  }, [failed, key, owner, pins, prior, tab]);

  useEffect(() => {
    const m = map.current;
    if (!m) return;
    const buttons = markers.current.map(marker => marker.getElement());
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    // Group pins that would hide each other. Tapping the stack drills in at its true coordinate.
    const group = () => {
      const shown: number[] = [];
      const positions = pins.map(p => m.project(p.at));
      for (const i of [index, ...pins.map((_, i) => i).filter(i => i !== index)]) {
        const match = shown.find(j => positions[j].dist(positions[i]) < 25);
        buttons[i].style.visibility = match == null ? '' : 'hidden';
        delete buttons[i].dataset.more;
        if (match == null) shown.push(i);
        else buttons[match].dataset.more = String(Number(buttons[match].dataset.more ?? 0) + 1);
      }
    };
    group();
    m.on('zoomend', group);
    return () => { m.off('zoomend', group); };
  }, [index, failed, pins]);

  function step(delta: number) {
    const next = (index + delta + pins.length) % pins.length;
    select(next);
    map.current?.easeTo({ center: pins[next].at, duration: 320 });
  }

  if (failed) return <div className="map-error">
    <p role="alert">Map unavailable</p>
    <button className="cr-btn" onClick={() => fail(false)}>Try again</button>
  </div>;
  return <>
    <div className="map-canvas" ref={node} />
    <div className="map-tools">
      <button className="map-fit" aria-label="Show all pins" onClick={() => map.current && fit(map.current, pins)}>
        <i className="ph ph-corners-out" /> {pins.length}
      </button>
      <button aria-label="Zoom in" onClick={() => map.current?.zoomIn()}><i className="ph ph-plus" /></button>
      <button aria-label="Zoom out" onClick={() => map.current?.zoomOut()}><i className="ph ph-minus" /></button>
    </div>
    <section className="map-selection">
      <Link aria-label={'Open ' + name} to={path} state={{ returnBack: true, tab, previewName: name }}>
        <Photo id={venue} size={52} />
        <span className="cr-col cr-grow" aria-live="polite">
          <b>{name}</b><span className="cr-t-foot cr-ellipsis">{(address && address.id === venue ? address.value : detail).split(',')[0]}</span>
        </span>
        {rank ? <span className="pa-serif">#{rank}</span> : want && <i className="ph-fill ph-bookmark-simple" />}
        <i className="ph ph-caret-right" />
      </Link>
      <div className="cr-row">
        {pins.length > 1 && <button aria-label="Previous place" onClick={() => step(-1)}><i className="ph ph-caret-left" /></button>}
        <Link className="cr-btn cr-btn--primary cr-grow" state={{ returnBack: true }} to={placeActions(name, venue, saved).plan}>Plan a meal</Link>
        {pins.length > 1 && <button aria-label="Next place" onClick={() => step(1)}><i className="ph ph-caret-right" /></button>}
      </div>
    </section>
  </>;
}
