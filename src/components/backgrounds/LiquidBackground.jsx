import { forwardRef } from 'react';
import { CLICK, NOISE, RAMP, UV } from '../../engine/glsl.js';
import { paletteUniforms, toRgb } from '../../hooks/useShader.js';
import { ShaderBackground } from './ShaderBackground';

export const LIQUID_PALETTE = ['#5227ff', '#ff9ffc', '#b19eef', '#22d3ee'];

const FRAGMENT =
  NOISE +
  RAMP +
  UV +
  CLICK +
  `
uniform vec3 uBase; uniform float uScale; uniform float uSwirl; uniform float uIntensity; uniform float uFlow;

void main() {
  vec2 c = centered(gl_FragCoord.xy);
  vec2 p = c;
  // the pointer stirs the liquid
  vec2 m = centered(uPointer);
  vec2 d = p - m;
  p = m + rot(uSwirl * uPointerActive * 2.4 * exp(-dot(d, d) * 10.0)) * d;
  // a press drops a ring into it
  vec2 dc = c - centered(uClick.xy);
  p += normalize(dc + 1e-4) * clickRing(c, 0.7, 0.07) * 0.08;

  p *= 2.0 * uScale;
  float t = uTime * 0.12 * uFlow;
  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p + 3.6 * q + vec2(1.7, 9.2) + t * 1.3), fbm(p + 3.6 * q + vec2(8.3, 2.8) - t));
  float f = fbm(p + 3.2 * r);

  vec3 col = ramp(f * 1.3 + length(q) * 0.7 + t * 0.4);
  float body = smoothstep(0.32, 1.05, f * f * 1.8 + 0.3 * length(r));
  col = mix(uBase, col, clamp(body * uIntensity * 1.25, 0.0, 1.0));
  col += vec3(1.0) * pow(max(f - 0.55, 0.0) * 2.0, 3.0) * 0.35 * uIntensity; // wet highlights
  gl_FragColor = vec4(col, 1.0);
}
`;

/**
 * Swirling liquid colour: layers of flowing noise folded into each other.
 * The pointer stirs it like a spoon and a press drops a ring into it. WebGL;
 * a still frame with Reduce Motion.
 *
 * @param {string[]} [palette] up to 6 colours
 * @param {string} [base='#04030a'] the dark between the colour
 * @param {number} [scale=1] size of the swirls (smaller = bigger)
 * @param {number} [swirl=1] how hard the pointer stirs, 0–3
 * @param {number} [intensity=1] how much colour, 0–1.5
 * @param {number} [flow=1] how fast it churns (speed moves time; flow the folding)
 * @param {number} [speed=1] 0 stops it
 * @param {boolean} [paused]
 * @param {number} [resolution=0.6]
 * @param {number} [grain=0.05]
 */
export const LiquidBackground = forwardRef(function LiquidBackground(
  { palette = LIQUID_PALETTE, base = '#04030a', scale = 1, swirl = 1, intensity = 1, flow = 1, resolution = 0.6, grain = 0.05, ...rest },
  ref,
) {
  return (
    <ShaderBackground
      ref={ref}
      fragment={FRAGMENT}
      base={base}
      grain={grain}
      resolution={resolution}
      uniforms={{ ...paletteUniforms(palette), uBase: toRgb(base), uScale: scale, uSwirl: swirl, uIntensity: intensity, uFlow: flow }}
      {...rest}
    />
  );
});
