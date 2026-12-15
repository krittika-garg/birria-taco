import type { SocialApi } from './contracts';
import { page, requireItem, type State } from './helpers';

export function socialPreview({ me, people, posts, inbox, saved }: State): SocialApi {
  const following = new Set(posts.slice(0, 1).map(p => p.author.id));
  const person = (id: string) => requireItem(people.find(p => p.id === id));
  return {
    async feed(tab, cursor) {
      return page(posts.filter(p => tab === 'forYou' || following.has(p.author.id)), cursor);
    },
    async react(id, active) {
      const post = requireItem(posts.find(p => p.id === id));
      post.reactions += Number(active) - Number(post.reacted);
      post.reacted = active;
      return post;
    },
    async profile(id) {
      const ranked = id === me.id ? saved.filter(r => r.rank !== null).length
        : posts.find(p => p.author.id === id)?.rankedCount ?? 0;
      return { ...person(id), bio: '', following: following.has(id), ranked };
    },
    async follow(id, active) {
      person(id);
      if (active) following.add(id);
      else following.delete(id);
    },
    async inbox(cursor) { return page(inbox, cursor); },
    async markRead(id) { requireItem(inbox.find(a => a.id === id)).read = true; },
  };
}
