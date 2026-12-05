import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { colorVars, useGlassOptions } from '../context.js';
import { acquireLens, lensSpec } from '../engine/lensFilter.js';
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
// Read once. Safe for hydration: the lens also waits for the element's size, which is only known after mount.
const SUPPORTED = detectRefraction();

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
  const node = useRef(null);
  const [size, setSize] = useState(null);
  const wantsLens = SUPPORTED && !solid && o.refraction > 0;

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
    if (!el || !wantsLens) return; // no lens to shape: nothing to measure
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
  }, [o.radius, wantsLens]);

  const lit = o.light && !solid;
  const lightLayer = useRef(null);
  const handlers = usePointerLight({
    enabled: lit,
    target: lightLayer,
    onPointerMove: props.onPointerMove,
    onPointerLeave: props.onPointerLeave,
  });

  const refract = wantsLens && size && size.w > 0 && size.h > 0;
  // Elements with the same size and settings get the same spec id, and share one <filter>.
  const lens = refract
    ? lensSpec({
        width: size.w,
        height: size.h,
        radius: size.r,
        thickness: o.thickness,
        refraction: o.refraction,
        chromatic: o.chromatic,
        liquidity: o.liquidity,
      })
    : null;
  const lensId = lens?.id;
  const lensRef = useRef(lens);
  lensRef.current = lens;

  useIsoLayoutEffect(() => {
    if (!lensId || !node.current) return;
    return acquireLens(node.current, lensRef.current);
  }, [lensId]);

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
  if (refract) style['--lg-filter'] = `url(#${lensId})`;

  const dataProps = {
    'data-material': solid ? 'solid' : undefined,
    'data-tinted': solid && tint ? '' : undefined,
    'data-variant': o.variant,
    'data-refract': refract ? '' : undefined,
    'data-light': o.light ? undefined : 'off',
    'data-dim': o.dim ? '' : undefined,
  };

  // What the component renders as a direct child of the glass element: the light layer
  // (highlight + rim). The lens <filter> itself is shared and lives in engine/lensFilter.js;
  // the name `filter` is kept so existing components keep working.
  const filter = lit ? <i ref={lightLayer} aria-hidden="true" className="lg-light" /> : null;

  return { ref, style, dataProps, handlers, filter, options: o };
}
