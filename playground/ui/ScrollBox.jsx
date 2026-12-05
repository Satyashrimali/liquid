import { useRef, useState } from 'react';
import { Icon } from './Icon';

/**
 * A scrolling box that fills the stage, for the scroll-driven demos. The
 * components get it as their `scrollContainer` (on a real page they follow the
 * window and need no such prop).
 *   children – (scrollRef) => content inside the scrolling area
 *   overlay  – (scrollRef) => content pinned over the box (e.g. a floating progress ring)
 */
export function ScrollBox({ children, overlay, className = '' }) {
  const ref = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  return (
    <div className="absolute inset-0">
      <div ref={ref} onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 40)} className={`absolute inset-0 overflow-y-auto bg-black text-white ${className}`}>
        {children(ref)}
      </div>
      {overlay?.(ref)}
      <div
        className="pointer-events-none absolute top-3 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-[11px] text-white/80 backdrop-blur-md transition-opacity duration-300"
        style={{ opacity: scrolled ? 0 : 1 }}
      >
        <Icon name="move" size={12} /> Scroll inside the preview
      </div>
    </div>
  );
}
