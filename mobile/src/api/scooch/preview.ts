import { ScoochError, type Failure, type ScoochApi, type PendingApi } from './contracts';
import { seed } from './fixtures';
import { discoveryPreview } from './discovery';
import { libraryPreview } from './library';
import { planningPreview } from './planning';
import { socialPreview } from './social';

const pending = async (): Promise<never> => { throw new ScoochError('unimplemented'); };
const integrations: PendingApi = {
  createPlan: pending, publish: pending, reply: pending, upload: pending, report: pending,
  guestInvite: pending, registerDevice: pending, recap: pending,
};

export interface PreviewOptions {
  empty?: boolean;
  full?: boolean;
  latencyMs?: number;
  failures?: Partial<Record<keyof ScoochApi, Failure>>;
}

// Opt in explicitly from a preview or test. Never fall back to fixtures on a live API error.
export function createPreview(options: PreviewOptions = {}): ScoochApi {
  const state = seed(Boolean(options.empty));
  if (options.full) state.plans.forEach(p => { p.capacity = p.attendees.length; });
  const api: ScoochApi = {
    ...libraryPreview(state), ...discoveryPreview(state), ...socialPreview(state),
    ...planningPreview(state), ...integrations,
  };
  // Uniform failure injection and detached snapshots, just like a transport boundary.
  function wrap<K extends keyof ScoochApi>(method: K) {
    const fn = api[method];
    const invoke = async (...args: unknown[]) => {
      const input = structuredClone(args);
      if (options.latencyMs) await new Promise(resolve => setTimeout(resolve, options.latencyMs));
      const failure = options.failures?.[method];
      if (failure) throw new ScoochError(failure);
      return structuredClone(await Reflect.apply(fn, undefined, input));
    };
    api[method] = invoke as ScoochApi[K];
  }
  for (const method of Object.keys(api) as (keyof ScoochApi)[]) wrap(method);
  return api;
}
