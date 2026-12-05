import { useMediaQuery } from './useMediaQuery.js';

/** True when the user asked the system to reduce motion. */
export function useReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}
