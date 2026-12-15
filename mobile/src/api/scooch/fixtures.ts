import type { Activity, Collection, Person, Place, Plan, Post, Preferences, Saved } from './contracts';

export function seed(empty: boolean) {
  const person = (id: string, name: string): Person => ({ id, name, handle: id, avatarUrl: null });
  const me = person('dani', 'Dani');
  const maya = person('maya', 'Maya');
  const ren = person('ren', 'Ren');
  const people = [me, maya, ren];
  const places: Place[] = [
    ['Tacombi', 'Mexican'], ['Birria-Landia', 'Mexican'], ['Ippudo', 'Ramen'],
    ['Joe’s Pizza', 'Pizza'], ['Jongro BBQ', 'Korean'], ['Thai Diner', 'Thai'],
    ['Ayat', 'Middle Eastern'], ['Hamburger America', 'Burgers'],
  ].map(([name, cuisine], i) => ({
    venueId: 'v' + i, name, cuisine, photoUrl: null, walkMinutes: i === 0 ? null : 6 + i,
    openNow: i === 0 ? null : i !== 5, price: i === 0 ? null : 1 + i % 3,
  }));
  const saved: Saved[] = empty ? [] : places.slice(0, 5).map((place, i) => ({
    place, restaurantId: 'r' + i, status: i === 4 ? 'want_to_try' : 'visited',
    rank: i < 3 ? i + 1 : null, bucket: i < 3 ? 'liked' : null,
  }));
  const lists: Collection[] = empty ? [] : [
    { id: 'l1', title: 'Late night', note: '', audience: 'followers', venueIds: ['v1', 'v3'] },
  ];
  const posts: Post[] = empty ? [] : [maya, ren].map((author, i) => ({
    id: 'post' + i, author, place: places[6 + i], caption: i ? 'Get the onions.' : 'Try the hummus.',
    rank: i + 1, rankedCount: 12, photoUrls: [], tagged: [], reactions: 3,
    reacted: false, replyCount: 0, publishedAt: '2026-12-10T1' + (8 - i) + ':00:00Z',
  }));
  const plans: Plan[] = empty ? [] : [{
    id: 'm1', title: 'Friday birria', startsAt: '2026-12-19T00:30:00Z', host: maya,
    attendees: [maya, ren], capacity: 4, reply: null, version: 1, phase: 'voting',
    options: places.slice(0, 3).map(place => ({
      place, why: 'Near everyone', myVote: null, out: false,
    })),
  }];
  const inbox: Activity[] = empty ? [] : [{
    id: 'a1', label: 'Maya invited you to Friday birria', needsAction: true,
    read: false, target: { kind: 'plan', id: 'm1' },
  }];
  const prefs: Preferences = {
    budget: null, cuisines: [], allergies: [], diet: [], learnFromFriends: true,
    shareRanks: false, appearInRecaps: false,
  };
  return { me, people, saved, places, lists, posts, plans, inbox, prefs };
}
