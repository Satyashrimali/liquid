import { useEffect, useRef, useState } from 'react';

/**
 * Turns text that arrives in uneven chunks (as from a streaming API) into a
 * steady typing effect: the returned string catches up with `text` at about
 * `speed` characters per second, faster when it falls far behind, and shows
 * everything at once when `enabled` is false or Reduce Motion is on.
 *
 * @param {string} text the text received so far
 * @param {object} [o]
 * @param {boolean} [o.enabled=true]
 * @param {number} [o.speed=60] characters per second at the normal pace
 * @param {boolean} [o.streaming=true] when false, the rest is shown quickly
 * @returns {string}
 */
export function useSmoothText(text = '', { enabled = true, speed = 60, streaming = true } = {}) {
  const [shown, setShown] = useState(enabled ? '' : text);
  const len = useRef(enabled ? 0 : text.length);
  const target = useRef(text);
  target.current = text;
  const prev = useRef(''); // the text at the last effect run
  const opts = useRef({ speed, streaming });
  opts.current = { speed, streaming };

  useEffect(() => {
    const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!enabled || reduce) {
      len.current = text.length;
      setShown(text);
      return undefined;
    }
    // A different text (not a continuation): start over from the shared part.
    if (!text.startsWith(prev.current.slice(0, Math.floor(len.current)))) len.current = 0;
    prev.current = text;
    let raf;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const goal = target.current.length;
      const behind = goal - len.current;
      if (behind > 0) {
        const { speed: s, streaming: live } = opts.current;
        // speed up when far behind; finish fast once the stream has ended
        const rate = live ? s * Math.max(1, behind / 40) : Math.max(s * 4, behind * 6);
        len.current = Math.min(goal, len.current + Math.max(1, rate * dt));
        setShown(target.current.slice(0, Math.floor(len.current)));
      }
      if (behind > 0 || opts.current.streaming) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, enabled, streaming]);

  return enabled ? shown : text;
}
