import { useEffect, useRef } from 'react';

/**
 * Calls `onTick` every `interval` ms while enabled. Pausing keeps the time
 * already spent, so resuming finishes the current interval instead of
 * restarting it (matches a CSS progress animation that was paused).
 * Changing `resetKey` (e.g. the slide index) starts a fresh interval.
 *
 * @param {{ enabled: boolean, paused?: boolean, interval: number, onTick: () => void, resetKey?: any }} options
 */
export function useAutoplay({ enabled, paused = false, interval, onTick, resetKey }) {
  const tick = useRef(onTick);
  tick.current = onTick;
  const remaining = useRef(interval);

  // New slide or new interval → full interval again.
  useEffect(() => {
    remaining.current = interval;
  }, [resetKey, interval]);

  useEffect(() => {
    if (!enabled || paused) return undefined;
    const started = performance.now();
    const id = setTimeout(() => {
      remaining.current = interval;
      tick.current();
    }, remaining.current);
    return () => {
      clearTimeout(id);
      remaining.current = Math.max(0, remaining.current - (performance.now() - started));
    };
  }, [enabled, paused, interval, resetKey]);
}
