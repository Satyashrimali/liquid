import { forwardRef } from 'react';
import { CLICK, NOISE, UV } from '../../engine/glsl.js';
import { toRgb } from '../../hooks/useShader.js';
import { ShaderBackground } from './ShaderBackground';

const FRAGMENT =
  NOISE +
  UV +
  CLICK +
  `
uniform vec3 uColor; uniform float uScale; uniform float uAmount; uniform float uStir;

void main() {
  vec2 c = centered(gl_FragCoord.xy);
  vec2 m = centered(uPointer);
  vec2 d = c - m;
  vec2 p = c + d * uStir * uPointerActive * 0.6 * exp(-dot(d, d) * 9.0);
  p += normalize(c - centered(uClick.xy) + 1e-4) * clickRing(c, 0.7, 0.06) * 0.06;
  p *= 2.4 * uScale;
  float t = uTime * 0.22;
  // a surface folded by sines, like oil on water
  vec2 q = p;
  for (int i = 1; i < 6; i++) {
    float fi = float(i);
    q += vec2(0.55 / fi * sin(fi * q.y + t + 0.3 * fi), 0.55 / fi * cos(fi * q.x + t * 1.1 + 0.5 * fi));
  }
  float film = 0.5 + 0.5 * sin(q.x + q.y + t);
  float thickness = length(q) * 0.35 + film * 0.6 + fbm(q * 0.5) * 0.4;
  vec3 irid = 0.5 + 0.5 * cos(6.2831 * (thickness + vec3(0.0, 0.33, 0.67)));
  vec3 col = mix(uColor, irid * mix(vec3(1.0), uColor * 1.4, 0.35), uAmount);
  col *= 0.45 + 0.55 * film;
  col += pow(film, 10.0) * 0.45; // sheen
  gl_FragColor = vec4(col, 1.0);
}
`;

/**
 * Oil-on-water iridescence: a liquid surface whose colour shifts through the
 * spectrum as it flows. Tinted by one colour; the pointer stretches the
 * surface and a press sends a ring across it. WebGL.
 *
 * @param {string} [color='#9fb4ff'] tint
 * @param {number} [amount=0.85] how rainbow it is, 0 (just the tint) – 1
 * @param {number} [scale=1] size of the pattern
 * @param {number} [stir=1] how much the pointer stretches it, 0–3
 * @param {string} [base='#05060c'] shown before WebGL starts
 * @param {number} [speed=1]
 * @param {boolean} [paused]
 * @param {number} [resolution=0.6]
 * @param {number} [grain=0.04]
 */
export const IridescentBackground = forwardRef(function IridescentBackground(
  { color = '#9fb4ff', amount = 0.85, scale = 1, stir = 1, base = '#05060c', resolution = 0.6, grain = 0.04, ...rest },
  ref,
) {
  return (
    <ShaderBackground
      ref={ref}
      fragment={FRAGMENT}
      base={base}
      grain={grain}
      resolution={resolution}
      uniforms={{ uColor: toRgb(color), uAmount: amount, uScale: scale, uStir: stir }}
      {...rest}
    />
  );
});
