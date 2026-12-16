import { feedArchive } from './routes';
import { useLayoutEffect, useRef, type MouseEvent, type PointerEvent } from 'react';
import { useHref, useLocation, useNavigationType } from 'react-router-dom';

const cover = '.place-cover img, .meal-room .meal-cover img, .activity-feed:has(> .parent-heading) .activity-photo img';
const reduced = () => !!document.querySelector('[data-display~=motion]') || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function picture(image: HTMLImageElement | null) {
  if (!image?.naturalWidth) return;
  const { top, left, width, height } = image.getBoundingClientRect();
  if (top + height <= 0 || !width) return;
  return { src: image.src, top, left, width, height, radius: image.closest('.meal-cover') ? '22px' : getComputedStyle(image).borderRadius };
}

type Picture = ReturnType<typeof picture>;
type Source = { path: string; href: string; top: number; photo: Picture; touch: boolean; feed?: { id: string; offset: number; heights: Map<string, number> } };

function restoreFocus(link: HTMLAnchorElement, touch: boolean) {
  if (touch) {
    link.dataset.fromTap = '';
    link.addEventListener('blur', () => delete link.dataset.fromTap, { once: true });
  }
  link.focus({ preventScroll: true });
}

// Keep the photo's crop intact as a thumbnail grows into the header.
function zoom(root: HTMLElement, from: Picture, to: Picture) {
  if (!from || !to || from.src !== to.src || reduced() || !root.animate) return;
  const frame = root.getBoundingClientRect();
  const rect = (r: NonNullable<Picture>) => ({
    left: r.left - frame.left + 'px', top: r.top - frame.top + 'px',
    width: r.width + 'px', height: r.height + 'px', borderRadius: r.radius,
  });
  const photo = new Image();
  photo.alt = '';
  photo.referrerPolicy = 'no-referrer';
  photo.src = from.src;
  photo.className = 'nav-photo';
  root.append(photo);
  const animation = photo.animate([rect(from), { ...rect(to), opacity: 1, offset: .8 }, { ...rect(to), opacity: 0 }],
    { duration: 360, easing: 'cubic-bezier(.2,.8,.25,1)' });
  animation.onfinish = () => photo.remove();
}

// Lists and covers appear after the API resolves. Stop watching once restored
// or when the user takes over, so a late response never steals focus.
function whenReady(root: HTMLElement, ready: () => boolean) {
  if (ready()) return;
  const observer = new MutationObserver(() => { if (ready()) stop(); });
  const timeout = window.setTimeout(stop, 2500);
  function stop() {
    observer.disconnect();
    clearTimeout(timeout);
    root.removeEventListener('pointerdown', stop, true);
    root.removeEventListener('keydown', stop, true);
    root.removeEventListener('wheel', stop, true);
    root.removeEventListener('load', check, true);
  }
  function check() { if (ready()) stop(); }
  observer.observe(root, { childList: true, subtree: true });
  root.addEventListener('load', check, true);
  root.addEventListener('pointerdown', stop, true);
  root.addEventListener('keydown', stop, true);
  root.addEventListener('wheel', stop, true);
  return stop;
}

// Anchored feeds and profiles keep separate return positions. Typing a search or
// changing a directory segment must not animate a push.
function destination({ pathname, search }: { pathname: string; search: string }) {
  if (/\/search$/i.test(pathname)) {
    const params = new URLSearchParams(search);
    if (params.has('picks')) return pathname + (params.has('manage') ? '?picks=1&manage=1' : '?picks=1');
  }
  if (/\/feed$/i.test(pathname) && feedArchive(new URLSearchParams(search)) === 'Saved posts') return pathname + '?saved=1';
  return /\/feed$/i.test(pathname) || (/\/friends$/i.test(pathname) && new URLSearchParams(search).has('user'))
    ? pathname + search : pathname;
}

export function useNavigationMotion(primary: boolean, section: string) {
  const { pathname, search } = useLocation();
  const url = useHref(destination({ pathname, search }));
  const pop = useNavigationType() === 'POP';
  const root = useRef<HTMLDivElement>(null);
  const origin = useRef(new Map<string, Source>());
  const positions = useRef(new Map<string, number>());
  const previous = useRef(url);
  const paint = useRef<HTMLElement | null>(null);
  const activityDetail = useRef<HTMLElement | null>(null);
  const leaving = useRef<Picture>(undefined);

  function remember(e: MouseEvent) {
    const target = e.target as Element;
    // WebKit doesn't focus tapped buttons. A native modal restores the element
    // that had focus when it opened, including when the dialog is dismissed by Escape.
    target.closest<HTMLElement>('button[aria-haspopup=dialog],.post-editor .account-heading button')?.focus({ preventScroll: true });
    const link = target.closest('a');
    if (!link || link.target || link.closest('.meal-back,.parent-heading,[data-return]') || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (link.closest('.cr-tabbar')) {
      if (primary) positions.current.set(url, root.current?.querySelector('main')?.scrollTop ?? 0);
      return;
    }
    const scroll = link.closest('.screen,.sc__scroll');
    if (!scroll) return;
    if (destination(link) !== url && (/\/(tonight|post|saved|venue|groups|activity|album|friends|settings|privacy|nearby)(\/|$)/i.test(link.pathname) ||
        (/\/feed$/i.test(link.pathname) && feedArchive(new URLSearchParams(link.search)) && primary) ||
        new URLSearchParams(link.search).has('picks') || (section === 'activity' && link.search))) {
      paint.current = scroll.cloneNode(true) as HTMLElement;
    }
    if (origin.current.size >= 32) origin.current.delete(origin.current.keys().next().value!);
    const row = link.closest<HTMLElement>('[data-feed-row]');
    // Off-screen rows above a return target can still be awaiting their first
    // intersection. Keep their last measured space until their content arrives.
    const heights = new Map<string, number>();
    if (row) for (const item of scroll.querySelectorAll<HTMLElement>('[data-feed-row]')) {
      if (item === row) break;
      heights.set(item.dataset.feedRow!, item.getBoundingClientRect().height);
    }
    origin.current.set(destination(link), {
      feed: row ? { id: row.dataset.feedRow!, offset: row.getBoundingClientRect().top, heights } : undefined,
      path: url, href: link.href, touch: e.detail > 0, top: scroll.scrollTop,
      // Activity badges stay in their row while the post and discussion appear.
      photo: section === 'activity' ? undefined : picture(link.querySelector('img')),
    });
  }

  useLayoutEffect(() => {
    const layer = root.current!;
    const back = origin.current.get(previous.current);
    const source = origin.current.get(url);
    const from = source?.path === previous.current ? source : undefined;
    const old = leaving.current;
    leaving.current = undefined;
    const changed = previous.current !== url;
    previous.current = url;
    const page = layer.querySelector<HTMLElement>('main');
    const detailFromActivity = (section === 'feed' || (section === 'friends' && url.includes('?user='))) && from?.path.endsWith('/activity');
    // Keep the outgoing profile or post painted until the Activity rows return. Sliding
    // two opaque pages avoids ghost text and a blank frame on dismissal.
    const returning = section === 'activity' && pop && back?.path === url;
    const previousPost = returning ? activityDetail.current : null;
    activityDetail.current = detailFromActivity ? page : null;
    const sheet = section === 'post' || (section === 'groups' && primary && from && new URL(from.href).searchParams.has('plan'));
    const motion = !reduced();
    const backdrop = changed && from && page && (motion || sheet) && typeof page.animate === 'function' ? paint.current : null;
    paint.current = null;
    const exit = motion && previousPost && page?.animate ? previousPost.cloneNode(true) as HTMLElement : null;
    const slide = { duration: detailFromActivity || returning ? 280 : 340, easing: 'cubic-bezier(.32,.72,0,1)' };
    const push = backdrop && !primary && !sheet &&
      (['tonight', 'activity', 'friends', 'settings', 'privacy', 'nearby', 'search', 'album'].includes(section) ||
        (section === 'groups' && (!from?.photo || page?.matches('.group-discover'))) ||
        (section === 'feed' && (detailFromActivity || !new URL(from!.href).searchParams.has('item'))));
    if (backdrop) {
      backdrop.inert = true;
      backdrop.classList.remove('nav-incoming');
      backdrop.classList.add('nav-previous');
      backdrop.setAttribute('aria-hidden', 'true');
      backdrop.querySelectorAll('dialog').forEach(el => el.remove());
      page!.after(backdrop);
      backdrop.scrollTop = from!.top;
      backdrop.querySelectorAll<HTMLElement>('[data-slide]').forEach(el => el.scrollLeft = Number(el.dataset.slide) * el.clientWidth);
      if (push) {
        // Keep the source painted under a horizontal detail transition.
        page!.classList.add('nav-incoming');
        page!.animate({ translate: ['100% 0', '0 0'] }, slide);
        backdrop.animate({ translate: ['0 0', '-28% 0'], opacity: [1, .68] }, slide).onfinish = () => {
          page!.classList.remove('nav-incoming');
          backdrop.remove();
        };
      } else if (sheet) backdrop.classList.add('behind-sheet');
      else window.setTimeout(() => { if (!backdrop.getAnimations().length) backdrop.remove(); }, 900);
    }
    const restore = back?.path === url && (pop || (section === 'groups' && primary));
    let cancelReturn: (() => void) | undefined;
    if (motion && changed && page?.animate && section !== 'rank') {
      if (exit) {
        exit.querySelectorAll('dialog').forEach(el => el.remove());
        exit.inert = true;
        exit.setAttribute('aria-hidden', 'true');
        exit.classList.add('nav-incoming');
        page.after(exit);
        // Keep the outgoing detail visible until the timeline is painted.
        // Bound the hold on a slow connection so progress stays visible.
        const watcher = new MutationObserver(() => {
          if (!page.querySelector(':scope > [role=status]')) leave();
        });
        const limit = window.setTimeout(leave, 140);
        cancelReturn = () => { watcher.disconnect(); clearTimeout(limit); };
        function leave() {
          cancelReturn?.();
          exit!.animate({ translate: ['0 0', '100% 0'] }, slide).onfinish = () => exit!.remove();
          page!.animate({ translate: ['-28% 0', '0 0'] }, slide);
        }
        if (page.querySelector(':scope > [role=status]')) watcher.observe(page, { childList: true });
        else leave();
      } else if (restore || (!backdrop && from?.photo)) page.animate({ opacity: [0, 1] }, { duration: 200 });
      else if (section === 'post') page.animate({ translate: ['0 100%', '0 0'] }, slide);
      else if (!primary && !backdrop) page.animate({ translate: [pop ? '-28% 0' : '100% 0', '0 0'] }, slide);
    }
    const tabTop = changed && primary && !restore && positions.current.get(url);
    positions.current.delete(url);
    let aligned: number | undefined;
    const stop = whenReady(layer, () => {
      if (push) return true;
      if (tabTop && page && !sheet) {
        page.scrollTop = tabTop;
        return page.scrollTop >= tabTop;
      }
      // Once the fallback has revealed the destination, a late image must
      // not start a second transition over a page already in use.
      if (backdrop && !backdrop.isConnected) return true;
      const target = from?.photo && picture(page?.querySelector<HTMLImageElement>(cover) ?? null);
      if (backdrop && !sheet && !backdrop.getAnimations().length) {
        if (page!.querySelector('[role=status],.meal-loading') && !page!.querySelector('h1')) return false;
        const image = page!.querySelector<HTMLImageElement>(cover);
        if (from?.photo && !image?.complete && !page!.querySelector('[role=alert]')) return false;
        const photo = from?.photo;
        if (photo) {
          // Keep destination labels intact as the page grows from the
          // selected cover. Measure the target before the scale begins.
          const rect = page!.getBoundingClientRect();
          const x = photo.left - rect.left + photo.width / 2;
          const y = photo.top - rect.top + photo.height / 2;
          page!.classList.add('nav-incoming');
          page!.animate({ transformOrigin: [`${x}px ${y}px`, `${x}px ${y}px`],
            scale: [.72, 1], borderRadius: ['28px', '0px'] },
            { duration: 320, easing: 'cubic-bezier(.2,.8,.25,1)' });
          backdrop.animate({ opacity: [1, .68] }, { duration: 320 }).onfinish = () => {
            page!.classList.remove('nav-incoming');
            backdrop.remove();
          };
        } else {
          backdrop.animate({ opacity: [1, 0] }, { duration: 155 }).onfinish = () => backdrop.remove();
        }
      }
      // Images, picks and thread previews can change every preceding row's
      // height. Anchor to the exact entry until the reader takes over.
      if (restore && back.feed && page) {
        // A scroll command (including assistive technology) can move the
        // viewport without a wheel, pointer or keyboard event.
        const clamped = page.scrollTop + page.clientHeight >= page.scrollHeight - 1;
        if (aligned !== undefined && Math.abs(page.scrollTop - aligned) > 2 &&
          !(clamped && aligned > page.scrollTop)) return true;
        const entries = page.querySelectorAll<HTMLElement>('[data-feed-row]');
        for (const row of entries) {
          const height = back.feed.heights.get(row.dataset.feedRow!);
          if (height) row.style.setProperty('--return-height', height + 'px');
        }
        const entry = [...entries].find(row => row.dataset.feedRow === back.feed!.id);
        if (!entry) page.scrollTop = back.top;
        else {
          page.scrollTop += entry.getBoundingClientRect().top - back.feed.offset;
          aligned = page.scrollTop;
          if (document.activeElement === document.body) {
            const links = [...entry.querySelectorAll('a')].filter(a => a.tabIndex >= 0);
            const target = links.find(a => a.href === back.href) ?? links[0];
            if (target) restoreFocus(target, back.touch);
          }
        }
        return false;
      }
      if (restore) {
        const link = [...layer.querySelectorAll('a')].find(a => a.href === back.href);
        if (!link) return false;
        const scroll = link.closest('.screen,.sc__scroll');
        if (document.activeElement === document.body) restoreFocus(link, back.touch);
        if (scroll) {
          scroll.scrollTop = back.top;
          // A row can exist before thumbnails or tables above it gain height.
          // Keep watching until it fits, the user intervenes or we time out.
          if (scroll.scrollTop + 1 < back.top) return false;
        }
        if (section === 'activity') return true;
        const img = link.querySelector('img');
        if (old && back.photo && (!img || !img.complete)) return false;
        zoom(layer, old, picture(img));
      } else if (from?.photo && changed && section !== 'groups') {
        if (!target) return false;
        leaving.current = target;
        zoom(layer, from.photo, target);
      }
      return true;
    });
    return () => {
      stop?.();
      page?.classList.remove('nav-incoming');
      cancelReturn?.();
      exit?.remove();
      if (backdrop) backdrop.remove();
      const moving = layer.querySelector<HTMLImageElement>('.nav-photo');
      if (moving && leaving.current) leaving.current = picture(moving) ?? leaving.current;
      moving?.remove();
    };
  }, [url, pop, primary, section]);
  return { root, remember };
}

// A downward pull uses the same close action as a tap, including discard prompts.
export function pullSheet(e: PointerEvent) {
  const target = e.target as HTMLElement;
  if (!e.isPrimary || e.button || target.closest('button')) return;
  const head = target.closest<HTMLElement>('.post-editor .account-heading,.rank-sheet .cr-sheet__head');
  const sheet = head?.parentElement;
  if (!head || !sheet) return;
  const start = e.clientY;
  head.setPointerCapture(e.pointerId);
  head.onpointermove = move => {
    if (!reduced() && move.pointerId === e.pointerId) sheet.style.translate = '0 ' + Math.max(0, move.clientY - start) + 'px';
  };
  head.onpointerup = head.onpointercancel = head.onlostpointercapture = end => {
    if (end.pointerId !== e.pointerId) return;
    head.onpointermove = head.onpointerup = head.onpointercancel = head.onlostpointercapture = null;
    const offset = sheet.style.translate;
    sheet.style.translate = '';
    if (offset && !reduced()) sheet.animate({ translate: [offset, '0 0'] }, { duration: 320, easing: 'cubic-bezier(.22,1.15,.36,1)' });
    if (end.type === 'pointerup' && end.clientY - start > 86) head.querySelector('button')?.click();
  };
}

// Keep a native modal in the top layer until its dismissal finishes. This
// preserves focus restoration and prevents a second tap reaching the page.
export function dismissPanel(panel: HTMLDialogElement | null) {
  if (!panel?.open || panel.inert) return;
  if (reduced() || !panel.animate) return panel.close();
  panel.inert = true;
  const slide = panel.animate([{ translate: getComputedStyle(panel).translate }, { translate: '0 calc(100% + 48px)' }],
    { duration: 180, easing: 'ease-in' });
  slide.oncancel = slide.onfinish = () => {
    panel.inert = false;
    if (panel.open) panel.close();
  };
}
