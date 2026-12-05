import { forwardRef, useRef } from 'react';
import { splitGlassProps } from '../../context.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { cn } from '../../utils';
import { GlassSurface } from '../surfaces/GlassSurface';

/**
 * A glass card that tilts towards the pointer in 3D, with a glossy glare that
 * follows it and, optionally, holographic foil that shifts colour as it
 * turns — like a trading card. Springs back flat when the pointer leaves.
 * Glare only (no tilt) with Reduce Motion.
 *
 * @param {number} [maxTilt=14] degrees
 * @param {number} [hoverScale=1.03]
 * @param {boolean} [glare=true]
 * @param {number} [glareOpacity=0.4] 0–1
 * @param {boolean} [holo=false] holographic foil
 * @param {number} [holoOpacity=0.45] 0–1
 * @param {number} [perspective=900] px
 * @param {import('react').ElementType} [as='div']
 * @param {{ card?, glare?, holo? }} [classNames]
 */
export const GlassTiltCard = forwardRef(function GlassTiltCard(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    maxTilt = 14,
    hoverScale = 1.03,
    glare = true,
    glareOpacity = 0.4,
    holo = false,
    holoOpacity = 0.45,
    perspective = 900,
    as,
    children,
    className,
    classNames = {},
    style,
    ...dom
  } = rest;
  const card = useRef(null);
  const reduce = useReducedMotion();

  const move = (e) => {
    const el = card.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    const tilt = reduce ? 0 : maxTilt;
    el.style.transition = 'transform 120ms ease-out';
    el.style.transform = `rotateX(${((0.5 - py) * 2 * tilt).toFixed(2)}deg) rotateY(${((px - 0.5) * 2 * tilt).toFixed(2)}deg) scale(${reduce ? 1 : hoverScale})`;
    el.style.setProperty('--lg-gx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--lg-gy', `${(py * 100).toFixed(1)}%`);
    el.style.setProperty('--lg-hx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--lg-hy', `${(py * 100).toFixed(1)}%`);
    el.style.setProperty('--lg-tilt-on', '1');
  };
  const leave = () => {
    const el = card.current;
    if (!el) return;
    el.style.transition = 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)';
    el.style.transform = '';
    el.style.setProperty('--lg-tilt-on', '0');
  };

  return (
    <div ref={ref} className={cn('inline-block', className)} style={{ perspective, ...style }} onPointerMove={move} onPointerLeave={leave} {...dom}>
      <GlassSurface
        {...glass}
        ref={card}
        as={as}
        className={cn('relative overflow-hidden will-change-transform', classNames.card)}
        style={{ '--lg-tilt-on': 0, '--lg-gx': '50%', '--lg-gy': '30%', '--lg-hx': '50%', '--lg-hy': '50%' }}
      >
        {children}
        {holo && (
          <span
            aria-hidden="true"
            className={cn('pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-color-dodge transition-opacity duration-500', classNames.holo)}
            style={{
              opacity: `calc(${holoOpacity * 0.35} + ${holoOpacity * 0.65} * var(--lg-tilt-on))`,
              backgroundImage:
                'repeating-linear-gradient(115deg, #ff7eb3 0%, #ffd27a 7%, #9dfca9 14%, #7ad7ff 21%, #c58cff 28%, #ff7eb3 35%), radial-gradient(circle at var(--lg-gx) var(--lg-gy), rgb(255 255 255 / 0.6), transparent 55%)',
              backgroundSize: '400% 400%, 100% 100%',
              backgroundPosition: 'var(--lg-hx) var(--lg-hy), center',
              backgroundBlendMode: 'overlay',
            }}
          />
        )}
        {glare && (
          <span
            aria-hidden="true"
            className={cn('pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-overlay transition-opacity duration-300', classNames.glare)}
            style={{
              opacity: `calc(${glareOpacity} * var(--lg-tilt-on))`,
              background: 'radial-gradient(farthest-corner circle at var(--lg-gx) var(--lg-gy), rgb(255 255 255 / 0.95) 0%, rgb(255 255 255 / 0.25) 25%, transparent 60%)',
            }}
          />
        )}
      </GlassSurface>
    </div>
  );
});
