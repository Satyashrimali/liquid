import { forwardRef } from 'react';
import { NOISE, RAMP } from '../../engine/glsl.js';
import { paletteUniforms, toRgb } from '../../hooks/useShader.js';
import { ShaderBackground } from './ShaderBackground';

export const AURORA_PALETTE = ['#34d399', '#22d3ee', '#818cf8', '#c084fc'];

const FRAGMENT =
  NOISE +
  RAMP +
  `
uniform vec3 uBase; uniform float uIntensity; uniform float uHeight; uniform float uStars; uniform float uWave;

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  float aspect = uResolution.x / uResolution.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  float t = uTime * 0.12;
  // night sky
  vec3 col = mix(uBase, uBase * 1.8 + vec3(0.0, 0.015, 0.04), uv.y);
  vec2 sc = floor(gl_FragCoord.xy / (2.0 * uDpr));
  float s = hash(sc);
  col += step(0.9972, s) * (0.55 + 0.45 * sin(uTime * 2.0 + s * 100.0)) * uStars * smoothstep(0.25, 1.0, uv.y) * 0.8;
  // three curtains of light
  vec3 light = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float x = p.x * (1.0 + fi * 0.35) + fi * 1.7;
    float centre = uHeight - fi * 0.07
      + uWave * (0.09 * sin(x * 1.2 + t * 2.0 + fi) + 0.16 * (fbm(vec2(x * 0.55 + t, fi * 3.1)) - 0.5));
    float dy = uv.y - centre;
    // sharp lower hem, long glow upwards
    float body = dy > 0.0 ? exp(-dy / (0.16 + 0.07 * fi)) : exp(-pow(dy / 0.022, 2.0));
    float rays = 0.45 + 0.55 * noise(vec2(x * 30.0 + t * 3.0, fi * 7.0));
    rays *= 0.6 + 0.4 * noise(vec2(x * 6.0 - t * 1.5, fi));
    float shimmer = 0.7 + 0.3 * sin(x * 4.0 - t * 7.0 + fi * 2.0);
    vec3 c = ramp(x * 0.07 + fi * 0.3 + t * 0.25 + max(dy, 0.0) * 1.2);
    light += c * body * rays * shimmer * (1.0 - fi * 0.22);
  }
  col += light * uIntensity;
  col = 1.0 - exp(-col * 1.3);
  gl_FragColor = vec4(col, 1.0);
}
`;

/**
 * Northern lights: curtains of light with a sharp lower hem and rays rising
 * from it, rippling across a starry sky. WebGL; a still frame with Reduce Motion.
 *
 * @param {string[]} [palette] colours the curtains shift through
 * @param {string} [base='#02030a'] night sky
 * @param {number} [intensity=1] 0–2
 * @param {number} [height=0.45] where the curtains hang, 0 bottom … 1 top
 * @param {number} [wave=1] how much the curtains ripple, 0–2
 * @param {boolean} [stars=true]
 * @param {number} [speed=1]
 * @param {boolean} [paused]
 * @param {number} [resolution=0.75]
 * @param {number} [grain=0.04]
 */
export const AuroraBackground = forwardRef(function AuroraBackground(
  { palette = AURORA_PALETTE, base = '#02030a', intensity = 1, height = 0.45, wave = 1, stars = true, resolution = 0.75, grain = 0.04, ...rest },
  ref,
) {
  return (
    <ShaderBackground
      ref={ref}
      fragment={FRAGMENT}
      base={base}
      grain={grain}
      resolution={resolution}
      uniforms={{ ...paletteUniforms(palette), uBase: toRgb(base), uIntensity: intensity, uHeight: height, uWave: wave, uStars: stars ? 1 : 0 }}
      {...rest}
    />
  );
});
