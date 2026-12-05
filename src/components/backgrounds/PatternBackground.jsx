import { forwardRef, useRef } from 'react';
import { BackgroundFrame } from './BackgroundFrame';

export const PATTERNS = ['dots', 'grid', 'lines', 'diagonal', 'plus', 'checker'];

const FADES = {
  none: 'none',
  radial: 'radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 100%)',
  top: 'linear-gradient(to bottom, #000 10%, transparent 90%)',
  bottom: 'linear-gradient(to top, #000 10%, transparent 90%)',
  edges: 'radial-gradient(ellipse 85% 80% at 50% 50%, #000 55%, transparent 100%)',
};

/** One seamless SVG tile of the pattern, as a CSS url(). */
function tile(pattern, s, sw, color) {
  const c = color.replace(/#/g, '%23');
  const stroke = `stroke='${c}' stroke-width='${sw}' fill='none'`;
  const h = s / 2;
  let body;
  switch (pattern) {
    case 'grid':
      body = `<path d='M${s} 0V${s}M0 ${s}H${s}' ${stroke}/>`;
      break;
    case 'lines':
      body = `<path d='M0 ${s}H${s}' ${stroke}/>`;
      break;
    case 'diagonal':
      body = `<path d='M0 ${s}L${s} 0M${-h} ${h}L${h} ${-h}M${h} ${s + h}L${s + h} ${h}' ${stroke}/>`;
      break;
    case 'plus': {
      const a = Math.max(3, s * 0.18);
      body = `<path d='M${h - a} ${h}H${h + a}M${h} ${h - a}V${h + a}' ${stroke} stroke-linecap='round'/>`;
      break;
    }
    case 'checker':
      body = `<path d='M0 0H${h}V${h}H0zM${h} ${h}H${s}V${s}H${h}z' fill='${c}'/>`;
      break;
    default:
      body = `<circle cx='${h}' cy='${h}' r='${sw}' fill='${c}'/>`;
  }
  return `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${s}' height='${s}' viewBox='0 0 ${s} ${s}'%3E${body.replace(/</g, '%3C').replace(/>/g, '%3E')}%3C/svg%3E")`;
}

/**
 * Quiet geometric backgrounds — dots, grid, lines, diagonal stripes, plus
 * signs, checks — that fade out where you want, with an optional soft glow,
 * a slow drift, and a spotlight that lights the pattern up under the pointer.
 *
 * @param {'dots'|'grid'|'lines'|'diagonal'|'plus'|'checker'} [pattern='dots']
 * @param {number} [size=24] px between repeats
 * @param {number} [strokeWidth=1] line width, or dot radius, px
 * @param {string} [color='rgba(255,255,255,0.16)'] pattern colour
 * @param {string} [base='#050507'] colour behind it
 * @param {'none'|'radial'|'top'|'bottom'|'edges'} [fade='radial'] where the pattern fades out
 * @param {string} [glow] colour of a soft glow at the top (none by default)
 * @param {boolean} [drift=false] the pattern slowly slides
 * @param {boolean} [spotlight=false] brighter pattern around the pointer
 * @param {string} [spotlightColor='rgba(255,255,255,0.7)']
 * @param {number} [spotlightSize=220] px radius
 * @param {number} [speed=1] drift speed
 * @param {number} [grain=0]
 */
export const PatternBackground = forwardRef(function PatternBackground(
  {
    pattern = 'dots',
    size = 24,
    strokeWidth = 1,
    color = 'rgba(255,255,255,0.16)',
    base = '#050507',
    fade = 'radial',
    glow,
    drift = false,
    spotlight = false,
    spotlightColor = 'rgba(255,255,255,0.7)',
    spotlightSize = 220,
    grain = 0,
    onPointerMove,
    onPointerLeave,
    ...rest
  },
  ref,
) {
  const spot = useRef(null);
  const mask = FADES[fade] ?? FADES.radial;
  const s = Math.max(4, size);

  const tiled = (c, extra) => (
    <div
      className={drift ? 'lg-pattern-drift' : undefined}
      style={{
        position: 'absolute',
        inset: drift ? `${-s}px 0 0 ${-s}px` : 0,
        '--lg-tile': `${s}px`,
        backgroundImage: tile(pattern, s, strokeWidth, c),
        backgroundSize: `${s}px ${s}px`,
        animationDuration: `calc(${(s / 12).toFixed(2)}s / var(--lg-speed))`,
        ...extra,
      }}
    />
  );

  const track = (e) => {
    onPointerMove?.(e);
    const el = spot.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--lg-sx', `${e.clientX - r.left}px`);
    el.style.setProperty('--lg-sy', `${e.clientY - r.top}px`);
    el.style.opacity = '1';
  };
  const leave = (e) => {
    onPointerLeave?.(e);
    if (spot.current) spot.current.style.opacity = '0';
  };

  return (
    <BackgroundFrame
      ref={ref}
      base={base}
      grain={grain}
      onPointerMove={spotlight ? track : onPointerMove}
      onPointerLeave={spotlight ? leave : onPointerLeave}
      layer={
        <>
          {glow && (
            <div
              className="absolute top-[-30%] left-1/2 h-[80%] w-[110%] -translate-x-1/2"
              style={{ background: `radial-gradient(closest-side, ${glow}, transparent)` }}
            />
          )}
          <div className="absolute inset-0 overflow-hidden" style={{ maskImage: mask, WebkitMaskImage: mask }}>
            {tiled(color)}
          </div>
          {spotlight && (
            <div
              ref={spot}
              className="absolute inset-0 overflow-hidden transition-opacity duration-300"
              style={{
                opacity: 0,
                maskImage: `radial-gradient(${spotlightSize}px circle at var(--lg-sx, 50%) var(--lg-sy, 50%), #000, transparent)`,
                WebkitMaskImage: `radial-gradient(${spotlightSize}px circle at var(--lg-sx, 50%) var(--lg-sy, 50%), #000, transparent)`,
              }}
            >
              {tiled(spotlightColor)}
            </div>
          )}
        </>
      }
      {...rest}
    />
  );
});
