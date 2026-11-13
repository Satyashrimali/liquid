import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { colorVars, useGlassOptions } from '../context.js';
import { GlassFilter } from '../engine/GlassFilter';
import { usePointerLight } from './usePointerLight';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * `backdrop-filter: url(#svg-filter)` currently renders only in Chromium
 * (Chrome, Edge, Arc, Brave, Opera). Elsewhere glass falls back to frosted blur.
 */
function detectRefraction() {
  if (typeof navigator === 'undefined') return false;
  return navigator.userAgentData?.brands?.some((b) => b.brand === 'Chromium') ?? false;
}

function assignRef(ref, node) {
  if (typeof ref === 'function') ref(node);
  else if (ref) ref.current = node;
}

/**
 * The engine behind every glass component. Measures the element, builds a
 * filter shaped to it, and returns everything needed to render it as glass.
 */
export function useLiquidGlass(props, forwardedRef) {
  const o = useGlassOptions(props);
  const solid = o.material === 'solid';
  const tint = o.tint ?? o.colors?.background;
  const id = `lg${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const node = useRef(null);
  const [size, setSize] = useState(null);
  const [supported, setSupported] = useState(false);

  useEffect(() => setSupported(detectRefraction()), []);

  const ref = useCallback(
    (el) => {
      node.current = el;
      assignRef(forwardedRef, el);
    },
    [forwardedRef],
  );

  // Track size + actual corner radius (so Tailwind `rounded-*` classes are respected).
  useIsoLayoutEffect(() => {
    const el = node.current;
    if (!el || solid) return; // solid has no lens to shape
    const measure = () => {
      const w = Math.round(el.offsetWidth);
      const h = Math.round(el.offsetHeight);
      const r = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2);
      setSize((prev) => (prev && prev.w === w && prev.h === h && prev.r === r ? prev : { w, h, r }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [o.radius, solid]);

  const handlers = usePointerLight({
    enabled: o.light && !solid,
    onPointerMove: props.onPointerMove,
    onPointerLeave: props.onPointerLeave,
  });

  const refract = !solid && supported && size && size.w > 0 && o.refraction > 0;

  const style = {
    ...colorVars(o.colors),
    '--lg-blur': `${o.blur}px`,
    '--lg-saturate': o.saturation,
    '--lg-brightness': o.brightness,
    '--lg-light': o.light ? o.lightIntensity : 0,
    '--lg-thickness': `${o.thickness}px`,
    '--lg-shadow': o.shadow,
  };
  if (tint) style['--lg-tint'] = tint;
  if (o.radius != null) style['--lg-radius'] = typeof o.radius === 'number' ? `${o.radius}px` : o.radius;
  if (refract) style['--lg-filter'] = `url(#${id})`;

  const dataProps = {
    'data-material': solid ? 'solid' : undefined,
    'data-tinted': solid && tint ? '' : undefined,
    'data-variant': o.variant,
    'data-refract': refract ? '' : undefined,
    'data-light': o.light ? undefined : 'off',
    'data-dim': o.dim ? '' : undefined,
  };

  const filter = refract ? (
    <GlassFilter
      id={id}
      width={size.w}
      height={size.h}
      radius={size.r}
      thickness={o.thickness}
      refraction={o.refraction}
      chromatic={o.chromatic}
      liquidity={o.liquidity}
    />
  ) : null;

  return { ref, style, dataProps, handlers, filter, options: o };
}
