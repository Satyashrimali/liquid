import { forwardRef } from 'react';
import { NOISE, RAMP, UV } from '../../engine/glsl.js';
import { paletteUniforms, toRgb } from '../../hooks/useShader.js';
import { ShaderBackground } from './ShaderBackground';

export const GALAXY_PALETTE = ['#9ec5ff', '#c4a7ff', '#ffb8d9', '#fff2c7'];

const FRAGMENT =
  NOISE +
  RAMP +
  UV +
  `
uniform vec3 uBase; uniform float uArms; uniform float uTwist; uniform float uDensity; uniform float uCore; uniform float uParallax; uniform float uTilt;

// one layer of stars: a sparse grid of tiny, twinkling points
float stars(vec2 p, float scale, float seed) {
  vec2 g = p * scale;
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;
  float h = hash(id + seed);
  vec2 off = vec2(hash(id + seed + 1.3), hash(id + seed + 7.1)) - 0.5;
  float d = length(f - off * 0.7);
  float size = 0.02 + 0.06 * pow(h, 6.0);
  float tw = 0.6 + 0.4 * sin(uTime * (1.0 + 3.0 * h) + h * 50.0);
  return smoothstep(size, 0.0, d) * step(0.55, h) * tw;
}

void main() {
  vec2 p = centered(gl_FragCoord.xy);
  vec2 m = centered(uPointer) * uPointerActive * uParallax;
  vec2 q = p - m * 0.06;
  q.y /= uTilt; // tilt the disc
  float r = length(q);
  float a = atan(q.y, q.x);
  // spin, faster near the centre
  float spin = uTime * 0.05 / (0.25 + r);
  float arm = sin(a * uArms - log(r + 0.001) * uTwist * 4.0 + spin * 4.0);
  float armMask = smoothstep(-0.2, 1.0, arm) * exp(-r * 2.6);
  float dust = fbm(vec2(a * 3.0 + spin, r * 9.0)) ;
  vec3 col = uBase;
  vec3 glow = ramp(r * 1.4 + 0.15 + dust * 0.3);
  col += glow * armMask * (0.55 + 0.6 * dust) * uDensity;
  col += ramp(0.75) * exp(-r * r * 60.0) * uCore * 1.4;
  col += vec3(1.0, 0.95, 0.85) * exp(-r * 18.0) * uCore * 0.5;
  // stars in three depths; nearer ones shift more with the pointer
  col += vec3(0.9, 0.95, 1.0) * stars(p - m * 0.02, 40.0, 1.0) * 0.6;
  col += vec3(1.0) * stars(p - m * 0.05, 22.0, 7.0) * 0.8;
  col += ramp(0.3) * stars(p - m * 0.1, 11.0, 13.0);
  // more stars inside the arms
  col += vec3(1.0) * stars(q, 70.0, 21.0) * armMask * 3.0;
  col = 1.0 - exp(-col * 1.3);
  gl_FragColor = vec4(col, 1.0);
}
`;

/**
 * A spiral galaxy turning in a field of twinkling stars: glowing arms full of
 * stars, a bright core, three depths of stars that drift with the pointer.
 * WebGL.
 *
 * @param {string[]} [palette] colours of the arms, from the core outwards
 * @param {string} [base='#010108']
 * @param {number} [arms=2] number of spiral arms
 * @param {number} [twist=1] how tightly they wind
 * @param {number} [density=1] brightness of the arms
 * @param {number} [core=1] brightness of the core
 * @param {number} [tilt=0.6] 1 = seen face-on, smaller = tipped away
 * @param {number} [parallax=1] how much the stars drift with the pointer
 * @param {number} [speed=1]
 * @param {boolean} [paused]
 * @param {number} [resolution=1]
 * @param {number} [grain=0]
 */
export const GalaxyBackground = forwardRef(function GalaxyBackground(
  { palette = GALAXY_PALETTE, base = '#010108', arms = 2, twist = 1, density = 1, core = 1, tilt = 0.6, parallax = 1, resolution = 1, grain = 0, ...rest },
  ref,
) {
  return (
    <ShaderBackground
      ref={ref}
      fragment={FRAGMENT}
      base={base}
      grain={grain}
      resolution={resolution}
      uniforms={{ ...paletteUniforms(palette), uBase: toRgb(base), uArms: Math.max(1, Math.round(arms)), uTwist: twist, uDensity: density, uCore: core, uTilt: Math.max(0.15, tilt), uParallax: parallax }}
      {...rest}
    />
  );
});
