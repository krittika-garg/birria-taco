// Paths are relative to the authenticated router's basename.
const routes: Record<string, string> = {
  Main: 'feed', FeedFollowing: 'following', Lists: 'list', ListsWant: 'want',
  Meals: 'groups', Profile: 'me', Search: 'search', Settings: 'settings', FindFriends: 'friends',
};
export const boardPath = (id: string) => '/' + (Object.hasOwn(routes, id) ? routes[id] : id);
export const boardId = (page: string) => Object.keys(routes).find(id => routes[id] === page) ?? page;
