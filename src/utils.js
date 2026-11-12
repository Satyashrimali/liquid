import { twMerge } from 'tailwind-merge';

/**
 * Join class names and resolve Tailwind conflicts, so a user's
 * `className="p-10"` cleanly overrides a component's default `p-6`.
 */
export function cn(...parts) {
  return twMerge(parts.filter(Boolean).join(' '));
}

/**
 * Turn glass props into CSS custom properties so everything stays themeable.
 * @param {{ blur?: number, radius?: number | string, tint?: string }} props
 */
export function glassVars({ blur, radius, tint }) {
  const vars = {};
  if (blur != null) vars['--lg-blur'] = `${blur}px`;
  if (radius != null) vars['--lg-radius'] = typeof radius === 'number' ? `${radius}px` : radius;
  if (tint) vars['--lg-tint'] = tint;
  return vars;
}
