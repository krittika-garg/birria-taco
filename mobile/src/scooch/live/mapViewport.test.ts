import { expect, it } from 'vitest';
import { hasVisiblePin } from './mapViewport';

it('checks only visible stacks inside the canvas above attribution', () => {
  const away = [{ x: -1, y: 40 }, { x: 320, y: 30 }, { x: 10, y: -1 }, { x: 50, y: 383 }];
  expect(hasVisiblePin(away, 320, 400)).toBe(false);
  expect(hasVisiblePin(away, 390, 400)).toBe(true);
  expect(hasVisiblePin([...away, { x: 100, y: 382 }], 320, 400)).toBe(true);
  expect(hasVisiblePin([], 390, 600)).toBe(false);
});
