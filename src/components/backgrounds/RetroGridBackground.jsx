import { forwardRef } from 'react';
import { NOISE } from '../../engine/glsl.js';
import { toRgb } from '../../hooks/useShader.js';
import { ShaderBackground } from './ShaderBackground';

const FRAGMENT =
  NOISE +
  `
uniform vec3 uGrid; uniform vec3 uSunTop; uniform vec3 uSunBottom; uniform vec3 uSky; uniform vec3 uBase;
uniform float uHorizon; uniform float uCells; uniform float uSun; uniform float uGlow;

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  float aspect = uResolution.x / uResolution.y;
  // the camera sways a little with the pointer
  float sway = (uPointer.x / uResolution.x - 0.5) * 0.15 * uPointerActive;
  float hz = uHorizon + (uPointer.y / uResolution.y - 0.5) * 0.04 * uPointerActive;
  vec3 col;
  if (uv.y > hz) {
    // sky, stars and the striped sun
    float sy = (uv.y - hz) / (1.0 - hz);
    col = mix(uSky, uBase, sy);
    vec2 sc = floor(gl_FragCoord.xy / (2.0 * uDpr));
    col += step(0.997, hash(sc)) * sy * 0.8;
    vec2 sp = vec2((uv.x - 0.5 - sway * 0.3) * aspect, uv.y - hz - 0.02);
    float r = length(sp) / uSun;
    float sun = smoothstep(1.0, 0.985, r);
    float stripes = step(0.0, sin(sp.y / uSun * 70.0 - uTime * 1.5)) + step(0.55, sp.y / uSun);
    vec3 sunCol = mix(uSunBottom, uSunTop, clamp(sp.y / uSun + 0.4, 0.0, 1.0));
    col = mix(col, sunCol, sun * clamp(stripes, 0.0, 1.0));
    col += sunCol * exp(-max(r - 1.0, 0.0) * 5.0) * 0.35 * uGlow;
  } else {
    // the floor: a grid in perspective, rushing towards you
    float dy = hz - uv.y;
    float z = 0.12 / max(dy, 0.0005);
    float x = ((uv.x - 0.5) * aspect - sway) * z;
    vec2 g = vec2(x * 7.0, (z + uTime * 0.22) * 5.0) * uCells;
    vec2 f = 0.5 - abs(fract(g) - 0.5); // distance to the nearest line, in cells
    // lines get thinner in the distance; widen them a little there so they don't flicker
    float wx = 0.04 + 0.012 * z;
    float wy = 0.05 + 0.02 * z;
    float line = max(smoothstep(wx, 0.0, f.x), smoothstep(wy, 0.0, f.y));
    float fade = smoothstep(0.0, 0.25, dy);
    col = uBase + uGrid * line * (0.25 + 0.75 * fade) * uGlow;
    col += uGrid * exp(-dy * 18.0) * 0.6 * uGlow; // glow on the horizon
  }
  col = 1.0 - exp(-col * 1.3);
  gl_FragColor = vec4(col, 1.0);
}
`;

/**
 * Synthwave: a neon grid rushing towards you under a striped sun on the
 * horizon, stars in the sky. The camera sways with the pointer. WebGL.
 *
 * @param {string} [gridColor='#ff3bd4']
 * @param {string} [sunTop='#ffd84d'] / [sunBottom='#ff3b8d']
 * @param {string} [sky='#2a0a4a'] colour just above the horizon
 * @param {string} [base='#05010d'] floor and top of the sky
 * @param {number} [horizon=0.42] 0 bottom … 1 top
 * @param {number} [cells=1] grid density
 * @param {number} [sunSize=0.22] radius, share of the height
 * @param {number} [glow=1] 0–2
 * @param {number} [speed=1]
 * @param {boolean} [paused]
 * @param {number} [resolution=1]
 */
export const RetroGridBackground = forwardRef(function RetroGridBackground(
  { gridColor = '#ff3bd4', sunTop = '#ffd84d', sunBottom = '#ff3b8d', sky = '#2a0a4a', base = '#05010d', horizon = 0.42, cells = 1, sunSize = 0.22, glow = 1, resolution = 1, grain = 0, ...rest },
  ref,
) {
  return (
    <ShaderBackground
      ref={ref}
      fragment={FRAGMENT}
      base={base}
      grain={grain}
      resolution={resolution}
      uniforms={{
        uGrid: toRgb(gridColor),
        uSunTop: toRgb(sunTop),
        uSunBottom: toRgb(sunBottom),
        uSky: toRgb(sky),
        uBase: toRgb(base),
        uHorizon: horizon,
        uCells: cells,
        uSun: sunSize,
        uGlow: glow,
      }}
      {...rest}
    />
  );
});
