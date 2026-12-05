import { forwardRef } from 'react';
import { splitGlassProps } from '../../context.js';
import { cn } from '../../utils';
import { GlassSurface } from '../surfaces/GlassSurface';

export const STATUS_TONES = {
  success: '#30d158',
  error: '#ff453a',
  warning: '#ffd60a',
  info: '#0a84ff',
  loading: 'currentColor',
  idle: 'currentColor',
};

export const STATUS_MARK_LABELS = {
  idle: '',
  loading: 'Working…',
  success: 'Done',
  error: 'Failed',
  warning: 'Warning',
  info: 'Information',
};

const SPARKS = [0, 45, 90, 135, 180, 225, 270, 315];

/**
 * An animated status icon: a spinner that, when the work is done, closes into
 * a ring and draws a tick — or a cross that shakes, an exclamation mark that
 * pulses, an "i". Success can burst with sparks and ripple rings.
 * Every change of `status` (or `playKey`) plays the animation again.
 *
 *   outline – the ring draws itself, then the mark
 *   filled  – a disc pops in and the mark draws on it in white
 *   glass   – the mark on a liquid-glass disc
 *   minimal – just the mark (inside buttons and text)
 *
 * With Reduce Motion the final mark simply appears.
 *
 * @param {'idle'|'loading'|'success'|'error'|'warning'|'info'} [status='success']
 * @param {'outline'|'filled'|'glass'|'minimal'} [appearance='outline']
 * @param {number} [size=64] px
 * @param {number} [strokeWidth=3.2] px in a 52-unit box
 * @param {string} [color] override the tone colour
 * @param {boolean} [burst=true] sparks fly out on success
 * @param {boolean} [ripple=true] rings spread out on success and error
 * @param {number} [duration=450] ms to draw the mark
 * @param {any} [playKey] change it to replay without changing status
 * @param {Partial<typeof STATUS_MARK_LABELS>} [labels] spoken by screen readers
 */
export const StatusMark = forwardRef(function StatusMark(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    status = 'success',
    appearance = 'outline',
    size = 64,
    strokeWidth = 3.2,
    color,
    burst = true,
    ripple = true,
    duration = 450,
    playKey,
    labels: labelsProp,
    className,
    style,
    ...dom
  } = rest;
  const labels = { ...STATUS_MARK_LABELS, ...labelsProp };
  const tone = color ?? STATUS_TONES[status] ?? 'currentColor';
  const filled = appearance === 'filled' && status !== 'loading' && status !== 'idle';
  const markColor = filled ? '#fff' : tone;
  const ring = appearance === 'outline' || appearance === 'filled';
  const d = `${duration}ms`;
  const ringTime = appearance === 'outline' ? Math.round(duration * 0.9) : 0;
  const markDelay = `${ringTime + (filled ? 120 : 0)}ms`;
  const drawStyle = (delay, len = duration) => ({ '--lg-sm-d': `${len}ms`, '--lg-sm-delay': delay });

  let mark = null;
  if (status === 'success') {
    mark = <path className="lg-sm-draw" pathLength="1" d="M15.5 27.5 L22.5 34.5 L37 19" style={drawStyle(markDelay)} />;
  } else if (status === 'error') {
    mark = (
      <g className="lg-sm-shake" style={{ '--lg-sm-delay': `${ringTime + duration * 1.6}ms`, transformBox: 'fill-box', transformOrigin: 'center' }}>
        <path className="lg-sm-draw" pathLength="1" d="M18.5 18.5 L33.5 33.5" style={drawStyle(markDelay, duration * 0.7)} />
        <path className="lg-sm-draw" pathLength="1" d="M33.5 18.5 L18.5 33.5" style={drawStyle(`calc(${markDelay} + ${duration * 0.6}ms)`, duration * 0.7)} />
      </g>
    );
  } else if (status === 'warning') {
    mark = (
      <g className="lg-sm-pulse" style={{ '--lg-sm-delay': `${ringTime + duration}ms` }}>
        <path className="lg-sm-draw" pathLength="1" d="M26 15 V29.5" style={drawStyle(markDelay)} />
        <circle className="lg-sm-pop" cx="26" cy="36.5" r={strokeWidth * 0.62} fill={markColor} stroke="none" style={{ animationDelay: `calc(${markDelay} + ${duration}ms)` }} />
      </g>
    );
  } else if (status === 'info') {
    mark = (
      <g>
        <circle className="lg-sm-pop" cx="26" cy="16.5" r={strokeWidth * 0.62} fill={markColor} stroke="none" style={{ animationDelay: markDelay }} />
        <path className="lg-sm-draw" pathLength="1" d="M26 23 V37" style={drawStyle(`calc(${markDelay} + 120ms)`)} />
      </g>
    );
  }

  const svg = (
    <svg
      key={`${status}-${playKey ?? ''}`}
      viewBox="0 0 52 52"
      width={appearance === 'glass' ? size * 0.78 : size}
      height={appearance === 'glass' ? size * 0.78 : size}
      fill="none"
      stroke={markColor}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('relative overflow-visible', status === 'success' && 'lg-sm-bump')}
      style={{ '--lg-sm-delay': `${ringTime + duration}ms`, color: tone }}
    >
      {/* ripples */}
      {ripple && (status === 'success' || status === 'error') && (
        <>
          <circle className="lg-sm-ripple" cx="26" cy="26" r="24" stroke={tone} strokeWidth="1.5" style={{ animationDelay: markDelay }} />
          <circle className="lg-sm-ripple" cx="26" cy="26" r="24" stroke={tone} strokeWidth="1" style={{ animationDelay: `calc(${markDelay} + 180ms)` }} />
        </>
      )}
      {/* the disc (filled) */}
      {filled && <circle className="lg-sm-pop" cx="26" cy="26" r="24" fill={tone} stroke="none" />}
      {/* spinner, or the ring drawing itself */}
      {status === 'loading' ? (
        <g className="lg-sm-spin">
          <circle cx="26" cy="26" r="22" stroke={tone} strokeOpacity="0.2" />
          <circle cx="26" cy="26" r="22" stroke={tone} pathLength="1" strokeDasharray="0.28 1" />
        </g>
      ) : (
        ring &&
        !filled &&
        status !== 'idle' && <circle className="lg-sm-draw" cx="26" cy="26" r="22" pathLength="1" transform="rotate(-90 26 26)" stroke={tone} style={drawStyle('0ms', ringTime)} />
      )}
      {mark}
      {/* sparks */}
      {burst && status === 'success' &&
        SPARKS.map((a) => (
          <g key={a} transform={`rotate(${a} 26 26)`}>
            <line className="lg-sm-spark" x1="51" y1="26" x2="56" y2="26" stroke={tone} strokeWidth="2.4" style={{ animationDelay: `calc(${markDelay} + ${duration * 0.6}ms)` }} />
          </g>
        ))}
    </svg>
  );

  return (
    <span
      ref={ref}
      role="status"
      className={cn('relative inline-grid shrink-0 place-items-center', className)}
      style={{ width: size, height: size, ...style }}
      {...dom}
    >
      {appearance === 'glass' && <GlassSurface {...glass} aria-hidden="true" radius={size} className="lg-sm-pop absolute inset-0" />}
      <span className="sr-only">{labels[status]}</span>
      {svg}
    </span>
  );
});
