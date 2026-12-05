import { forwardRef } from 'react';
import { RAMP } from '../../engine/glsl.js';
import { paletteUniforms, toRgb } from '../../hooks/useShader.js';
import { ShaderBackground } from './ShaderBackground';

export const DOT_FIELD_PALETTE = ['#60a5fa', '#a78bfa', '#f472b6'];

const FRAGMENT =
  RAMP +
  `
uniform vec3 uBase; uniform float uSpacing; uniform float uDot; uniform float uLens; uniform float uStrength; uniform float uRipple; uniform float uDim;

void main() {
  vec2 px = gl_FragCoord.xy / uDpr;
  vec2 mp = uPointer / uDpr;
  vec2 d = px - mp;
  float k = uStrength * uPointerActive * exp(-dot(d, d) / (uLens * uLens));
  // a lens under the pointer: sample the grid closer to the centre, so it bulges
  vec2 q = mp + d * (1.0 - k * 0.55);
  // a press sends a shockwave through the dots
  vec2 dc = px - uClick.xy / uDpr;
  float dcl = length(dc);
  float wave = exp(-pow((dcl - uClick.z * 560.0) / 46.0, 2.0)) * exp(-uClick.z * 1.7) * uRipple;
  q -= dc / max(dcl, 0.001) * wave * 16.0;
  vec2 f = fract(q / uSpacing) - 0.5;
  float rad = uDot * (1.0 + k * 1.8 + wave * 1.4) / uSpacing;
  float aa = 1.0 / uSpacing;
  float dotMask = 1.0 - smoothstep(rad - aa, rad + aa, length(f));
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec3 c = ramp(uv.x * 0.45 + uv.y * 0.3 + uTime * 0.03);
  float bright = uDim + k * 1.5 + wave * 1.6;
  vec3 col = uBase + c * dotMask * bright + c * k * 0.07;
  gl_FragColor = vec4(col, 1.0);
}
`;

/**
 * A field of dots with a lens under the pointer: the dots there swell, bulge
 * outwards and light up, like looking through glass. A press sends a
 * shockwave across the field. WebGL.
 *
 * @param {string[]} [palette] gradient across the field
 * @param {string} [base='#040409']
 * @param {number} [spacing=22] px between dots
 * @param {number} [dotSize=1.4] px dot radius
 * @param {number} [lensSize=150] px radius of the lens
 * @param {number} [strength=1] how strongly the lens bulges, 0–2
 * @param {number} [brightness=0.32] brightness of dots outside the lens, 0–1
 * @param {boolean} [ripple=true] shockwave on press
 * @param {number} [speed=1] colour drift
 * @param {boolean} [paused]
 * @param {number} [grain=0]
 */
export const DotFieldBackground = forwardRef(function DotFieldBackground(
  { palette = DOT_FIELD_PALETTE, base = '#040409', spacing = 22, dotSize = 1.4, lensSize = 150, strength = 1, brightness = 0.32, ripple = true, grain = 0, ...rest },
  ref,
) {
  return (
    <ShaderBackground
      ref={ref}
      fragment={FRAGMENT}
      base={base}
      grain={grain}
      resolution={1}
      pointerEase={0.14}
      uniforms={{
        ...paletteUniforms(palette),
        uBase: toRgb(base),
        uSpacing: Math.max(6, spacing),
        uDot: dotSize,
        uLens: Math.max(20, lensSize),
        uStrength: strength,
        uRipple: ripple ? 1 : 0,
        uDim: brightness,
      }}
      {...rest}
    />
  );
});
