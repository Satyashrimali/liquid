import { forwardRef, useEffect, useRef } from 'react';
import { splitGlassProps } from '../../context.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { cn } from '../../utils';
import { GlassSurface } from '../surfaces/GlassSurface';

/**
 * A drop of liquid glass that follows the pointer over its content, bending
 * and colour-fringing whatever is underneath like a magnifier. The lens is a
 * real glassform lens, so all the glass settings apply. It appears when the
 * pointer arrives and shrinks away when it leaves; on touch screens it follows
 * your finger. (Bending needs a Chromium browser; elsewhere it is a clear bubble.)
 *
 * @param {ReactNode} children what the lens moves over
 * @param {number} [size=170] px diameter
 * @param {number} [ease=0.18] how quickly it catches up with the pointer, 0–1
 * @param {boolean} [always=false] stay visible (parked in the middle) when the pointer is away
 * @param {boolean} [hideCursor=false] hide the pointer while it's over the content
 * @param {{ lens? }} [classNames]
 */
export const GlassLens = forwardRef(function GlassLens(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const { children, size = 170, ease = 0.18, always = false, hideCursor = false, className, classNames = {}, style, ...dom } = rest;
  const box = useRef(null);
  const lens = useRef(null);
  const state = useRef({ x: 0, y: 0, tx: 0, ty: 0, on: always, inited: false });
  const reduce = useReducedMotion();

  useEffect(() => {
    const b = box.current;
    const l = lens.current;
    if (!b || !l) return undefined;
    const s = state.current;
    let frame = 0;
    const centre = () => {
      s.tx = b.clientWidth / 2;
      s.ty = b.clientHeight / 2;
      if (!s.inited) {
        s.x = s.tx;
        s.y = s.ty;
        s.inited = true;
      }
    };
    centre();
    const render = () => {
      const k = reduce ? 1 : ease;
      s.x += (s.tx - s.x) * k;
      s.y += (s.ty - s.y) * k;
      l.style.transform = `translate3d(${(s.x - size / 2).toFixed(1)}px, ${(s.y - size / 2).toFixed(1)}px, 0)`;
      l.style.scale = s.on ? '1' : '0.3';
      l.style.opacity = s.on ? '1' : '0';
      frame = Math.abs(s.tx - s.x) + Math.abs(s.ty - s.y) > 0.3 ? requestAnimationFrame(render) : 0;
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    const onMove = (e) => {
      const r = b.getBoundingClientRect();
      s.tx = e.clientX - r.left;
      s.ty = e.clientY - r.top;
      s.on = true;
      kick();
    };
    const onLeave = () => {
      s.on = always;
      if (always) centre();
      kick();
    };
    const ro = new ResizeObserver(() => {
      if (!s.on || always) centre();
      kick();
    });
    ro.observe(b);
    b.addEventListener('pointermove', onMove);
    b.addEventListener('pointerdown', onMove);
    b.addEventListener('pointerleave', onLeave);
    render();
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      b.removeEventListener('pointermove', onMove);
      b.removeEventListener('pointerdown', onMove);
      b.removeEventListener('pointerleave', onLeave);
    };
  }, [size, ease, always, reduce]);

  return (
    <div
      ref={(node) => {
        box.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      className={cn('relative touch-none', hideCursor && 'cursor-none', className)}
      style={style}
      {...dom}
    >
      {children}
      <GlassSurface
        variant="clear"
        blur={0}
        thickness={Math.round(size * 0.3)}
        refraction={70}
        chromatic={0.2}
        shadow={0.35}
        {...glass}
        ref={lens}
        aria-hidden="true"
        radius={size / 2}
        className={cn('pointer-events-none absolute top-0 left-0 transition-[opacity,scale] duration-300 ease-out', classNames.lens)}
        style={{ width: size, height: size, opacity: always ? 1 : 0 }}
      />
    </div>
  );
});
