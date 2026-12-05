/* GLSL helpers shared by the shader backgrounds. Plain strings, concatenated into each fragment shader. */

/** Hash, value noise, fractal noise, rotation. */
export const NOISE = `
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0; float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = m * p; a *= 0.5; }
  return v;
}
mat2 rot(float a) { float c = cos(a); float s = sin(a); return mat2(c, -s, s, c); }
`;

/** A cyclic colour ramp through the palette (uColors / uCount from paletteUniforms). */
export const RAMP = `
uniform vec3 uColors[6];
uniform float uCount;
vec3 ramp(float t) {
  t = fract(t) * uCount;
  vec3 c = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    if (fi >= uCount) break;
    float d = abs(t - fi);
    d = min(d, uCount - d);
    c += uColors[i] * max(0.0, 1.0 - d);
  }
  return c;
}
`;

/** Centred coordinates: the short side spans -0.5…0.5, y up. */
export const UV = `
vec2 centered(vec2 frag) { return (frag - 0.5 * uResolution) / min(uResolution.x, uResolution.y); }
`;

/** Shockwave from the last press: returns the ring strength at p (centred units). */
export const CLICK = `
float clickRing(vec2 p, float speed, float width) {
  vec2 c = centered(uClick.xy);
  float r = uClick.z * speed;
  float d = length(p - c);
  return exp(-pow((d - r) / width, 2.0)) * exp(-uClick.z * 1.6);
}
`;
