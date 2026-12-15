import type { Session } from '../../api/client';

// Only the two immediate destinations need these images. Never serialize portraits
// into history state, and drop the preview as soon as the session is replaced.
export const activityPortraits = new WeakMap<Session, Record<string, string>>();
