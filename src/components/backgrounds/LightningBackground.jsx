import { forwardRef } from 'react';
import { NOISE } from '../../engine/glsl.js';
import { toRgb } from '../../hooks/useShader.js';
import { ShaderBackground } from './ShaderBackground';

const FRAGMENT =
  NOISE +
  `
uniform vec3 uColor; uniform vec3 uBase; uniform float uInterval; uniform float uIntensity; uniform float uBranches; uniform float uClouds;

// glow of one jagged stroke running from (x0, yTop) down to yEnd, drifting sideways by slope
float stroke(vec2 p, float x0, float yTop, float yEnd, float slope, float seed, float amp) {
  if (p.y > yTop || p.y < yEnd) return 0.0;
  float k = yTop - p.y;
  float x = x0 + slope * k + (fbm(vec2(p.y * 5.0, seed)) - 0.5) * amp + (noise(vec2(p.y * 38.0, seed * 3.1)) - 0.5) * amp * 0.22;
  float d = abs(p.x - x);
  float taper = smoothstep(yEnd, yEnd + 0.08, p.y);
  return 0.0018 / (d + 0.0018) * taper;
}

float strike(vec2 p, float x0, float yEnd, float seed, float aspect) {
  float b = stroke(p, x0, 1.05, yEnd, 0.0, seed, 0.22);
  // branches split off part-way down
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    if (fi >= uBranches) break;
    float h = hash(vec2(seed, fi + 2.0));
    float yTop = mix(1.0, yEnd + 0.15, 0.2 + 0.5 * h);
    float xTop = x0 + (fbm(vec2(yTop * 5.0, seed)) - 0.5) * 0.22;
    float dir = h > 0.5 ? 1.0 : -1.0;
    b += 0.55 * stroke(p, xTop, yTop, yTop - (0.15 + 0.2 * h), dir * (0.4 + 0.5 * h), seed + fi * 9.0, 0.12);
  }
  return b;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  float aspect = uResolution.x / uResolution.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  // a strike every few seconds, somewhere new each time
  float idx = floor(uTime / uInterval);
  float lt = mod(uTime, uInterval);
  float seed = hash(vec2(idx, 1.7)) * 100.0;
  float x0 = (0.15 + 0.7 * hash(vec2(idx, 4.2))) * aspect;
  float flicker = 0.55 + 0.45 * step(0.5, fract(lt * 14.0));
  float env = exp(-lt * 4.5) * flicker;
  float light = strike(p, x0, 0.1 + 0.3 * hash(vec2(idx, 8.8)), seed, aspect) * env;
  // a press calls one down where you pressed
  float cenv = exp(-uClick.z * 4.0) * (0.55 + 0.45 * step(0.5, fract(uClick.z * 14.0)));
  vec2 cp = vec2(uClick.x / uResolution.x * aspect, uClick.y / uResolution.y);
  light += strike(p, cp.x, cp.y, 37.0 + floor(uClick.x * 0.37 + uClick.y * 0.11), aspect) * cenv;
  float flash = env * 0.6 + cenv * 0.6;
  // clouds, lit from inside by each flash
  float cl = fbm(p * vec2(2.5, 4.0) + vec2(uTime * 0.03, 0.0)) * smoothstep(0.35, 1.0, uv.y) * uClouds;
  vec3 col = uBase + vec3(0.02, 0.025, 0.05) * uv.y + uColor * cl * (0.2 + flash * 0.9);
  col += uColor * light * uIntensity;
  col += uColor * flash * 0.07 * uv.y;
  col = 1.0 - exp(-col * 1.4);
  gl_FragColor = vec4(col, 1.0);
}
`;

/**
 * A storm: branching lightning strikes somewhere new every few seconds,
 * flickering and lighting the clouds from inside. Press anywhere to call a
 * bolt down there. WebGL.
 *
 * @param {string} [color='#c9d8ff']
 * @param {string} [base='#03040a']
 * @param {number} [interval=3.2] seconds between strikes
 * @param {number} [intensity=1] 0–2
 * @param {number} [branches=2] forks per bolt, 0–3
 * @param {number} [clouds=1] 0 hides the clouds
 * @param {number} [speed=1]
 * @param {boolean} [paused]
 * @param {number} [resolution=0.8]
 * @param {number} [grain=0.04]
 */
export const LightningBackground = forwardRef(function LightningBackground(
  { color = '#c9d8ff', base = '#03040a', interval = 3.2, intensity = 1, branches = 2, clouds = 1, resolution = 0.8, grain = 0.04, ...rest },
  ref,
) {
  return (
    <ShaderBackground
      ref={ref}
      fragment={FRAGMENT}
      base={base}
      grain={grain}
      resolution={resolution}
      uniforms={{ uColor: toRgb(color), uBase: toRgb(base), uInterval: Math.max(0.5, interval), uIntensity: intensity, uBranches: branches, uClouds: clouds }}
      {...rest}
    />
  );
});
