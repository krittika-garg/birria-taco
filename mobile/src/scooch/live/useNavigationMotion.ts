import { useLayoutEffect, useRef, type MouseEvent, type PointerEvent } from 'react';
import { useHref, useLocation, useNavigationType } from 'react-router-dom';

const cover = '.place-cover img, .meal-room .meal-cover img, .activity-feed:has(> .parent-heading) .activity-photo img';
const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function picture(image: HTMLImageElement | null) {
  if (!image?.naturalWidth) return;
  const { top, left, width, height } = image.getBoundingClientRect();
  if (top + height <= 0 || !width) return;
  return { src: image.src, top, left, width, height, radius: image.closest('.meal-cover') ? '22px' : getComputedStyle(image).borderRadius };
}

type Picture = ReturnType<typeof picture>;
type Source = { path: string; href: string; top: number; photo: Picture };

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
    { duration: 450, easing: 'cubic-bezier(.2,.8,.25,1)' });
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
    root.removeEventListener('load', check, true);
  }
  function check() { if (ready()) stop(); }
  observer.observe(root, { childList: true, subtree: true });
  root.addEventListener('load', check, true);
  root.addEventListener('pointerdown', stop, true);
  root.addEventListener('keydown', stop, true);
  return stop;
}

// Individual posts and profiles are destinations. Typing a search or
// changing a directory segment must not animate a push.
function destination({ pathname, search }: { pathname: string; search: string }) {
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
  const leaving = useRef<Picture>(undefined);

  function remember(e: MouseEvent) {
    const target = e.target as Element;
    // WebKit doesn't focus tapped buttons. A native modal restores the element
    // that had focus when it opened, including when the dialog is dismissed by Escape.
    target.closest<HTMLElement>('button[aria-haspopup=dialog],.post-editor .account-heading button')?.focus({ preventScroll: true });
    const link = target.closest('a');
    if (!link || link.target || link.closest('.meal-back,.parent-heading') || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (link.closest('.cr-tabbar')) {
      if (primary) positions.current.set(url, root.current?.querySelector('main')?.scrollTop ?? 0);
      return;
    }
    const scroll = link.closest('.screen,.sc__scroll');
    if (!scroll) return;
    if (destination(link) !== url && (/\/(post|saved|venue|groups|activity|friends|settings|nearby)(\/|$)/i.test(link.pathname) ||
        (section === 'activity' && link.search))) {
      paint.current = scroll.cloneNode(true) as HTMLElement;
    }
    if (origin.current.size >= 32) origin.current.delete(origin.current.keys().next().value!);
    origin.current.set(destination(link), {
      path: url, href: link.href, top: scroll.scrollTop, photo: picture(link.querySelector('img')),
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
    const backdrop = changed && from && page && typeof page.animate === 'function' ? paint.current : null;
    paint.current = null;
    const sheet = section === 'post' || (section === 'groups' && primary && from && new URL(from.href).searchParams.has('plan'));
    const slide = { duration: 420, easing: 'cubic-bezier(.32,.72,0,1)' };
    const push = backdrop && !primary && !sheet && !reduced() &&
      (['activity', 'friends', 'settings', 'nearby'].includes(section) || (section === 'feed' && !new URL(from!.href).searchParams.has('item')));
    if (backdrop) {
      backdrop.inert = true;
      backdrop.classList.remove('nav-incoming');
      backdrop.classList.add('nav-previous');
      backdrop.setAttribute('aria-hidden', 'true');
      backdrop.querySelectorAll('dialog').forEach(el => el.remove());
      page!.after(backdrop);
      backdrop.scrollTop = from!.top;
      if (push) {
        // Keep the source painted under a horizontal detail transition.
        page!.classList.add('nav-incoming');
        page!.animate({ translate: ['100% 0', '0 0'] }, slide);
        backdrop.animate({ translate: ['0 0', '-28% 0'], opacity: [1, .68] }, slide).onfinish = () => {
          page!.classList.remove('nav-incoming');
          backdrop.remove();
        };
      } else if (sheet) backdrop.classList.add('behind-sheet');
      else window.setTimeout(() => backdrop.remove(), 900);
    }
    const restore = back?.path === url && (pop || (section === 'groups' && primary));
    if (changed && page?.animate && section !== 'rank') {
      if (reduced() || restore || (!backdrop && from?.photo)) page.animate({ opacity: [0, 1] }, { duration: 200 });
      else if (section === 'post') page.animate({ translate: ['0 100%', '0 0'] }, slide);
      else if (!primary && !backdrop) page.animate({ translate: [pop ? '-28% 0' : '100% 0', '0 0'] }, slide);
    }
    const tabTop = changed && primary && !restore && positions.current.get(url);
    positions.current.delete(url);
    const stop = whenReady(layer, () => {
      if (push) return true;
      if (tabTop && page && !sheet) {
        page.scrollTop = tabTop;
        return page.scrollTop >= tabTop;
      }
      // Once the fallback has revealed the destination, a late image must
      // not start a second transition over a page already in use.
      if (backdrop && !backdrop.isConnected) return true;
      if (backdrop && !sheet && !backdrop.getAnimations().length) {
        if (page!.querySelector('[role=status]') && !page!.querySelector('h1')) return false;
        const image = page!.querySelector<HTMLImageElement>(cover);
        if (from?.photo && !image?.complete && !page!.querySelector('[role=alert]')) return false;
        // Stagger the text layers under the moving photo. Filtering the
        // entire scrolling layer exposed a hard edge in mobile WebKit.
        if (!reduced()) page!.animate([{ opacity: 0 }, { opacity: 0, offset: .35 }, { opacity: 1 }], { duration: 220 });
        const fade = backdrop.animate({ opacity: [1, 0] }, { duration: reduced() ? 220 : 155 });
        fade.onfinish = () => backdrop.remove();
      }
      if (restore) {
        const link = [...layer.querySelectorAll('a')].find(a => a.href === back.href);
        if (!link) return false;
        const scroll = link.closest('.screen,.sc__scroll');
        if (scroll) {
          scroll.scrollTop = back.top;
          // The device timeline can paint before the active tables above it.
          if (scroll.scrollTop < back.top && page?.querySelector('[role=status]')) return false;
        }
        if (document.activeElement === document.body) link.focus({ preventScroll: true });
        const img = link.querySelector('img');
        if (old && back.photo && (!img || !img.complete)) return false;
        zoom(layer, old, picture(img));
      } else if (from?.photo && changed) {
        const target = picture(page?.querySelector<HTMLImageElement>(cover) ?? null);
        if (!target) return false;
        leaving.current = target;
        zoom(layer, from.photo, target);
      }
      return true;
    });
    return () => {
      stop?.();
      if (push) page?.classList.remove('nav-incoming');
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
