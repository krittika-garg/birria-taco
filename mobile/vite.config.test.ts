import { expect, it } from 'vitest';
import config from './vite.config';

const allowedHosts = (mode: string) => config({ mode, command: 'serve' }).server?.allowedHosts;

it('accepts tunnel hostnames in tunnel mode only', () => {
  expect(allowedHosts('tunnel')).toEqual(['.trycloudflare.com']);
  expect(allowedHosts('development')).toBeUndefined();
  expect(allowedHosts('https')).toBeUndefined();
});
