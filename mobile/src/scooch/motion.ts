const ease = 'cubic-bezier(.32,.72,0,1)';
const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const BOUNCY = 'linear(0,0.048,0.161,0.303,0.45,0.587,0.706,0.804,0.881,0.937,0.977,1.003,1.018,1.026,1.028,1.027,1.024,1.02,1.016,1.012,1.009,1.006,1.004,1.002,1.001,1,1,0.999,1)';

export function pulse(el: HTMLElement, reaction: boolean) {
  if (!reduced()) el.animate?.({ scale: ['1', reaction ? '1.25' : '1.22', '1'] },
    { duration: reaction ? 450 : 320, easing: BOUNCY });
}

const sheet = (el?: HTMLElement | null) => el?.querySelector<HTMLElement>('.sc__sheet,.ct-sheet');
const overlay = (el?: HTMLElement | null) => sheet(el) ?? el?.querySelector<HTMLElement>('.cr-alert,.cr-menu');

export function enter(root: HTMLElement, back: boolean, tab: boolean, seat?: DOMRect, old?: HTMLElement | null) {
  if (!root.animate || tab) return;
  if (reduced()) {
    root.animate({ opacity: [0, 1] }, { duration: 220, easing: 'ease-in-out' });
    return;
  }
  if (seat) return celebrate(root, seat);
  const incoming = overlay(root);
  const outgoing = overlay(old);
  const closing = back && outgoing;
  const panel = closing || incoming;
  const slide = (el: Element, from: string, to: string, duration: number) =>
    el.animate({ transform: [from, to] }, { duration, easing: ease });

  if (old) {
    old.inert = true;
    old.removeAttribute('data-screen');
    old.style.zIndex = back ? '1' : '-1';
    old.style.pointerEvents = 'none';
    root.after(old);
    const scroll = old.querySelector('.sc__scroll');
    if (scroll) scroll.scrollTop = Number(old.dataset.scroll);
    window.setTimeout(() => { if (!old.hasAttribute('data-backdrop')) old.remove(); }, 540);
  }
  if (incoming && outgoing && sheet(root) && sheet(old)) {
    const title = 'h1,h2,[class*=title],.cr-t-title1,.cr-t-title2';
    if (incoming.querySelector(title)?.textContent === outgoing.querySelector(title)?.textContent) return old?.remove();
    slide(incoming, back ? 'translateX(-100%)' : 'translateX(100%)', 'none', 440);
    outgoing.animate({ transform: ['none', back ? 'translateX(30%)' : 'translateX(-30%)'], opacity: [1, 0] },
      { duration: 440, easing: ease, fill: 'forwards' });
  } else if (panel) {
    const front = closing ? old! : root;
    const base = closing ? root : old;
    const dim = front.querySelector('.sc__dim');
    const fade = closing ? [1, 0] : [0, 1];
    dim?.animate({ opacity: fade }, { duration: closing ? 380 : 450, easing: 'ease-out', fill: 'forwards' });
    if (base && front.firstElementChild) {
      front.style.background = 'transparent';
      const board = front.firstElementChild as HTMLElement;
      board.style.background = 'transparent';
      for (const child of board.children) {
        if (!child.contains(panel) && !child.contains(dim) && !child.matches('.cr-toast')) {
          (child as HTMLElement).style.visibility = 'hidden';
        }
      }
      if (!closing) old?.setAttribute('data-backdrop', '');
    }
    if (sheet(front)) {
      const duration = closing ? 460 : 500;
      const from = 'scale(.94) translateY(8px)';
      base?.firstElementChild?.animate({
        transform: closing ? [from, 'none'] : ['none', from],
        borderRadius: closing ? ['24px', '0px'] : ['0px', '24px'],
      }, { duration, easing: ease, fill: 'forwards' });
      slide(panel, closing ? 'none' : 'translateY(100%)', closing ? 'translateY(105%)' : 'none', duration);
      if (closing) setTimeout(() => old?.remove(), duration);
    } else {
      const menu = panel.matches('.cr-menu');
      if (menu) panel.style.transformOrigin = 'top right';
      const transform = closing ? ['none', menu ? 'scale(.8)' : 'scale(.96)'] : [menu ? 'scale(.6)' : 'scale(1.12)', 'none'];
      panel.animate({ transform, opacity: fade }, { duration: closing ? 200 : menu ? 525 : 400,
        easing: closing ? 'ease-out' : getComputedStyle(root).getPropertyValue('--spring-snappy'), fill: 'forwards' });
    }
  } else {
    slide(root, back ? 'translateX(-33%)' : 'translateX(100%)', 'none', 540);
    if (!old) return;
    slide(old, 'none', back ? 'translateX(100%)' : 'translateX(-33%)', 540);
    const under = back ? root : old;
    const shade = document.createElement('div');
    shade.style.cssText = 'position:absolute;inset:0;background:rgba(0,0,0,.1);pointer-events:none;z-index:200';
    under.append(shade);
    shade.animate({ opacity: back ? [1, 0] : [0, 1] }, { duration: 540, easing: ease }).onfinish = () => shade.remove();
  }
}

function celebrate(root: HTMLElement, from: DOMRect) {
  const face = root.querySelector<SVGImageElement>('.s2-tb g[data-status="going"][aria-label^="You"] image');
  const group = face?.parentElement;
  if (!face || !group) return;
  const to = face.getBoundingClientRect();
  const frame = root.getBoundingClientRect();
  const x = (rect: DOMRect) => rect.x + rect.width / 2 - frame.x - 22;
  const y = (rect: DOMRect) => rect.y + rect.height / 2 - frame.y - 22;
  const fly = new Image(44, 44);
  fly.src = face.getAttribute('href')!;
  fly.style.cssText = 'position:absolute;left:0;top:0;border-radius:50%;object-fit:cover;z-index:60;pointer-events:none;box-shadow:0 8px 20px -6px rgba(29,26,23,.45)';
  root.append(fly);
  group.style.transformBox = 'fill-box';
  group.style.transformOrigin = '50% 60%';
  group.animate({ opacity: [0, 0] }, 560);
  fly.animate([
    { transform: `translate(${x(from)}px,${y(from)}px) scale(.6)`, opacity: 0 },
    { transform: `translate(${x(from)}px,${y(from) - 24}px) scale(1.05)`, opacity: 1, offset: .14 },
    { transform: `translate(${(x(from) + x(to)) / 2 + 30}px,${Math.min(y(from), y(to)) - 60}px) scale(1.2)`, offset: .55 },
    { transform: `translate(${x(to)}px,${y(to)}px) scale(${to.width / 44})` },
  ], { duration: 560, easing: 'cubic-bezier(.45,0,.2,1)' }).onfinish = () => fly.remove();
  group.animate({ transform: ['scale(1.22,.82)', 'scale(.94,1.07)', 'scale(1.02,.98)', 'none'] },
    { duration: 420, delay: 560, easing: 'ease-out' });
  const burst = root.querySelector<HTMLElement>('.qr-burst');
  const table = root.querySelector('.qr-tb')?.getBoundingClientRect();
  if (burst && table) {
    burst.style.left = to.x + to.width / 2 - table.x + 'px';
    burst.style.top = to.y + to.height / 2 - table.y + 'px';
  }
  root.querySelectorAll('.qr-crumb').forEach((crumb, i) => {
    crumb.animate([
      { transform: 'scale(.3)', opacity: 1 },
      { transform: 'translate(var(--x), var(--y)) rotate(var(--r))', opacity: 1, offset: .45 },
      { transform: 'translate(calc(var(--x) * 1.1), calc(var(--y) + 26px)) rotate(var(--r)) scale(.8)', opacity: 0 },
    ], { duration: 700 + i * 20, delay: 560, fill: 'forwards', easing: 'cubic-bezier(.2,.8,.3,1)' });
  });
  for (const [selector, dy, delay, duration, easing] of [
    ['.qr-yay', 8, 700, 380, BOUNCY], ['.qr-sub', 0, 780, 300, 'ease-out'], ['.qr-bar', 18, 1040, 420, ease],
  ] as const) {
    root.querySelector(selector)?.animate({ opacity: [0, 1], transform: ['translateY(' + dy + 'px)', 'none'] },
      { delay, duration, fill: 'backwards', easing });
  }
}
