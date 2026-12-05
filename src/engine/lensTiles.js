/**
 * The lens displacement map, cut into nine pieces: four corners, four edge
 * strips and a flat middle. (Same bevel as `edgeMap`, which paints it as one
 * image the size of the element.)
 *
 * The pieces depend only on the corner radius and rim thickness, never on the
 * element's size. That matters because Chrome re-reads the map image on every
 * frame, for every displacement pass: a full-size map makes the cost grow with
 * the element's area, tiles keep it small and constant.
 *
 * Encoding (read by feDisplacementMap): R = horizontal push, B = vertical
 * push, 128 = no movement.
 */

const cache = new Map();

function paint(w, h, fn) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  // willReadFrequently keeps the canvas in memory: reading it back from the GPU is ~50× slower.
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const img = ctx.createImageData(w, h);
  const px = img.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const [nx, ny, amount] = fn(x + 0.5, y + 0.5);
      const i = (y * w + x) * 4;
      px[i] = 128 + nx * amount * 127;
      px[i + 1] = 128;
      px[i + 2] = 128 + ny * amount * 127;
      px[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL('image/png');
}

/**
 * @param {number} radius    corner radius in px (already clamped to half the element)
 * @param {number} thickness rim width in px (already clamped to half the element)
 * @returns {{ c: number, tl: string, tr: string, bl: string, br: string, top: string, bottom: string, left: string, right: string }}
 *   `c` is the side of a corner tile; the rest are PNG data URLs.
 */
export function lensTiles(radius, thickness) {
  const r = Math.max(0, radius);
  const t = Math.max(1, thickness);
  const key = `${r}|${t}`;
  const hit = cache.get(key);
  if (hit) return hit;

  const c = Math.max(1, Math.ceil(Math.max(r, t)));
  // 1 at the edge → 0 at the inner rim, squared: a smooth bevel profile.
  const amountAt = (inside) => (inside >= 0 && inside < t ? (1 - inside / t) ** 2 : 0);

  // sx, sy: which way is "out" for this corner. px, py: distance in from its two outer edges.
  const corner = (sx, sy) =>
    paint(c, c, (x, y) => {
      const px = sx < 0 ? x : c - x;
      const py = sy < 0 ? y : c - y;
      const qx = r - px;
      const qy = r - py;
      if (qx > 0 && qy > 0) {
        const len = Math.hypot(qx, qy);
        return [(qx / len) * sx, (qy / len) * sy, amountAt(r - len)];
      }
      return qx > qy ? [sx, 0, amountAt(px)] : [0, sy, amountAt(py)];
    });

  const tiles = {
    c,
    tl: corner(-1, -1),
    tr: corner(1, -1),
    bl: corner(-1, 1),
    br: corner(1, 1),
    top: paint(1, c, (_x, y) => [0, -1, amountAt(y)]),
    bottom: paint(1, c, (_x, y) => [0, 1, amountAt(c - y)]),
    left: paint(c, 1, (x) => [-1, 0, amountAt(x)]),
    right: paint(c, 1, (x) => [1, 0, amountAt(c - x)]),
  };

  if (cache.size > 64) cache.delete(cache.keys().next().value);
  cache.set(key, tiles);
  return tiles;
}
