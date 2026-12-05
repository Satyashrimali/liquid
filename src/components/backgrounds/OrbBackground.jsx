import { forwardRef } from 'react';
import { NOISE, RAMP, UV } from '../../engine/glsl.js';
import { paletteUniforms, toRgb } from '../../hooks/useShader.js';
import { ShaderBackground } from './ShaderBackground';

export const ORB_PALETTE = ['#7c3aed', '#22d3ee', '#f472b6', '#60a5fa'];

const FRAGMENT =
  NOISE +
  RAMP +
  UV +
  `
uniform vec3 uBase; uniform float uSize; uniform float uRing; uniform float uIntensity; uniform float uReach; uniform vec2 uCentre;

void main() {
  vec2 p = centered(gl_FragCoord.xy) - uCentre;
  vec2 m = centered(uPointer) - uCentre;
  float t = uTime * 0.4;
  float r = length(p);
  float a = atan(p.y, p.x);
  // the rim wobbles, and stretches towards the pointer
  float wob = 0.03 * sin(a * 3.0 + t * 1.3) + 0.022 * sin(a * 5.0 - t * 1.7) + 0.06 * (fbm(vec2(a * 1.4 + t * 0.3, t * 0.5)) - 0.5);
  float toward = max(0.0, cos(a - atan(m.y, m.x)));
  wob += pow(toward, 3.0) * 0.09 * uReach * uPointerActive * smoothstep(0.05, 0.4, length(m));
  float R = uSize * (1.0 + 0.12 * exp(-uClick.z * 3.0));
  R += wob;
  float d = abs(r - R);
  float w = 0.004 * uRing;
  float ring = w / (d + w);
  float halo = exp(-d * 7.0) * 0.45;
  vec3 c = ramp(a / 6.2831 + t * 0.12 + r * 0.4);
  vec3 col = uBase + c * (ring * 0.9 + halo) * uIntensity;
  // swirling plasma inside
  float sw = fbm(vec2(a * 2.0 + r * 7.0 - t * 1.2, r * 5.0 + t * 0.6));
  col += ramp(sw + t * 0.1) * pow(sw, 2.6) * smoothstep(R + 0.02, R - 0.25, r) * 0.9 * uIntensity;
  // a press flares the rim
  col += c * exp(-uClick.z * 2.5) * exp(-d * 18.0) * 0.8;
  col = 1.0 - exp(-col * 1.3);
  gl_FragColor = vec4(col, 1.0);
}
`;

/**
 * A glowing orb: a ring of light with plasma swirling inside, wobbling as if
 * alive and reaching towards the pointer. A press makes it flare. The
 * centrepiece for an AI product or a launch page. WebGL.
 *
 * @param {string[]} [palette] colours around the ring
 * @param {string} [base='#030208']
 * @param {number} [size=0.3] ring radius, share of the shorter side
 * @param {number} [ringWidth=1] width of the bright rim, 0.3–4
 * @param {number} [intensity=1] 0–2
 * @param {number} [reach=1] how far it stretches towards the pointer, 0–2
 * @param {[number, number]} [offset=[0, 0]] move the orb, in shares of the shorter side
 * @param {number} [speed=1]
 * @param {boolean} [paused]
 * @param {number} [resolution=0.8]
 * @param {number} [grain=0.04]
 */
export const OrbBackground = forwardRef(function OrbBackground(
  { palette = ORB_PALETTE, base = '#030208', size = 0.3, ringWidth = 1, intensity = 1, reach = 1, offset = [0, 0], resolution = 0.8, grain = 0.04, ...rest },
  ref,
) {
  return (
    <ShaderBackground
      ref={ref}
      fragment={FRAGMENT}
      base={base}
      grain={grain}
      resolution={resolution}
      uniforms={{ ...paletteUniforms(palette), uBase: toRgb(base), uSize: size, uRing: ringWidth, uIntensity: intensity, uReach: reach, uCentre: offset }}
      {...rest}
    />
  );
});
