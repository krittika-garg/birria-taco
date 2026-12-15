// Paths are relative to the authenticated router's basename.
const routes: Record<string, string> = {
  Main: 'feed', FeedFollowing: 'feed', Lists: 'list', ListsWant: 'want',
  Meals: 'groups', Profile: 'me', Search: 'search', Settings: 'settings', FindFriends: 'friends',
};
export const boardPath = (id: string) => '/' + (Object.hasOwn(routes, id) ? routes[id] : id);
