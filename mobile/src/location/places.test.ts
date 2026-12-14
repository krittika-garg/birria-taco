import { describe, expect, it } from 'vitest';
import { placeLatLon } from './places';

describe('placeLatLon', () => {
  it('turns a stored GeoJSON point into lat and lon', () => {
    expect(placeLatLon({ location: { type: 'Point', coordinates: [-73.98, 40.75] } })).toEqual({
      lat: 40.75,
      lon: -73.98,
    });
  });

  it.each([[null], [undefined]])('is null for a place saved without a location (%s)', (location) => {
    expect(placeLatLon({ location })).toBeNull();
  });
});
