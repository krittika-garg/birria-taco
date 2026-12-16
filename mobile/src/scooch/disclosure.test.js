import { globSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

it('keeps browser dropdowns, disclosure triangles and marker workarounds out of the UI', () => {
  const files = globSync('src/**/*.{ts,tsx,js,jsx,css}').filter(path => !/\.(test|spec)\./.test(path));
  expect(files.length).toBeGreaterThan(0);
  const control = /<(?:details|summary|select|datalist)\b|createElement\(\s*['"`](?:details|summary|select|datalist)['"`]|[▶▸▼▾]|::-webkit-details-marker|list-style(?:-type)?:\s*disclosure-/;
  const matches = files.flatMap(path => readFileSync(path, 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, comment => comment.replace(/[^\n]/g, ' '))
    .split('\n').flatMap((line, i) => control.test(line) ? [path + ':' + (i + 1)] : []));
  expect(matches).toEqual([]);
});
