import { afterEach, expect, it, vi } from 'vitest';
import { catalogResults } from './catalog';

const cafe = {
  _id: 'cafe', name: 'Cafe', cuisine: 'Thai', address: '1 Main',
  neighborhood: { code: 'area', name: 'Area', borough: 'Queens' },
  location: { type: 'Point', coordinates: [-73.97, 40.74] },
};
const bakery = { ...cafe, _id: 'bake', name: 'Bakery', cuisine: 'French' };
function service(venues = [cafe, bakery], fail = false) {
  vi.stubGlobal('fetch', vi.fn(async (url: string) => {
    if (!url.includes('/leaderboard')) return Response.json({ venues });
    if (fail) return Response.json({}, { status: 503 });
    return Response.json({ restaurants: [
      { name: 'CAFE', ratings: 3, average: 9 },
      { name: ' Bakery ', ratings: 1, average: 7 },
    ] });
  }));
}
afterEach(() => vi.unstubAllGlobals());

it('filters and sorts catalog branches by observed ratings in the chosen neighborhood', async () => {
  service();
  const rows = await catalogResults('', 'area', new URLSearchParams('min=8&cuisine=Thai'));
  expect(rows).toHaveLength(1);
  expect(rows[0]).toMatchObject({ id: 'cafe', rating: { average: 9, ratings: 3 } });
  const sorted = await catalogResults('', 'area', new URLSearchParams('order=name'));
  expect(sorted.map(row => row.name)).toEqual(['Bakery', 'Cafe']);
});

it('never assigns grouped evidence to ambiguous names, other areas or unverified rows', async () => {
  service([cafe, { ...cafe, _id: 'second' }]);
  expect((await catalogResults('', 'area', new URLSearchParams())).every(row => !row.rating)).toBe(true);
  expect(await catalogResults('', 'other', new URLSearchParams('min=8'))).toEqual([]);
  service([cafe], true);
  expect(await catalogResults('', 'area', new URLSearchParams())).toMatchObject([{ id: 'cafe' }]);
});
