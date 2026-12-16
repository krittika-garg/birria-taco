import { expect, it } from 'vitest';
import { guideLink, parseGuide } from './Guide';

it('round-trips unicode and distinct branches using only the fragment', () => {
  const url = new URL(guideLink('Brunch 🍽', [['a'], ['b', 'Crème brûlée']]), 'https://example.com');
  expect(url.search).toBe('?guide=1');
  expect(parseGuide(url.hash)).toEqual({ title: 'Brunch 🍽', items: [['a'], ['b', 'Crème brûlée']] });
});

it('rejects incomplete, oversized, duplicate or malformed guide items before catalog lookup', () => {
  for (const value of [[' ', [['a']]], ['x', [['../foo']]], ['x', [['a'], ['a']]],
    ['x', []], ['x', [['a', 1]]], ['x', [['a', 'dish', 'extra']]],
    ['x', Array.from({ length: 13 }, (_, i) => ['v' + i])]]) {
    expect(parseGuide('#guide=' + btoa(JSON.stringify(value)).replace(/=+$/, ''))).toBeUndefined();
  }
  expect(parseGuide('#guide=abc')).toBeUndefined();
  expect(parseGuide('#guide=' + 'x'.repeat(1801))).toBeUndefined();
});
