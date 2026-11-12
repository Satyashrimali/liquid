import { ICON_PATHS } from '../data/iconPaths';

/**
 * Site icon. `<Icon name="home" />` — names are the keys of ICON_PATHS.
 * width/height/className/etc. pass through to the <svg>.
 */
export function Icon({ name, size = 20, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {ICON_PATHS[name]}
    </svg>
  );
}
