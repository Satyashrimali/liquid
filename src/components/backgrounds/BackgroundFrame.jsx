import { forwardRef } from 'react';
import { cn } from '../../utils';
import { GrainOverlay } from './GrainOverlay';

/**
 * Internal base of every background: a positioned, isolated box with a base
 * colour, the animated layer behind the content, optional grain, and the
 * children on top. Pass `className="absolute inset-0"` (and no children) to use
 * a background as a layer behind content you already have.
 *
 * Speed and pause are CSS variables (--lg-speed, --lg-play) read by the
 * keyframe animations in styles.css; Reduce Motion pauses them there.
 */
export const BackgroundFrame = forwardRef(function BackgroundFrame(
  { layer, base, grain = 0, speed = 1, paused = false, className, style, layerClassName, layerStyle, children, ...dom },
  ref,
) {
  const still = paused || !(speed > 0);
  return (
    <div
      ref={ref}
      className={cn('relative isolate overflow-hidden', className)}
      style={{
        background: base,
        '--lg-speed': still ? 1 : speed,
        '--lg-play': still ? 'paused' : 'running',
        ...style,
      }}
      {...dom}
    >
      <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 -z-10 overflow-hidden', layerClassName)} style={layerStyle}>
        {layer}
      </div>
      {grain > 0 && <GrainOverlay opacity={grain} />}
      {children}
    </div>
  );
});
