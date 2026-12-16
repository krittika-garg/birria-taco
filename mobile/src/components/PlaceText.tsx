import type { Restaurant } from '../api/endpoints';

const TINTS = ['tomato', 'mustard', 'olive', 'sky', 'plum', 'peach'];

/** The color a place wears everywhere. Same cuisine, same color. */
export function tint({ cuisine, name }: Pick<Restaurant, 'cuisine' | 'name'>) {
  let hash = 0;
  for (const char of (cuisine || name).trim().toLowerCase()) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return `tint-${TINTS[hash % TINTS.length]}`;
}

/** A place's colored initial, where a photo would go. */
export function PlaceTile({ place }: { place: Pick<Restaurant, 'cuisine' | 'name'> }) {
  return <span className={`tile ${tint(place)}`} data-initial={place.name.trim()[0]?.toUpperCase()} aria-hidden="true" />;
}

/** A place's name over its cuisine and city, as every list shows it. */
export function PlaceText({ place }: { place: Restaurant }) {
  return (
    <span className="place-text">
      <span className="headline">{place.name}</span>
      <span className="footnote">{[place.cuisine, place.city].filter(Boolean).join(' · ')}</span>
    </span>
  );
}
