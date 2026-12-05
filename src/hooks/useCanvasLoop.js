import { useEffect, useRef } from 'react';

/**
 * Runs a 2D canvas animation that fills its parent.
 *
 * - Sizes the canvas to its box at the screen's pixel density (max 2x) and
 *   calls `setup` again whenever the size changes.
 * - Stops while the canvas is off screen or the tab is hidden.
 * - With `still` (e.g. Reduce Motion or paused) it draws a single frame.
 * - Tracks the pointer over the canvas box, in canvas px, even though the
 *   canvas sits under the content (so the content can still be clicked).
 *
 * @param {{
 *   setup?: (state: { ctx: CanvasRenderingContext2D, w: number, h: number }) => any,
 *   draw: (state: { ctx, w, h, t, dt, data, pointer: { x: number, y: number, active: boolean } }) => void,
 *   still?: boolean,
 *   deps?: any[],
 * }} options
 * @returns {import('react').RefObject<HTMLCanvasElement>}
 */
export function useCanvasLoop({ setup, draw, still = false, deps = [] }) {
  const canvasRef = useRef(null);
  const fns = useRef({ setup, draw });
  fns.current = { setup, draw };
  const repaint = useRef(null);

  // A still frame has no loop to pick up new props: paint again after every render.
  useEffect(() => {
    if (still) repaint.current?.();
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const pointer = { x: -9999, y: -9999, active: false };
    let w = 0;
    let h = 0;
    let data = null;
    let frame = 0;
    let last = 0;
    let t = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      data = fns.current.setup?.({ ctx, w, h }) ?? data;
      if (still || !frame) paint(0);
    };

    const paint = (dt) => {
      if (!w) return;
      fns.current.draw({ ctx, w, h, t, dt, data, pointer });
    };

    const loop = (now) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      t += dt;
      paint(dt);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (still || frame || !visible || document.hidden) return;
      last = 0;
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    // On the window: the canvas sits under the content and takes no pointer events itself.
    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const inside = x >= 0 && y >= 0 && x <= r.width && y <= r.height;
      if (!inside && !pointer.active) return;
      pointer.x = inside ? x : -9999;
      pointer.y = inside ? y : -9999;
      pointer.active = inside;
      if (still) paint(0);
    };
    const onLeave = () => {
      pointer.active = false;
      pointer.x = pointer.y = -9999;
    };
    const onVisibility = () => (document.hidden ? stop() : start());
    repaint.current = () => paint(0);

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);
    if (still) paint(0);
    else start();

    return () => {
      repaint.current = null;
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [still, ...deps]);

  return canvasRef;
}
