import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { LngLatBounds, Map, Marker } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import './placeMap.css';
import { hasVisiblePin } from './mapViewport';
import { getVenue, getVenueMenu, listNeighborhoods, type Venue } from '../../api/endpoints';
import { Load } from './Load';
import { usePosition } from '../../location/usePosition';
import { useAuth } from '../../auth/useAuth';
import { library, Thumbnail } from './Places';
import { catalogResults, type CatalogVenue } from './catalog';
import type { Collection } from './Collections';
import { matchesPlace, placeActions } from './placeActions';

type Pin = {
  rating?: CatalogVenue['rating'];
  dish?: string;
  name: string; detail: string; at: [number, number]; venue?: string | null; saved?: string; rank?: number; want?: boolean;
};

async function points(scope: string, term: string, area: string | null, params: URLSearchParams, collection?: Collection): Promise<Pin[]> {
  const rows = await library();
  const cuisine = !collection && params.get('cuisine');
  const city = !collection && params.get('city');
  if (scope === 'search' && (term || area)) {
    const places = await catalogResults(term, area ?? '', params);
    return places.map(p => {
      const row = rows.find(r => r.place.venue_id === p.id);
      return { name: p.name, rating: p.rating, detail: p.address, at: [p.location.lon, p.location.lat], venue: p.id,
        saved: row?.place._id, rank: row?.rank, want: row?.place.status === 'want_to_try' };
    });
  }
  return rows.flatMap(({ place, rank }) => {
    const want = !rank && place.status === 'want_to_try';
    if (!place.location || (city && city !== place.city) || (cuisine && place.cuisine !== cuisine) || (collection ? !collection.ids.includes(place._id) : (term && !matchesPlace(place, term)) ||
      scope !== 'search' && want !== (scope === 'want'))) return [];
    const [lon, lat] = place.location.coordinates;
    return [{ name: place.name, detail: place.cuisine || place.city, at: [lon, lat], venue: place.venue_id, saved: place._id, rank, want }];
  });
}

export default function PlaceMap({ scope, collection, suggestions, guide, subset }: {
  scope: 'search' | 'list' | 'want'; collection?: Collection; subset?: Collection; suggestions?: { venue: Venue; saved?: string; dish?: string }[]; guide?: string;
}) {
  const [params, update] = useSearchParams();
  const searchable = scope === 'search' && !suggestions && !guide && !collection;
  const back = useNavigate();
  const { state, hash } = useLocation();
  const term = params.get('q')?.trim() ?? '';
  const area = params.get('area');
  const cuisine = collection ? null : params.get('cuisine');
  const list = new URLSearchParams(params);
  list.delete('map');
  const label = guide || (suggestions ? 'Picks' : collection?.name || term || cuisine || (scope === 'list' ? 'Visited' : scope === 'want' ? 'Want to try' : area ? 'Results' : 'My places'));
  function find(value: string) {
    const next = new URLSearchParams(params);
    if (value.trim()) next.set('q', value.trim());
    else next.delete('q');
    update(next, { replace: true });
  }
  return <main className="restaurant-map">
    <Link className="map-list" onClick={e => {
      if (state?.mapFromList && !state.mapKey && !e.metaKey && !e.ctrlKey) { e.preventDefault(); back(-1); }
    }} aria-label="Show list" state={state} replace to={'?' + list + (guide ? hash : '')}><i className="ph ph-list" />List {!searchable && <span className="cr-ellipsis">{label}</span>}</Link>
    {searchable && <form className="map-search" key={`search:${term}`} onSubmit={e => {
      e.preventDefault();
      const input = e.currentTarget.querySelector('input')!;
      input.blur();
      find(input.value);
    }}>
      <input aria-label="Find on map" placeholder={cuisine || (area ? 'In this area' : 'Find a place')} defaultValue={term}
        enterKeyHint="search" name="q" />
      {term && <button type="button" aria-label="Clear map search" onClick={() => find('')}><i className="ph ph-x" /></button>}
      <button aria-label="Search map"><i className="ph ph-magnifying-glass" /></button>
    </form>}
    {searchable && (area || !term) && <div className="map-scope">
      {area ? <Load key={area} pending="" read={() => listNeighborhoods().catch(() => [])}>
        {rows => <button onClick={() => {
          const next = new URLSearchParams(params);
          for (const key of ['area', 'cuisine', 'order', 'min']) next.delete(key);
          update(next, { replace: true });
        }}>
          <span className="cr-ellipsis">{rows.find(r => r.code === area)?.name || 'Clear area'}</span>
          <i className="ph ph-x" />
        </button>}
      </Load> : 'My places'}
    </div>}
    <Load key={String(list)} read={async (): Promise<Pin[]> => suggestions ? suggestions.map(({ venue, saved, dish }) => ({ dish,
      name: venue.name, detail: venue.address, venue: venue.id, at: [venue.location.lon, venue.location.lat], saved, want: !!saved,
    })) : (await points(scope, term, area, list, collection)).filter(p => !subset || (p.saved && subset.ids.includes(p.saved)))}>{pins => pins.length ?
      <Canvas pins={pins} tab={scope === 'search' ? 'search' : 'list'} /> : <p role="status">{searchable && (area || term) ? 'No matching places in this search' : 'No places with a location'}</p>}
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
  m.fitBounds(bounds, { padding: { top: Math.min(166, Math.floor(m.getContainer().clientHeight * .43)), bottom: 54, left: 36, right: 86 }, maxZoom: 15, duration: 0 });
}

function Canvas({ pins, tab }: { pins: Pin[]; tab: MapTab }) {
  const { key, state } = useLocation();
  const navigate = useNavigate();
  const owner = useAuth().session!.username;
  const [prior] = useState(() => {
    const view = views[tab];
    if (!view || view.owner !== owner || (view.key !== key && view.key !== state?.mapKey)) return;
    return pins.some(p => (p.venue ?? p.saved) === view.id) ? view : undefined;
  });
  const [index, select] = useState(() => prior ? Math.max(0, pins.findIndex(p => (p.venue ?? p.saved) === prior.id)) : 0);
  const [failed, fail] = useState(false);
  const [ready, setReady] = useState(false);
  const { where, status, locate } = usePosition({ autoLocate: false, prompt: false, allowPicker: false });
  const [dismissed, dismiss] = useState(false);
  const [labels, setLabels] = useState(true);
  const [empty, setEmpty] = useState(false);
  const node = useRef<HTMLDivElement>(null);
  const drag = useRef<{ start: number; moved: boolean } | null>(null);
  const map = useRef<Map | null>(null);
  const markers = useRef<Marker[]>([]);
  const { name, venue, saved, rank, detail, want, dish, at, rating } = pins[index];
  const path = (saved ? '/saved/' : '/venue/') + encodeURIComponent((saved ?? venue)!);

  const [menu, setMenu] = useState<string>();
  useEffect(() => {
    if (!venue) return;
    let active = true;
    const timer = setTimeout(() => {
      getVenueMenu(venue).then(data => {
        if (active && data?.items.length) setMenu(venue);
      }).catch(() => {});
    }, 200);
    return () => { active = false; clearTimeout(timer); };
  }, [venue]);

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
    m.once('load', () => { clearTimeout(timeout); setReady(true); });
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
      if (p.rating) {
        badge.textContent = p.rating.average.toFixed(1);
        button.classList.add('map-rated');
        button.setAttribute('aria-description', 'Neighborhood score ' + badge.textContent + ' out of 10');
      } else if (p.rank) badge.textContent = String(p.rank);
      else badge.className = 'ph-fill ph-' + (p.want ? 'bookmark-simple' : 'fork-knife');
      button.append(badge);
      button.onclick = () => {
        select(i);
        if (button.dataset.more) {
          // Open the stack below the floating controls so adjacent pins can separate.
          m.easeTo({ center: p.at, zoom: m.getZoom() + 2, duration: 260, offset: [0, Math.min(40, m.getContainer().clientHeight / 10)] });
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
        const match = shown.find(j => positions[j].dist(positions[i]) < (pins[j].rating || pins[i].rating ? 48 : 30));
        buttons[i].style.visibility = match == null ? '' : 'hidden';
        delete buttons[i].dataset.more;
        if (match == null) shown.push(i);
        else buttons[match].dataset.more = String(Number(buttons[match].dataset.more ?? 0) + 1);
      }
      const container = m.getContainer();
      setEmpty(!hasVisiblePin(shown.map(i => positions[i]), container.clientWidth, container.clientHeight));
    };
    group();
    // Settle once after a pan, pinch or interrupted ease. Keep the carousel stable during gestures.
    m.on('moveend', group);
    m.on('resize', group);
    return () => { m.off('moveend', group); m.off('resize', group); };
  }, [index, failed, pins]);

  useEffect(() => {
    const m = map.current;
    if (!m || !ready || labels) return;
    const shown = m.getStyle().layers.filter(l => l.type === 'symbol' && l.layout?.visibility !== 'none');
    for (const layer of shown) m.setLayoutProperty(layer.id, 'visibility', 'none');
    return () => {
      if (map.current === m) for (const layer of shown) m.setLayoutProperty(layer.id, 'visibility', 'visible');
    };
  }, [ready, labels]);

  useEffect(() => {
    if (!where || !map.current) return;
    // Keep precise coordinates out of navigation and persisted state.
    const center: [number, number] = [+where.lon.toFixed(3), +where.lat.toFixed(3)];
    const dot = document.createElement('div');
    dot.className = 'map-position';
    dot.setAttribute('aria-label', 'Your approximate location');
    const marker = new Marker({ element: dot }).setLngLat(center).addTo(map.current);
    map.current.easeTo({ center, zoom: 14, duration: 320 });
    return () => { marker.remove(); };
  }, [where]);

  useEffect(() => {
    if (status !== 'unavailable') return;
    const timer = setTimeout(() => dismiss(true), 3000);
    return () => clearTimeout(timer);
  }, [status]);

  function showAll() {
    if (map.current) fit(map.current, pins);
  }

  function nearby() {
    const center = map.current?.getCenter().wrap();
    if (!center) return;
    navigate('/search?picks=1&view=1&mi=2', { state: {
      tab: state?.tab ?? tab, returnBack: true,
      mapCenter: { lat: +center.lat.toFixed(3), lon: +center.lng.toFixed(3) },
    } });
  }

  function step(delta: number) {
    const next = (index + delta + pins.length) % pins.length;
    select(next);
    map.current?.easeTo({ center: pins[next].at, duration: 320 });
  }

  if (failed) return <div className="map-error">
    <p role="alert">Map unavailable</p>
    <button className="cr-btn" onClick={() => { setReady(false); fail(false); }}>Try again</button>
  </div>;
  return <>
    <div className="map-canvas" aria-busy={!ready} ref={node} />
    {!ready && <span className="map-progress" role="status">Loading map…</span>}
    <div className="map-tools">
      <button className="map-fit" aria-label="Show all pins" onClick={showAll}>
        <i className="ph ph-corners-out" /> {pins.length}
      </button>
      <button aria-label="Zoom in" onClick={() => map.current?.zoomIn()}><i className="ph ph-plus" /></button>
      <button aria-label="Zoom out" onClick={() => map.current?.zoomOut()}><i className="ph ph-minus" /></button>
      <button className="map-locate" aria-label="Center on my location" disabled={!ready || status === 'locating'} onClick={() => { dismiss(false); locate(); }}>
        <i className={status === 'unavailable' ? 'ph ph-gps-slash' : 'ph ph-compass'} />
      </button>
      <button aria-label="Map labels" aria-pressed={labels} disabled={!ready} onClick={() => setLabels(!labels)}>
        <i className="ph ph-text-aa" />
      </button>
    </div>
    {!dismissed && (status === 'unavailable' || status === 'locating') && <span role="status" className="map-progress">
      {status === 'locating' ? 'Locating…' : 'Location unavailable'}
    </span>}
    {empty && ready && <button className="map-nearby" onClick={nearby}>Picks here</button>}
    <section className="map-selection" aria-label="Map selection">
      <Link aria-label={'Open ' + name} to={path} state={{ returnBack: true, tab: state?.tab ?? tab, previewName: name, checkRating: !!rating, dish }}
        draggable={false}
        onPointerDown={e => {
          drag.current = null;
          if (!e.isPrimary || pins.length < 2 || e.button !== 0) return;
          drag.current = { start: e.clientX, moved: false };
          e.currentTarget.dataset.dragging = '';
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={e => {
          if (!drag.current || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
          const dx = e.clientX - drag.current.start;
          if (Math.abs(dx) > 8) drag.current.moved = true;
          if (drag.current.moved) e.currentTarget.style.translate = Math.max(-60, Math.min(60, dx / 2)) + 'px';
        }}
        onPointerCancel={e => { drag.current = null; delete e.currentTarget.dataset.dragging; e.currentTarget.style.translate = ''; }}
        onPointerUp={e => {
          delete e.currentTarget.dataset.dragging;
          if (!drag.current?.moved) return;
          const dx = e.clientX - drag.current.start;
          e.currentTarget.style.translate = '';
          if (Math.abs(dx) >= 42) step(dx < 0 ? 1 : -1);
        }}
        onClick={e => { if (e.detail && drag.current?.moved) e.preventDefault(); drag.current = null; }}>
        <Thumbnail id={venue} name={name} />
        <span key={path} className="cr-col cr-grow" aria-live="polite">
          <b>{name}</b>
          {empty ? <span className="cr-t-foot map-away" role="status">No pins in this area</span> :
            <span className="cr-t-foot cr-ellipsis">{(address && address.id === venue ? address.value : detail).split(',')[0]}</span>}
          {rating && <small>Area score {rating.average.toFixed(1)}/10 ({rating.ratings})</small>}
          {dish && <small className="cr-ellipsis">{dish}</small>}
        </span>
        {rank ? <span className="pa-serif">#{rank}</span> : want && <i className="ph-fill ph-bookmark-simple" />}
        <i className="ph ph-caret-right" />
      </Link>
      <div className="cr-row">
        {pins.length > 1 && <>
          <button aria-label="Previous place" onClick={() => step(-1)}><i className="ph ph-caret-left" /></button>
          <span className="map-count">{index + 1} of {pins.length}</span>
          <button aria-label="Next place" onClick={() => step(1)}><i className="ph ph-caret-right" /></button>
        </>}
        {!empty && <a className="map-route" aria-label={'Directions to ' + name} target="_blank" rel="noreferrer"
          href={'https://maps.apple.com/?daddr=' + encodeURIComponent(at[1] + ',' + at[0])}><i className="ph ph-navigation-arrow" />{(pins.length === 1 || menu !== venue) && 'Directions'}</a>}
        {venue && !empty && menu === venue && <Link className="map-menu" to={path}
          state={{ returnBack: true, tab: state?.tab ?? tab, previewName: name, checkRating: !!rating, dish, menu: true }}>Menu</Link>}
        {empty ? <button className="cr-btn cr-grow" onClick={showAll}>Show all</button> :
          <Link className="cr-btn cr-grow" state={{ returnBack: true, dish }} to={placeActions(name, venue, saved).plan}>Plan a meal</Link>}
      </div>
    </section>
  </>;
}
