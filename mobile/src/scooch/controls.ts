import { actionFor } from './actions';

export const longPress: Record<string, string> = {
  Lists: 'RankEdit', ListsWant: 'ListsSwipe', ForYou: 'PicksContextMenu', Meals: 'MealsContextMenu',
  Post: 'ReplyLongPress', HostInviting: 'PassThePlate', TonightOwn: 'TonightOwnMenu', Taste: 'TasteLatelyMenu',
};

export const labelOf = (el: Element) => (el.getAttribute('aria-label') || el.textContent || '').trim();

export function toggle(el: HTMLElement, attr: string) {
  const active = el.getAttribute(attr) !== 'true';
  el.setAttribute(attr, String(active));
  return active;
}

// Local controls never call a backend. Group state is scoped to the nearest sheet or row.
export function control(screen: string, el: HTMLElement) {
  const label = labelOf(el);
  const role = el.getAttribute('role');
  if (role === 'checkbox' || role === 'switch') {
    toggle(el, 'aria-checked');
  } else if (role === 'radio' || role === 'tab') {
    const group = el.closest('[role=radiogroup],[role=tablist]') ?? el.parentElement;
    const attr = role === 'radio' ? 'aria-checked' : 'aria-selected';
    group?.querySelectorAll('[role=' + role + ']').forEach(item => item.setAttribute(attr, String(item === el)));
    if (screen === 'Search') {
      const dest = ({ People: 'FriendProfile', Lists: 'ListDetailTaco', Places: 'Place' } as Record<string,string>)[label];
      el.closest('.sc')?.querySelectorAll<HTMLElement>('.sc__scroll a[data-go]').forEach(row => {
        row.hidden = row.dataset.go !== dest;
      });
    }
  } else if (el.hasAttribute('aria-pressed') || el.matches('.cr-chip')) {
    const on = toggle(el, 'aria-pressed');
    el.classList.toggle('is-on', on);
    const group = el.closest('.cr-chips,[role=group]');
    if (on && group) {
      const single = group.getAttribute('data-multi') !== '1' && /^(\d|Mon|Tue|Wed|Thu|Fri|Sat|Sun)|[AP]M$/.test(label);
      group.querySelectorAll('[aria-pressed]').forEach(c => {
        if (el !== c && (single || /^(Anything|None)$/.test(label) || /^(Anything|None)$/.test(labelOf(c)))) {
          c.setAttribute('aria-pressed', 'false');
          c.classList.remove('is-on');
        }
      });
    }
  } else return actionFor(screen, label);
}
