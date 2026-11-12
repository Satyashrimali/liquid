/* Geometry for <Sparkline>. All coordinates are in a width × height viewBox. */

/** Map values to points. `min`/`max` default to the data range. */
export function toPoints(data, width, height, { min, max, pad = 0 } = {}) {
  const lo = min ?? Math.min(...data);
  const hi = max ?? Math.max(...data);
  const span = hi - lo || 1;
  const step = data.length > 1 ? width / (data.length - 1) : 0;
  return data.map((v, i) => [data.length > 1 ? i * step : width / 2, pad + (1 - (v - lo) / span) * (height - pad * 2)]);
}

/** Straight or smooth (Catmull-Rom → cubic Bézier) path through the points. */
export function linePath(points, smooth = true) {
  if (points.length === 0) return '';
  if (points.length === 1 || !smooth) return points.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ');
  let d = `M${points[0][0]},${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
  }
  return d;
}

/** Close a line path down to the baseline for an area fill. */
export function areaPath(points, height, smooth = true) {
  if (points.length === 0) return '';
  const first = points[0];
  const last = points[points.length - 1];
  return `${linePath(points, smooth)} L${last[0]},${height} L${first[0]},${height} Z`;
}
