import { useEffect, useState } from 'react';
import { resolveContainer } from '../lib/scroll.js';

/**
 * True while (or once, with `once`) the element is in view.
 *
 * @param {import('react').RefObject<Element>} ref
 * @param {{ threshold?: number, rootMargin?: string, once?: boolean, scrollContainer?: any, enabled?: boolean }} [options]
 * @returns {boolean}
 */
export function useInView(ref, { threshold = 0.2, rootMargin = '0px', once = true, scrollContainer, enabled = true } = {}) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      { threshold, rootMargin, root: resolveContainer(scrollContainer) },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold, rootMargin, once, scrollContainer, enabled]);

  return inView;
}
