import { Children, forwardRef, useCallback, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import { splitGlassProps } from '../context.js';
import { useAutoplay } from '../hooks/useAutoplay.js';
import { useControllable } from '../hooks/useControllable.js';
import { cn } from '../utils';
import { GlassArrowButton } from './GlassArrowButton';
import { GlassIconOrb } from './GlassIconOrb';
import { GlassPageDots } from './GlassPageDots';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export const CAROUSEL_LABELS = {
  carousel: 'Carousel',
  slide: (n, total) => `${n} of ${total}`,
  previous: 'Previous slide',
  next: 'Next slide',
  play: 'Play',
  pause: 'Pause',
  page: (n) => `Go to slide ${n}`,
};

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
 * @param {import('react').Ref<{ next, prev, goTo, play, pause }>} [apiRef] imperative controls
 * @param {Partial<typeof CAROUSEL_LABELS>} [labels]
 * @param {{ viewport?, track?, slide?, activeSlide?, controls?, dots?, arrows?, play? }} [classNames]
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
      style={style}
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
            return (
              <div
                key={slide?.key ?? i}
                data-lg-slide=""
                data-active={active || undefined}
                role="group"
                aria-roledescription="slide"
                aria-label={labels.slide(i + 1, count)}
                aria-current={active || undefined}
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
                  !active && peekClickable && !startAligned && 'cursor-pointer',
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
                {slide}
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
