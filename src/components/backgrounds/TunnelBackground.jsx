import { forwardRef } from 'react';
import { NOISE, RAMP, UV } from '../../engine/glsl.js';
import { paletteUniforms, toRgb } from '../../hooks/useShader.js';
import { ShaderBackground } from './ShaderBackground';

export const TUNNEL_PALETTE = ['#60a5fa', '#a78bfa', '#f472b6', '#22d3ee'];

const FRAGMENT =
  NOISE +
  RAMP +
  UV +
  `
uniform vec3 uBase; uniform float uDensity; uniform float uIntensity; uniform float uFollow; uniform float uStreak;

void main() {
  vec2 p = centered(gl_FragCoord.xy);
  vec2 c = centered(uPointer) * 0.4 * uFollow * uPointerActive;
  p -= c;
  float r = length(p);
  float a = atan(p.y, p.x);
  float z = 0.22 / max(r, 0.002) + uTime * 1.4;
  float lanes = floor(uDensity * 56.0);
  float ang = (a / 6.2831 + 0.5) * lanes;
  float id = floor(ang);
  float lane = fract(ang);
  float h = hash(vec2(id, 3.1));
  float h2 = hash(vec2(id, 9.7));
  float s = fract(z * (0.12 + 0.18 * h) + h2 * 10.0);
  float len = (0.2 + 0.6 * h) * uStreak;
  float streak = smoothstep(0.0, 0.015, s) * smoothstep(len, 0.0, s);
  streak *= smoothstep(0.5, 0.1, abs(lane - 0.5));
  streak *= step(0.3, h2);
  float fade = smoothstep(0.02, 0.3, r);
  vec3 col = uBase + ramp(h + uTime * 0.02) * streak * fade * 1.8 * uIntensity;
  col += ramp(0.0) * exp(-r * 7.0) * 0.35 * uIntensity;
  col = 1.0 - exp(-col * 1.3);
  gl_FragColor = vec4(col, 1.0);
}
`;

/**
 * A tunnel of light: streaks rushing past from a vanishing point, like
 * jumping to hyperspace. The vanishing point drifts with the pointer. WebGL.
 *
 * @param {string[]} [palette]
 * @param {string} [base='#010106']
 * @param {number} [density=1] how many lanes of light, 0.3–3
 * @param {number} [streak=1] length of the streaks, 0.3–2
 * @param {number} [intensity=1] 0–2
 * @param {number} [follow=1] how far the vanishing point follows the pointer, 0–1
 * @param {number} [speed=1]
 * @param {boolean} [paused]
 * @param {number} [resolution=1]
 * @param {number} [grain=0]
 */
export const TunnelBackground = forwardRef(function TunnelBackground(
  { palette = TUNNEL_PALETTE, base = '#010106', density = 1, streak = 1, intensity = 1, follow = 1, resolution = 1, grain = 0, ...rest },
  ref,
) {
  return (
    <ShaderBackground
      ref={ref}
      fragment={FRAGMENT}
      base={base}
      grain={grain}
      resolution={resolution}
      uniforms={{ ...paletteUniforms(palette), uBase: toRgb(base), uDensity: density, uStreak: streak, uIntensity: intensity, uFollow: follow }}
      {...rest}
    />
  );
});
