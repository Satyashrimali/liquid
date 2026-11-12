import { memo, useMemo } from 'react';
import { edgeMap } from './edgeMap';

/**
 * Per-instance SVG filter used through `backdrop-filter: url(#id)`.
 *
 *  1. feImage            – the lens-shaped edge map (sized to the element)
 *  2. feTurbulence       – optional "liquidity": noise mixed into the map, slowly flowing
 *  3. feDisplacementMap  – bends the backdrop; run once per colour channel with slightly
 *                          different strengths for chromatic aberration (rainbow rims)
 */
export const GlassFilter = memo(function GlassFilter({
  id,
  width,
  height,
  radius,
  thickness,
  refraction,
  chromatic,
  liquidity,
}) {
  const map = useMemo(
    () => edgeMap({ width, height, radius, thickness }),
    [width, height, radius, thickness],
  );

  // Bending is proportional to the rim's thickness, like real glass: at
  // refraction 100 the edge pixel shows content 1.5× thickness further in.
  // Negative scale = sample inward along the normal → magnifying bevel.
  const maxShift = thickness * (refraction / 100) * 1.5;
  const scale = -2 * maxShift;
  const spread = chromatic * maxShift * 0.6;
  const liquid = liquidity > 0.001;
  const freqA = (0.004 + liquidity * 0.008).toFixed(4);
  const freqB = (0.006 + liquidity * 0.012).toFixed(4);

  const displace = (s, result) => (
    <feDisplacementMap in="SourceGraphic" in2="map2" scale={s} xChannelSelector="R" yChannelSelector="B" result={result} />
  );

  return (
    <svg aria-hidden="true" focusable="false" width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }}>
      <filter
        id={id}
        x="0"
        y="0"
        width={width}
        height={height}
        filterUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feImage href={map} x="0" y="0" width={width} height={height} preserveAspectRatio="none" result="map" />

        {liquid ? (
          <>
            <feTurbulence type="fractalNoise" baseFrequency={freqA} numOctaves="2" seed="4" result="noise">
              <animate attributeName="baseFrequency" dur="12s" values={`${freqA};${freqB};${freqA}`} repeatCount="indefinite" />
            </feTurbulence>
            <feComposite
              in="map"
              in2="noise"
              operator="arithmetic"
              k1="0"
              k2="1"
              k3={(liquidity * 0.5).toFixed(3)}
              k4={(-liquidity * 0.25).toFixed(3)}
              result="map2"
            />
          </>
        ) : (
          <feOffset in="map" result="map2" />
        )}

        {spread > 0.5 ? (
          <>
            {displace(scale, 'dr')}
            <feColorMatrix in="dr" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r" />
            {displace(scale - spread, 'dg')}
            <feColorMatrix in="dg" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g" />
            {displace(scale - spread * 2, 'db')}
            <feColorMatrix in="db" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b" />
            <feBlend in="r" in2="g" mode="screen" result="rg" />
            <feBlend in="rg" in2="b" mode="screen" />
          </>
        ) : (
          displace(scale, 'out')
        )}
      </filter>
    </svg>
  );
});
