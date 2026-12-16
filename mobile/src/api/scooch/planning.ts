import { ScoochError, type PlanningApi } from './contracts';
import { requireItem, type State } from './helpers';

export function planningPreview({ me, plans, inbox }: State): PlanningApi {
  const lookup = (id: string) => requireItem(plans.find(p => p.id === id));
  function editable(id: string, version: number) {
    const plan = lookup(id);
    if (plan.version !== version) throw new ScoochError('conflict');
    if (['cancelled', 'finished'].includes(plan.phase)) throw new ScoochError('closed');
    return plan;
  }
  return {
    async plans() { return plans; },
    async plan(id) { return lookup(id); },
    async rsvp(id, version, reply) {
      const plan = editable(id, version);
      const others = plan.attendees.filter(p => p.id !== me.id);
      if (reply === 'going' && others.length >= plan.capacity) throw new ScoochError('full');
      plan.attendees = reply === 'going' ? [...others, me] : others;
      if (reply !== 'going') plan.options.forEach(option => { option.myVote = null; });
      plan.reply = reply;
      plan.version++;
      for (const event of inbox) {
        if (event.target.kind === 'plan' && event.target.id === id) event.needsAction = false;
      }
      return plan;
    },
    async vote(id, version, venueId, vote) {
      const plan = editable(id, version);
      if (plan.reply !== 'going') throw new ScoochError('forbidden');
      if (plan.phase !== 'voting') throw new ScoochError('closed');
      const option = requireItem(plan.options.find(o => o.place.venueId === venueId));
      if (vote === 'veto' && plan.options.some(o => o !== option && o.myVote === 'veto')) {
        throw new ScoochError('conflict');
      }
      option.myVote = vote;
      plan.version++;
      return plan;
    },
  };
}
