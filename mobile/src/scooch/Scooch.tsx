import { lazy, useCallback, Suspense, useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type ReactElement } from 'react';
import { Link, useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { createPreview } from '../api/scooch/preview';
import { ScoochError, type Saved, type ScoochApi } from '../api/scooch/contracts';
import { SessionContext } from './session';
import { control, labelOf, longPress, toggle } from './controls';
import { journeys } from './journeys';
import type { Bucket } from '../api/endpoints';
import { boardPath } from './live/routes';
import { enter, pulse } from './motion';
import screens from './screens.json';
import './fonts.css';
import './theme.css';
import './layout.css';

const groups = import.meta.glob<{ default: Record<string, ReactElement> }>('./views/*.tsx');
const views = new Map(Object.entries(screens).map(([id, group]) => {
  const View = lazy(async () => {
    const { default: section } = await groups['./views/' + group + '.tsx']();
    return { default: () => section[id] };
  });
  return [id, <View />] as const;
}));
const address = (id: string) => '/scooch/' + id;
const start = (id: string) => ['Main', 'Lists', 'Meals', 'Search', 'Profile'].includes(id);

function Catalogue() {
  const [q, setQ] = useState('');
  return <section className="catalogue">
    <Link to="/scooch/Main">← Feed</Link><h1>Scooch screens</h1>
    <a href="/scooch/live">Open Scooch with my account →</a>
    <input type="search" placeholder="Find a screen" aria-label="Find a screen"
      value={q} onChange={e => setQ(e.target.value)} />
    {Object.entries(screens).filter(([id, group]) => (id + group).toLowerCase().includes(q.toLowerCase()))
      .map(([id, group]) => <Link key={id} to={address(id)}>{id}<small>{group}</small></Link>)}
  </section>;
}

export default function Scooch({ client, live, signOut }: { client?: ScoochApi; live?: string; signOut?: () => void }) {
  const [api] = useState(() => client ?? createPreview());
  const [flow] = useState(() => journeys(api));
  const [rank, setRank] = useState(2);
  const [bucket, setBucket] = useState<Bucket>('liked');
  const [added, setAdded] = useState<Saved[]>([]);
  const [recent, setRecent] = useState('');
  const [message, notify] = useState('');
  const [menu, setMenu] = useState<string[]>([]);
  const { pathname, state } = useLocation();
  const current = live || pathname.split('/')[2] || 'Main';
  const view = views.get(current);
  const navigate = useNavigate();
  const pop = useNavigationType() === 'POP';
  const previousRef = useRef<HTMLElement | null>(null);
  const seat = useRef<DOMRect | undefined>(undefined);
  const celebrated = useRef(false);
  const [positions] = useState(() => new Map<string, number>());
  const takeSeat = useCallback(() => {
    const rect = seat.current;
    seat.current = undefined;
    return rect;
  }, []);
  const timer = useRef<number | undefined>(undefined);
  const pointer = useRef({ x: 0, y: 0, sheet: false, held: false });
  const go = (id: string, replace = false) => {
    if (current === id) return;
    setMenu([]);
    setRecent('');
    navigate(live ? boardPath(id) : address(id), { replace, state: { from: replace ? state?.from : current } });
  };
  const back = () => state?.from ? navigate(-1) : go('Main', true);
  useEffect(() => {
    if (!message) return;
    const handle = setTimeout(() => notify(''), 2200);
    return () => clearTimeout(handle);
  }, [message]);
  useEffect(() => {
    document.title = current + ' | Scooch';
    return () => clearTimeout(timer.current);
  }, [current]);
  function add(row: Saved) {
    setAdded(old => [row, ...old.filter(r => r.restaurantId !== row.restaurantId)]);
  }

  async function click(event: MouseEvent<HTMLElement>) {
    const target = event.target as HTMLElement;
    if (target.closest('.ql-kb')) return event.currentTarget.querySelector<HTMLInputElement>('.query')?.focus();
    const el = target.closest<HTMLElement>('a,button,[role=button],[role=switch],[role=checkbox],[role=radio],[role=tab],.cr-chip,.sc__dim');
    if (event.defaultPrevented || !el || el.closest('[data-account]') || el.getAttribute('href') === '/login' || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    if ((pointer.current.held && event.detail !== 0) || el.getAttribute('aria-disabled') === 'true') return;
    const label = labelOf(el);
    let to = el.dataset.go;
    const root = event.currentTarget;
    if (live && to === 'all') return window.location.assign('/scooch/all');
    if (live && current === 'SignOutConfirm' && to === 'Welcome') return signOut?.();
    if (to === current && el.matches('.cr-tab')) {
      root.querySelector('.sc__scroll')?.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    try {
      if (el.matches('.sc__dim') || (state?.from && /^(Back|Cancel|Close)$/.test(label))) return back();
      if (current === 'WebRSVP' && ['WebAllergies','WebMaybe','WebCantGo'].includes(to ?? '')
        && !root.querySelector('[role=checkbox][aria-checked=true]')) return notify('Confirm you’re 18 or older');
      if (el.dataset.place && /^Mmm/.test(label)) {
        const { items } = await api.feed('forYou');
        const post = items.find(p => p.place.name === el.dataset.place);
        if (post) await api.react(post.id, el.getAttribute('aria-pressed') !== 'true');
        toggle(el, 'aria-pressed');
        pulse(el, true);
        return;
      }
      if (/^(Save to )?Want to try$|^Saved to Want to try$/i.test(label) && !el.matches('[role=tab]') && to !== 'ListsWant') {
        const { places } = await api.search(el.dataset.place || 'Birria-Landia');
        if (!places[0]) return notify('Place unavailable');
        add(await api.save(places[0].venueId));
        el.setAttribute('aria-pressed', 'true');
        pulse(el, false);
        return notify(live ? 'Saved in preview only' : 'Saved to Want to try');
      }
      if (current === 'ListsFilter' && label === 'Done') {
        const choice = [...root.querySelectorAll('.sc__sheet [aria-pressed=true]')].map(labelOf)
          .find(name => views.has('Lists' + name));
        if (choice) to = 'Lists' + choice;
      }
      if (current === 'ListsSearch' && to === 'ListsSearch') {
        setRecent(label);
        return;
      }
      if (current === 'LogVisit' && to === 'LogHow') flow.record(root);
      if (current === 'LogHow' && to === 'LogCompare') {
        const verdict = await flow.verdict(root);
        setBucket(verdict.bucket);
        if (verdict.rank) { setRank(verdict.rank); return go('RankLanded'); }
      }
      if (current === 'LogCompare' && (to === 'RankLanded' || to === 'LogCompareTie')) {
        const result = await flow.compare(el);
        if (!result) return;
        setRank(result);
      }
      if (/^(Approve|Veto) /.test(label) && ['MealVote', 'RSVPVoteUnlocked'].includes(current)) {
        const vote = await flow.ballot(current === 'MealVote' ? 'host' : 'sunday', label);
        flow.restoreVotes(root);
        if (vote === 'veto') notify('Veto recorded. Tap again to undo.');
        return;
      }
      if (current === 'MealInvite' && to && ['RSVPGoing','RSVPMaybe','RSVPCantGo'].includes(to)) {
        const plan = await api.plan('sunday');
        await api.rsvp(plan.id, plan.version, to === 'RSVPGoing' ? 'going' : to === 'RSVPMaybe' ? 'maybe' : 'declined');
        if (to === 'RSVPGoing' && !celebrated.current) {
          seat.current = el.getBoundingClientRect();
          celebrated.current = true;
        }
      }
      if (label === 'Reset' && current === 'ListsFilter') {
        root.querySelectorAll('.sc__sheet [aria-pressed]').forEach(c => c.setAttribute('aria-pressed', 'false'));
        root.querySelector('.sc__sheet [role=switch]')?.setAttribute('aria-checked', 'false');
        return;
      }
      if (to && to !== current) {
        const swap = el.matches('.ql-crow,.ql-token,.ql-clear,.ql-cancel,[role=tab]:not(.cr-tab)');
        return go(to, swap);
      }
      const action = control(current, el);
      if (!action) return;
      const [kind, arg] = action.split(':');
      if (kind === 'back') return back();
      if (kind === 'go') return go(arg);
      if (kind === 'menu') return setMenu(arg.split('|'));
      if (kind === 'sheet') return setMenu(arg === 'calendar' ? ['Add to calendar', 'Cancel'] : ['Choose photo', 'Cancel']);
      if (kind === 'toggle') {
        el.dataset.original ??= label;
        const value = toggle(el, 'aria-pressed') ? arg : el.dataset.original;
        const span = el.querySelector('span') ?? el;
        span.textContent = value;
        el.setAttribute('aria-label', value);
        return;
      }
      if (kind === 'fill' || kind === 'clear') {
        const field = root.querySelector('textarea,input') as HTMLInputElement | null;
        if (field) { field.value = kind === 'clear' ? '' : label; field.focus(); }
        return;
      }
      if (kind === 'step') {
        const number = [...el.parentElement!.querySelectorAll('span,b')].find(v => /^\d+$/.test(labelOf(v)));
        if (number) number.textContent = String(Math.max(1, Number(number.textContent) + Number(arg)));
        return;
      }
      notify(kind === 'out' ? arg + ' preview' : arg);
    } catch (e) {
      const message = e instanceof ScoochError && e.code === 'conflict'
        ? 'Your vote changed. Undo your previous veto or reopen the vote.'
        : e instanceof ScoochError && e.code === 'full' ? 'This table is full.' : 'Could not update. Try again.';
      notify(message);
    }
  }

  if (!view) return <Catalogue />;
  return <SessionContext.Provider value={{ api, rank, bucket, recent, added, add, notify }}>
    <main className="scooch" onClick={click}
      onKeyDown={e => {
        if (e.key === 'Escape') { if (menu.length) setMenu([]); else back(); }
        if (e.key === 'Enter' && (e.target as HTMLElement).matches('[role=checkbox]')) (e.target as HTMLElement).click();
      }}
      onTouchEnd={e => {
        const touch = e.changedTouches[0];
        if (touch && pointer.current.x - e.currentTarget.getBoundingClientRect().left < 28 &&
          touch.clientX - pointer.current.x > 85 && Math.abs(touch.clientY - pointer.current.y) < 65) {
          pointer.current.held = true;
          back();
        }
      }}
      onPointerDown={e => {
        const sheet = (e.target as Element).closest('.sc__sheet');
        pointer.current = { x: e.clientX, y: e.clientY, sheet: !!sheet && e.clientY - sheet.getBoundingClientRect().top < 70, held: false };
        if (longPress[current] && (e.target as Element).closest('.cr-row-item,article,.cr-card')) {
          timer.current = window.setTimeout(() => { pointer.current.held = true; go(longPress[current]); }, 550);
        }
      }}
      onPointerMove={e => {
        if (Math.hypot(e.clientX - pointer.current.x, e.clientY - pointer.current.y) > 10) clearTimeout(timer.current);
      }}
      onPointerCancel={() => clearTimeout(timer.current)}
      onPointerUp={e => {
        clearTimeout(timer.current);
        const { x, y, sheet } = pointer.current;
        if ((sheet && e.clientY - y > 90) || (e.pointerType !== 'touch' && x - e.currentTarget.getBoundingClientRect().left < 28 && e.clientX - x > 85)) {
          pointer.current.held = true;
          back();
        }
      }}>
      <Suspense fallback={<p className="loading" role="status">Loading…</p>}>
        <Layer previousRef={previousRef} key={current} id={current} live={!!live} pop={pop} positions={positions}
          takeSeat={takeSeat} restore={flow.restoreVotes}>
          {view}
        </Layer>
      </Suspense>
      {message && <div role="status" className="snack">{message}</div>}
    </main>
    {menu.length > 0 && <div className="scrim" onClick={() => setMenu([])}>
      <section role="dialog" aria-label="Options" className="options">
        {menu.map(item => <button key={item} onClick={() => {
          if (item === 'Delete my info') go('WebDeleteInfo');
          else if (item === 'Change my answer') go('WebRSVP');
          else if (item !== 'Cancel') notify('Preview of ' + item);
        }}>{item}</button>)}
      </section>
    </div>}
  </SessionContext.Provider>;
}

interface LayerProps {
  previousRef: { current: HTMLElement | null };
  id: string; live: boolean; pop: boolean; positions: Map<string, number>; children: ReactElement;
  restore: (root: HTMLElement) => void; takeSeat: () => DOMRect | undefined;
}
function Layer({ previousRef, id, live, pop, positions, children, takeSeat, restore }: LayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const root = ref.current!;

    const scroll = root.querySelector<HTMLElement>('.sc__scroll');

    if (live) root.querySelectorAll<HTMLAnchorElement>('a[data-go]').forEach(a => {
      a.setAttribute('href', a.dataset.go === 'all' ? '/scooch/all' : '/scooch/live' + boardPath(a.dataset.go!));
    });
    restore(root);
    if (scroll) {
      const frame = root.getBoundingClientRect();
      const tops = [...root.querySelectorAll(':scope > .sc > .sc__bottom > *')]
        .map(c => c.getBoundingClientRect().top).filter(y => y - frame.top > 300);
      const need = frame.bottom - Math.min(...tops) + 28;
      if (need > parseFloat(getComputedStyle(scroll).paddingBottom)) scroll.style.paddingBottom = need + 'px';
      scroll.scrollTop = positions.get(id) ?? 0;
    }
    if (!root.dataset.entered) enter(root, pop, start(id), takeSeat(), previousRef.current);
    previousRef.current = null;
    root.dataset.entered = 'true';
    return () => {
      if (scroll) positions.set(id, scroll.scrollTop);
      // React removes this layer on navigation. Keep only its paint for the exit transition.
      if (typeof root.animate === 'function' && root.isConnected) {
        previousRef.current = root.cloneNode(true) as HTMLElement;
        previousRef.current.dataset.scroll = String(scroll?.scrollTop ?? 0);
      }
      root.parentElement?.querySelectorAll(':scope > [inert]').forEach(layer => layer.remove());
    };
  }, [id, live, pop, positions, previousRef, takeSeat, restore]);
  return <div ref={ref} data-screen={id} className="layer" onScrollCapture={e => {
    const target = e.target as HTMLElement;
    if (target.matches('.sc__scroll')) target.parentElement?.classList.toggle('is-scrolled', target.scrollTop > 6);
  }}>{children}</div>;
}
