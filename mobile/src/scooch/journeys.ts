import type { Bucket } from '../api/endpoints';
import type { ScoochApi, Vote } from '../api/scooch/contracts';
import { labelOf } from './controls';

// The preview has named fixtures. Live screens should pass IDs from their route data.
export function journeys(api: ScoochApi) {
  let comparison = '';
  let visit = 0;
  let caption = '';
  const votes = new Map<string, Vote>();
  return {
    record(root: HTMLElement) {
      caption = root.querySelector('textarea')?.value ?? '';
    },
    async verdict(root: HTMLElement) {
      const selected = root.querySelector('[role=radio][aria-checked=true]');
      const label = selected && labelOf(selected);
      const bucket: Bucket = label === 'Skip it' ? 'disliked' : label === 'Once was enough' ? 'fine' : 'liked';
      await api.logVisit({
        restaurantId: 'r1', visitedAt: new Date().toISOString(), caption,
        companions: [], dishes: [], mediaIds: [], audience: 'private',
      }, 'demo-' + ++visit);
      const step = await api.startRank('r1', bucket);
      comparison = step.done ? '' : step.sessionId;
      return { bucket, rank: step.done ? step.rank : null };
    },
    async compare(choice: HTMLElement) {
      if (!comparison) {
        const start = await api.startRank('r1', 'liked');
        if (start.done) return start.rank;
        comparison = start.sessionId;
      }
      const answer = choice.dataset.go === 'LogCompareTie' ? 'same' :
        labelOf(choice).includes('Tacombi') ? 'worse' : 'better';
      const step = await api.compare(comparison, answer);
      comparison = step.done ? '' : step.sessionId;
      return step.done ? step.rank : null;
    },
    async ballot(id: string, label: string) {
      const plan = await api.plan(id);
      const name = label.replace(/^(Approve|Veto) /, '');
      const option = plan.options.find(o => o.place.name === name);
      if (!option) return;
      const next = label.startsWith('Approve') ? 'approve' : 'veto';
      const vote = option.myVote === next ? null : next;
      await api.vote(id, plan.version, option.place.venueId, vote);
      votes.set(name, vote);
      return vote;
    },
    restoreVotes(root: HTMLElement) {
      for (const [name, vote] of votes) {
        for (const action of ['Approve', 'Veto']) {
          const el = root.querySelector('[aria-label="' + action + ' ' + name + '"]');
          const active = action.toLowerCase() === vote;
          el?.classList.toggle('is-on', active);
          el?.setAttribute('aria-pressed', String(active));
        }
      }
    },
  };
}
