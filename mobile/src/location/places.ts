import type { LatLon, Restaurant } from '../api/endpoints';

/** A saved place's stored location, or null when it was saved without one. */
export function placeLatLon(place: Pick<Restaurant, 'location'>): LatLon | null {
  if (!place.location) return null;
  const [lon, lat] = place.location.coordinates;
  return { lat, lon };
}
