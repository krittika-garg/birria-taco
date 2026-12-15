export const verdicts = { liked: 'Would go back', fine: 'Once was enough', disliked: 'Skip it' };

// A manual entry has a saved ID but no catalog venue. Never infer IDs from names.
export function placeActions(name: string, venue?: string | null, saved?: string, rank?: number) {
  const params = new URLSearchParams({ name });
  if (venue) params.set('venue', venue);
  if (saved) params.set('saved', saved);
  const plan = '/groups?plan=1&' + params;
  if (rank) params.set('rank', String(rank));
  return { plan, post: '/post?' + params };
}

export function matchesPlace(place: { name: string; cuisine?: string | null; city?: string | null }, text: string) {
  return [place.name, place.cuisine, place.city].some(value => value?.toLowerCase().includes(text.toLowerCase()));
}
