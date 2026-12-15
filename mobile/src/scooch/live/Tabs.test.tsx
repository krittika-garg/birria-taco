import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { parsePath, MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import { Tabs } from './Tabs';
import { dismissPanel } from './useNavigationMotion';

function Location() {
  const { pathname, search, state } = useLocation();
  return <main>{pathname + search} {state?.mapKey}</main>;
}

function open(path: string, tab?: string) {
  render(<MemoryRouter initialEntries={[{ ...parsePath(path), key: 'map1', state: { tab } }]}>
    <Routes><Route element={<Tabs />}><Route path="*" element={<Location />} /></Route></Routes>
  </MemoryRouter>);
}

it.each([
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

it('resumes the Feed archive after a tab detour', async () => {
  open('/feed?comments=1');
  const user = userEvent.setup();
  await user.click(screen.getByRole('link', { name: 'Lists' }));
  await user.click(screen.getByRole('link', { name: 'Feed' }));
  expect(screen.getByRole('main')).toHaveTextContent('/feed?comments=1');
});

it.each(['/activity', '/feed?item=abc', '/feed?post=12', '/groups/abc'])('returns to Feed on reselect from %s', async path => {
  open(path, 'feed');
  await userEvent.click(screen.getByRole('link', { name: 'Feed', current: 'page' }));
  expect(screen.getByRole('main')).toHaveTextContent(/^\/feed$/);
});
