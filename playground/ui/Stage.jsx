import { useRef, useState } from 'react';
import { BACKGROUNDS } from '../data/backgrounds';
import { Backdrop } from './Backdrop';
import { Icon } from './Icon';

// Pointer-downs on these are left to the component (clicks, slides) instead of moving it.
const INTERACTIVE = 'button, input, select, textarea, label, a, [role="button"], [role="slider"], [role="switch"], [role="radio"], [role="radiogroup"], [role="tablist"], [role="separator"], [aria-roledescription="carousel"], table, [popover], dialog';

/**
 * Preview area: a photo backdrop with the component centred and draggable over it.
 * fullBleed: the demo fills the whole stage itself (backgrounds, scroll demos) — no backdrop, no dragging.
 */
export function Stage({ bgId, children, height, fullBleed = false }) {
  height ||= 'h-[460px] sm:h-[520px]';
  const bg = BACKGROUNDS.find((b) => b.id === bgId) ?? BACKGROUNDS[0];
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const drag = useRef(null);

  if (fullBleed) {
    return (
      <div className={`relative isolate overflow-hidden rounded-2xl bg-black ring-1 ring-line ${height}`}>
        <div className="absolute inset-0">{children}</div>
      </div>
    );
  }

  const onPointerDown = (e) => {
    // Mouse and pen only: on touch screens a swipe over the preview must scroll the page.
    if (e.pointerType === 'touch' || e.target.closest(INTERACTIVE)) return;
    drag.current = { sx: e.clientX, sy: e.clientY, ox: pos.x, oy: pos.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    setPos({ x: d.ox + e.clientX - d.sx, y: d.oy + e.clientY - d.sy });
  };
  const end = () => {
    drag.current = null;
  };

  return (
    <div className={`relative isolate overflow-hidden rounded-2xl bg-black ring-1 ring-line ${height}`}>
      <Backdrop bg={bg} />
      <div className="absolute inset-0 grid grid-cols-[minmax(0,1fr)] place-items-center p-6">
        <div
          className="flex w-full max-w-full justify-center pointer-fine:cursor-grab pointer-fine:active:cursor-grabbing"
          style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={end}
          onPointerCancel={end}
        >
          {children}
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full pointer-coarse:hidden bg-black/55 px-2.5 py-1 text-[11px] text-white/75 backdrop-blur-md">
        <Icon name="move" size={12} /> Drag the glass over the image
      </div>
      {(pos.x !== 0 || pos.y !== 0) && (
        <button
          type="button"
          onClick={() => setPos({ x: 0, y: 0 })}
          className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[11px] text-white/80 backdrop-blur-md hover:text-white"
        >
          <Icon name="reset" size={12} /> Recenter
        </button>
      )}
    </div>
  );
}
