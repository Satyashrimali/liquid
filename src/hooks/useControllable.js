import { useCallback, useRef, useState } from 'react';

/**
 * State that can be controlled (value + onChange from the user) or
 * uncontrolled (defaultValue). `null` counts as a controlled value.
 * The setter accepts a value or an updater function, like useState.
 *
 * @template T
 * @param {T | undefined} value
 * @param {T} defaultValue
 * @param {(next: T) => void} [onChange]
 * @returns {[T, (next: T | ((prev: T) => T)) => void]}
 */
export function useControllable(value, defaultValue, onChange) {
  const [inner, setInner] = useState(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? value : inner;
  const latest = useRef(current);
  latest.current = current;
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const set = useCallback(
    (next) => {
      const v = typeof next === 'function' ? next(latest.current) : next;
      if (Object.is(v, latest.current)) return;
      latest.current = v;
      if (!controlled) setInner(v);
      onChangeRef.current?.(v);
    },
    [controlled],
  );

  return [current, set];
}
