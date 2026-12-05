import { forwardRef } from 'react';
import { CLICK, NOISE, UV } from '../../engine/glsl.js';
import { toRgb } from '../../hooks/useShader.js';
import { ShaderBackground } from './ShaderBackground';

const FRAGMENT =
  NOISE +
  UV +
  CLICK +
  `
uniform vec3 uColor; uniform vec3 uBase;
uniform float uScale; uniform float uAngle; uniform float uSheen; uniform float uDepth; uniform float uInteractive;

float soft(vec2 p) { return noise(p) * 0.7 + noise(p * 2.03 + 7.1) * 0.3; }

float field(vec2 p, float t) {
  // folds run along x: noise stretched sideways bends long ridges
  float a = soft(vec2(p.x * 0.22 + t * 0.07, p.y * 0.3));
  float b = soft(vec2(p.x * 0.35 - t * 0.05, p.y * 0.45 + 4.0));
  float v = sin(p.y * 2.1 + a * 3.2 + t * 0.4);
  v += 0.4 * sin(p.y * 4.3 + p.x * 0.25 + b * 2.4 - t * 0.3);
  return v;
}

void main() {
  vec2 c = centered(gl_FragCoord.xy);
  vec2 p = rot(uAngle) * c * (2.6 * uScale);
  float t = uTime * 0.35;
  // a press sends a soft ripple through the cloth
  p += normalize(c - centered(uClick.xy) + 1e-4) * clickRing(c, 0.8, 0.08) * 0.25;
  float e = 0.02;
  float f = field(p, t);
  vec2 g = vec2(field(p + vec2(e, 0.0), t) - field(p - vec2(e, 0.0), t), field(p + vec2(0.0, e), t) - field(p - vec2(0.0, e), t)) / (2.0 * e);
  vec3 n = normalize(vec3(-g * 0.45 * uDepth, 1.0));
  vec2 lp = mix(vec2(-0.45, 0.55), centered(uPointer), uInteractive * uPointerActive);
  vec3 L = normalize(vec3(lp - c, 0.7));
  float diff = max(dot(n, L), 0.0);
  float spec = pow(max(dot(n, normalize(L + vec3(0.0, 0.0, 1.0))), 0.0), 30.0);
  float fold = clamp(0.5 + f / 3.5, 0.0, 1.0);
  vec3 col = uColor * (0.06 + 1.1 * pow(diff, 1.6) * (0.35 + 0.65 * fold));
  col += spec * uSheen * mix(vec3(1.0), uColor, 0.25);
  col = mix(uBase, col, smoothstep(0.0, 0.85, fold * 0.7 + diff * 0.5));
  gl_FragColor = vec4(col, 1.0);
}
`;

/**
 * Satin cloth: soft folds of one colour with glossy highlights, slowly
 * flowing. The light follows the pointer and a press sends a ripple through
 * it. WebGL; a still frame with Reduce Motion.
 *
 * @param {string} [color='#7c5cff'] colour of the silk
 * @param {string} [base='#05040a'] colour in the deepest folds
 * @param {number} [scale=1] size of the folds (smaller = bigger folds)
 * @param {number} [angle=-25] direction of the folds, degrees
 * @param {number} [sheen=0.9] strength of the highlights, 0–2
 * @param {number} [depth=1] how deep the folds look, 0–3
 * @param {boolean} [interactive=true] the light follows the pointer
 * @param {number} [speed=1] 0 stops it
 * @param {boolean} [paused]
 * @param {number} [resolution=0.6] share of the screen's pixels to draw (lower is faster; silk is smooth)
 * @param {number} [grain=0.05]
 */
export const SilkBackground = forwardRef(function SilkBackground(
  { color = '#7c5cff', base = '#05040a', scale = 1, angle = -25, sheen = 0.9, depth = 1, interactive = true, resolution = 0.6, grain = 0.05, ...rest },
  ref,
) {
  return (
    <ShaderBackground
      ref={ref}
      fragment={FRAGMENT}
      base={base}
      grain={grain}
      resolution={resolution}
      uniforms={{ uColor: toRgb(color), uBase: toRgb(base), uScale: scale, uAngle: (angle * Math.PI) / 180, uSheen: sheen, uDepth: depth, uInteractive: interactive ? 1 : 0 }}
      {...rest}
    />
  );
});
