import { forwardRef } from 'react';
import { GlassIconOrb } from './GlassIconOrb';

const PATHS = { left: 'm15 5-7 7 7 7', right: 'm9 5 7 7-7 7', up: 'm5 15 7-7 7 7', down: 'm5 9 7 7 7-7' };
const NAMES = { left: 'Previous', right: 'Next', up: 'Up', down: 'Down' };

/**
 * Round glass previous / next button for carousels, galleries and paging.
 * A GlassIconOrb with a built-in chevron; pass `icon` to use your own.
 *
 * @param {'left'|'right'|'up'|'down'} [direction='right']
 * @param {'xs'|'sm'|'md'|'lg'|'xl'|number} [size='sm']
 * @param {number} [strokeWidth=2.4] chevron thickness
 * Plus every GlassIconOrb prop and glass setting. aria-label defaults to "Previous" / "Next".
 */
export const GlassArrowButton = forwardRef(function GlassArrowButton(
  { direction = 'right', size = 'sm', strokeWidth = 2.4, icon, 'aria-label': ariaLabel, ...rest },
  ref,
) {
  return (
    <GlassIconOrb
      ref={ref}
      size={size}
      aria-label={ariaLabel ?? NAMES[direction]}
      icon={
        icon ?? (
          <svg
            viewBox="0 0 24 24"
            width="1em"
            height="1em"
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d={PATHS[direction] ?? PATHS.right} />
          </svg>
        )
      }
      {...rest}
    />
  );
});
