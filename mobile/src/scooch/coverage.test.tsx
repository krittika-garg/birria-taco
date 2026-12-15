import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { createPreview } from '../api/scooch/preview';
import { SessionContext } from './session';
import screens from './screens.json';
import type { ReactElement } from 'react';

const views = import.meta.glob<{ default: Record<string, ReactElement> }>('./views/*.tsx');
const assets = import.meta.glob('/public/scooch/*.jpg');
const session = { api: createPreview(), rank: 2, recent: '', bucket: 'liked' as const, added: [], add: () => {}, notify: () => {} };

it('keeps every screen reachable by ID with local images and no SMS destinations', async () => {
  expect(Object.keys(screens)).toHaveLength(373);
  for (const [id, group] of Object.entries(screens)) {
    const section = await views['./views/' + group + '.tsx']();
    expect(section.default[id], id).toBeDefined();
    const html = renderToStaticMarkup(
      <MemoryRouter initialEntries={['/scooch/' + id]}>
        <SessionContext.Provider value={session}>{section.default[id]}</SessionContext.Provider>
      </MemoryRouter>,
    );
    for (const [, to] of html.matchAll(/data-go="([^"]+)"/g)) {
      expect(to === 'all' || Object.hasOwn(screens, to), id + ' → ' + to).toBe(true);
    }
    for (const [, path] of html.matchAll(/(?:src|href)="(\/scooch\/[^"]+\.jpg)"/g)) {
      expect('/public' + path in assets, id + ' → ' + path).toBe(true);
    }
    expect(html, id).not.toMatch(/type="tel"|href="sms:|reply stop|send code|text you the pick/i);
  }
}, 15000);

it('keeps dot separators out of authored screen copy and generated labels', () => {
  // Check source templates, including conditional joins and CSS content.
  // Never alter a real name, note, price or message at render time.
  const files = import.meta.glob<string>(
    ['/src/**/*.{ts,tsx,css,json,svg}', '!/src/**/*.test.*', '/index.html'],
    { query: '?raw', import: 'default', eager: true },
  );
  const separator = /[\u00b7\u2022\u2027\u2219\u22c5]|&(?:middot|bull|sdot|#183|#8226|#x0*b7|#x2022);|\\u(?:00b7|2022)|\\(?:00b7|2022)\b/i;
  expect(Object.keys(files).length).toBeGreaterThan(30);
  expect(Object.keys(files).filter(file => separator.test(files[file]))).toEqual([]);
});
