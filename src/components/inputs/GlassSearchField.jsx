import { forwardRef, useEffect, useId, useState } from 'react';
import { useControllable } from '../../hooks/useControllable.js';
import { cn } from '../../utils';
import { GlassTextField } from './GlassTextField';

export const SEARCH_FIELD_LABELS = { placeholder: 'Search', clear: 'Clear search' };

const SEARCH_ICON = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

const isMac = () => typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

/** 'mod+k' → { key: 'k', mod: true }. mod is ⌘ on Apple devices, Ctrl elsewhere. */
const parseShortcut = (s) => ({ key: s.split('+').at(-1).toLowerCase(), mod: /(^|\+)(mod|meta|cmd|ctrl)\+/i.test(s) });

/**
 * Search box: a GlassTextField with a magnifier, a clear button, Enter to
 * submit and an optional keyboard shortcut that focuses it from anywhere
 * ('/' or 'mod+k', shown as a key hint while empty). Escape clears it.
 * Takes every GlassTextField prop.
 *
 * @param {string} [value] / [defaultValue] / [onChange] controlled or not; onChange(value, event)
 * @param {(value: string) => void} [onSubmit] Enter pressed
 * @param {string} [shortcut] '/', 'mod+k'… (mod = ⌘ on Mac, Ctrl elsewhere)
 * @param {import('react').ReactNode} [leading] replaces the magnifier (null hides it)
 * @param {Partial<typeof SEARCH_FIELD_LABELS & { shortcut: string }>} [labels] shortcut = the hint text
 * @param {{ kbd?, ...GlassTextField classNames }} [classNames]
 */
export const GlassSearchField = forwardRef(function GlassSearchField(props, ref) {
  const { value, defaultValue, onChange, onSubmit, shortcut, leading = SEARCH_ICON, clearable = true, trailing, labels, classNames = {}, placeholder, onKeyDown, id: idProp, ...rest } = props;
  const L = { ...SEARCH_FIELD_LABELS, ...labels };
  const autoId = useId();
  const id = idProp ?? autoId;
  const [text, setText] = useControllable(value, defaultValue ?? '');
  const [hint, setHint] = useState(null); // platform-specific, so set after mount (no hydration mismatch)

  useEffect(() => {
    if (!shortcut) return undefined;
    const { key, mod } = parseShortcut(shortcut);
    setHint(L.shortcut ?? (mod ? `${isMac() ? '⌘' : 'Ctrl '}${key.toUpperCase()}` : key));
    const onKey = (e) => {
      if (e.key.toLowerCase() !== key || (mod ? !(isMac() ? e.metaKey : e.ctrlKey) : e.metaKey || e.ctrlKey || e.altKey)) return;
      // A bare key ('/') must not steal typing from another field.
      if (!mod && e.target.closest?.('input, textarea, select, [contenteditable="true"]')) return;
      e.preventDefault();
      document.getElementById(id)?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [shortcut, id, L.shortcut]);

  const change = (next, e) => {
    setText(next);
    onChange?.(next, e);
  };

  return (
    <GlassTextField
      ref={ref}
      {...rest}
      id={id}
      type="search"
      enterKeyHint="search"
      autoComplete="off"
      placeholder={placeholder ?? L.placeholder}
      value={text}
      onChange={change}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.defaultPrevented) return;
        if (e.key === 'Enter') onSubmit?.(text);
        if (e.key === 'Escape' && text) {
          e.preventDefault();
          change('');
        }
      }}
      leading={leading}
      clearable={clearable}
      labels={{ clear: L.clear }}
      classNames={{ ...classNames, input: cn('lg-search', classNames.input) }}
      trailing={
        trailing ??
        (hint && !text ? (
          <kbd className={cn('rounded-[6px] px-1.5 py-0.5 font-[inherit] text-[0.8em] leading-none text-(--lg-muted) ring-1 ring-(--lg-divider)', classNames.kbd)}>{hint}</kbd>
        ) : undefined)
      }
    />
  );
});
