import { Children, forwardRef, useCallback, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { useAutoplay } from '../../hooks/useAutoplay.js';
import { useControllable } from '../../hooks/useControllable.js';
import { cn } from '../../utils';
import { GlassArrowButton } from '../actions/GlassArrowButton';
import { GlassIconOrb } from '../actions/GlassIconOrb';
import { GlassPageDots } from '../navigation/GlassPageDots';
import { GlassLightbox } from './GlassLightbox';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export const CAROUSEL_LABELS = {
  carousel: 'Carousel',
  slide: (n, total) => `${n} of ${total}`,
  previous: 'Previous slide',
  next: 'Next slide',
  play: 'Play',
  pause: 'Pause',
  page: (n) => `Go to slide ${n}`,
  open: 'Open full screen',
};

/** A string is an image URL; { src } is an image too. */
const srcOf = (item) => (typeof item === 'string' ? item : item?.src);

const svg = (children) => (
  <svg viewBox="0 0 24 24" width="0.8em" height="0.8em" fill="currentColor" aria-hidden="true">
    {children}
  </svg>
);
const PAUSE_ICON = svg(
  <>
    <rect x="6" y="5" width="4" height="14" rx="1.2" />
    <rect x="14" y="5" width="4" height="14" rx="1.2" />
  </>,
);
const PLAY_ICON = svg(<path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.2-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />);

/**
 * Slide carousel with peeking neighbours, press-and-drag / swipe, autoplay with
 * a progress pill, glass page dots, glass arrows, and keyboard support.
 * Slides are your own content: pass them as children, or `items` + `renderItem`.
 * Glass settings apply to the controls (dots, arrows, play button).
 *
 * @param {any[]} [items] with renderItem, instead of children
 * @param {(item, index, { active: boolean }) => ReactNode} [renderItem]
 * @param {number} [index] / [defaultIndex=0] / [onIndexChange] current slide
 * @param {number|string} [slideWidth='80%'] CSS width of each slide
 * @param {number|string} [slideHeight] CSS height of each slide (default: content height)
 * @param {number} [gap=16] px between slides
 * @param {'center'|'start'} [align='center'] center = hero with peeks either side; start = shelf of cards
 * @param {number} [edgePadding=0] px inset of the first/last slide when align='start'
 * @param {boolean} [loop=false] wrap around at the ends
 * @param {boolean} [autoplay=false]
 * @param {number} [interval=6000] ms per slide
 * @param {boolean} [pauseOnHover=true]
 * @param {boolean} [dots=true]
 * @param {'none'|'sides'|'below'} [arrows='none']
 * @param {boolean} [playButton] defaults to `autoplay`
 * @param {boolean} [draggable=true]
 * @param {number} [inactiveOpacity=1] / [inactiveScale=1] style of non-current slides
 * @param {number|string} [slideRadius=28]
 * @param {boolean} [peekClickable=true] clicking a peeking slide moves to it
 * @param {number} [duration=650] ms slide animation
 * @param {string} [easing] CSS timing function
 * @param {number | boolean} [parallax=0] slide content drifts against the motion (0–1; true = 0.3). Best with photos filling the slide
 * @param {boolean | any[] | ((item, index) => ReactNode)} [thumbnails] strip of previews under the slides: true uses image items, or pass nodes / a render function
 * @param {number} [thumbnailSize=56] px
 * @param {boolean} [lightbox] clicking the current slide opens it full screen (GlassLightbox)
 * @param {(item, index) => ReactNode} [renderLightboxItem] what the lightbox shows (default: the image, or the slide)
 * @param {object} [lightboxProps] passed to GlassLightbox (labels, classNames, renderCaption, colors…)
 * @param {import('react').Ref<{ next, prev, goTo, play, pause, openLightbox }>} [apiRef] imperative controls
 * @param {Partial<typeof CAROUSEL_LABELS>} [labels]
 * @param {{ viewport?, track?, slide?, activeSlide?, parallax?, controls?, dots?, arrows?, play?, thumbnails?, thumbnail?, activeThumbnail? }} [classNames]
 */
export const GlassCarousel = forwardRef(function GlassCarousel(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    children,
    items,
    renderItem,
    index: indexProp,
    defaultIndex = 0,
    onIndexChange,
    slideWidth = '80%',
    slideHeight,
    gap = 16,
    align = 'center',
    edgePadding = 0,
    loop = false,
    autoplay = false,
    interval = 6000,
    pauseOnHover = true,
    dots = true,
    arrows = 'none',
    playButton,
    draggable = true,
    inactiveOpacity = 1,
    inactiveScale = 1,
    slideRadius = 28,
    peekClickable = true,
    duration = 650,
    easing = 'cubic-bezier(0.22, 1, 0.36, 1)',
    controlSize = 'sm',
    parallax = 0,
    thumbnails,
    thumbnailSize = 56,
    lightbox = false,
    renderLightboxItem,
    lightboxProps,
    apiRef,
    labels: labelsProp,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const labels = { ...CAROUSEL_LABELS, ...labelsProp };
  const [rawIndex, setIndex] = useControllable(indexProp, defaultIndex, onIndexChange);

  const viewport = useRef(null);
  const [size, setSize] = useState({ vw: 0, sw: 0 });
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const drag = useRef(null);
  const suppressClick = useRef(false);
  const thumbRow = useRef(null);
  const [viewerOpen, setViewerOpen] = useState(false);

  // Respect Reduce Motion: autoplay starts paused.
  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) setUserPaused(true);
  }, []);

  const slides = items ? items.map((item, i) => renderItem?.(item, i, { active: i === rawIndex })) : Children.toArray(children);
  const count = slides.length;

  useIsoLayoutEffect(() => {
    const el = viewport.current;
    if (!el) return undefined;
    const measure = () => {
      const first = el.querySelector('[data-lg-slide]');
      const next = { vw: el.clientWidth, sw: first ? first.offsetWidth : 0 };
      setSize((prev) => (prev.vw === next.vw && prev.sw === next.sw ? prev : next));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [count, slideWidth]);

  const step = size.sw + gap;
  const totalWidth = count * step - gap;
  const startAligned = align === 'start';
  const minOffset = startAligned ? Math.min(edgePadding, size.vw - edgePadding - totalWidth) : -Infinity;
  const offsetFor = (i) => (startAligned ? Math.max(edgePadding - i * step, minOffset) : (size.vw - size.sw) / 2 - i * step);

  // With a start-aligned shelf, the last few slides may already be visible: stop there.
  let lastIndex = count - 1;
  if (startAligned && step > 0) {
    while (lastIndex > 0 && offsetFor(lastIndex - 1) === minOffset) lastIndex--;
  }
  const index = Math.min(Math.max(0, rawIndex ?? 0), Math.max(0, lastIndex));
  const canPrev = loop || index > 0;
  const canNext = loop || index < lastIndex;

  const goTo = useCallback(
    (i) => {
      if (lastIndex < 0) return;
      const n = lastIndex + 1;
      setIndex(loop ? ((i % n) + n) % n : Math.min(Math.max(0, i), lastIndex));
    },
    [lastIndex, loop, setIndex],
  );

  const playing = autoplay && !userPaused;
  const paused = (pauseOnHover && hovered) || dragging;
  useAutoplay({
    enabled: playing && lastIndex > 0,
    paused,
    interval,
    resetKey: index,
    onTick: () => goTo(index >= lastIndex ? 0 : index + 1),
  });

  useImperativeHandle(
    apiRef,
    () => ({
      next: () => goTo(index + 1),
      prev: () => goTo(index - 1),
      goTo,
      play: () => setUserPaused(false),
      pause: () => setUserPaused(true),
      openLightbox: () => setViewerOpen(true),
    }),
    [goTo, index],
  );

  const onPointerDown = (e) => {
    if (!draggable || e.button !== 0) return;
    drag.current = { x0: e.clientX, y0: e.clientY, t0: performance.now(), id: e.pointerId, moved: false };
    suppressClick.current = false;
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    let dx = e.clientX - d.x0;
    const dy = e.clientY - d.y0;
    if (!d.moved) {
      if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(dy)) return;
      d.moved = true;
      e.currentTarget.setPointerCapture(d.id);
      setDragging(true);
    }
    // Rubber band past the ends.
    if (!loop && ((index === 0 && dx > 0) || (index === lastIndex && dx < 0))) dx *= 0.35;
    setDragX(dx);
  };
  const endDrag = (e) => {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved) return;
    const dx = e.clientX - d.x0;
    const velocity = dx / Math.max(1, performance.now() - d.t0);
    let steps = step > 0 ? Math.round(-dx / step) : 0;
    if (steps === 0 && Math.abs(velocity) > 0.35) steps = dx < 0 ? 1 : -1;
    suppressClick.current = true;
    setDragging(false);
    setDragX(0);
    if (steps) goTo(index + steps);
  };

  const onKeyDown = (e) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(index + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(index - 1);
    }
  };

  // Keep the current thumbnail in view (scrolling the strip only, never the page).
  const firstIndex = useRef(true);
  useEffect(() => {
    if (firstIndex.current) {
      firstIndex.current = false;
      return;
    }
    const row = thumbRow.current;
    const el = row?.children[index];
    if (el) row.scrollTo({ left: el.offsetLeft - row.clientWidth / 2 + el.offsetWidth / 2, behavior: 'smooth' });
  }, [index]);

  const drift = parallax === true ? 0.3 : Number(parallax) || 0;
  const source = (i) => (items ? items[i] : slides[i]);
  const thumbFor = (i) => {
    if (typeof thumbnails === 'function') return thumbnails(source(i), i);
    if (Array.isArray(thumbnails)) return thumbnails[i];
    const src = srcOf(items?.[i]);
    return src ? <img src={src} alt="" draggable={false} className="size-full object-cover" /> : <span className="text-[13px] font-semibold tabular-nums">{i + 1}</span>;
  };

  const showPlay = playButton ?? autoplay;
  const showControls = (dots && lastIndex > 0) || arrows === 'below' || showPlay;
  const offset = size.vw ? offsetFor(index) : 0;

  return (
    <div
      ref={ref}
      role="region"
      aria-roledescription="carousel"
      aria-label={dom['aria-label'] ?? labels.carousel}
      className={cn('relative flex w-full min-w-0 flex-col gap-4', className)}
      style={{ ...colorVars(glass.colors), ...style }}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      {...dom}
    >
      <div
        ref={viewport}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={(e) => {
          if (suppressClick.current) {
            suppressClick.current = false;
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        aria-live={playing && !paused ? 'off' : 'polite'}
        className={cn(
          'relative overflow-hidden rounded-[inherit] outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--lg-text)',
          draggable && 'cursor-grab touch-pan-y active:cursor-grabbing',
          classNames.viewport,
        )}
      >
        <div
          className={cn('flex will-change-transform', classNames.track)}
          style={{
            gap,
            transform: `translate3d(${offset + dragX}px, 0, 0)`,
            transition: dragging ? 'none' : `transform ${duration}ms ${easing}`,
          }}
        >
          {slides.map((slide, i) => {
            const active = i === index;
            // Parallax: how far this slide sits from its resting spot, in slides (-1 … 1 for the neighbours).
            const away = drift && step > 0 ? Math.max(-1.5, Math.min(1.5, (offset + dragX - offsetFor(i)) / step)) : 0;
            return (
              <div
                key={slide?.key ?? i}
                data-lg-slide=""
                data-active={active || undefined}
                role="group"
                aria-roledescription="slide"
                aria-label={labels.slide(i + 1, count)}
                aria-current={active || undefined}
                onClick={lightbox && active ? () => setViewerOpen(true) : undefined}
                aria-haspopup={lightbox && active ? 'dialog' : undefined}
                title={lightbox && active ? labels.open : undefined}
                onClickCapture={
                  peekClickable && !startAligned && !active
                    ? (e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        goTo(i);
                      }
                    : undefined
                }
                className={cn(
                  'relative shrink-0 overflow-hidden select-none motion-reduce:transition-none',
                  ((!active && peekClickable && !startAligned) || (lightbox && active)) && 'cursor-pointer',
                  classNames.slide,
                  active && classNames.activeSlide,
                )}
                style={{
                  width: slideWidth,
                  height: slideHeight,
                  borderRadius: slideRadius,
                  opacity: active || startAligned ? 1 : inactiveOpacity,
                  scale: active || startAligned ? 1 : inactiveScale,
                  transition: `opacity ${duration}ms ${easing}, scale ${duration}ms ${easing}`,
                }}
              >
                {drift ? (
                  <div
                    className={cn('size-full', classNames.parallax)}
                    style={{
                      translate: `${(-away * drift * 50).toFixed(2)}% 0`,
                      scale: 1 + drift * Math.abs(away), // enough to cover the drift; the current slide stays at full size
                      transition: dragging ? 'none' : `translate ${duration}ms ${easing}, scale ${duration}ms ${easing}`,
                    }}
                  >
                    {slide}
                  </div>
                ) : (
                  slide
                )}
              </div>
            );
          })}
        </div>

        {arrows === 'sides' && (
          <>
            <GlassArrowButton
              {...glass}
              direction="left"
              size={controlSize}
              aria-label={labels.previous}
              onClick={() => goTo(index - 1)}
              disabled={!canPrev}
              className={cn('absolute top-1/2 left-3 -translate-y-1/2', classNames.arrows)}
            />
            <GlassArrowButton
              {...glass}
              direction="right"
              size={controlSize}
              aria-label={labels.next}
              onClick={() => goTo(index + 1)}
              disabled={!canNext}
              className={cn('absolute top-1/2 right-3 -translate-y-1/2', classNames.arrows)}
            />
          </>
        )}
      </div>

      {thumbnails && count > 1 && (
        <div ref={thumbRow} className={cn('flex gap-2 overflow-x-auto p-1 [scrollbar-width:none]', classNames.thumbnails)}>
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={labels.page(i + 1)}
              aria-current={i === index || undefined}
              onClick={() => goTo(Math.min(i, lastIndex))}
              className={cn(
                'grid shrink-0 cursor-pointer appearance-none place-items-center overflow-hidden rounded-[12px] border-0 bg-(--lg-field) p-0 text-inherit',
                'opacity-55 ring-2 ring-transparent transition-[opacity,box-shadow] duration-200 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current',
                'aria-[current]:opacity-100 aria-[current]:ring-current',
                classNames.thumbnail,
                i === index && classNames.activeThumbnail,
              )}
              style={{ width: thumbnailSize, height: thumbnailSize }}
            >
              {thumbFor(i)}
            </button>
          ))}
        </div>
      )}

      {lightbox && (
        <GlassLightbox
          {...glass}
          items={items ?? slides}
          renderItem={renderLightboxItem ?? (!items ? (node) => node : items.every(srcOf) ? undefined : (item, i) => renderItem?.(item, i, { active: true }))}
          open={viewerOpen}
          onOpenChange={setViewerOpen}
          index={index}
          onIndexChange={goTo}
          loop={loop}
          {...lightboxProps}
        />
      )}

      {showControls && (
        <div className={cn('grid grid-cols-[1fr_auto_1fr] items-center gap-3', classNames.controls)}>
          <span />
          {dots && lastIndex > 0 ? (
            <GlassPageDots
              {...glass}
              count={lastIndex + 1}
              value={index}
              onChange={goTo}
              getLabel={labels.page}
              progressDuration={playing ? interval : undefined}
              progressPaused={paused}
              className={classNames.dots}
            />
          ) : (
            <span />
          )}
          <div className="flex items-center justify-end gap-2.5">
            {arrows === 'below' && (
              <>
                <GlassArrowButton
                  {...glass}
                  direction="left"
                  size={controlSize}
                  aria-label={labels.previous}
                  onClick={() => goTo(index - 1)}
                  disabled={!canPrev}
                  className={classNames.arrows}
                />
                <GlassArrowButton
                  {...glass}
                  direction="right"
                  size={controlSize}
                  aria-label={labels.next}
                  onClick={() => goTo(index + 1)}
                  disabled={!canNext}
                  className={classNames.arrows}
                />
              </>
            )}
            {showPlay && (
              <GlassIconOrb
                {...glass}
                size={controlSize}
                icon={playing ? PAUSE_ICON : PLAY_ICON}
                aria-label={playing ? labels.pause : labels.play}
                onClick={() => setUserPaused(playing)}
                className={classNames.play}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
});
