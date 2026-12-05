import { Children, forwardRef, useCallback, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { useScrollProgress } from '../../hooks/useScrollProgress.js';
import { remap } from '../../lib/scroll.js';
import { cn } from '../../utils';

/**
 * A paragraph that lights up word by word as you scroll through it, the way
 * product pages tell a story. Scroll-linked (it follows the scrollbar, both
 * ways), written as one CSS variable per frame, so nothing re-renders.
 * With Reduce Motion the text is simply shown.
 *
 * @param {string} children the text (other nodes are ignored)
 * @param {'opacity'|'blur'|'rise'} [effect='opacity'] how unread words look
 * @param {number} [dimOpacity=0.18] opacity of words not reached yet
 * @param {number} [start=0.85] starts when the top of the text reaches this far down the view (0 top … 1 bottom)
 * @param {number} [end=0.4] done when the bottom of the text reaches this far down
 * @param {number} [softness=3] how many words are fading at once
 * @param {Ref | Element} [scrollContainer] default: the window
 * @param {import('react').ElementType} [as='p']
 * @param {{ word? }} [classNames]
 */
export const TextReveal = forwardRef(function TextReveal(
  { children, effect = 'opacity', dimOpacity = 0.18, start = 0.85, end = 0.4, softness = 3, scrollContainer, as: Tag = 'p', className, classNames = {}, style, ...dom },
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
  const reduce = useReducedMotion();

  useScrollProgress(
    inner,
    ({ top, height, vh }) => {
      const p = remap(start * vh - top, 0, (start - end) * vh + height);
      inner.current?.style.setProperty('--lg-p', p.toFixed(4));
    },
    { scrollContainer, enabled: !reduce },
  );

  const text = Children.toArray(children)
    .filter((c) => typeof c === 'string' || typeof c === 'number')
    .join('');
  const parts = text.split(/(\s+)/);
  const words = parts.filter((w) => w && !/^\s+$/.test(w)).length;
  const soft = Math.max(1, softness);

  let i = 0;
  return (
    <Tag ref={ref} className={className} style={{ '--lg-p': reduce ? 1 : 0, ...style }} {...dom}>
      {parts.map((part, k) => {
        if (!part || /^\s+$/.test(part)) return part;
        const n = i++;
        const shown = `clamp(0, calc((var(--lg-p) * ${words + soft} - ${n}) / ${soft}), 1)`;
        return (
          <span
            key={k}
            className={cn(effect === 'rise' && 'inline-block', classNames.word)}
            style={{
              '--lg-k': shown,
              opacity: `calc(${dimOpacity} + ${1 - dimOpacity} * var(--lg-k))`,
              filter: effect === 'blur' ? 'blur(calc((1 - var(--lg-k)) * 6px))' : undefined,
              translate: effect === 'rise' ? '0 calc((1 - var(--lg-k)) * 0.35em)' : undefined,
            }}
          >
            {part}
          </span>
        );
      })}
    </Tag>
  );
});
