import { pickColors } from './glass';

/** Colour controls → the sidebar's `colors` prop. On glass the background is made translucent so the lens still shows. */
export const sidebarColors = (p) =>
  pickColors({
    background: p.background && (p.material === 'solid' ? p.background : `color-mix(in srgb, ${p.background} 45%, transparent)`),
    text: p.textColor,
    active: p.activeColor,
    activeText: p.activeText,
    hover: p.hoverColor,
  });
