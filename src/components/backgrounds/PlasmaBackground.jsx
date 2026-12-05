import { forwardRef } from 'react';
import { NOISE, RAMP, UV } from '../../engine/glsl.js';
import { paletteUniforms, toRgb } from '../../hooks/useShader.js';
import { ShaderBackground } from './ShaderBackground';

export const PLASMA_PALETTE = ['#ff2e88', '#7b2cff', '#00d4ff', '#ff8a00'];

const FRAGMENT =
  NOISE +
  RAMP +
  UV +
  `
uniform vec3 uBase; uniform float uScale; uniform float uIntensity; uniform float uGlow; uniform float uWarp;

void main() {
  vec2 p = centered(gl_FragCoord.xy) * 3.0 * uScale;
  vec2 m = centered(uPointer) * 3.0 * uScale;
  float t = uTime * 0.35;
  // the pointer pulls the folds towards it
  vec2 d = p - m;
  p -= d * 0.35 * uWarp * uPointerActive * exp(-dot(d, d) * 0.35);
  float v = sin(p.x * 1.3 + t);
  v += sin((p.y * 1.1 + t * 1.2) + sin(p.x * 0.6 - t));
  v += sin(length(p + vec2(sin(t * 0.7), cos(t * 0.5)) * 1.5) * 2.2 - t * 1.4);
  v += 0.9 * fbm(p * 0.5 + t * 0.15) * 2.0;
  float bands = 0.5 + 0.5 * sin(v * 2.6);
  vec3 c = ramp(v * 0.12 + t * 0.05);
  // bright ridges where the bands peak
  float ridge = pow(bands, 14.0) * uGlow * 1.6;
  vec3 col = mix(uBase, c, smoothstep(0.15, 0.95, bands) * uIntensity) + mix(c, vec3(1.0), 0.35) * ridge;
  col = 1.0 - exp(-col * 1.35);
  gl_FragColor = vec4(col, 1.0);
}
`;

/**
 * Molten plasma: glowing folds of colour that swell and twist, with bright
 * ridges where they peak. The pointer pulls the folds towards it. WebGL.
 *
 * @param {string[]} [palette]
 * @param {string} [base='#05020c']
 * @param {number} [scale=1] size of the folds
 * @param {number} [intensity=1] 0–1.5
 * @param {number} [glow=1] brightness of the ridges, 0–3
 * @param {number} [warp=1] how strongly the pointer pulls, 0–3
 * @param {number} [speed=1]
 * @param {boolean} [paused]
 * @param {number} [resolution=0.6]
 * @param {number} [grain=0.05]
 */
export const PlasmaBackground = forwardRef(function PlasmaBackground(
  { palette = PLASMA_PALETTE, base = '#05020c', scale = 1, intensity = 1, glow = 1, warp = 1, resolution = 0.6, grain = 0.05, ...rest },
  ref,
) {
  return (
    <ShaderBackground
      ref={ref}
      fragment={FRAGMENT}
      base={base}
      grain={grain}
      resolution={resolution}
      uniforms={{ ...paletteUniforms(palette), uBase: toRgb(base), uScale: scale, uIntensity: intensity, uGlow: glow, uWarp: warp }}
      {...rest}
    />
  );
});
