import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { cn } from '../../utils';

/**
 * A 3D ring of photos or cards turning slowly in space. Drag it (or swipe) and
 * it spins with momentum, then settles with one item facing you; arrow keys
 * step it. Items on the far side dim. With Reduce Motion it doesn't turn on
 * its own.
 *
 * @param {any[]} items image URLs, or anything with renderItem
 * @param {(item, index, { active }) => ReactNode} [renderItem]
 * @param {number} [itemWidth=200] / [itemHeight=280] px
 * @param {number} [gap=24] px between items around the ring
 * @param {number} [itemRadius=20] px corner radius
 * @param {number} [tilt=-6] camera tilt, degrees
 * @param {number} [perspective=1400] px
 * @param {number} [autoRotate=10] degrees per second when idle (0 = still)
 * @param {boolean} [draggable=true]
 * @param {boolean} [snap=true] settle with an item facing you
 * @param {number} [backOpacity=0.25] opacity of items facing away
 * @param {(index: number) => void} [onActiveChange]
 * @param {Ref<{ next, prev, goTo }>} [apiRef]
 * @param {{ ring?, item? }} [classNames]
 */
export const RingGallery = forwardRef(function RingGallery(
  {
    items = [],
    renderItem,
    itemWidth = 200,
    itemHeight = 280,
    gap = 24,
    itemRadius = 20,
    tilt = -6,
    perspective = 1400,
    autoRotate = 10,
    draggable = true,
    snap = true,
    backOpacity = 0.25,
    onActiveChange,
    apiRef,
    className,
    classNames = {},
    style,
    'aria-label': ariaLabel = 'Gallery',
    ...dom
  },
  ref,
) {
  const n = Math.max(1, items.length);
  const step = 360 / n;
  const radius = Math.max(itemWidth, (n * (itemWidth + gap)) / (2 * Math.PI));
  const ring = useRef(null);
  const els = useRef([]);
  const sim = useRef({ angle: 0, vel: 0, target: null, dragging: false, idleAt: 0, hover: false, active: -1 });
  const live = useRef({});
  const reduce = useReducedMotion();
  live.current = { autoRotate: reduce ? 0 : autoRotate, snap, step, tilt, radius, backOpacity, onActiveChange, n };

  const goTo = (i) => {
    const s = sim.current;
    // nearest turn that brings item i to the front
    const base = -i * step;
    s.target = base + Math.round((s.angle - base) / 360) * 360;
    s.vel = 0;
    s.idleAt = performance.now();
  };
  const nudge = (dir) => {
    const s = sim.current;
    const cur = s.target ?? Math.round(s.angle / step) * step;
    s.target = cur - dir * step;
    s.vel = 0;
    s.idleAt = performance.now();
  };
  useImperativeHandle(apiRef, () => ({ next: () => nudge(1), prev: () => nudge(-1), goTo }));

  useEffect(() => {
    const el = ring.current;
    if (!el) return undefined;
    let frame = 0;
    let last = 0;
    let visible = true;
    const loop = (now) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      const s = sim.current;
      const o = live.current;
      if (!s.dragging) {
        if (s.target !== null) {
          s.angle += (s.target - s.angle) * Math.min(1, dt * 7);
          if (Math.abs(s.target - s.angle) < 0.05) {
            s.angle = s.target;
            s.target = null;
          }
        } else if (Math.abs(s.vel) > 4) {
          s.angle += s.vel * dt;
          s.vel *= Math.exp(-dt * 2.6);
        } else {
          if (s.vel && o.snap) {
            s.target = Math.round(s.angle / o.step) * o.step;
            s.vel = 0;
          }
          // wait a moment after an interaction, then drift again
          if (o.autoRotate && !s.hover && now - s.idleAt > 2200 && s.target === null) s.angle -= o.autoRotate * dt;
        }
      }
      el.style.transform = `translateZ(${-o.radius}px) rotateX(${o.tilt}deg) rotateY(${s.angle.toFixed(3)}deg)`;
      els.current.forEach((item, i) => {
        if (!item) return;
        const a = ((i * o.step + s.angle) * Math.PI) / 180;
        const facing = Math.cos(a);
        item.style.opacity = (o.backOpacity + (1 - o.backOpacity) * Math.max(0, facing) ** 1.5).toFixed(3);
      });
      const active = (((Math.round(-s.angle / o.step) % o.n) + o.n) % o.n) | 0;
      if (active !== s.active) {
        s.active = active;
        o.onActiveChange?.(active);
      }
      frame = visible ? requestAnimationFrame(loop) : 0;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !frame) {
        last = 0;
        frame = requestAnimationFrame(loop);
      }
    });
    io.observe(el.parentElement);
    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, []);

  const drag = useRef(null);
  const onPointerDown = (e) => {
    if (!draggable || e.button !== 0) return;
    const s = sim.current;
    drag.current = { x: e.clientX, angle: s.angle, t: performance.now(), lastX: e.clientX, id: e.pointerId };
    s.dragging = true;
    s.target = null;
    s.vel = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const s = sim.current;
    const degPerPx = 360 / (2 * Math.PI * radius);
    s.angle = d.angle + (e.clientX - d.x) * degPerPx * 1.1;
    const now = performance.now();
    const dt = Math.max(1, now - d.t) / 1000;
    s.vel = ((e.clientX - d.lastX) * degPerPx * 1.1) / dt;
    d.t = now;
    d.lastX = e.clientX;
  };
  const onPointerUp = () => {
    if (!drag.current) return;
    drag.current = null;
    const s = sim.current;
    s.dragging = false;
    s.idleAt = performance.now();
    if (Math.abs(s.vel) <= 4 && snap) s.target = Math.round(s.angle / step) * step;
  };

  return (
    <div
      ref={ref}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          nudge(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          nudge(-1);
        }
      }}
      onPointerEnter={(e) => e.pointerType === 'mouse' && (sim.current.hover = true)}
      onPointerLeave={() => {
        sim.current.hover = false;
        sim.current.idleAt = performance.now();
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className={cn('relative grid place-items-center overflow-hidden outline-none select-none', draggable && 'cursor-grab touch-pan-y active:cursor-grabbing', className)}
      style={{ perspective, height: itemHeight * 1.6, ...style }}
      {...dom}
    >
      <div ref={ring} className={cn('relative', classNames.ring)} style={{ width: itemWidth, height: itemHeight, transformStyle: 'preserve-3d' }}>
        {items.map((item, i) => (
          <div
            key={item?.id ?? i}
            ref={(el) => (els.current[i] = el)}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${items.length}`}
            className={cn('absolute inset-0 overflow-hidden shadow-[0_20px_50px_rgb(0_0_0/0.45)]', classNames.item)}
            style={{ borderRadius: itemRadius, transform: `rotateY(${i * step}deg) translateZ(${radius}px)` }}
          >
            {renderItem ? (
              renderItem(item, i)
            ) : (
              <img src={typeof item === 'string' ? item : item?.src} alt={item?.alt ?? ''} draggable={false} className="size-full object-cover" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
});
