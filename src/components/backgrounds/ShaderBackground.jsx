import { forwardRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { useShader } from '../../hooks/useShader.js';
import { BackgroundFrame } from './BackgroundFrame';

/**
 * Internal base of the WebGL backgrounds: a BackgroundFrame whose layer is a
 * canvas running `fragment`. Draws a single still frame with Reduce Motion or
 * when paused; without WebGL the base colour shows.
 */
export const ShaderBackground = forwardRef(function ShaderBackground(
  { fragment, uniforms, speed = 1, paused = false, resolution = 1, pointerEase, base, grain = 0, ...rest },
  ref,
) {
  const reduce = useReducedMotion();
  const canvasRef = useShader({ fragment, uniforms, speed, still: paused || reduce || !(speed > 0), resolution, pointerEase, time: 7 });
  return <BackgroundFrame ref={ref} base={base} grain={grain} layer={<canvas ref={canvasRef} className="absolute inset-0 size-full" />} {...rest} />;
});
