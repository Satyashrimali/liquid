import { lensTiles } from './lensTiles.js';

/**
 * Shared SVG lens filters, used through `backdrop-filter: url(#id)`.
 *
 * Every glass element with the same size and glass settings points at ONE
 * `<filter>`: 200 equal buttons need one filter, not 200. Filters are built
 * with plain DOM calls (no React nodes), counted by use, and removed shortly
 * after the last element lets go.
 *
 * Filter graph:
 *  1. feFlood + feImage ×8 + feMerge – the lens map, from small tiles (see lensTiles.js)
 *  2. feTurbulence       – optional "liquidity": noise mixed into the map, slowly flowing (see flowStep)
 *  3. feDisplacementMap  – bends the backdrop; run once per colour channel with slightly
 *                          different strengths for chromatic aberration (rainbow rims)
 */

const SVG_NS = 'http://www.w3.org/2000/svg';
const REMOVE_AFTER_MS = 1500;

/** root node (document or shadow root) → Map(id → entry) */
const roots = new WeakMap();
/** every live entry that has a flowing (liquidity) animation */
const flowing = new Set();

let motionQuery = null;
function reducedMotion() {
  if (!motionQuery && typeof matchMedia === 'function') {
    motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
    motionQuery.addEventListener?.('change', () => flowing.forEach((entry) => syncFlow(entry)));
  }
  return motionQuery?.matches ?? false;
}

let observer = null;
/** element → entry, for elements whose filter flows */
const watched = new WeakMap();
function visibility() {
  if (!observer && typeof IntersectionObserver === 'function') {
    observer = new IntersectionObserver((records) => {
      for (const rec of records) {
        const entry = watched.get(rec.target);
        if (!entry) continue;
        if (rec.isIntersecting) entry.visible.add(rec.target);
        else entry.visible.delete(rec.target);
        syncFlow(entry);
      }
    });
  }
  return observer;
}

/**
 * The liquid flow: one shared timer for every flowing filter, at FLOW_FPS. The noise is
 * redrawn by the browser for each element on every step, so stepping at the screen's
 * 60 fps would cost three times as much for a movement this slow.
 * Runs only while some element using a flowing filter is on screen, the tab is visible
 * and Reduce Motion is off.
 */
const FLOW_FPS = 20;
const FLOW_PERIOD_MS = 12000;
let flowTimer = 0;

function flowStep() {
  if (document.hidden) return;
  const phase = 0.5 - 0.5 * Math.cos((performance.now() / FLOW_PERIOD_MS) * 2 * Math.PI); // 0 → 1 → 0
  for (const entry of flowing) {
    if (!entry.running) continue;
    const [a, b] = entry.freq;
    entry.noise.setAttribute('baseFrequency', (a + (b - a) * phase).toFixed(5));
  }
}

function syncFlow(entry) {
  if (entry) entry.running = entry.visible.size > 0 && !reducedMotion();
  let any = false;
  for (const e of flowing) any ||= e.running;
  if (any && !flowTimer) flowTimer = setInterval(flowStep, 1000 / FLOW_FPS);
  else if (!any && flowTimer) {
    clearInterval(flowTimer);
    flowTimer = 0;
  }
}

function node(name, attrs, parent) {
  const el = document.createElementNS(SVG_NS, name);
  for (const key in attrs) el.setAttribute(key, attrs[key]);
  parent?.appendChild(el);
  return el;
}

/**
 * Normalise what a lens needs into a spec and a stable id. Equal specs give equal ids.
 *
 * @param {{ width: number, height: number, radius: number, thickness: number, refraction: number, chromatic: number, liquidity: number }} o
 */
export function lensSpec({ width, height, radius, thickness, refraction, chromatic, liquidity }) {
  const w = Math.max(1, Math.round(width));
  const h = Math.max(1, Math.round(height));
  const half = Math.min(w, h) / 2;
  const r = Math.round(Math.max(0, Math.min(radius, half)) * 2) / 2;
  const t = Math.round(Math.max(1, Math.min(thickness, half)) * 2) / 2;
  // Bending is proportional to the rim's thickness, like real glass: at
  // refraction 100 the edge pixel shows content 1.5× thickness further in.
  const maxShift = +(thickness * (refraction / 100) * 1.5).toFixed(2);
  const spread = +(chromatic * maxShift * 0.6).toFixed(2);
  const liquid = liquidity > 0.001 ? +liquidity.toFixed(3) : 0;
  const id = `lg-${w}x${h}r${r}t${t}s${maxShift}c${spread > 0.5 ? spread : 0}l${liquid}`.replace(/\./g, '_');
  return { id, w, h, r, t, maxShift, spread, liquid };
}

function build(spec) {
  const { id, w, h, r, t, maxShift, spread, liquid } = spec;
  const tiles = lensTiles(r, t);
  const c = tiles.c;

  const svg = node('svg', { 'aria-hidden': 'true', focusable: 'false', width: 0, height: 0 });
  svg.style.cssText = 'position:absolute;width:0;height:0;pointer-events:none';
  const filter = node(
    'filter',
    { id, x: 0, y: 0, width: w, height: h, filterUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' },
    svg,
  );

  // 1. The map: neutral grey, then the eight rim tiles on top.
  node('feFlood', { 'flood-color': 'rgb(128,128,128)', result: 'flat' }, filter);
  const parts = [];
  const tile = (href, x, y, tw, th) => {
    if (tw <= 0 || th <= 0) return;
    const result = `p${parts.length}`;
    node('feImage', { href, x, y, width: tw, height: th, preserveAspectRatio: 'none', result }, filter);
    parts.push(result);
  };
  // Edges first, 1px longer at each end and tucked under the corners, so no hairline can open between pieces.
  tile(tiles.top, c - 1, 0, w - 2 * c + 2, c);
  tile(tiles.bottom, c - 1, h - c, w - 2 * c + 2, c);
  tile(tiles.left, 0, c - 1, c, h - 2 * c + 2);
  tile(tiles.right, w - c, c - 1, c, h - 2 * c + 2);
  tile(tiles.tl, 0, 0, c, c);
  tile(tiles.tr, w - c, 0, c, c);
  tile(tiles.bl, 0, h - c, c, c);
  tile(tiles.br, w - c, h - c, c, c);
  const merge = node('feMerge', { result: liquid ? 'still' : 'map' }, filter);
  node('feMergeNode', { in: 'flat' }, merge);
  for (const p of parts) node('feMergeNode', { in: p }, merge);

  // 2. Liquidity: flowing noise mixed into the map (moved by flowStep).
  let flow = null;
  if (liquid) {
    const freqA = 0.004 + liquid * 0.008;
    const freqB = 0.006 + liquid * 0.012;
    flow = { freq: [freqA, freqB] };
    flow.noise = node('feTurbulence', { type: 'fractalNoise', baseFrequency: freqA.toFixed(5), numOctaves: 2, seed: 4, result: 'noise' }, filter);
    node(
      'feComposite',
      { in: 'still', in2: 'noise', operator: 'arithmetic', k1: 0, k2: 1, k3: (liquid * 0.5).toFixed(3), k4: (-liquid * 0.25).toFixed(3), result: 'map' },
      filter,
    );
  }

  // 3. Bend the backdrop. Negative scale = sample inward along the normal → magnifying bevel.
  const scale = -2 * maxShift;
  const displace = (s, result) =>
    node('feDisplacementMap', { in: 'SourceGraphic', in2: 'map', scale: s, xChannelSelector: 'R', yChannelSelector: 'B', result }, filter);
  if (spread > 0.5) {
    const channel = (s, values, result) => {
      displace(s, `d${result}`);
      node('feColorMatrix', { in: `d${result}`, type: 'matrix', values, result }, filter);
    };
    channel(scale, '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0', 'r');
    channel(scale - spread, '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0', 'g');
    channel(scale - spread * 2, '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0', 'b');
    node('feBlend', { in: 'r', in2: 'g', mode: 'screen', result: 'rg' }, filter);
    node('feBlend', { in: 'rg', in2: 'b', mode: 'screen' }, filter);
  } else {
    displace(scale, 'out');
  }
  return { svg, ...flow };
}

/**
 * Make sure the filter for `spec` exists in the same tree as `el`, and count this use.
 *
 * @param {Element} el  the glass element that will reference the filter
 * @param {ReturnType<typeof lensSpec>} spec
 * @returns {() => void} call when the element no longer uses the filter
 */
export function acquireLens(el, spec) {
  const rootNode = el.getRootNode?.() ?? document;
  const host = rootNode === document || !rootNode.appendChild ? document.body : rootNode;
  let entries = roots.get(host);
  if (!entries) roots.set(host, (entries = new Map()));

  let entry = entries.get(spec.id);
  if (!entry) {
    entry = { ...build(spec), uses: 0, timer: 0, visible: new Set(), running: false, flows: spec.liquid > 0 };
    host.appendChild(entry.svg);
    entries.set(spec.id, entry);
    if (entry.flows) flowing.add(entry); // still until an element using it is seen on screen
  }
  clearTimeout(entry.timer);
  entry.uses++;
  if (entry.flows) {
    watched.set(el, entry);
    visibility()?.observe(el);
    if (!observer) {
      entry.visible.add(el); // no IntersectionObserver: always run
      syncFlow(entry);
    }
  }

  return () => {
    if (entry.flows) {
      observer?.unobserve(el);
      watched.delete(el);
      entry.visible.delete(el);
      syncFlow(entry);
    }
    if (--entry.uses > 0) return;
    // Not straight away: during a resize the same sizes come back again and again.
    entry.timer = setTimeout(() => {
      if (entry.uses > 0) return;
      entry.svg.remove();
      entries.delete(spec.id);
      flowing.delete(entry);
      syncFlow();
    }, REMOVE_AFTER_MS);
  };
}
