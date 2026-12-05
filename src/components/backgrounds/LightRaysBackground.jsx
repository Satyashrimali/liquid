import { forwardRef } from 'react';
import { NOISE, UV } from '../../engine/glsl.js';
import { toRgb } from '../../hooks/useShader.js';
import { ShaderBackground } from './ShaderBackground';

const ORIGINS = {
  top: [0.5, 1.08],
  'top-left': [-0.05, 1.08],
  'top-right': [1.05, 1.08],
  left: [-0.08, 0.6],
  right: [1.08, 0.6],
  bottom: [0.5, -0.08],
};

const FRAGMENT =
  NOISE +
  UV +
  `
uniform vec3 uColor; uniform vec3 uBase; uniform vec2 uOrigin;
uniform float uSpread; uniform float uDensity; uniform float uIntensity; uniform float uLength; uniform float uFollow; uniform float uDust;

void main() {
  vec2 res = uResolution;
  vec2 frag = gl_FragCoord.xy;
  vec2 o = uOrigin * res;
  vec2 dir = frag - o;
  float dist = length(dir) / max(res.x, res.y);
  float a = atan(dir.x, -dir.y);
  // the beam points at the centre, or leans towards the pointer
  vec2 aimV = mix(0.5 * res - o, uPointer - o, uFollow * uPointerActive * 0.85);
  float aim = atan(aimV.x, -aimV.y);
  float da = atan(sin(a - aim), cos(a - aim));
  float cone = exp(-pow(da / (uSpread * 1.3 + 0.04), 2.0));
  float t = uTime * 0.25;
  float rays = noise(vec2(a * uDensity * 7.0, t)) * 0.6 + noise(vec2(a * uDensity * 17.0 + 3.0, -t * 1.4)) * 0.4;
  rays = pow(rays, 2.2) * 2.0 + 0.12;
  float fall = exp(-dist * (2.4 / uLength));
  float source = exp(-dist * 10.0) * 0.9;
  float I = (cone * rays * fall + source * (0.4 + cone)) * uIntensity;
  // dust drifting through the light
  vec2 cell = floor(frag / (4.0 * uDpr) + vec2(0.0, -uTime * 3.0));
  float h = hash(cell);
  float dust = step(0.994, h) * (0.5 + 0.5 * sin(uTime * (2.0 + h * 6.0) + h * 40.0)) * cone * fall * uDust;
  vec3 col = uBase + uColor * (I + dust * 2.2);
  col = 1.0 - exp(-col * 1.25);
  gl_FragColor = vec4(col, 1.0);
}
`;

/**
 * Volumetric light: shafts of light pouring from an edge or corner, flickering
 * softly with dust drifting through them. The beam can lean towards the
 * pointer like a searchlight. WebGL.
 *
 * @param {string} [color='#cfe6ff'] colour of the light
 * @param {string} [base='#020308']
 * @param {'top'|'top-left'|'top-right'|'left'|'right'|'bottom'} [origin='top'] where the light comes from
 * @param {number} [spread=0.35] width of the beam, 0–1
 * @param {number} [density=1] how many separate shafts
 * @param {number} [intensity=1] 0–2
 * @param {number} [length=1] how far the light reaches, 0.3–3
 * @param {number} [follow=0.6] how far the beam leans towards the pointer, 0–1
 * @param {boolean} [dust=true] specks floating in the light
 * @param {number} [speed=1]
 * @param {boolean} [paused]
 * @param {number} [resolution=0.75]
 * @param {number} [grain=0.05]
 */
export const LightRaysBackground = forwardRef(function LightRaysBackground(
  { color = '#cfe6ff', base = '#020308', origin = 'top', spread = 0.35, density = 1, intensity = 1, length = 1, follow = 0.6, dust = true, resolution = 0.75, grain = 0.05, ...rest },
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
        uColor: toRgb(color),
        uBase: toRgb(base),
        uOrigin: ORIGINS[origin] ?? ORIGINS.top,
        uSpread: spread,
        uDensity: density,
        uIntensity: intensity,
        uLength: length,
        uFollow: follow,
        uDust: dust ? 1 : 0,
      }}
      {...rest}
    />
  );
});
