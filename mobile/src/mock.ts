/**
 * Placeholder data for screens whose backend doesn't exist yet
 * (notes, badges, group recommendations, Palate Wrapped). Swap each
 * export for a real API call once the endpoint lands.
 */

export const nearbyNote = {
  place: 'Birria Corner',
  text: 'Get extra consomé and dip literally everything. Thank me later.',
  left: '3 weeks ago',
};

export const profileStats = { places: 23, groupMeals: 6, notesLeft: 4 };

export const badges = [
  { label: 'First takeout', earned: true },
  { label: 'Ranked 10', earned: true },
  { label: 'Group regular', earned: true },
  { label: 'Crumb dropper', earned: true },
  { label: 'Spice tier', earned: true },
  { label: 'Late-night 5', earned: false },
  { label: 'All 5 boroughs', earned: false },
  { label: 'StreetPass 10', earned: false },
  { label: 'Taste twin', earned: false },
];

export const group = {
  name: 'Friday dinner',
  endsIn: '1h 42m',
  members: ['K', 'M', 'D', 'S'],
  // Everyone else's votes; yours is added on the screen.
  voted: 3,
  pick: { cuisine: 'Mexican', why: "Everyone rates it 7+. Nobody's going to be sad.", midpoint: 'Union Square' },
  options: [
    { id: 'a', name: 'Birria Corner', meta: 'Group score 8.6 · 12 min avg trip', othersVotes: 1 },
    { id: 'b', name: 'La Esquinita', meta: 'Group score 8.1 · 15 min avg trip', othersVotes: 1 },
    { id: 'c', name: 'Taquería Luz', meta: 'Group score 7.9 · 9 min avg trip', othersVotes: 0 },
  ],
};

export const wrapped = {
  year: 2026,
  places: 23,
  topCuisine: 'Mexican',
  topCuisineCount: 14,
  number1: 'La Esquinita',
  beat: 11,
  homeTurf: 'Williamsburg',
  eatenWith: 'Matthew',
};
