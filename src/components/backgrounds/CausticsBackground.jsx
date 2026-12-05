import { forwardRef } from 'react';
import { CLICK, NOISE, UV } from '../../engine/glsl.js';
import { toRgb } from '../../hooks/useShader.js';
import { ShaderBackground } from './ShaderBackground';

const FRAGMENT =
  NOISE +
  UV +
  CLICK +
  `
uniform vec3 uColor; uniform vec3 uDeep; uniform float uScale; uniform float uIntensity; uniform float uRipple;

// distance to the nearest cell edge of moving cells: the bright web of light on a pool floor
float web(vec2 p, float t) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float d1 = 8.0;
  float d2 = 8.0;
  for (int k = 0; k < 9; k++) {
    float fk = float(k);
    vec2 g = vec2(mod(fk, 3.0) - 1.0, floor(fk / 3.0) - 1.0);
    vec2 o = vec2(hash(i + g), hash(i + g + 17.3));
    o = 0.5 + 0.42 * sin(t + 6.2831 * o);
    float d = length(g + o - f);
    d2 = min(d2, max(d, d1));
    d1 = min(d1, d);
  }
  return d2 - d1;
}

void main() {
  vec2 c = centered(gl_FragCoord.xy);
  vec2 p = c * 6.0 * uScale;
  float t = uTime * 0.6;
  // the surface above wobbles the light
  p += vec2(fbm(p * 0.25 + t * 0.1), fbm(p * 0.25 - t * 0.1 + 4.0)) * 1.4;
  // the pointer and presses make ripples
  vec2 m = centered(uPointer);
  float dm = length(c - m);
  p += (c - m) / max(dm, 0.001) * sin(dm * 60.0 - uTime * 6.0) * 0.06 * exp(-dm * 6.0) * uPointerActive * uRipple;
  p += normalize(c - centered(uClick.xy) + 1e-4) * clickRing(c, 0.6, 0.05) * 0.5 * uRipple;
  float e1 = web(p, t);
  float e2 = web(p * 1.6 + 3.1, t * 1.3);
  float light = pow(1.0 - smoothstep(0.0, 0.16, e1), 2.0) + 0.6 * pow(1.0 - smoothstep(0.0, 0.12, e2), 2.0);
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec3 water = mix(uDeep, uDeep * 1.8 + uColor * 0.12, uv.y);
  vec3 col = water + uColor * light * uIntensity * (0.55 + 0.45 * uv.y);
  col = 1.0 - exp(-col * 1.4);
  gl_FragColor = vec4(col, 1.0);
}
`;

/**
 * Sunlight on the floor of a pool: a shifting web of bright lines over deep
 * water. The pointer makes ripples and a press drops a stone. Lovely under
 * clear glass. WebGL.
 *
 * @param {string} [color='#bff4ff'] colour of the light
 * @param {string} [deep='#022a4a'] colour of the water
 * @param {number} [scale=1] size of the web
 * @param {number} [intensity=1] 0–2
 * @param {number} [ripple=1] pointer and press ripples, 0–2
 * @param {number} [speed=1]
 * @param {boolean} [paused]
 * @param {number} [resolution=0.75]
 * @param {number} [grain=0]
 */
export const CausticsBackground = forwardRef(function CausticsBackground(
  { color = '#bff4ff', deep = '#022a4a', scale = 1, intensity = 1, ripple = 1, resolution = 0.75, grain = 0, ...rest },
  ref,
) {
  return (
    <ShaderBackground
      ref={ref}
      fragment={FRAGMENT}
      base={deep}
      grain={grain}
      resolution={resolution}
      uniforms={{ uColor: toRgb(color), uDeep: toRgb(deep), uScale: scale, uIntensity: intensity, uRipple: ripple }}
      {...rest}
    />
  );
});
