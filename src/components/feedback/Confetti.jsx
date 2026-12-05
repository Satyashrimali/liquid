import { forwardRef, useEffect, useRef } from 'react';
import { confetti } from '../../lib/confetti.js';

/**
 * Celebration, declaratively: confetti bursts from this element (or the
 * window) every time `fire` changes to a new truthy value. Wrap the thing
 * that succeeded — a pay button, a checkmark — so the burst comes out of it.
 * For a burst from an event handler, call `confetti()` directly.
 *
 * @param {any} fire change it to fire (a counter, an id, or true)
 * @param {'burst'|'cannons'|'fireworks'} [preset='burst']
 * @param {object} [options] passed to confetti(): count, spread, velocity, palette, shapes…
 * @param {ReactNode} [children] the burst comes out of their centre
 * @param {import('react').ElementType} [as='span']
 */
export const Confetti = forwardRef(function Confetti({ fire, preset = 'burst', options, children, as: Tag = 'span', ...dom }, ref) {
  const box = useRef(null);
  const first = useRef(true);
  const opts = useRef(options);
  opts.current = options;

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return; // never celebrate on page load
    }
    if (!fire) return;
    if (preset === 'cannons') confetti.cannons(opts.current);
    else if (preset === 'fireworks') confetti.fireworks(2.5, opts.current);
    else confetti({ element: children ? box.current : undefined, spread: 80, ...opts.current });
  }, [fire, preset]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Tag
      ref={(node) => {
        box.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      className={children ? 'inline-block' : 'hidden'}
      {...dom}
    >
      {children}
    </Tag>
  );
});
