const ease = 'cubic-bezier(.32,.72,0,1)';
const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function enter(root: HTMLElement, back: boolean, tab: boolean, seat?: DOMRect) {
  if (!root.animate) return;
  if (reduced() || tab) {
    root.animate([{ opacity: 0.35 }, { opacity: 1 }], 180);
    return;
  }
  if (seat) return celebrate(root, seat);
  const sheet = root.querySelector('.sc__sheet,.ct-sheet');
  const dialog = root.querySelector('.cr-alert,.cr-menu');
  const transform = sheet ? 'translateY(100%)' : dialog ? 'scale(.92)'
    : back ? 'translateX(-25%)' : 'translateX(100%)';
  (sheet ?? dialog ?? root).animate([
    { transform, opacity: dialog || back ? 0 : 1 }, { transform: 'none', opacity: 1 },
  ], { duration: dialog ? 220 : sheet ? 500 : 540, easing: ease });
  if (sheet) root.querySelector('.sc__dim')?.animate([{ opacity: 0 }, { opacity: 1 }], 300);
}

// Measure both endpoints after layout so the avatar lands even at narrow widths.
function celebrate(root: HTMLElement, from: DOMRect) {
  const face = root.querySelector<SVGImageElement>('.s2-tb g[data-status="going"][aria-label^="You"] image');
  if (!face) return;
  const to = face.getBoundingClientRect();
  const dx = from.x + from.width / 2 - to.x - to.width / 2;
  const dy = from.y + from.height / 2 - to.y - to.height / 2;
  face.parentElement?.animate([
    { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.5)', opacity: 0 },
    { transform: 'translate(' + (dx / 2 + 30) + 'px,-50px) scale(1.1)', opacity: 1, offset: .55 },
    { transform: 'scale(1.16,.84)', offset: .8 },
    { transform: 'none' },
  ], { duration: 740, easing: ease });
  const burst = root.querySelector<HTMLElement>('.qr-burst');
  const table = root.querySelector('.qr-tb')?.getBoundingClientRect();
  if (burst && table) {
    burst.style.left = to.x + to.width / 2 - table.x + 'px';
    burst.style.top = to.y + to.height / 2 - table.y + 'px';
  }
  root.querySelectorAll('.qr-crumb').forEach((crumb, i) => {
    crumb.animate([
      { transform: 'scale(.2)', opacity: 0 },
      { transform: 'translate(var(--x), var(--y)) rotate(var(--r))', opacity: 1, offset: .45 },
      { transform: 'translate(var(--x), calc(var(--y) + 26px)) scale(.8)', opacity: 0 },
    ], { duration: 650 + i * 13, delay: 510, fill: 'both', easing: 'ease-out' });
  });
  root.querySelectorAll('.qr-yay,.qr-sub,.qr-bar').forEach((line, i) => {
    line.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }],
      { delay: 550 + 120 * i, duration: 360, fill: 'backwards', easing: ease });
  });
}
