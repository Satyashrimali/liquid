/**
 * Builds the displacement map that makes glass bend light like a lens.
 *
 * For every pixel we compute its distance to the rounded-rectangle edge.
 * Inside a rim of `thickness` px the backdrop is shifted along the edge
 * normal, strongest right at the edge and easing to zero inward — the
 * profile of a curved glass bevel. The centre stays perfectly clear.
 *
 * Encoding (read by feDisplacementMap): R = horizontal push, B = vertical
 * push, 128 = no movement.
 */

const cache = new Map();

export function edgeMap({ width, height, radius, thickness }) {
  if (typeof document === 'undefined') return '';
  const w = Math.max(1, Math.round(width));
  const h = Math.max(1, Math.round(height));
  const r = Math.max(0, Math.min(radius, w / 2, h / 2));
  const t = Math.max(1, Math.min(thickness, Math.min(w, h) / 2));

  const key = `${w}x${h}r${r.toFixed(1)}t${t.toFixed(1)}`;
  const hit = cache.get(key);
  if (hit) return hit;

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(w, h);
  const px = img.data;

  const hw = w / 2;
  const hh = h / 2;
  const bx = hw - r; // half-size of the straight part
  const by = hh - r;

  for (let y = 0; y < h; y++) {
    const py = y + 0.5 - hh;
    const ay = Math.abs(py);
    const sy = py < 0 ? -1 : 1;
    for (let x = 0; x < w; x++) {
      const pxl = x + 0.5 - hw;
      const ax = Math.abs(pxl);
      const sx = pxl < 0 ? -1 : 1;

      // Signed distance to a rounded rectangle (negative = inside) + outward normal.
      const qx = ax - bx;
      const qy = ay - by;
      let dist;
      let nx = 0;
      let ny = 0;
      if (qx > 0 && qy > 0) {
        const len = Math.hypot(qx, qy);
        dist = len - r;
        nx = (qx / len) * sx;
        ny = (qy / len) * sy;
      } else if (qx > qy) {
        dist = qx - r;
        nx = sx;
      } else {
        dist = qy - r;
        ny = sy;
      }

      const i = (y * w + x) * 4;
      const inside = -dist;
      let amount = 0;
      if (inside >= 0 && inside < t) {
        const k = 1 - inside / t; // 1 at the edge → 0 at the inner rim
        amount = k * k; // smooth bevel profile
      }
      px[i] = 128 + nx * amount * 127;
      px[i + 1] = 128;
      px[i + 2] = 128 + ny * amount * 127;
      px[i + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  const url = canvas.toDataURL('image/png');
  if (cache.size > 64) cache.delete(cache.keys().next().value);
  cache.set(key, url);
  return url;
}
