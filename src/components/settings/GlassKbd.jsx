import { forwardRef, useEffect, useState } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { formatShortcut, isMac } from '../../lib/keys.js';
import { cn } from '../../utils';

const SIZES = {
  sm: { key: 'min-w-[1.6em] h-[1.6em] px-[0.35em] text-[11px] rounded-[5px]', gap: 'gap-0.5' },
  md: { key: 'min-w-[1.7em] h-[1.7em] px-[0.4em] text-[12px] rounded-[6px]', gap: 'gap-1' },
  lg: { key: 'min-w-[1.8em] h-[1.8em] px-[0.45em] text-[14px] rounded-[7px]', gap: 'gap-1' },
};

/**
 * A keyboard shortcut, written the way the person's platform writes it:
 * keys="mod+shift+," shows ⌘ ⇧ , on a Mac and Ctrl + Shift + , elsewhere.
 * Each key on a little keycap, or as plain muted text.
 *
 * @param {string | string[]} [keys] e.g. 'mod+k', 'shift+enter', ['ctrl', 'alt', 'del']; or pass children
 * @param {'keycap'|'plain'} [appearance='keycap']
 * @param {boolean} [mac] force Mac or other key names (default: detect)
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {object} [colors] { text, muted, border, field (keycap fill) }
 * @param {{ root?, key?, separator? }} [classNames]
 */
export const GlassKbd = forwardRef(function GlassKbd(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const { keys, children, appearance = 'keycap', mac, size = 'md', classNames = {}, className, style, ...dom } = rest;
  // Detect the platform after mounting, so server and first client render match.
  const [onMac, setOnMac] = useState(mac ?? false);
  useEffect(() => setOnMac(mac ?? isMac()), [mac]);

  const S = SIZES[size] ?? SIZES.md;
  const list = keys != null ? formatShortcut(keys, onMac) : null;
  const label = list ? list.join(onMac ? '' : '+') : undefined;

  if (appearance === 'plain')
    return (
      <kbd ref={ref} className={cn('font-[inherit] text-(--lg-muted)', classNames.root, className)} style={{ ...colorVars(glass.colors), ...style }} {...dom}>
        {children ?? label}
      </kbd>
    );

  return (
    <kbd
      ref={ref}
      aria-label={label}
      className={cn('inline-flex items-center align-middle font-[inherit] text-(--lg-text)', S.gap, classNames.root, className)}
      style={{ ...colorVars(glass.colors), ...style }}
      {...dom}
    >
      {(list ?? [children]).map((k, i) => (
        <span key={i} className="contents">
          {i > 0 && !onMac && (
            <span aria-hidden="true" className={cn('text-[0.8em] text-(--lg-muted)', classNames.separator)}>
              +
            </span>
          )}
          <kbd
            aria-hidden={list ? 'true' : undefined}
            className={cn(
              'inline-grid place-items-center border border-(--lg-solid-border) bg-(--lg-field) font-sans leading-none font-medium shadow-[inset_0_-1px_0_var(--lg-solid-border)]',
              S.key,
              classNames.key,
            )}
          >
            {k}
          </kbd>
        </span>
      ))}
    </kbd>
  );
});
