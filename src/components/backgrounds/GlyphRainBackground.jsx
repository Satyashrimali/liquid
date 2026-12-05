import { forwardRef } from 'react';
import { useCanvasLoop } from '../../hooks/useCanvasLoop.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { toRgb } from '../../hooks/useShader.js';
import { BackgroundFrame } from './BackgroundFrame';

export const GLYPH_SETS = {
  katakana: 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789',
  latin: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',
  binary: '01',
  hex: '0123456789ABCDEF',
  symbols: '+-*/=<>[]{}()#%&$@!?:;',
};

/**
 * Falling columns of glyphs with bright leading characters and fading tails,
 * like code pouring down a terminal. Columns near the pointer speed up and
 * glow. Canvas; stops off screen; a still field with Reduce Motion.
 *
 * @param {'katakana'|'latin'|'binary'|'hex'|'symbols'|string} [glyphs='katakana'] a set name, or your own characters
 * @param {string[]} [palette=['#3dff8a']] tail colours
 * @param {string} [headColor='#e8fff0'] the leading glyph
 * @param {string} [base='#020604']
 * @param {number} [fontSize=16] px
 * @param {number} [speed=1]
 * @param {number} [density=0.85] share of columns that are raining, 0–1
 * @param {number} [trail=0.075] how fast tails fade (smaller = longer)
 * @param {boolean} [interactive=true] columns near the pointer speed up and glow
 * @param {boolean} [paused]
 * @param {number} [grain=0]
 */
export const GlyphRainBackground = forwardRef(function GlyphRainBackground(
  { glyphs = 'katakana', palette = ['#3dff8a'], headColor = '#e8fff0', base = '#020604', fontSize = 16, speed = 1, density = 0.85, trail = 0.075, interactive = true, paused = false, grain = 0, ...rest },
  ref,
) {
  const reduce = useReducedMotion();
  const chars = GLYPH_SETS[glyphs] ?? glyphs;
  const [br, bg, bb] = toRgb(base).map((v) => Math.round(v * 255));
  const pick = () => chars[Math.floor(Math.random() * chars.length)];
  const still = paused || reduce || !(speed > 0);

  const canvasRef = useCanvasLoop({
    still,
    deps: [fontSize, density, chars],
    setup: ({ ctx, w, h }) => {
      const cols = Math.ceil(w / fontSize);
      const rows = Math.ceil(h / fontSize);
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);
      return {
        cols,
        rows,
        y: Float32Array.from({ length: cols }, () => Math.random() * -rows),
        v: Float32Array.from({ length: cols }, () => 8 + Math.random() * 14),
        on: Array.from({ length: cols }, () => Math.random() < density),
        last: Int32Array.from({ length: cols }, () => -1),
        painted: false,
      };
    },
    draw: ({ ctx, w, h, dt, data, pointer }) => {
      if (!data) return;
      ctx.font = `${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.textBaseline = 'top';
      ctx.textAlign = 'center';
      if (still) {
        // one quiet field of glyphs
        if (data.painted) return;
        data.painted = true;
        ctx.fillStyle = base;
        ctx.fillRect(0, 0, w, h);
        for (let c = 0; c < data.cols; c++) {
          if (!data.on[c]) continue;
          for (let r = 0; r < data.rows; r++) {
            ctx.globalAlpha = Math.random() * 0.5;
            ctx.fillStyle = palette[(c + r) % palette.length];
            ctx.fillText(pick(), c * fontSize + fontSize / 2, r * fontSize);
          }
        }
        ctx.globalAlpha = 1;
        return;
      }
      ctx.fillStyle = `rgba(${br},${bg},${bb},${trail})`;
      ctx.fillRect(0, 0, w, h);
      for (let c = 0; c < data.cols; c++) {
        if (!data.on[c]) continue;
        const x = c * fontSize + fontSize / 2;
        const near = interactive && pointer.active ? Math.max(0, 1 - Math.abs(pointer.x - x) / 120) : 0;
        data.y[c] += data.v[c] * speed * (1 + near * 1.6) * dt;
        const row = Math.floor(data.y[c]);
        if (row !== data.last[c]) {
          // recolour the old head as tail, draw the new bright head
          if (data.last[c] >= 0) {
            ctx.fillStyle = base;
            ctx.fillRect(c * fontSize, data.last[c] * fontSize, fontSize, fontSize);
            ctx.fillStyle = palette[c % palette.length];
            ctx.globalAlpha = 0.9;
            ctx.fillText(pick(), x, data.last[c] * fontSize);
          }
          ctx.globalAlpha = 1;
          ctx.fillStyle = near > 0.2 ? '#ffffff' : headColor;
          ctx.shadowColor = near > 0.2 ? headColor : 'transparent';
          ctx.shadowBlur = near > 0.2 ? 12 : 0;
          if (row >= 0) ctx.fillText(pick(), x, row * fontSize);
          ctx.shadowBlur = 0;
          data.last[c] = row;
        }
        if (data.y[c] > data.rows + 4) {
          data.y[c] = Math.random() * -12;
          data.v[c] = 8 + Math.random() * 14;
          data.last[c] = -1;
          if (Math.random() < 0.3) data.on[c] = Math.random() < density;
        }
      }
    },
  });

  return <BackgroundFrame ref={ref} base={base} grain={grain} layer={<canvas ref={canvasRef} className="absolute inset-0 size-full" />} {...rest} />;
});
