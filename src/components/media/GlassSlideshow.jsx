import { Children, forwardRef, useCallback, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { useAutoplay } from '../../hooks/useAutoplay.js';
import { useControllable } from '../../hooks/useControllable.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { cn } from '../../utils';
import { GlassArrowButton } from '../actions/GlassArrowButton';
import { GlassIconOrb } from '../actions/GlassIconOrb';
import { GlassPageDots } from '../navigation/GlassPageDots';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export const SLIDESHOW_LABELS = {
  slideshow: 'Slideshow',
  slide: (n, total) => `${n} of ${total}`,
  previous: 'Previous slide',
  next: 'Next slide',
  play: 'Play',
  pause: 'Pause',
  page: (n) => `Go to slide ${n}`,
};

export const SLIDESHOW_EFFECTS = ['fade', 'slide', 'zoom', 'kenburns', 'blur', 'wipe', 'stack', 'flip'];

/** Ken Burns drift for slide i: a different direction each time. */
const DRIFTS = [
  ['-3%', '-2%'],
  ['3%', '-1.5%'],
  ['-2%', '2%'],
  ['2.5%', '2%'],
];

/**
 * Styles for the three moments of a transition.
 *   from – where the incoming slide starts
 *   to   – where the outgoing slide ends
 * The current slide always settles at none / opacity 1.
 */
function effectStyles(effect, dir) {
  switch (effect) {
    case 'slide':
      return { from: { transform: `translate3d(${dir * 100}%, 0, 0)` }, to: { transform: `translate3d(${-dir * 100}%, 0, 0)` } };
    case 'zoom':
      return { from: { opacity: 0, transform: 'scale(1.15)' }, to: { opacity: 1, transform: 'scale(0.94)' } };
    case 'blur':
      return { from: { opacity: 0, filter: 'blur(28px)', transform: 'scale(1.05)' }, to: { opacity: 1, filter: 'blur(10px)' } };
    case 'wipe':
      return {
        from: { clipPath: dir > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' },
        to: { transform: `translate3d(${-dir * 14}%, 0, 0)` },
      };
    case 'stack':
      return {
        from: { transform: `translate3d(${dir * 100}%, 0, 0)` },
        to: { transform: 'scale(0.86)', opacity: 0.35, filter: 'brightness(0.6)' },
      };
    case 'flip':
      return {
        from: { transform: `perspective(1600px) rotateY(${dir * 70}deg) scale(0.9)`, opacity: 0 },
        to: { transform: `perspective(1600px) rotateY(${-dir * 70}deg) scale(0.9)`, opacity: 0 },
      };
    default: // fade, kenburns
      return { from: { opacity: 0 }, to: { opacity: 1 } };
  }
}
const SETTLED = { opacity: 1, transform: 'none', filter: 'none', clipPath: 'inset(0 0 0 0)' };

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

/** The default caption: kicker, title and text, each rising in a moment after the last. */
function defaultCaption(item) {
  if (!item || typeof item !== 'object' || !(item.title || item.text || item.kicker)) return null;
  return [
    item.kicker && (
      <div key="k" className="text-[12px] font-semibold tracking-[0.14em] text-white/75 uppercase">
        {item.kicker}
      </div>
    ),
    item.title && (
      <div key="t" className="text-[clamp(26px,4.4vw,52px)] leading-[1.05] font-semibold tracking-tight">
        {item.title}
      </div>
    ),
    item.text && (
      <div key="x" className="max-w-[46ch] text-[clamp(14px,1.4vw,17px)] leading-relaxed text-white/80">
        {item.text}
      </div>
    ),
  ].filter(Boolean);
}

/**
 * Full slides that replace each other with a transition — fade, slide, zoom,
 * Ken Burns, blur, wipe, stack or flip — and captions that rise in after each
 * slide arrives. Autoplays with the current glass dot filling up as a timer;
 * glass arrows and a play / pause orb sit on the slides or under them.
 * Swipe, arrow keys, pause on hover. With Reduce Motion it cross-fades and
 * starts paused.
 *
 * @param {any[]} [items] image URLs, { src, alt?, kicker?, title?, text? } objects, or anything with renderItem
 * @param {(item, index, { active }) => ReactNode} [renderItem] custom slide content
 * @param {(item, index) => ReactNode} [renderCaption] custom caption (each direct child rises in on its own)
 * @param {ReactNode} [children] one child per slide, instead of items
 * @param {number} [index] / [defaultIndex=0] / [onIndexChange]
 * @param {'fade'|'slide'|'zoom'|'kenburns'|'blur'|'wipe'|'stack'|'flip'} [effect='kenburns']
 * @param {number} [duration=1000] ms transition
 * @param {string} [easing]
 * @param {boolean} [autoplay=true] / [interval=6000]
 * @param {boolean} [pauseOnHover=true]
 * @param {boolean} [loop=true]
 * @param {string|number} [aspectRatio='16 / 9'] / [height] size of the frame
 * @param {number|string} [slideRadius=28]
 * @param {'overlay'|'below'|'none'} [controls='overlay']
 * @param {boolean} [dots=true] / [arrows=true] / [playButton=autoplay]
 * @param {boolean} [shade=true] darken the bottom of the slide behind the caption
 * @param {'bottom-left'|'bottom'|'center'} [captionPosition='bottom-left']
 * @param {number} [kenBurnsScale=1.14]
 * @param {boolean} [swipe=true]
 * @param {'xs'|'sm'|'md'|'lg'} [controlSize='sm']
 * @param {Ref<{ next, prev, goTo, play, pause }>} [apiRef]
 * @param {Partial<typeof SLIDESHOW_LABELS>} [labels]
 * @param {{ frame?, slide?, media?, caption?, controls?, dots?, arrows?, play? }} [classNames]
 */
export const GlassSlideshow = forwardRef(function GlassSlideshow(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    items,
    renderItem,
    renderCaption,
    children,
    index: indexProp,
    defaultIndex = 0,
    onIndexChange,
    effect: effectProp = 'kenburns',
    duration: durationProp = 1000,
    easing = 'cubic-bezier(0.65, 0, 0.25, 1)',
    autoplay = true,
    interval = 6000,
    pauseOnHover = true,
    loop = true,
    aspectRatio = '16 / 9',
    height,
    slideRadius = 28,
    controls = 'overlay',
    dots = true,
    arrows = true,
    playButton,
    shade = true,
    captionPosition = 'bottom-left',
    kenBurnsScale = 1.14,
    swipe = true,
    controlSize = 'sm',
    apiRef,
    labels: labelsProp,
    className,
    classNames = {},
    style,
    ...dom
  } = rest;

  const labels = { ...SLIDESHOW_LABELS, ...labelsProp };
  const reduce = useReducedMotion();
  const effect = reduce ? 'fade' : effectProp;
  const duration = reduce ? 300 : durationProp;
  const slides = items ? items.map((item, i) => item) : Children.toArray(children);
  const count = slides.length;

  const [rawIndex, setIndex] = useControllable(indexProp, defaultIndex, onIndexChange);
  const index = count ? Math.min(Math.max(0, rawIndex ?? 0), count - 1) : 0;

  // Transition state: which slide is leaving, which way, and whether the move has started.
  const [view, setView] = useState({ cur: index, prev: null, dir: 1, run: true });
  const dirHint = useRef(0);
  if (view.cur !== index) {
    const forward = dirHint.current || (index > view.cur ? 1 : -1);
    dirHint.current = 0;
    setView({ cur: index, prev: view.cur, dir: forward, run: false });
  }
  const frame = useRef(null);
  useIsoLayoutEffect(() => {
    if (view.run) return;
    void frame.current?.offsetWidth; // commit the start position, so the browser animates from it
    setView((v) => ({ ...v, run: true }));
  }, [view.run]);

  const goTo = useCallback(
    (i, dir) => {
      if (!count) return;
      const next = loop ? ((i % count) + count) % count : Math.min(Math.max(0, i), count - 1);
      dirHint.current = dir ?? 0;
      setIndex(next);
    },
    [count, loop, setIndex],
  );
  const next = () => goTo(index + 1, 1);
  const prev = () => goTo(index - 1, -1);

  const [hovered, setHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  useEffect(() => {
    if (reduce) setUserPaused(true);
  }, [reduce]);
  const playing = autoplay && !userPaused && count > 1;
  const paused = pauseOnHover && hovered;
  useAutoplay({ enabled: playing, paused, interval, resetKey: index, onTick: () => (loop || index < count - 1 ? goTo(index + 1, 1) : setUserPaused(true)) });

  useImperativeHandle(apiRef, () => ({ next, prev, goTo, play: () => setUserPaused(false), pause: () => setUserPaused(true) }));

  const drag = useRef(null);
  const onPointerDown = (e) => {
    if (!swipe || e.button !== 0) return;
    drag.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - d.y)) (dx < 0 ? next : prev)();
  };
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    }
  };

  const fx = effectStyles(effect, view.dir);
  const transition = ['opacity', 'transform', 'filter', 'clip-path'].map((p) => `${p} ${duration}ms ${easing}`).join(', ');

  const slideStyle = (i) => {
    if (i === view.cur) return { zIndex: 2, ...(view.run ? SETTLED : { ...SETTLED, ...fx.from }), transition: view.run ? transition : 'none' };
    if (i === view.prev) return { zIndex: 1, ...(view.run ? { ...SETTLED, ...fx.to } : SETTLED), transition: view.run ? transition : 'none' };
    return { zIndex: 0, opacity: 0, visibility: 'hidden', transition: 'none' };
  };

  const content = (item, i) => {
    if (renderItem) return renderItem(item, i, { active: i === view.cur });
    if (!items) return item;
    const src = typeof item === 'string' ? item : item?.src;
    return src ? <img src={src} alt={item?.alt ?? ''} draggable={false} className="size-full object-cover" /> : null;
  };

  const captionItem = items ? items[view.cur] : null;
  const caption = renderCaption ? renderCaption(captionItem ?? slides[view.cur], view.cur) : defaultCaption(captionItem);
  const captionParts = Children.toArray(caption);
  const showPlay = playButton ?? autoplay;
  const overlay = controls === 'overlay';
  const kbDuration = interval + duration;

  const dotsEl = dots && count > 1 && (
    <GlassPageDots
      {...glass}
      surface={overlay}
      count={count}
      value={index}
      onChange={(i) => goTo(i, i > index ? 1 : -1)}
      getLabel={labels.page}
      progressDuration={playing ? interval : undefined}
      progressPaused={paused}
      className={classNames.dots}
    />
  );
  const playEl = showPlay && count > 1 && (
    <GlassIconOrb
      {...glass}
      size={controlSize}
      icon={playing ? PAUSE_ICON : PLAY_ICON}
      aria-label={playing ? labels.pause : labels.play}
      onClick={() => setUserPaused(playing)}
      className={classNames.play}
    />
  );
  const arrow = (dir, extra) => (
    <GlassArrowButton
      {...glass}
      direction={dir < 0 ? 'left' : 'right'}
      size={controlSize}
      aria-label={dir < 0 ? labels.previous : labels.next}
      onClick={dir < 0 ? prev : next}
      disabled={!loop && (dir < 0 ? index === 0 : index === count - 1)}
      className={cn(extra, classNames.arrows)}
    />
  );

  const captionPlace =
    captionPosition === 'center'
      ? 'inset-0 items-center justify-center text-center'
      : captionPosition === 'bottom'
        ? 'inset-x-0 bottom-0 items-center text-center'
        : 'inset-x-0 bottom-0 items-start text-left';

  return (
    <div
      ref={ref}
      role="region"
      aria-roledescription="carousel"
      aria-label={dom['aria-label'] ?? labels.slideshow}
      className={cn('relative flex w-full min-w-0 flex-col gap-4', className)}
      style={{ ...colorVars(glass.colors), ...style }}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      {...dom}
    >
      <div
        ref={frame}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (drag.current = null)}
        aria-live={playing && !paused ? 'off' : 'polite'}
        className={cn(
          'relative isolate w-full overflow-hidden bg-black text-white outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--lg-text)',
          swipe && 'touch-pan-y',
          classNames.frame,
        )}
        style={{ aspectRatio: height ? undefined : aspectRatio, height, borderRadius: slideRadius, '--lg-play': paused || !playing ? 'paused' : 'running' }}
      >
        {slides.map((item, i) => {
          const live = i === view.cur || i === view.prev;
          const [kx, ky] = DRIFTS[i % DRIFTS.length];
          return (
            <div
              key={item?.key ?? item?.id ?? i}
              role="group"
              aria-roledescription="slide"
              aria-label={labels.slide(i + 1, count)}
              aria-hidden={i !== view.cur || undefined}
              inert={i !== view.cur || undefined}
              className={cn('absolute inset-0 overflow-hidden will-change-transform', classNames.slide)}
              style={slideStyle(i)}
            >
              <div
                className={cn('size-full', effect === 'kenburns' && live && 'lg-kenburns', classNames.media)}
                style={effect === 'kenburns' ? { '--lg-kb-duration': `${kbDuration}ms`, '--lg-kb-scale': kenBurnsScale, '--lg-kb-x': kx, '--lg-kb-y': ky } : undefined}
              >
                {content(item, i)}
              </div>
            </div>
          );
        })}

        {shade && captionParts.length > 0 && (
          <div
            className="pointer-events-none absolute inset-0 z-[3]"
            style={{
              background:
                captionPosition === 'center'
                  ? 'radial-gradient(ellipse at center, rgb(0 0 0 / 0.45), transparent 70%)'
                  : 'linear-gradient(to top, rgb(0 0 0 / 0.7), rgb(0 0 0 / 0.25) 40%, transparent 65%)',
            }}
          />
        )}

        {captionParts.length > 0 && (
          <div
            key={view.cur}
            className={cn('pointer-events-none absolute z-[4] flex flex-col gap-2.5 p-[clamp(20px,4vw,48px)]', overlay && captionPosition !== 'center' && 'pb-20', captionPlace, classNames.caption)}
          >
            {captionParts.map((part, k) => (
              <div key={k} className="lg-rise-in pointer-events-auto" style={{ animationDelay: `${Math.round(duration * 0.35 + k * 120)}ms` }}>
                {part}
              </div>
            ))}
          </div>
        )}

        {overlay && (
          <>
            {arrows && count > 1 && (
              <>
                {arrow(-1, 'absolute top-1/2 left-3 z-[5] -translate-y-1/2')}
                {arrow(1, 'absolute top-1/2 right-3 z-[5] -translate-y-1/2')}
              </>
            )}
            <div className={cn('pointer-events-none absolute inset-x-0 bottom-0 z-[5] grid grid-cols-[1fr_auto_1fr] items-center gap-3 p-4', classNames.controls)}>
              <span />
              <div className="pointer-events-auto">{dotsEl}</div>
              <div className="pointer-events-auto flex justify-end">{playEl}</div>
            </div>
          </>
        )}
      </div>

      {controls === 'below' && (
        <div className={cn('grid grid-cols-[1fr_auto_1fr] items-center gap-3', classNames.controls)}>
          <span />
          {dotsEl || <span />}
          <div className="flex items-center justify-end gap-2.5">
            {arrows && count > 1 && (
              <>
                {arrow(-1)}
                {arrow(1)}
              </>
            )}
            {playEl}
          </div>
        </div>
      )}
    </div>
  );
});
