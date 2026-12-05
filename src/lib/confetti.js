/*
 * Confetti on a full-window canvas that exists only while pieces are flying.
 * confetti(options) fires one burst; confetti.cannons() and confetti.fireworks()
 * are ready-made shows. Respects Reduce Motion (a tiny, short burst instead).
 */

export const CONFETTI_PALETTE = ['#30d158', '#0a84ff', '#ffd60a', '#ff375f', '#bf5af2', '#64d2ff'];

let canvas = null;
let ctx = null;
let pieces = [];
let frame = 0;
let last = 0;

const reduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function ensureCanvas() {
  if (canvas) return;
  canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, { position: 'fixed', inset: '0', width: '100vw', height: '100vh', pointerEvents: 'none', zIndex: '2147483000' });
  document.body.appendChild(canvas);
  ctx = canvas.getContext('2d');
  resize();
  window.addEventListener('resize', resize);
}

function resize() {
  if (!canvas) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function teardown() {
  cancelAnimationFrame(frame);
  frame = 0;
  window.removeEventListener('resize', resize);
  canvas?.remove();
  canvas = null;
  ctx = null;
}

function star(c, r) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.45 : r;
    c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  c.closePath();
  c.fill();
}

function draw(p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  // flip: scaling one axis by the cosine of the spin makes paper turn over
  ctx.scale(1, Math.cos(p.flip));
  ctx.globalAlpha = Math.max(0, Math.min(1, p.life / 0.4));
  ctx.fillStyle = p.color;
  const s = p.size;
  if (p.shape === 'circle') {
    ctx.beginPath();
    ctx.arc(0, 0, s / 2, 0, Math.PI * 2);
    ctx.fill();
  } else if (p.shape === 'strip') ctx.fillRect(-s * 0.18, -s, s * 0.36, s * 2);
  else if (p.shape === 'star') star(ctx, s * 0.7);
  else ctx.fillRect(-s / 2, -s / 3, s, s * 0.66);
  ctx.restore();
}

function loop(now) {
  const dt = last ? Math.min(0.033, (now - last) / 1000) : 0.016;
  last = now;
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  pieces = pieces.filter((p) => p.life > 0 && p.y < window.innerHeight + 40);
  for (const p of pieces) {
    p.vx *= Math.pow(p.drag, dt * 60);
    p.vy = p.vy * Math.pow(p.drag, dt * 60) + p.gravity * 900 * dt;
    p.x += (p.vx + Math.sin(p.flip * 0.5) * p.wobble) * dt;
    p.y += p.vy * dt;
    p.rot += p.spin * dt;
    p.flip += p.flipSpeed * dt;
    p.life -= dt / p.ttl;
    draw(p);
  }
  if (pieces.length) frame = requestAnimationFrame(loop);
  else teardown();
}

/**
 * Fire one burst of confetti.
 *
 * @param {{
 *   origin?: { x: number, y: number },  // 0…1 of the window (default the middle, a bit low)
 *   element?: Element,                  // or burst from the centre of an element
 *   count?: number,                     // pieces (default 120)
 *   angle?: number,                     // direction in degrees, 90 = up (default)
 *   spread?: number,                    // degrees (default 70)
 *   velocity?: number,                  // initial speed (default 45)
 *   gravity?: number,                   // default 1
 *   drag?: number,                      // 0…1 air resistance per frame (default 0.94)
 *   duration?: number,                  // seconds a piece lives (default 3)
 *   scalar?: number,                    // size multiplier (default 1)
 *   palette?: string[],
 *   shapes?: ('square'|'circle'|'strip'|'star')[],
 * }} [options]
 */
export function confetti(options = {}) {
  if (typeof window === 'undefined') return;
  const {
    origin,
    element,
    count = 120,
    angle = 90,
    spread = 70,
    velocity = 45,
    gravity = 1,
    drag = 0.94,
    duration = 3,
    scalar = 1,
    palette = CONFETTI_PALETTE,
    shapes = ['square', 'strip', 'circle'],
  } = options;
  const reduce = reduced();
  let x = window.innerWidth * (origin?.x ?? 0.5);
  let y = window.innerHeight * (origin?.y ?? 0.6);
  if (element) {
    const r = element.getBoundingClientRect();
    x = r.left + r.width / 2;
    y = r.top + r.height / 2;
  }
  ensureCanvas();
  const n = reduce ? Math.min(14, count) : count;
  for (let i = 0; i < n; i++) {
    const a = ((angle + (Math.random() - 0.5) * spread) * Math.PI) / 180;
    const v = velocity * (0.55 + Math.random() * 0.6) * 18 * (reduce ? 0.4 : 1);
    pieces.push({
      x,
      y,
      vx: Math.cos(a) * v,
      vy: -Math.sin(a) * v,
      gravity,
      drag,
      size: (6 + Math.random() * 6) * scalar,
      color: palette[Math.floor(Math.random() * palette.length)],
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      rot: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 12,
      flip: Math.random() * Math.PI * 2,
      flipSpeed: 4 + Math.random() * 8,
      wobble: 20 + Math.random() * 30,
      life: 1,
      ttl: (reduce ? 0.8 : duration) * (0.7 + Math.random() * 0.5),
    });
  }
  if (!frame) {
    last = 0;
    frame = requestAnimationFrame(loop);
  }
}

/** Two cannons firing in from the bottom corners. */
confetti.cannons = (options = {}) => {
  confetti({ count: 80, angle: 60, spread: 50, velocity: 55, origin: { x: 0, y: 1 }, ...options });
  confetti({ count: 80, angle: 120, spread: 50, velocity: 55, origin: { x: 1, y: 1 }, ...options });
};

/** Bursts of stars popping across the top of the window for `seconds`. */
confetti.fireworks = (seconds = 2.5, options = {}) => {
  const end = performance.now() + seconds * 1000;
  const pop = () => {
    confetti({ count: 50, spread: 360, velocity: 28, gravity: 0.6, drag: 0.92, duration: 1.6, shapes: ['star', 'circle'], origin: { x: 0.15 + Math.random() * 0.7, y: 0.15 + Math.random() * 0.35 }, ...options });
    if (performance.now() < end && !reduced()) setTimeout(pop, 280 + Math.random() * 260);
  };
  pop();
};

/** Clear everything that is still flying. */
confetti.reset = () => {
  pieces = [];
  if (canvas) teardown();
};
