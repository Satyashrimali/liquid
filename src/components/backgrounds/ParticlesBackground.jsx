import { forwardRef } from 'react';
import { useCanvasLoop } from '../../hooks/useCanvasLoop.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { BackgroundFrame } from './BackgroundFrame';

/** '#rrggbb' or 'rgb(…)' → [r, g, b]. Anything else falls back to white. */
function rgbOf(color) {
  if (/^#([0-9a-f]{3}){1,2}$/i.test(color)) {
    const hex = color.length === 4 ? color.replace(/[0-9a-f]/gi, '$&$&').slice(1) : color.slice(1);
    return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  }
  const m = color.match(/\d+(\.\d+)?/g);
  return m && m.length >= 3 ? m.slice(0, 3).map(Number) : [255, 255, 255];
}

/**
 * Canvas particles behind your content.
 *   float – dust drifting in every direction, twinkling
 *   rise  – bubbles or embers floating up
 *   warp  – a starfield flying towards you
 * Links draw lines between nearby particles (a "network"); the pointer can push
 * particles away or pull them in. Stops off screen and in hidden tabs; draws a
 * still frame with Reduce Motion.
 *
 * @param {'float'|'rise'|'warp'} [mode='float']
 * @param {number} [count=90] particles
 * @param {string[]} [palette=['#ffffff']] particle colours (hex or rgb)
 * @param {number} [particleSize=1.6] px radius (each particle varies around it)
 * @param {number} [speed=1] 0 freezes them
 * @param {boolean} [links=false] connect nearby particles
 * @param {number} [linkDistance=120] px
 * @param {'none'|'repel'|'attract'} [pointer='repel'] what the pointer does
 * @param {number} [pointerRadius=140] px
 * @param {string} [base='#04050a']
 * @param {boolean} [paused]
 * @param {number} [grain=0]
 */
export const ParticlesBackground = forwardRef(function ParticlesBackground(
  {
    mode = 'float',
    count = 90,
    palette = ['#ffffff'],
    particleSize = 1.6,
    speed = 1,
    links = false,
    linkDistance = 120,
    pointer: pointerMode = 'repel',
    pointerRadius = 140,
    base = '#04050a',
    paused = false,
    grain = 0,
    ...rest
  },
  ref,
) {
  const reduce = useReducedMotion();
  const rgbs = (palette.length ? palette : ['#ffffff']).map(rgbOf);
  const n = Math.max(0, Math.min(600, Math.round(count)));

  const canvasRef = useCanvasLoop({
    still: paused || reduce || !(speed > 0),
    deps: [mode, n, rgbs.join('|'), particleSize],
    setup: ({ w, h }) =>
      Array.from({ length: n }, (_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const v = 6 + Math.random() * 14;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          z: 0.05 + Math.random() * 0.95, // depth, for warp
          sx: Math.random() * 2 - 1,
          sy: Math.random() * 2 - 1,
          vx: Math.cos(angle) * v,
          vy: mode === 'rise' ? -(10 + Math.random() * 22) : Math.sin(angle) * v,
          r: particleSize * (0.45 + Math.random() * 1.1),
          rgb: rgbs[i % rgbs.length],
          phase: Math.random() * Math.PI * 2,
          ox: 0,
          oy: 0,
        };
      }),
    draw: ({ ctx, w, h, t, dt, data: ps, pointer }) => {
      ctx.clearRect(0, 0, w, h);
      if (!ps) return;
      const step = dt * speed;

      if (mode === 'warp') {
        const cx = w / 2;
        const cy = h / 2;
        const m = Math.max(w, h) * 0.22;
        for (const p of ps) {
          const z0 = p.z;
          p.z -= step * 0.22;
          const px = cx + (p.sx / p.z) * m;
          const py = cy + (p.sy / p.z) * m;
          if (p.z <= 0.03 || px < -20 || px > w + 20 || py < -20 || py > h + 20) {
            p.z = 0.6 + Math.random() * 0.4;
            p.sx = Math.random() * 2 - 1;
            p.sy = Math.random() * 2 - 1;
            continue;
          }
          const qx = cx + (p.sx / z0) * m;
          const qy = cy + (p.sy / z0) * m;
          const [r, g, b] = p.rgb;
          ctx.strokeStyle = `rgba(${r},${g},${b},${Math.min(1, (1 - p.z) * 1.6)})`;
          ctx.lineWidth = Math.max(0.6, p.r * (1.3 - p.z));
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(qx, qy);
          ctx.lineTo(px + 0.01, py);
          ctx.stroke();
        }
        return;
      }

      for (const p of ps) {
        if (mode === 'rise') {
          p.y += p.vy * step;
          p.x += Math.sin(t * 0.8 + p.phase) * 8 * step;
          if (p.y < -10) {
            p.y = h + 10;
            p.x = Math.random() * w;
          }
        } else {
          p.x += p.vx * step;
          p.y += p.vy * step;
        }
        if (p.x < -10) p.x = w + 10;
        else if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        else if (p.y > h + 10) p.y = -10;

        // Pointer pushes or pulls; the offset eases back when the pointer leaves.
        let tx = 0;
        let ty = 0;
        if (pointerMode !== 'none' && pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const d = Math.hypot(dx, dy);
          if (d < pointerRadius && d > 0.1) {
            const f = (1 - d / pointerRadius) ** 2 * pointerRadius * 0.45 * (pointerMode === 'attract' ? -1 : 1);
            tx = (dx / d) * f;
            ty = (dy / d) * f;
          }
        }
        p.ox += (tx - p.ox) * Math.min(1, dt * 8 || 1);
        p.oy += (ty - p.oy) * Math.min(1, dt * 8 || 1);
      }

      if (links) {
        ctx.lineWidth = 0.7;
        const max = linkDistance * linkDistance;
        for (let i = 0; i < ps.length; i++) {
          const a = ps[i];
          const ax = a.x + a.ox;
          const ay = a.y + a.oy;
          for (let j = i + 1; j < ps.length; j++) {
            const b = ps[j];
            const dx = ax - b.x - b.ox;
            const dy = ay - b.y - b.oy;
            const d2 = dx * dx + dy * dy;
            if (d2 < max) {
              const [r, g, bl] = a.rgb;
              ctx.strokeStyle = `rgba(${r},${g},${bl},${(1 - d2 / max) * 0.35})`;
              ctx.beginPath();
              ctx.moveTo(ax, ay);
              ctx.lineTo(b.x + b.ox, b.y + b.oy);
              ctx.stroke();
            }
          }
          if (pointer.active && pointerMode !== 'none') {
            const dx = ax - pointer.x;
            const dy = ay - pointer.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < max * 1.6) {
              const [r, g, bl] = a.rgb;
              ctx.strokeStyle = `rgba(${r},${g},${bl},${(1 - d2 / (max * 1.6)) * 0.5})`;
              ctx.beginPath();
              ctx.moveTo(ax, ay);
              ctx.lineTo(pointer.x, pointer.y);
              ctx.stroke();
            }
          }
        }
      }

      for (const p of ps) {
        const [r, g, b] = p.rgb;
        const twinkle = mode === 'float' ? 0.55 + 0.45 * Math.sin(t * 1.6 + p.phase) : 0.85;
        ctx.fillStyle = `rgba(${r},${g},${b},${twinkle})`;
        ctx.beginPath();
        ctx.arc(p.x + p.ox, p.y + p.oy, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    },
  });

  return <BackgroundFrame ref={ref} base={base} grain={grain} layer={<canvas ref={canvasRef} className="absolute inset-0 size-full" />} {...rest} />;
});
