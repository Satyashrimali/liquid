import { useEffect, useRef } from 'react';

const VERTEX = 'attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }';

/** Uniforms every shader gets, prepended to the fragment source. */
const HEADER = `precision highp float;
uniform vec2 uResolution;   // px (drawing buffer)
uniform float uTime;        // seconds, scaled by speed
uniform vec2 uPointer;      // px, origin bottom-left, eased
uniform float uPointerActive; // 0..1, eased
uniform vec3 uClick;        // x, y (px), seconds since the last press (large when none)
uniform float uDpr;
`;

/** '#rgb', '#rrggbb' or 'rgb(r, g, b)' → [r, g, b] in 0..1. */
export function toRgb(color) {
  if (Array.isArray(color)) return color;
  const c = String(color ?? '').trim();
  if (/^#([0-9a-f]{3}){1,2}([0-9a-f]{2})?$/i.test(c)) {
    const hex = c.length === 4 ? c.replace(/[0-9a-f]/gi, '$&$&').slice(1) : c.slice(1, 7);
    return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  }
  const m = c.match(/\d+(\.\d+)?/g);
  return m && m.length >= 3 ? m.slice(0, 3).map((v) => Number(v) / 255) : [1, 1, 1];
}

/** A palette as the uniforms the shared ramp() GLSL helper reads: up to 6 colours. */
export function paletteUniforms(palette) {
  const list = (palette?.length ? palette : ['#ffffff']).slice(0, 6).map(toRgb);
  const flat = new Float32Array(18);
  list.forEach((c, i) => flat.set(c, i * 3));
  return { uColors: { vec3Array: flat }, uCount: list.length };
}

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.error('[glassform] shader error:', gl.getShaderInfoLog(s));
    gl.deleteShader(s);
    return null;
  }
  return s;
}

/**
 * Runs a full-screen fragment shader on a canvas that fills its parent.
 *
 * - `fragment` is GLSL ES 1.0 (gl_FragColor). It gets uResolution, uTime,
 *   uPointer, uPointerActive, uClick and uDpr; add your own with `uniforms`.
 * - `uniforms` is read every frame, so changing a value never recompiles:
 *   numbers → float, [a, b] / [a, b, c] / [a, b, c, d] → vec2/3/4,
 *   { vec3Array: Float32Array } → vec3[] (see paletteUniforms).
 * - Stops while off screen or in a hidden tab; with `still` it draws one frame
 *   (and redraws when the uniforms change).
 * - The pointer is tracked on the window, so the canvas can sit under content.
 * - `resolution` scales the drawing buffer (0.5 = half the pixels) for heavy shaders.
 *
 * @returns {import('react').RefObject<HTMLCanvasElement>}
 */
export function useShader({ fragment, uniforms = {}, speed = 1, still = false, resolution = 1, maxDpr = 1.5, pointerEase = 0.08, time = 0 }) {
  const canvasRef = useRef(null);
  const live = useRef({});
  live.current = { uniforms, speed, pointerEase };
  const repaint = useRef(null);

  useEffect(() => {
    if (still) repaint.current?.();
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: true, alpha: true, preserveDrawingBuffer: false }) || canvas.getContext('experimental-webgl');
    if (!gl) return undefined;

    // #extension lines must come before anything else in the shader.
    const extensions = fragment.match(/^#extension.*$/gm) ?? [];
    if (extensions.some((e) => e.includes('OES_standard_derivatives'))) gl.getExtension('OES_standard_derivatives');
    const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
    const fs = compile(gl, gl.FRAGMENT_SHADER, extensions.join('\n') + '\n' + HEADER + fragment.replace(/^#extension.*$/gm, ''));
    if (!vs || !fs) return undefined;
    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('[glassform] shader link error:', gl.getProgramInfoLog(program));
      return undefined;
    }
    gl.useProgram(program);

    // One triangle that covers the screen.
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const locs = new Map();
    const uloc = (name) => {
      if (!locs.has(name)) locs.set(name, gl.getUniformLocation(program, name));
      return locs.get(name);
    };
    const setUniform = (name, v) => {
      const l = uloc(name);
      if (l == null) return;
      if (typeof v === 'number') gl.uniform1f(l, v);
      else if (typeof v === 'boolean') gl.uniform1f(l, v ? 1 : 0);
      else if (v?.vec3Array) gl.uniform3fv(l, v.vec3Array);
      else if (Array.isArray(v) || v instanceof Float32Array) {
        if (v.length === 2) gl.uniform2fv(l, v);
        else if (v.length === 3) gl.uniform3fv(l, v);
        else if (v.length === 4) gl.uniform4fv(l, v);
      }
    };

    let dpr = 1;
    let w = 0;
    let h = 0;
    let frame = 0;
    let last = 0;
    let t = time;
    let visible = true;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, a: 0, ta: 0, inited: false };
    const click = { x: -1e4, y: -1e4, t: 1e4 };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      dpr = Math.min(maxDpr, window.devicePixelRatio || 1) * resolution;
      w = Math.max(1, Math.round(r.width * dpr));
      h = Math.max(1, Math.round(r.height * dpr));
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      if (!pointer.inited) {
        pointer.x = pointer.tx = w / 2;
        pointer.y = pointer.ty = h / 2;
        pointer.inited = true;
      }
      if (still || !frame) paint(0);
    };

    const paint = (dt) => {
      if (!w) return;
      const { uniforms: u, pointerEase: ease } = live.current;
      const k = dt ? 1 - Math.pow(1 - ease, dt * 60) : 1;
      pointer.x += (pointer.tx - pointer.x) * k;
      pointer.y += (pointer.ty - pointer.y) * k;
      pointer.a += (pointer.ta - pointer.a) * k;
      click.t += dt;
      setUniform('uResolution', [w, h]);
      setUniform('uTime', t);
      setUniform('uPointer', [pointer.x, pointer.y]);
      setUniform('uPointerActive', pointer.a);
      setUniform('uClick', [click.x, click.y, click.t]);
      setUniform('uDpr', dpr);
      for (const name in u) setUniform(name, u[name]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      t += dt * (live.current.speed ?? 1);
      paint(dt);
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (still || frame || !visible || document.hidden) return;
      last = 0;
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const local = (e) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      return { x: x * dpr, y: (r.height - y) * dpr, inside: x >= 0 && y >= 0 && x <= r.width && y <= r.height };
    };
    const onMove = (e) => {
      const p = local(e);
      pointer.ta = p.inside ? 1 : 0;
      if (p.inside) {
        pointer.tx = p.x;
        pointer.ty = p.y;
      }
      if (still) paint(0);
    };
    const onDown = (e) => {
      const p = local(e);
      if (!p.inside) return;
      click.x = p.x;
      click.y = p.y;
      click.t = 0;
    };
    const onLeave = () => (pointer.ta = 0);
    const onVisibility = () => (document.hidden ? stop() : start());
    repaint.current = () => paint(0);

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);
    if (still) paint(0);
    else start();

    return () => {
      repaint.current = null;
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fragment, still, resolution, maxDpr]);

  return canvasRef;
}
