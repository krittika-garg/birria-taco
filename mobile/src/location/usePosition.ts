import { useCallback, useEffect, useRef, useState } from 'react';
import type { LatLon, Neighborhood } from '../api/endpoints';

/**
 * Where the user is, for screens that need a location.
 *
 * - `gps`: the device's position, from navigator.geolocation.
 * - `neighborhood`: the center of a neighborhood the user picked, when GPS
 *   isn't available (plain-http LAN testing, denied, timed out). Only offered
 *   when `allowPicker` is true.
 *
 * The position lives in component state only: never in localStorage.
 */
export type PositionStatus =
  /** Not asked yet: `prompt: false` and permission isn't already granted. */
  | 'idle'
  | 'locating'
  | 'ready'
  /** GPS failed and the screen allows a neighborhood instead. */
  | 'needs-pick'
  /** GPS failed and the screen doesn't allow a neighborhood. */
  | 'unavailable';

/** Why GPS failed. `insecure` means the page isn't HTTPS or localhost. */
export type PositionProblem = 'unsupported' | 'insecure' | 'denied' | 'timeout' | 'failed';

export interface UsePositionOptions {
  /** Offer the neighborhood picker when GPS fails. Default true. */
  allowPicker?: boolean;
  /**
   * Ask for GPS as soon as the screen opens. Default true. With false, GPS is
   * used on open only when permission was already granted, so the browser
   * never prompts; call locate() to ask.
   */
  prompt?: boolean;
  /** Set false to wait for an explicit tap even when already authorized. */
  autoLocate?: boolean;
}

export interface Position {
  status: PositionStatus;
  where: LatLon | null;
  /** The picked neighborhood's name; null for GPS. */
  label: string | null;
  source: 'gps' | 'neighborhood' | null;
  problem: PositionProblem | null;
  /** Still locating after GPS_SLOW_MS: say so, rather than look stuck. */
  slow: boolean;
  /** Ask for GPS again. */
  locate: () => void;
  /** Use a neighborhood's center. Ignored when the picker isn't allowed. */
  pick: (n: Neighborhood) => void;
}

/** Indoors and on laptops a first fix often takes over 8 seconds. */
export const GPS_TIMEOUT_MS = 15_000;
export const GPS_SLOW_MS = 5000;

const GEO_OPTIONS: PositionOptions = {
  enableHighAccuracy: false,
  timeout: GPS_TIMEOUT_MS,
  maximumAge: 30_000,
};

function problemOf(error: GeolocationPositionError): PositionProblem {
  if (error.code === error.PERMISSION_DENIED) return window.isSecureContext ? 'denied' : 'insecure';
  if (error.code === error.TIMEOUT) return 'timeout';
  return 'failed';
}

/** Why GPS can't work on this page at all, or null when it might. */
function blocked(): PositionProblem | null {
  if (!window.isSecureContext) return 'insecure';
  if (!navigator.geolocation) return 'unsupported';
  return null;
}

function failed(problem: PositionProblem, allowPicker: boolean): Omit<Position, 'locate' | 'pick'> {
  return { status: allowPicker ? 'needs-pick' : 'unavailable', where: null, label: null, source: null, problem, slow: false };
}

async function alreadyGranted(): Promise<boolean> {
  try {
    const state = await navigator.permissions?.query({ name: 'geolocation' });
    return state?.state === 'granted';
  } catch {
    return false;
  }
}

export function usePosition({ allowPicker = true, prompt = true, autoLocate = true }: UsePositionOptions = {}): Position {
  // A page that can't use GPS at all fails from the start, without waiting.
  const [state, setState] = useState<Omit<Position, 'locate' | 'pick'>>(() => {
    const problem = prompt ? blocked() : null;
    return problem
      ? failed(problem, allowPicker)
      : { status: prompt ? 'locating' : 'idle', where: null, label: null, source: null, problem: null, slow: false };
  });
  // Each request gets an id; only the latest one's answer counts.
  const request = useRef(0);
  // False once unmounted: late answers are dropped.
  const alive = useRef({ current: true });
  // Marks the latest request slow; cleared as soon as it ends in any way.
  const slowTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const ask = useCallback(
    (id: number) => {
      clearTimeout(slowTimer.current);
      slowTimer.current = setTimeout(() => setState((s) => ({ ...s, slow: true })), GPS_SLOW_MS);
      navigator.geolocation.getCurrentPosition(
        ({ coords }) => {
          if (!alive.current.current || id !== request.current) return;
          clearTimeout(slowTimer.current);
          setState({
            status: 'ready',
            where: { lat: coords.latitude, lon: coords.longitude },
            label: null,
            source: 'gps',
            problem: null,
            slow: false,
          });
        },
        (error) => {
          if (!alive.current.current || id !== request.current) return;
          clearTimeout(slowTimer.current);
          setState(failed(problemOf(error), allowPicker));
        },
        GEO_OPTIONS,
      );
    },
    [allowPicker],
  );

  const locate = useCallback(() => {
    const id = ++request.current;
    clearTimeout(slowTimer.current);
    const problem = blocked();
    if (problem) return setState(failed(problem, allowPicker));
    setState((s) => ({ ...s, status: 'locating', problem: null, slow: false }));
    ask(id);
  }, [allowPicker, ask]);

  const pick = useCallback(
    (n: Neighborhood) => {
      if (!allowPicker) return;
      request.current++;
      clearTimeout(slowTimer.current);
      setState({ status: 'ready', where: n.center, label: n.name, source: 'neighborhood', problem: null, slow: false });
    },
    [allowPicker],
  );

  useEffect(() => {
    const live = { current: true };
    alive.current = live;
    if (prompt) {
      if (!blocked()) ask(++request.current);
    } else if (autoLocate) {
      void alreadyGranted().then((granted) => {
        if (live.current && granted) locate();
      });
    }
    return () => {
      live.current = false;
      clearTimeout(slowTimer.current);
    };
    // Only on open: later requests come from locate().
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { ...state, locate, pick };
}

/** One line on how to turn location on, for a screen that needs GPS. */
export function enableHint(problem: PositionProblem | null): string {
  switch (problem) {
    case 'insecure':
      return 'Location only works over HTTPS or on localhost. Open the app with an https:// address.';
    case 'denied':
      return 'Location is blocked for this site. Allow it in your browser’s site settings, then try again.';
    case 'unsupported':
      return 'This browser can’t share your location.';
    case 'timeout':
      return 'Finding your location took too long. Check that location is on, then try again.';
    default:
      return 'Your location isn’t available right now. Try again in a moment.';
  }
}
