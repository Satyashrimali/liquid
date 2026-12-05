import { forwardRef, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { splitGlassProps } from '../../context.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { cn } from '../../utils';
import { GlassSurface } from '../surfaces/GlassSurface';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * One word in a sentence that keeps changing: “Build something [fast / bold /
 * yours]”. Letters of the old word leave and the new one's arrive one by one,
 * sliding, flipping or blurring, while the space resizes smoothly to fit.
 * Put it on a glass pill with `surface`. With Reduce Motion the words just swap.
 *
 * @param {string[]} words
 * @param {number} [interval=2600] ms each word stays
 * @param {'slide'|'flip'|'blur'} [effect='slide']
 * @param {number} [stagger=28] ms between letters
 * @param {number} [duration=550] ms per letter
 * @param {boolean} [surface=false] sit the word on a glass pill (all glass settings apply)
 * @param {boolean} [paused]
 * @param {(index: number) => void} [onChange]
 * @param {{ word?, letter? }} [classNames]
 */
export const RotatingText = forwardRef(function RotatingText(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const { words = [], interval = 2600, effect = 'slide', stagger = 28, duration = 550, surface = false, paused = false, onChange, className, classNames = {}, style, ...dom } = rest;
  const reduce = useReducedMotion();
  const [state, setState] = useState({ cur: 0, prev: null });
  const [widths, setWidths] = useState([]);
  const measure = useRef(null);
  const changeRef = useRef(onChange);
  changeRef.current = onChange;

  useEffect(() => {
    if (paused || words.length < 2) return undefined;
    const id = setInterval(() => {
      setState((s) => {
        const cur = (s.cur + 1) % words.length;
        changeRef.current?.(cur);
        return { cur, prev: s.cur };
      });
    }, interval);
    return () => clearInterval(id);
  }, [paused, interval, words.length]);

  // Width of every word, so the space can resize to the next one.
  useIsoLayoutEffect(() => {
    const box = measure.current;
    if (!box) return undefined;
    const read = () => setWidths([...box.children].map((el) => el.getBoundingClientRect().width));
    read();
    const ro = new ResizeObserver(read);
    ro.observe(box);
    return () => ro.disconnect();
  }, [words.join('|')]);

  const letters = (word, dir, keyBase) =>
    [...word].map((ch, i) => (
      <span
        key={`${keyBase}-${i}`}
        className={cn('inline-block whitespace-pre', classNames.letter)}
        style={reduce ? undefined : { animation: `lg-rot-${dir}-${effect} ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${i * stagger}ms both` }}
      >
        {ch}
      </span>
    ));

  const word = words[state.cur] ?? '';
  const w = widths[state.cur];
  const body = (
    <span className={cn('relative inline-flex overflow-hidden align-bottom', classNames.word)} style={{ width: w ? Math.ceil(w) : undefined, transition: reduce ? undefined : `width ${duration + 150}ms cubic-bezier(0.22, 1, 0.36, 1)` }}>
      <span ref={measure} aria-hidden="true" className="pointer-events-none invisible absolute top-0 left-0 flex">
        {words.map((wd, i) => (
          <span key={i} className="whitespace-pre">
            {wd}
          </span>
        ))}
      </span>
      <span key={`cur-${state.cur}`} aria-hidden="true" className="inline-flex whitespace-pre">
        {letters(word, 'in', state.cur)}
      </span>
      {state.prev !== null && !reduce && (
        <span key={`prev-${state.prev}-${state.cur}`} aria-hidden="true" className="absolute top-0 left-0 inline-flex whitespace-pre">
          {letters(words[state.prev] ?? '', 'out', `p${state.prev}`)}
        </span>
      )}
      <span className="sr-only" aria-live="polite">
        {word}
      </span>
    </span>
  );

  if (surface) {
    return (
      <GlassSurface {...glass} ref={ref} as="span" radius={glass.radius ?? 14} className={cn('inline-flex items-center px-[0.35em] py-[0.05em] align-middle', className)} style={style} {...dom}>
        {body}
      </GlassSurface>
    );
  }
  return (
    <span ref={ref} className={cn('inline-flex', className)} style={style} {...dom}>
      {body}
    </span>
  );
});
