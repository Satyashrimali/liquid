import { forwardRef, useCallback, useRef, useState } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { useElementWidth } from '../../hooks/useElementWidth.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { useScrollProgress } from '../../hooks/useScrollProgress.js';
import { resolveContainer, scrollToElement } from '../../lib/scroll.js';
import { cn } from '../../utils';
import { GlassPageDots } from '../navigation/GlassPageDots';

export const SHOWCASE_TRANSITIONS = ['fade', 'slide', 'zoom', 'blur', 'wipe'];

/** Style of media layer i while step `active` is current. */
function mediaStyle(transition, i, active, reduce) {
  const on = i === active;
  if (reduce || transition === 'fade') return { opacity: on ? 1 : 0 };
  const after = i > active;
  switch (transition) {
    case 'slide':
      return { opacity: on ? 1 : 0, transform: on ? 'none' : `translate3d(0, ${after ? 8 : -8}%, 0) scale(0.98)` };
    case 'zoom':
      return { opacity: on ? 1 : 0, transform: on ? 'none' : `scale(${after ? 1.12 : 0.92})` };
    case 'blur':
      return { opacity: on ? 1 : 0, filter: on ? 'none' : 'blur(18px)', transform: on ? 'none' : 'scale(1.04)' };
    case 'wipe':
      // Later steps wipe up over earlier ones.
      return { clipPath: after ? 'inset(100% 0 0 0)' : 'inset(0 0 0 0)', transform: i < active ? 'scale(0.96)' : 'none' };
    default:
      return { opacity: on ? 1 : 0 };
  }
}

/** A string is an image URL. */
const mediaNode = (media, alt) => (typeof media === 'string' ? <img src={media} alt={alt ?? ''} draggable={false} className="size-full object-cover" /> : media);

/**
 * The product-page feature tour: text steps scroll by on one side while a
 * pinned media panel on the other changes to match the step you're reading.
 * Glass page dots on the panel show where you are and jump to a step.
 * Narrow spaces stack it: the media pins to the top, the steps scroll under.
 *
 * @param {{ id?, eyebrow?, title, text?, media, alt? }[]} steps media is an image URL or any node
 * @param {(step, index, { active }) => ReactNode} [renderStep] replace the default step text
 * @param {(step, index, { active }) => ReactNode} [renderMedia] replace the default media
 * @param {'right'|'left'} [mediaPosition='right']
 * @param {'fade'|'slide'|'zoom'|'blur'|'wipe'} [transition='fade'] how the media changes
 * @param {number} [mediaHeight=0.72] media panel height, as a share of the view
 * @param {number|string} [mediaRadius=28]
 * @param {number} [stepHeight=0.75] minimum height of each step, as a share of the view
 * @param {number} [inactiveOpacity=0.3] opacity of steps you're not reading
 * @param {boolean} [dots=true] glass page dots on the media
 * @param {number} [duration=700] ms media transition
 * @param {number} [stackBelow=760] px width under which it stacks
 * @param {(index: number) => void} [onStepChange]
 * @param {Ref | Element} [scrollContainer] default: the window
 * @param {{ text?, step?, activeStep?, eyebrow?, title?, body?, media?, mediaLayer?, dots? }} [classNames]
 */
export const ScrollShowcase = forwardRef(function ScrollShowcase(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    steps = [],
    renderStep,
    renderMedia,
    mediaPosition = 'right',
    transition = 'fade',
    mediaHeight = 0.72,
    mediaRadius = 28,
    stepHeight = 0.75,
    inactiveOpacity = 0.3,
    dots = true,
    duration = 700,
    stackBelow = 760,
    onStepChange,
    scrollContainer,
    className,
    classNames = {},
    style,
    ...dom
  } = rest;

  const root = useRef(null);
  const stepEls = useRef([]);
  const [measureRef, width] = useElementWidth();
  const [active, setActive] = useState(0);
  const [vh, setVh] = useState(null);
  const reduce = useReducedMotion();
  const stacked = width !== null && width < stackBelow;

  const setRoot = useCallback(
    (node) => {
      root.current = node;
      measureRef(node);
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    },
    [ref, measureRef],
  );

  const changeRef = useRef(onStepChange);
  changeRef.current = onStepChange;
  useScrollProgress(
    root,
    ({ vh: h }) => {
      setVh((prev) => (prev === h ? prev : h));
      const container = resolveContainer(scrollContainer);
      const boxTop = container ? container.getBoundingClientRect().top : 0;
      // The current step is the last one whose top has passed the reading line.
      const line = stacked ? h * (mediaHeight * 0.6 + 0.25) : h * 0.55;
      let next = 0;
      stepEls.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top - boxTop <= line) next = i;
      });
      setActive((prev) => {
        if (prev !== next) changeRef.current?.(next);
        return next;
      });
    },
    { scrollContainer },
  );

  const goTo = (i) => {
    const el = stepEls.current[i];
    if (el) scrollToElement(el, resolveContainer(scrollContainer), stacked ? 0.75 : 0.5);
  };

  const view = vh ?? 800;
  const panelH = Math.round(view * (stacked ? Math.min(mediaHeight, 0.45) : mediaHeight));
  const ease = 'cubic-bezier(0.22, 1, 0.36, 1)';

  const media = (
    <div
      className={cn('relative w-full overflow-hidden bg-black/30', classNames.media)}
      style={{ height: panelH, borderRadius: mediaRadius, isolation: 'isolate' }}
    >
      {steps.map((step, i) => (
        <div
          key={step.id ?? i}
          aria-hidden={i !== active || undefined}
          className={cn('absolute inset-0', classNames.mediaLayer)}
          style={{
            zIndex: transition === 'wipe' ? i : i === active ? 1 : 0,
            transition: `opacity ${duration}ms ${ease}, transform ${duration}ms ${ease}, filter ${duration}ms ${ease}, clip-path ${duration}ms ${ease}`,
            ...mediaStyle(transition, i, active, reduce),
          }}
        >
          {renderMedia ? renderMedia(step, i, { active: i === active }) : mediaNode(step.media, step.alt)}
        </div>
      ))}
      {dots && steps.length > 1 && (
        <div className="absolute inset-x-0 bottom-4 z-50 flex justify-center">
          <GlassPageDots {...glass} surface count={steps.length} value={active} onChange={goTo} getLabel={(n) => `Step ${n}`} className={classNames.dots} />
        </div>
      )}
    </div>
  );

  const stepBlock = (step, i) => {
    const on = i === active;
    return (
      <div
        key={step.id ?? i}
        ref={(el) => (stepEls.current[i] = el)}
        aria-current={on ? 'step' : undefined}
        className={cn('flex flex-col justify-center', classNames.step, on && classNames.activeStep)}
        style={{
          minHeight: Math.round(view * (stacked ? Math.max(0.5, stepHeight * 0.8) : stepHeight)),
          opacity: on ? 1 : inactiveOpacity,
          transition: `opacity 400ms ${ease}`,
        }}
      >
        {renderStep ? (
          renderStep(step, i, { active: on })
        ) : (
          <>
            {step.eyebrow && <div className={cn('mb-3 text-[13px] font-semibold tracking-wide text-(--lg-accent) uppercase', classNames.eyebrow)}>{step.eyebrow}</div>}
            <h3 className={cn('m-0 text-[clamp(24px,3.2vw,36px)] leading-tight font-semibold tracking-tight', classNames.title)}>{step.title}</h3>
            {step.text && <p className={cn('mt-3 mb-0 max-w-[44ch] text-[16px] leading-relaxed text-(--lg-muted)', classNames.body)}>{step.text}</p>}
          </>
        )}
      </div>
    );
  };

  if (stacked) {
    return (
      <div ref={setRoot} className={cn('relative', className)} style={{ ...colorVars(glass.colors), ...style }} {...dom}>
        <div className="sticky top-0 z-10 pt-3 pb-2" style={{ top: 0 }}>
          {media}
        </div>
        <div className={cn('flex flex-col px-1', classNames.text)} style={{ paddingBottom: view * 0.3 }}>
          {steps.map(stepBlock)}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={setRoot}
      className={cn('relative grid items-start gap-[clamp(24px,5vw,72px)]', className)}
      style={{ gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.15fr)', ...colorVars(glass.colors), ...style }}
      {...dom}
    >
      <div className={cn('flex flex-col', classNames.text)} style={{ order: mediaPosition === 'left' ? 2 : 1, padding: `${Math.round(view * 0.12)}px 0` }}>
        {steps.map(stepBlock)}
      </div>
      <div className="sticky" style={{ order: mediaPosition === 'left' ? 1 : 2, top: Math.round((view - panelH) / 2) }}>
        {media}
      </div>
    </div>
  );
});
