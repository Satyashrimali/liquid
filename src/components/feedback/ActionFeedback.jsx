import { forwardRef, useCallback, useEffect, useRef } from 'react';

export const FEEDBACK_EFFECTS = ['shake', 'pop', 'pulse', 'bounce', 'wiggle', 'jelly', 'glow', 'flash'];

/** Web Animations keyframes for each effect, at intensity k (1 = normal). */
function keyframes(effect, k, color) {
  switch (effect) {
    case 'pop':
      return [{ transform: 'scale(1)' }, { transform: `scale(${1 + 0.12 * k})`, offset: 0.35 }, { transform: `scale(${1 - 0.04 * k})`, offset: 0.7 }, { transform: 'scale(1)' }];
    case 'pulse':
      return [{ transform: 'scale(1)' }, { transform: `scale(${1 + 0.06 * k})` }, { transform: 'scale(1)' }, { transform: `scale(${1 + 0.04 * k})` }, { transform: 'scale(1)' }];
    case 'bounce':
      return [
        { transform: 'translateY(0)' },
        { transform: `translateY(${-14 * k}px)`, offset: 0.3 },
        { transform: 'translateY(0)', offset: 0.55 },
        { transform: `translateY(${-6 * k}px)`, offset: 0.72 },
        { transform: 'translateY(0)' },
      ];
    case 'wiggle':
      return [{ transform: 'rotate(0)' }, { transform: `rotate(${-7 * k}deg)` }, { transform: `rotate(${6 * k}deg)` }, { transform: `rotate(${-4 * k}deg)` }, { transform: `rotate(${2 * k}deg)` }, { transform: 'rotate(0)' }];
    case 'jelly':
      return [
        { transform: 'scale(1, 1)' },
        { transform: `scale(${1 + 0.18 * k}, ${1 - 0.15 * k})`, offset: 0.3 },
        { transform: `scale(${1 - 0.1 * k}, ${1 + 0.1 * k})`, offset: 0.45 },
        { transform: `scale(${1 + 0.05 * k}, ${1 - 0.05 * k})`, offset: 0.65 },
        { transform: 'scale(1, 1)' },
      ];
    case 'glow':
      return [
        { boxShadow: `0 0 0 0 ${color}` },
        { boxShadow: `0 0 0 ${6 * k}px color-mix(in srgb, ${color} 45%, transparent), 0 0 ${28 * k}px ${color}`, offset: 0.3 },
        { boxShadow: `0 0 0 ${14 * k}px transparent, 0 0 0 transparent` },
      ];
    case 'flash':
      return [{ filter: 'brightness(1)' }, { filter: `brightness(${1 + 0.8 * k})`, offset: 0.2 }, { filter: 'brightness(1)' }];
    default: // shake
      return [
        { transform: 'translateX(0)' },
        { transform: `translateX(${-8 * k}px)` },
        { transform: `translateX(${8 * k}px)` },
        { transform: `translateX(${-6 * k}px)` },
        { transform: `translateX(${5 * k}px)` },
        { transform: `translateX(${-2 * k}px)` },
        { transform: 'translateX(0)' },
      ];
  }
}

const DURATIONS = { shake: 480, pop: 420, pulse: 900, bounce: 700, wiggle: 600, jelly: 650, glow: 900, flash: 500 };

/**
 * Plays a short animation on whatever it wraps each time `play` changes —
 * the feedback for an action: shake a field that was wrong, pop a button that
 * worked, wiggle a locked item, ring a card in green or red.
 * Uses the Web Animations API, so it never fights the element's own styles.
 * With Reduce Motion only `glow` and `flash` play (they don't move anything).
 *
 * @param {any} play change it to play (a counter, or an error message)
 * @param {'shake'|'pop'|'pulse'|'bounce'|'wiggle'|'jelly'|'glow'|'flash'} [effect='shake']
 * @param {number} [intensity=1] 0.5 subtle … 2 strong
 * @param {number} [duration] ms (each effect has its own default)
 * @param {string} [color='#30d158'] glow colour
 * @param {string} [radius] border radius for the glow (default: inherit from the child)
 * @param {import('react').ElementType} [as='span']
 */
export const ActionFeedback = forwardRef(function ActionFeedback(
  { play, effect = 'shake', intensity = 1, duration, color = '#30d158', radius, as: Tag = 'span', className, style, children, ...dom },
  forwardedRef,
) {
  const el = useRef(null);
  const first = useRef(true);
  const ref = useCallback(
    (node) => {
      el.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    },
    [forwardedRef],
  );

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const node = el.current;
    if (!node || play === undefined || play === null || play === false) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce && effect !== 'glow' && effect !== 'flash') return;
    node.getAnimations?.().forEach((a) => a.cancel());
    node.animate?.(keyframes(effect, intensity, color), { duration: duration ?? DURATIONS[effect] ?? 500, easing: effect === 'shake' ? 'cubic-bezier(0.36, 0.07, 0.19, 0.97)' : 'ease-out' });
  }, [play]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Tag ref={ref} className={className} style={{ display: 'inline-block', borderRadius: radius, ...style }} {...dom}>
      {children}
    </Tag>
  );
});
