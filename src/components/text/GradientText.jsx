import { forwardRef } from 'react';
import { cn } from '../../utils';

export const GRADIENT_TEXT_PALETTE = ['#40c9ff', '#e81cff', '#ff9a5a', '#40c9ff'];

/**
 * Text filled with colour that moves.
 *   flow  – a gradient of your colours flowing through the letters
 *   shine – your text colour with a bright sheen sweeping across it
 * With Reduce Motion the colour stays still.
 *
 * @param {'flow'|'shine'} [appearance='flow']
 * @param {string[]} [palette] flow colours
 * @param {string} [shineColor='#ffffff'] colour of the sheen (shine)
 * @param {number} [duration=6] seconds per cycle
 * @param {number} [angle=90] gradient direction, degrees
 * @param {import('react').ElementType} [as='span']
 */
export const GradientText = forwardRef(function GradientText(
  { appearance = 'flow', palette = GRADIENT_TEXT_PALETTE, shineColor = '#ffffff', duration = 6, angle = 90, as: Tag = 'span', className, style, children, ...dom },
  ref,
) {
  const shine = appearance === 'shine';
  const colors = palette.length ? palette : GRADIENT_TEXT_PALETTE;
  const background = shine
    ? `linear-gradient(${angle + 20}deg, currentColor 40%, ${shineColor} 50%, currentColor 60%)`
    : `linear-gradient(${angle}deg, ${[...colors, colors[0]].join(', ')})`;
  return (
    <Tag
      ref={ref}
      className={cn(shine ? 'lg-text-shine' : 'lg-text-flow', className)}
      style={{ backgroundImage: background, animationDuration: `${duration}s`, ...style }}
      {...dom}
    >
      {children}
    </Tag>
  );
});
