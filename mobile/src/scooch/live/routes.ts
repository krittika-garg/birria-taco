// Paths are relative to the authenticated router's basename.
const routes: Record<string, string> = {
  Main: 'feed', FeedFollowing: 'following', Lists: 'list', ListsWant: 'want',
  Meals: 'groups', Profile: 'me', Search: 'search', Settings: 'settings', FindFriends: 'friends',
};
export const boardPath = (id: string) => '/' + (Object.hasOwn(routes, id) ? routes[id] : id);

// These legacy Feed URLs now open a child of You or Activity.
export function feedArchive(params: URLSearchParams) {
  if (params.has('item') || params.has('post') || params.has('following')) return;
  if (params.has('saved') || params.has('liked')) return 'Saved posts';
  if (params.has('comments')) return 'Comments';
}
