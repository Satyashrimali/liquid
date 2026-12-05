import { Children, forwardRef, useCallback, useEffect, useRef, useState } from 'react';
import { useInView } from '../../hooks/useInView.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { cn } from '../../utils';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!<>-_\\/[]{}=+*^?#';

/** When each letter settles, 0…1, for a reveal direction. */
function order(n, from) {
  const idx = Array.from({ length: n }, (_, i) => i);
  if (from === 'end') return idx.map((i) => (n - 1 - i) / Math.max(1, n - 1));
  if (from === 'center') return idx.map((i) => Math.abs(i - (n - 1) / 2) / Math.max(1, (n - 1) / 2));
  if (from === 'random') return idx.map(() => Math.random());
  return idx.map((i) => i / Math.max(1, n - 1));
}

/**
 * Text that decrypts itself: every letter flickers through random glyphs and
 * locks into place one after another — on view, on mount or on hover.
 * Screen readers get the real text. With Reduce Motion it just shows.
 *
 * @param {string} children the text
 * @param {'view'|'mount'|'hover'} [trigger='view']
 * @param {number} [duration=1200] ms until every letter has settled
 * @param {number} [speed=45] ms between glyph changes
 * @param {'start'|'end'|'center'|'random'} [from='start'] where letters settle first
 * @param {string} [characters] glyphs to scramble through
 * @param {boolean} [once=true]
 * @param {Ref | Element} [scrollContainer]
 * @param {import('react').ElementType} [as='span']
 * @param {{ settled?, scrambled? }} [classNames] scrambled: style the letters still flickering (e.g. the accent colour)
 */
export const ScrambleText = forwardRef(function ScrambleText(
  { children, trigger = 'view', duration = 1200, speed = 45, from = 'start', characters = GLYPHS, once = true, scrollContainer, as: Tag = 'span', className, classNames = {}, ...dom },
  forwardedRef,
) {
  const inner = useRef(null);
  const ref = useCallback(
    (node) => {
      inner.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    },
    [forwardedRef],
  );
  const text = Children.toArray(children).filter((c) => typeof c === 'string' || typeof c === 'number').join('');
  const reduce = useReducedMotion();
  const inView = useInView(inner, { threshold: 0.4, once, scrollContainer, enabled: trigger === 'view' });
  const [run, setRun] = useState(0);
  const [out, setOut] = useState(() => [...text].map((ch) => ({ ch, done: true })));

  useEffect(() => {
    if (trigger === 'mount') setRun((r) => r + 1);
  }, [trigger]);
  useEffect(() => {
    if (trigger === 'view' && inView) setRun((r) => r + 1);
  }, [trigger, inView]);

  useEffect(() => {
    const chars = [...text];
    if (!run || reduce) {
      setOut(chars.map((ch) => ({ ch, done: true })));
      return undefined;
    }
    const at = order(chars.length, from);
    const start = performance.now();
    const tick = () => {
      const p = (performance.now() - start) / duration;
      const next = chars.map((ch, i) =>
        /\s/.test(ch) || p >= at[i] ? { ch, done: true } : { ch: characters[Math.floor(Math.random() * characters.length)], done: false },
      );
      setOut(next);
      if (p >= 1) clearInterval(id);
    };
    tick();
    const id = setInterval(tick, speed);
    return () => clearInterval(id);
  }, [run, text, duration, speed, from, characters, reduce]);

  return (
    <Tag
      ref={ref}
      aria-label={text}
      className={className}
      onPointerEnter={trigger === 'hover' ? () => setRun((r) => r + 1) : undefined}
      {...dom}
    >
      <span aria-hidden="true">
        {out.map((c, i) => (
          <span key={i} className={c.done ? classNames.settled : cn('opacity-70', classNames.scrambled)}>
            {c.ch}
          </span>
        ))}
      </span>
    </Tag>
  );
});
