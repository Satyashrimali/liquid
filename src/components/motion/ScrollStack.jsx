import { Children, forwardRef, useCallback, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { useScrollProgress } from '../../hooks/useScrollProgress.js';
import { remap, resolveContainer } from '../../lib/scroll.js';
import { cn } from '../../utils';

/**
 * Cards that pin as they reach the top and pile into a deck: each new card
 * slides up over the last, which shrinks back and dims a little, so the stack
 * gains depth as you scroll. For features, pricing tiers or a story in steps.
 * With Reduce Motion the cards pin without shrinking.
 *
 * @param {ReactNode} children the cards, one child each
 * @param {number} [stickyTop=0.12] where the first card pins, share of the view from the top
 * @param {number} [stackGap=16] px each later card sits below the one before
 * @param {number} [spacing=0.35] scroll distance between cards, share of the view
 * @param {number} [scaleStep=0.05] how much a card shrinks per card on top of it
 * @param {number} [dim=0.18] how much it darkens per card on top, 0–1
 * @param {number} [rotate=0] degrees each covered card tips back
 * @param {Ref | Element} [scrollContainer]
 * @param {{ item?, card? }} [classNames]
 */
export const ScrollStack = forwardRef(function ScrollStack(
  { children, stickyTop = 0.12, stackGap = 16, spacing = 0.35, scaleStep = 0.05, dim = 0.18, rotate = 0, scrollContainer, className, classNames = {}, style, ...dom },
  ref,
) {
  const root = useRef(null);
  const wraps = useRef([]);
  const cards = useRef([]);
  const [vh, setVh] = useState(800);
  const reduce = useReducedMotion();
  const items = Children.toArray(children);

  const setRoot = useCallback(
    (node) => {
      root.current = node;
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  useScrollProgress(
    root,
    ({ vh: h }) => {
      setVh((prev) => (prev === h ? prev : h));
      const container = resolveContainer(scrollContainer);
      const boxTop = container ? container.getBoundingClientRect().top : 0;
      // How far each card has come onto the deck, 0…1.
      const arrived = wraps.current.map((w, j) => {
        if (!w) return 0;
        const pinned = h * stickyTop + j * stackGap;
        const top = w.getBoundingClientRect().top - boxTop;
        const travel = (cards.current[j]?.offsetHeight ?? h * 0.5) * 0.9;
        return remap(pinned + travel - top, 0, travel);
      });
      cards.current.forEach((card, i) => {
        if (!card) return;
        let depth = 0;
        for (let j = i + 1; j < arrived.length; j++) depth += arrived[j];
        if (reduce) depth = 0;
        card.style.transform = `scale(${Math.max(0.5, 1 - depth * scaleStep).toFixed(4)}) rotateX(${(depth * rotate).toFixed(2)}deg)`;
        card.style.filter = depth > 0.01 ? `brightness(${Math.max(0.3, 1 - depth * dim).toFixed(3)})` : '';
      });
    },
    { scrollContainer },
  );

  return (
    <div ref={setRoot} className={cn('relative', className)} style={{ paddingBottom: vh * 0.25, ...style }} {...dom}>
      {items.map((child, i) => (
        <div
          key={child.key ?? i}
          ref={(el) => (wraps.current[i] = el)}
          className={cn('sticky', classNames.item)}
          style={{ top: Math.round(vh * stickyTop + i * stackGap), marginBottom: i < items.length - 1 ? Math.round(vh * spacing) : 0, perspective: rotate ? 1200 : undefined }}
        >
          <div ref={(el) => (cards.current[i] = el)} className={cn('origin-top will-change-transform', classNames.card)}>
            {child}
          </div>
        </div>
      ))}
    </div>
  );
});
