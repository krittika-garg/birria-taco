import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Neighborhood } from '../api/endpoints';
import { enableHint, GPS_SLOW_MS, GPS_TIMEOUT_MS, usePosition } from './usePosition';

type Success = (p: { coords: { latitude: number; longitude: number } }) => void;
type Failure = (e: { code: number; PERMISSION_DENIED: 1; POSITION_UNAVAILABLE: 2; TIMEOUT: 3 }) => void;

const geoError = (code: number) => ({ code, PERMISSION_DENIED: 1 as const, POSITION_UNAVAILABLE: 2 as const, TIMEOUT: 3 as const });

let calls: { ok: Success; fail: Failure; options: PositionOptions }[];
const getCurrentPosition = vi.fn((ok: Success, fail: Failure, options: PositionOptions) => {
  calls.push({ ok, fail, options });
});
const query = vi.fn();

const chelsea: Neighborhood = {
  code: 'MN13',
  name: 'Chelsea',
  borough: 'Manhattan',
  center: { lat: 40.7465, lon: -74.0014 },
  residential: true,
};

function setSecure(secure: boolean) {
  Object.defineProperty(window, 'isSecureContext', { value: secure, configurable: true });
}

beforeEach(() => {
  calls = [];
  getCurrentPosition.mockClear();
  query.mockReset();
  setSecure(true);
  Object.defineProperty(navigator, 'geolocation', { value: { getCurrentPosition }, configurable: true });
  Object.defineProperty(navigator, 'permissions', { value: { query }, configurable: true });
});

afterEach(() => {
  Object.defineProperty(navigator, 'geolocation', { value: undefined, configurable: true });
  Object.defineProperty(navigator, 'permissions', { value: undefined, configurable: true });
});

describe('usePosition', () => {
  it('asks for GPS on open and reports the position', () => {
    const { result } = renderHook(() => usePosition());
    expect(result.current.status).toBe('locating');
    expect(calls[0].options).toMatchObject({ timeout: GPS_TIMEOUT_MS });
    act(() => calls[0].ok({ coords: { latitude: 40.7, longitude: -74 } }));
    expect(result.current).toMatchObject({
      status: 'ready',
      where: { lat: 40.7, lon: -74 },
      source: 'gps',
      label: null,
      problem: null,
    });
  });

  it.each([
    [1, 'denied'],
    [2, 'failed'],
    [3, 'timeout'],
  ])('offers the picker when GPS fails with code %i', (code, problem) => {
    const { result } = renderHook(() => usePosition());
    act(() => calls[0].fail(geoError(code)));
    expect(result.current).toMatchObject({ status: 'needs-pick', where: null, problem });
  });

  it('uses a picked neighborhood’s center', () => {
    const { result } = renderHook(() => usePosition());
    act(() => calls[0].fail(geoError(1)));
    act(() => result.current.pick(chelsea));
    expect(result.current).toMatchObject({
      status: 'ready',
      where: chelsea.center,
      label: 'Chelsea',
      source: 'neighborhood',
    });
  });

  it('never offers the picker when it isn’t allowed', () => {
    const { result } = renderHook(() => usePosition({ allowPicker: false }));
    act(() => calls[0].fail(geoError(1)));
    expect(result.current).toMatchObject({ status: 'unavailable', problem: 'denied' });
    act(() => result.current.pick(chelsea));
    expect(result.current).toMatchObject({ status: 'unavailable', where: null, source: null });
  });

  it('doesn’t try GPS on a plain-http page', () => {
    setSecure(false);
    const { result } = renderHook(() => usePosition({ allowPicker: false }));
    expect(getCurrentPosition).not.toHaveBeenCalled();
    expect(result.current).toMatchObject({ status: 'unavailable', problem: 'insecure' });
  });

  it('reports a browser without geolocation', () => {
    Object.defineProperty(navigator, 'geolocation', { value: undefined, configurable: true });
    const { result } = renderHook(() => usePosition());
    expect(result.current).toMatchObject({ status: 'needs-pick', problem: 'unsupported' });
  });

  it('tries again with locate()', () => {
    const { result } = renderHook(() => usePosition({ allowPicker: false }));
    act(() => calls[0].fail(geoError(3)));
    act(() => result.current.locate());
    expect(result.current.status).toBe('locating');
    act(() => calls[1].ok({ coords: { latitude: 1, longitude: 2 } }));
    expect(result.current.where).toEqual({ lat: 1, lon: 2 });
  });

  it('ignores an answer that arrives after a neighborhood was picked', () => {
    const { result } = renderHook(() => usePosition());
    act(() => result.current.pick(chelsea));
    act(() => calls[0].ok({ coords: { latitude: 1, longitude: 2 } }));
    expect(result.current.where).toEqual(chelsea.center);
  });

  it('ignores an answer that arrives after unmount', () => {
    const { result, unmount } = renderHook(() => usePosition());
    unmount();
    act(() => calls[0].ok({ coords: { latitude: 1, longitude: 2 } }));
    expect(result.current.status).toBe('locating');
  });

  describe('without prompting', () => {
    it('uses GPS when permission was already granted', async () => {
      query.mockResolvedValue({ state: 'granted' });
      const { result } = renderHook(() => usePosition({ prompt: false }));
      expect(result.current.status).toBe('idle');
      await waitFor(() => expect(getCurrentPosition).toHaveBeenCalled());
      expect(query).toHaveBeenCalledWith({ name: 'geolocation' });
    });

    it.each([['prompt'], ['denied']])('stays idle when permission is %s', async (state) => {
      query.mockResolvedValue({ state });
      const { result } = renderHook(() => usePosition({ prompt: false }));
      await waitFor(() => expect(query).toHaveBeenCalled());
      await Promise.resolve();
      expect(getCurrentPosition).not.toHaveBeenCalled();
      expect(result.current.status).toBe('idle');
    });

    it('stays idle when the permissions API is missing or throws', async () => {
      query.mockRejectedValue(new Error('nope'));
      const { result } = renderHook(() => usePosition({ prompt: false }));
      await waitFor(() => expect(query).toHaveBeenCalled());
      await Promise.resolve();
      expect(result.current.status).toBe('idle');
      Object.defineProperty(navigator, 'permissions', { value: undefined, configurable: true });
      renderHook(() => usePosition({ prompt: false }));
      await Promise.resolve();
      expect(getCurrentPosition).not.toHaveBeenCalled();
    });
  });

  describe('when GPS is slow', () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });
    afterEach(() => {
      vi.useRealTimers();
    });
    const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));
    const found = { coords: { latitude: 1, longitude: 2 } };

    it('waits 15 s and says so after 5', () => {
      const { result } = renderHook(() => usePosition());
      expect(GPS_TIMEOUT_MS).toBe(15_000);
      wait(GPS_SLOW_MS - 1);
      expect(result.current.slow).toBe(false);
      wait(1);
      expect(GPS_SLOW_MS).toBe(5000);
      expect(result.current).toMatchObject({ status: 'locating', slow: true });
      act(() => calls[0].ok(found));
      expect(result.current).toMatchObject({ status: 'ready', slow: false });
    });

    it.each([
      ['success', () => calls[0].ok(found)],
      ['failure', () => calls[0].fail(geoError(3))],
    ])('clears the timer on %s', (_, settle) => {
      const { result } = renderHook(() => usePosition());
      act(settle);
      expect(vi.getTimerCount()).toBe(0);
      wait(GPS_SLOW_MS);
      expect(result.current.slow).toBe(false);
    });

    it('starts over on retry, and stops when a neighborhood is picked', () => {
      const { result } = renderHook(() => usePosition());
      wait(GPS_SLOW_MS);
      act(() => result.current.locate());
      expect(result.current).toMatchObject({ status: 'locating', slow: false });
      expect(vi.getTimerCount()).toBe(1);
      wait(GPS_SLOW_MS);
      expect(result.current.slow).toBe(true);
      act(() => result.current.pick(chelsea));
      expect(result.current).toMatchObject({ status: 'ready', slow: false });
    });

    it('clears the timer on unmount', () => {
      const { unmount } = renderHook(() => usePosition());
      expect(vi.getTimerCount()).toBe(1);
      unmount();
      expect(vi.getTimerCount()).toBe(0);
    });
  });

  it('never writes the position to localStorage', () => {
    const setItem = vi.spyOn(Storage.prototype, 'setItem');
    const { result } = renderHook(() => usePosition());
    act(() => calls[0].ok({ coords: { latitude: 40.7, longitude: -74 } }));
    act(() => result.current.pick(chelsea));
    expect(setItem).not.toHaveBeenCalled();
    setItem.mockRestore();
  });
});

describe('enableHint', () => {
  it.each([
    ['insecure', /HTTPS or on localhost/],
    ['denied', /site settings/],
    ['unsupported', /can’t share/],
    ['timeout', /too long/],
    ['failed', /isn’t available/],
    [null, /isn’t available/],
  ] as const)('explains %s', (problem, text) => {
    expect(enableHint(problem)).toMatch(text);
  });
});
