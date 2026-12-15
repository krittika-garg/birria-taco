import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Link, parsePath, MemoryRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import { Tabs } from './Tabs';
import { dismissPanel } from './useNavigationMotion';

function Location() {
  const { pathname, search, hash, state } = useLocation();
  return <main>{pathname + search + hash} {state?.mapKey}</main>;
}

function open(path: string, tab?: string) {
  render(<MemoryRouter initialEntries={[{ ...parsePath(path), key: 'map1', state: { tab } }]}>
    <Routes><Route element={<Tabs />}><Route path="*" element={<Location />} /></Route></Routes>
  </MemoryRouter>);
}

it.each([
  ['/search?picks=1', 'feed', 'Feed'], ['/search?picks=1&manage=1', 'feed', 'Feed'],
  ['/friends', 'feed', 'Feed'], ['/friends', undefined, 'You'],
  ['/saved/r1', 'me', 'You'], ['/saved/r1', undefined, 'Lists'],
  ['/venue/v1', 'groups', 'Meals'], ['/venue/v1', undefined, 'Search'],
])('keeps the appropriate tab on %s from %s', (path, from, name) => {
  open(path, from);
  expect(screen.getByRole('link', { current: 'page' })).toHaveAccessibleName(name);
});

it('keeps a filtered map across tabs and leaves the map on explicit reselect', async () => {
  open('/want?q=Cafe&map=1');
  const user = userEvent.setup();
  const lists = screen.getByRole('link', { name: 'Lists' });
  await user.click(screen.getByRole('link', { name: 'You' }));
  await user.click(lists);
  expect(screen.getByRole('main')).toHaveTextContent('/want?q=Cafe&map=1 map1');
  await user.click(lists);
  expect(screen.getByRole('main')).toHaveTextContent(/^\/want\?q=Cafe$/);
});

it('holds the confirmation until its exit finishes and ignores repeated dismissals', () => {
  const panel = document.createElement('dialog');
  panel.open = true;
  const animation = { onfinish: () => {} };
  const animate = vi.fn().mockReturnValue(animation);
  Object.assign(panel, { animate, close: vi.fn() });
  dismissPanel(panel);
  dismissPanel(panel);
  expect(panel.inert).toBe(true);
  expect(animate).toHaveBeenCalledTimes(1);
  expect(panel.close).not.toHaveBeenCalled();
  animation.onfinish();
  expect(panel.inert).toBe(false);
  expect(panel.close).toHaveBeenCalledTimes(1);
});

it('resumes Following after a tab detour', async () => {
  open('/feed?following=1');
  const user = userEvent.setup();
  await user.click(screen.getByRole('link', { name: 'Lists' }));
  await user.click(screen.getByRole('link', { name: 'Feed' }));
  expect(screen.getByRole('main')).toHaveTextContent('/feed?following=1');
});

it.each(['/activity', '/feed?comments=1', '/feed?saved=1', '/feed?liked=1', '/feed?item=abc', '/feed?post=12', '/groups/abc'])('returns to Feed on reselect from %s', async path => {
  open(path, 'feed');
  await userEvent.click(screen.getByRole('link', { name: 'Feed' }));
  expect(screen.getByRole('main')).toHaveTextContent(/^\/feed$/);
});

it('restores Picks after thumbnails above the tapped row gain height', async () => {
  function Detail() {
    const navigate = useNavigate();
    return <main><button onClick={() => navigate(-1)}>Back</button></main>;
  }
  function Picks() {
    return <main className="sc__scroll" ref={node => {
      if (!node) return;
      let top = 0;
      Object.defineProperty(node, 'scrollTop', {
        configurable: true, get: () => top,
        set: value => { top = Math.min(value, node.querySelector('img') ? 700 : 230); },
      });
    }}><Link to="/venue/7">Restaurant</Link></main>;
  }
  render(<MemoryRouter initialEntries={['/search?picks=1']}><Routes>
    <Route element={<Tabs />}>
      <Route path="/search" element={<Picks />} />
      <Route path="/venue/7" element={<Detail />} />
    </Route>
  </Routes></MemoryRouter>);
  const list = screen.getByRole('main');
  list.prepend(new Image());
  list.scrollTop = 606;
  await userEvent.click(screen.getByText('Restaurant'));
  await userEvent.click(screen.getByText('Back'));
  const restored = screen.getByRole('main');
  expect(restored.scrollTop).toBe(230);
  restored.prepend(new Image());
  await waitFor(() => expect(restored.scrollTop).toBe(606));
  expect(screen.getByText('Restaurant')).toHaveFocus();
});

it('keeps the shared guide fragment through a tab change and map dismissal', async () => {
  open('/list?guide=1&map=1#guide=sample');
  const user = userEvent.setup();
  await user.click(screen.getByRole('link', { name: 'You' }));
  const lists = screen.getByRole('link', { name: 'Lists' });
  await user.click(lists);
  expect(screen.getByRole('main')).toHaveTextContent('/list?guide=1&map=1#guide=sample map1');
  await user.click(lists);
  expect(screen.getByRole('main')).toHaveTextContent('/list?guide=1#guide=sample');
});
