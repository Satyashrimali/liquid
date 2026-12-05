import { Children, forwardRef, useCallback, useEffect, useRef, useState } from 'react';
import { useInView } from '../../hooks/useInView.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { cn } from '../../utils';

export const SPLIT_TEXT_EFFECTS = ['rise', 'mask', 'blur', 'flip', 'scale', 'drop', 'swing'];

/** How a letter (or word) looks before it arrives. */
function hiddenStyle(effect) {
  switch (effect) {
    case 'mask':
      return { transform: 'translate3d(0, 105%, 0)' };
    case 'blur':
      return { opacity: 0, filter: 'blur(12px)', transform: 'translate3d(0, 0.15em, 0) scale(1.15)' };
    case 'flip':
      return { opacity: 0, transform: 'perspective(400px) rotateX(-95deg)', transformOrigin: '50% 100%' };
    case 'scale':
      return { opacity: 0, transform: 'scale(0.2)' };
    case 'drop':
      return { opacity: 0, transform: 'translate3d(0, -0.9em, 0) rotate(-8deg)' };
    case 'swing':
      return { opacity: 0, transform: 'perspective(400px) rotateY(80deg) translate3d(0.3em, 0, 0)', transformOrigin: '0 50%' };
    default: // rise
      return { opacity: 0, transform: 'translate3d(0, 0.7em, 0)' };
  }
}
const SHOWN = { opacity: 1, filter: 'none', transform: 'none' };

/**
 * A headline that arrives letter by letter (or word by word): rising, sliding
 * up from a mask, sharpening out of a blur, flipping up, popping, dropping in
 * or swinging open. Starts when it scrolls into view, on mount, or on hover.
 * Screen readers get the plain text. With Reduce Motion it fades in at once.
 *
 * @param {string} children the text
 * @param {'chars'|'words'} [by='chars'] split into letters or words
 * @param {'rise'|'mask'|'blur'|'flip'|'scale'|'drop'|'swing'} [effect='rise']
 * @param {number} [stagger=30] ms between pieces
 * @param {number} [duration=700] ms per piece
 * @param {number} [delay=0] ms before the first
 * @param {string} [easing] CSS timing function (a springy overshoot by default)
 * @param {'view'|'mount'|'hover'} [trigger='view'] hover plays it on mount and again on every hover
 * @param {boolean} [once=true] with trigger view: play once
 * @param {boolean} [show] control it yourself
 * @param {() => void} [onComplete]
 * @param {Ref | Element} [scrollContainer]
 * @param {import('react').ElementType} [as='span']
 * @param {{ word?, piece? }} [classNames]
 */
export const SplitText = forwardRef(function SplitText(
  {
    children,
    by = 'chars',
    effect = 'rise',
    stagger = 30,
    duration = 700,
    delay = 0,
    easing,
    trigger = 'view',
    once = true,
    show,
    onComplete,
    scrollContainer,
    as: Tag = 'span',
    className,
    classNames = {},
    ...dom
  },
  forwardedRef,
) {
  const inner = useRef(null);
  const ref = useCallback(
    (node) => {
      inner.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    },
    [forwardedRef],
  );
  const reduce = useReducedMotion();
  const inView = useInView(inner, { threshold: 0.3, once, scrollContainer, enabled: trigger === 'view' && show === undefined });
  const [mounted, setMounted] = useState(false);
  const [replay, setReplay] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const shown = show ?? (trigger === 'view' ? inView : mounted && !replay);
  // Hover replays it: hide instantly, then play again on the next frames.
  const replayNow = () => {
    setReplay(true);
    requestAnimationFrame(() => requestAnimationFrame(() => setReplay(false)));
  };
  const text = Children.toArray(children).filter((c) => typeof c === 'string' || typeof c === 'number').join('');
  const words = text.split(/(\s+)/);
  const total = by === 'words' ? words.filter((w) => w.trim()).length : text.replace(/\s/g, '').length;
  const ease = easing ?? (effect === 'scale' || effect === 'drop' ? 'cubic-bezier(0.34, 1.56, 0.64, 1)' : 'cubic-bezier(0.22, 1, 0.36, 1)');

  const doneRef = useRef(onComplete);
  doneRef.current = onComplete;
  useEffect(() => {
    if (!shown) return undefined;
    const id = setTimeout(() => doneRef.current?.(), delay + (total - 1) * stagger + duration);
    return () => clearTimeout(id);
  }, [shown, delay, total, stagger, duration]);

  let n = 0;
  const piece = (content, key) => {
    const i = n++;
    const style = reduce
      ? { opacity: shown ? 1 : 0, transition: 'opacity 300ms ease-out' }
      : {
          ...(shown ? SHOWN : hiddenStyle(effect)),
          transition: shown ? ['opacity', 'transform', 'filter'].map((p) => `${p} ${duration}ms ${ease} ${delay + i * stagger}ms`).join(', ') : 'none',
          willChange: 'transform, opacity',
        };
    return (
      <span key={key} className={cn('inline-block whitespace-pre', classNames.piece)} style={style}>
        {content}
      </span>
    );
  };

  return (
    <Tag
      ref={ref}
      aria-label={text}
      className={className}
      onPointerEnter={trigger === 'hover' ? replayNow : undefined}
      {...dom}
    >
      {words.map((word, w) => {
        if (!word) return null;
        if (/^\s+$/.test(word)) return <span key={w} aria-hidden="true">{word}</span>;
        return (
          <span
            key={w}
            aria-hidden="true"
            className={cn('inline-block whitespace-nowrap', effect === 'mask' && 'overflow-hidden pb-[0.08em] align-top', classNames.word)}
          >
            {by === 'words' ? piece(word, 'w') : [...word].map((ch, c) => piece(ch, c))}
          </span>
        );
      })}
    </Tag>
  );
});
