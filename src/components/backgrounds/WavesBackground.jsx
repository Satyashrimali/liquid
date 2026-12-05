import { forwardRef } from 'react';
import { useCanvasLoop } from '../../hooks/useCanvasLoop.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { BackgroundFrame } from './BackgroundFrame';

export const WAVES_PALETTE = ['#38bdf8', '#818cf8', '#e879f9'];

/** Height of a wave at x: two sines, so it never looks mechanical. */
const waveY = (x, t, k, i, amp, phase) =>
  Math.sin(x * k + t + i * phase) * amp + Math.sin(x * k * 2.3 - t * 0.7 + i * phase * 1.7) * amp * 0.35;

/**
 * Flowing waves on a canvas.
 *   lines  – dozens of thin lines moving together like silk
 *   layers – filled hills of colour rolling at the bottom
 * Stops off screen and in hidden tabs; draws a still frame with Reduce Motion.
 *
 * @param {'lines'|'layers'} [appearance='lines']
 * @param {string[]} [palette] colours across the width (lines) or one per layer
 * @param {number} [lineCount=28] lines (lines) or layers (layers, up to 6)
 * @param {number} [amplitude=60] px height of the waves
 * @param {number} [wavelength=640] px length of one wave
 * @param {number} [position=0.6] vertical centre, 0 top … 1 bottom
 * @param {number} [spread=4] px between lines (lines)
 * @param {number} [strokeWidth=1] line width (lines)
 * @param {number} [opacity=0.7] 0–1
 * @param {number} [speed=1] 0 freezes it
 * @param {string} [base='#04050b']
 * @param {boolean} [paused]
 * @param {number} [grain=0]
 */
export const WavesBackground = forwardRef(function WavesBackground(
  {
    appearance = 'lines',
    palette = WAVES_PALETTE,
    lineCount = 28,
    amplitude = 60,
    wavelength = 640,
    position = 0.6,
    spread = 4,
    strokeWidth = 1,
    opacity = 0.7,
    speed = 1,
    base = '#04050b',
    paused = false,
    grain = 0,
    ...rest
  },
  ref,
) {
  const reduce = useReducedMotion();
  const colors = palette.length ? palette : WAVES_PALETTE;

  const canvasRef = useCanvasLoop({
    still: paused || reduce || !(speed > 0),
    draw: ({ ctx, w, h, t }) => {
      ctx.clearRect(0, 0, w, h);
      const k = (Math.PI * 2) / Math.max(80, wavelength);
      const time = t * speed * 0.9;
      const step = 8;

      if (appearance === 'layers') {
        const n = Math.max(1, Math.min(6, Math.round(lineCount)));
        for (let i = 0; i < n; i++) {
          const y0 = h * position + (i / n) * h * (1 - position) * 0.9;
          ctx.globalAlpha = opacity * (0.35 + (0.65 * (i + 1)) / n);
          const grad = ctx.createLinearGradient(0, y0 - amplitude, 0, h);
          grad.addColorStop(0, colors[i % colors.length]);
          grad.addColorStop(1, base);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(0, h);
          for (let x = 0; x <= w + step; x += step) ctx.lineTo(x, y0 + waveY(x, time * (1 + i * 0.15), k * (1 + i * 0.12), i, amplitude * (1 - i * 0.08), 1.3));
          ctx.lineTo(w, h);
          ctx.closePath();
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        return;
      }

      const grad = ctx.createLinearGradient(0, 0, w, 0);
      colors.forEach((c, i) => grad.addColorStop(colors.length === 1 ? 0 : i / (colors.length - 1), c));
      ctx.strokeStyle = grad;
      ctx.lineWidth = strokeWidth;
      const n = Math.max(1, Math.min(120, Math.round(lineCount)));
      for (let i = 0; i < n; i++) {
        const mid = i - (n - 1) / 2;
        const y0 = h * position + mid * spread;
        // Lines near the middle are brightest; the edges fade out.
        ctx.globalAlpha = opacity * (1 - (Math.abs(mid) / (n / 2)) * 0.75);
        ctx.beginPath();
        for (let x = 0; x <= w + step; x += step) {
          const y = y0 + waveY(x, time, k, i, amplitude * (0.6 + 0.4 * Math.cos(mid * 0.12)), 0.06);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    },
  });

  return <BackgroundFrame ref={ref} base={base} grain={grain} layer={<canvas ref={canvasRef} className="absolute inset-0 size-full" />} {...rest} />;
});
