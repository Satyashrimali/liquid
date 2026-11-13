import { forwardRef, useEffect, useRef } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { cn } from '../../utils';
import { GlassArrowButton } from '../actions/GlassArrowButton';
import { GlassIconOrb } from '../actions/GlassIconOrb';

export const LIGHTBOX_LABELS = {
  dialog: 'Viewer',
  close: 'Close',
  previous: 'Previous',
  next: 'Next',
  counter: (n, total) => `${n} / ${total}`,
};

const CLOSE_ICON = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

/** A string is an image URL; { src, alt } is an image too. */
const srcOf = (item) => (typeof item === 'string' ? item : item?.src);

/**
 * Full-screen viewer for photos (or any content) with glass controls: arrows,
 * close button, counter and caption. Arrow keys and swipes move, Escape or a
 * press on the dark backdrop closes. GlassCarousel opens one with `lightbox`.
 *
 * @param {Array<string | { src, alt?, caption? } | any>} items image URLs, image objects, or anything with renderItem
 * @param {(item, index) => import('react').ReactNode} [renderItem] custom content per item
 * @param {(item, index) => import('react').ReactNode} [renderCaption] default: item.caption
 * @param {boolean} [open] / [defaultOpen] / [onOpenChange]
 * @param {number} [index] / [defaultIndex=0] / [onIndexChange]
 * @param {boolean} [loop=true]
 * @param {boolean} [counter=true] "3 / 12"
 * @param {boolean} [arrows=true]
 * @param {'xs'|'sm'|'md'|'lg'|'xl'|number} [controlSize='md']
 * @param {object} [colors] { overlay (the backdrop, default 82% black), text, … }
 * @param {Partial<typeof LIGHTBOX_LABELS>} [labels]
 * @param {{ dialog?, stage?, item?, image?, caption?, counter?, close?, arrows? }} [classNames]
 * Glass settings apply to the controls.
 */
export const GlassLightbox = forwardRef(function GlassLightbox(props, forwardedRef) {
  const [glass, rest] = splitGlassProps(props);
  const {
    items = [],
    renderItem,
    renderCaption,
    open,
    defaultOpen = false,
    onOpenChange,
    index,
    defaultIndex = 0,
    onIndexChange,
    loop = true,
    counter = true,
    arrows = true,
    controlSize = 'md',
    labels,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const L = { ...LIGHTBOX_LABELS, ...labels };
  const n = items.length;
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const [rawIndex, setIndex] = useControllable(index, defaultIndex, onIndexChange);
  const i = Math.min(Math.max(0, rawIndex ?? 0), Math.max(0, n - 1));
  const dialog = useRef(null);
  const swipe = useRef(null);

  useEffect(() => {
    const el = dialog.current;
    if (!el?.showModal) return;
    if (isOpen && !el.open) el.showModal();
    if (!isOpen && el.open) el.close();
  }, [isOpen]);

  const canPrev = loop ? n > 1 : i > 0;
  const canNext = loop ? n > 1 : i < n - 1;
  const go = (step) => {
    if (step < 0 ? !canPrev : !canNext) return;
    setIndex((((i + step) % n) + n) % n);
  };

  const item = items[i];
  const src = srcOf(item);
  const content = renderItem ? (
    renderItem(item, i)
  ) : src ? (
    <img
      src={src}
      alt={item?.alt ?? ''}
      draggable={false}
      className={cn('block max-h-[calc(100dvh-9rem)] max-w-full rounded-[18px] object-contain select-none', classNames.image)}
    />
  ) : (
    item
  );
  const caption = renderCaption ? renderCaption(item, i) : item?.caption;
  const closeOnBackdrop = (e) => e.target === e.currentTarget && setOpen(false);

  return (
    <dialog
      ref={(el) => {
        dialog.current = el;
        if (typeof forwardedRef === 'function') forwardedRef(el);
        else if (forwardedRef) forwardedRef.current = el;
      }}
      aria-label={L.dialog}
      data-placement="fill"
      className={cn('lg-dialog text-white', classNames.dialog, className)}
      style={{ '--lg-overlay': 'rgb(0 0 0 / 0.82)', ...colorVars(glass.colors), ...style }}
      onClose={() => setOpen(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          go(e.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
      onPointerDown={(e) => {
        swipe.current = { x: e.clientX, y: e.clientY };
        closeOnBackdrop(e);
      }}
      onPointerUp={(e) => {
        const s = swipe.current;
        swipe.current = null;
        if (!s) return;
        const dx = e.clientX - s.x;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - s.y)) go(dx < 0 ? 1 : -1);
      }}
      {...dom}
    >
      <div className={cn('flex h-full w-full flex-col items-center justify-center gap-4 p-4 sm:px-24 sm:py-10', classNames.stage)} onPointerDown={closeOnBackdrop}>
        {isOpen && n > 0 && (
          <div key={i} className={cn('lg-pop-in flex min-h-0 max-w-full items-center justify-center', classNames.item)}>
            {content}
          </div>
        )}
        {(caption != null || (counter && n > 1)) && (
          <div className="flex flex-col items-center gap-1 text-center">
            {caption != null && <p className={cn('m-0 max-w-[60ch] text-[15px] leading-snug', classNames.caption)}>{caption}</p>}
            {counter && n > 1 && <span className={cn('text-[13px] text-white/60 tabular-nums', classNames.counter)}>{L.counter(i + 1, n)}</span>}
          </div>
        )}
      </div>

      <GlassIconOrb
        {...glass}
        size={controlSize}
        icon={CLOSE_ICON}
        aria-label={L.close}
        onClick={() => setOpen(false)}
        className={cn('absolute top-4 right-4', classNames.close)}
      />
      {arrows && n > 1 && (
        <>
          <GlassArrowButton
            {...glass}
            direction="left"
            size={controlSize}
            aria-label={L.previous}
            disabled={!canPrev}
            onClick={() => go(-1)}
            className={cn('absolute top-1/2 left-4 -translate-y-1/2', classNames.arrows)}
          />
          <GlassArrowButton
            {...glass}
            direction="right"
            size={controlSize}
            aria-label={L.next}
            disabled={!canNext}
            onClick={() => go(1)}
            className={cn('absolute top-1/2 right-4 -translate-y-1/2', classNames.arrows)}
          />
        </>
      )}
    </dialog>
  );
});
