import { ScoochError, type Page } from './contracts';
import type { seed } from './fixtures';

export type State = ReturnType<typeof seed>;
export function requireItem<T>(value: T | undefined): T {
  if (value === undefined) throw new ScoochError('notFound');
  return value;
}
export function page<T>(items: T[], cursor?: string): Page<T> {
  return { items: cursor ? [] : items, next: null };
}
