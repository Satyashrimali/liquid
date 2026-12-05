import { forwardRef, useRef } from 'react';
import { BackgroundFrame } from './BackgroundFrame';

export const MESH_PALETTE = ['#0a84ff', '#bf5af2', '#ff375f', '#ff9f0a', '#30d158'];

/* Where each blob rests (% of the box) and how big it is (% of the longer side). */
const SPOTS = [
  [18, 22, 72],
  [82, 18, 64],
  [70, 82, 78],
  [22, 78, 66],
  [50, 50, 56],
  [88, 55, 50],
];

/**
 * Animated mesh gradient: soft blobs of colour that drift, swell and blend into
 * each other. Glass looks its best over it. With `interactive`, one more blob
 * follows the pointer. CSS only; pauses with Reduce Motion.
 *
 * @param {string[]} [palette] one blob per colour (up to 6)
 * @param {string} [base='#05050a'] colour under the blobs
 * @param {number} [intensity=0.9] 0–1 opacity of the blobs
 * @param {number} [softness=0] extra px blur (the blobs are already soft; 20–60 melts them together)
 * @param {number} [scale=1] blob size multiplier
 * @param {boolean} [interactive=false] a blob follows the pointer
 * @param {string} [pointerColor] colour of that blob (default: first colour)
 * @param {'normal'|'screen'|'lighten'|'plus-lighter'} [blendMode='normal'] how blobs mix where they overlap
 * @param {number} [speed=1] 0 stops it
 * @param {boolean} [paused]
 * @param {number} [grain=0.07]
 */
export const MeshBackground = forwardRef(function MeshBackground(
  { palette = MESH_PALETTE, base = '#05050a', intensity = 0.9, softness = 0, scale = 1, interactive = false, pointerColor, blendMode = 'normal', grain = 0.07, onPointerMove, ...rest },
  ref,
) {
  const layer = useRef(null);
  const colors = (palette.length ? palette : MESH_PALETTE).slice(0, SPOTS.length);

  const move = (e) => {
    onPointerMove?.(e);
    const el = layer.current;
    if (!interactive || !el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--lg-mx', `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty('--lg-my', `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <BackgroundFrame
      ref={ref}
      base={base}
      grain={grain}
      onPointerMove={move}
      layerStyle={{ opacity: intensity, filter: softness ? `blur(${softness}px)` : undefined, containerType: 'size' }}
      layer={
        <div ref={layer} className="absolute inset-0" style={{ '--lg-mx': '50%', '--lg-my': '40%' }}>
          {colors.map((c, i) => {
            const [x, y, s] = SPOTS[i];
            return (
              <div
                key={i}
                className="lg-mesh-blob"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  width: `${s * scale}cqmax`,
                  background: `radial-gradient(closest-side, ${c}, transparent)`,
                  mixBlendMode: blendMode,
                  animationName: `lg-mesh-${(i % 4) + 1}`,
                  animationDuration: `calc(${22 + i * 5}s / var(--lg-speed))`,
                  animationDelay: `${-i * 3.7}s`,
                }}
              />
            );
          })}
          {interactive && (
            <div
              className="lg-mesh-blob lg-mesh-pointer"
              style={{
                left: 'var(--lg-mx)',
                top: 'var(--lg-my)',
                width: `${42 * scale}cqmax`,
                background: `radial-gradient(closest-side, ${pointerColor ?? colors[0]}, transparent)`,
                mixBlendMode: blendMode,
              }}
            />
          )}
        </div>
      }
      {...rest}
    />
  );
});
