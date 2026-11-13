import { useLiquidGlass } from '../../hooks/useLiquidGlass';
import { useSlidingSelection } from '../../hooks/useSlidingSelection';
import { cn } from '../../utils';

const LAYOUTS = {
  segmented: {
    root: 'inline-flex p-1 text-[15px]',
    thumb: 'inset-y-1',
    option:
      'flex items-center justify-center gap-1.5 px-[1.1em] py-[0.6em] font-semibold [&_svg]:size-[1.15em] [&_svg]:shrink-0',
  },
  tabbar: {
    root: 'inline-flex p-1.5',
    thumb: 'inset-y-1.5',
    option:
      'flex min-w-16 flex-col items-center justify-center gap-1 px-4 text-[11px] font-semibold [&_svg]:size-6 [&_svg]:shrink-0',
  },
};

// How the selection indicator looks. It slides between options the same way in every style.
const INDICATORS = {
  glass: '',
  pill: 'bg-(--lg-active-fill)',
  underline: 'top-auto! bottom-0! h-[2.5px] rounded-full bg-(--lg-tab-active)',
};

/**
 * Internal base for GlassSegmented and GlassTabBar. Not exported.
 * indicator: 'glass' (a lens that turns to liquid glass while dragged), 'pill' (a flat fill),
 * 'underline' or 'none'. surface: false drops the glass capsule behind the options.
 */
export function SlidingGroup({
  layout,
  role,
  optionRole,
  items,
  value,
  onChange,
  showLabels = true,
  fullWidth,
  thumbGlass,
  indicator = 'glass',
  surface = true,
  glass,
  className,
  style,
  ...rest
}) {
  const L = LAYOUTS[layout];
  const glassThumb = indicator === 'glass';
  const g = useLiquidGlass({ ...glass, material: surface ? glass?.material : 'solid' });
  const thumb = useLiquidGlass({ thickness: 10, refraction: 45, chromatic: 0.35, blur: 0, shadow: 0.3, material: glassThumb ? glass?.material : 'solid', ...thumbGlass });
  const sel = useSlidingSelection({ items, value, onChange });

  const setRootRef = (el) => {
    sel.rootRef.current = el;
    g.ref(el);
  };
  const setThumbRef = (el) => {
    sel.thumbRef.current = el;
    thumb.ref(el);
  };

  const tabbarPad = layout === 'tabbar' ? (showLabels ? 'py-1.5' : 'py-3 px-5') : '';

  return (
    <div
      ref={setRootRef}
      role={role}
      className={cn(
        'group relative touch-pan-y select-none [--lg-radius:9999px]',
        surface && 'glass',
        L.root,
        fullWidth && 'flex w-full',
        className,
      )}
      style={surface ? { ...g.style, ...style } : style}
      data-ready={sel.ready || undefined}
      data-dragging={sel.dragging || undefined}
      data-indicator={indicator}
      {...(surface ? g.dataProps : null)}
      {...rest}
      onPointerLeave={g.handlers.onPointerLeave}
      onPointerMove={(e) => {
        g.handlers.onPointerMove(e);
        sel.rootHandlers.onPointerMove(e);
      }}
      onPointerDown={sel.rootHandlers.onPointerDown}
      onPointerUp={sel.rootHandlers.onPointerUp}
      onPointerCancel={sel.rootHandlers.onPointerCancel}
      onKeyDown={sel.rootHandlers.onKeyDown}
    >
      {surface && g.filter}
      <span
        ref={setThumbRef}
        aria-hidden="true"
        data-active={sel.dragging || undefined}
        className={cn(
          'pointer-events-none absolute left-0 [--lg-radius:9999px]',
          glassThumb ? 'glass lg-thumb' : 'rounded-full',
          indicator === 'none' && 'hidden',
          'w-(--lg-thumb-w) translate-x-(--lg-thumb-x)',
          L.thumb,
          INDICATORS[indicator],
          'group-data-[ready]:transition-[translate,width,scale] group-data-[ready]:duration-[550ms] group-data-[ready]:ease-(--lg-spring)',
          'group-data-[dragging]:duration-150 data-active:scale-[1.14]',
          'motion-reduce:transition-none',
        )}
        style={glassThumb ? thumb.style : undefined}
        {...(glassThumb ? thumb.dataProps : null)}
      >
        {glassThumb && thumb.filter}
      </span>
      {items.map((item, i) => {
        const selected = item.value === value;
        const label = item.label ?? (typeof item.value === 'string' ? item.value : null);
        return (
          <button
            key={item.value}
            type="button"
            role={optionRole}
            aria-checked={optionRole === 'radio' ? selected : undefined}
            aria-selected={optionRole === 'tab' ? selected : undefined}
            aria-label={!showLabels || !label ? item['aria-label'] ?? (typeof label === 'string' ? label : undefined) : undefined}
            tabIndex={selected ? 0 : -1}
            disabled={item.disabled}
            style={item.style}
            className={cn(
              'relative z-10 cursor-pointer appearance-none whitespace-nowrap rounded-full border-0 bg-transparent font-[inherit] text-inherit',
              'opacity-70 transition-[opacity,color] duration-200 disabled:cursor-not-allowed disabled:opacity-35',
              'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current',
              L.option,
              tabbarPad,
              fullWidth && 'flex-1',
              selected && 'opacity-100',
              selected && layout === 'tabbar' && 'text-(--lg-tab-active)',
              item.className,
            )}
            {...sel.optionProps(i)}
          >
            {item.icon}
            {showLabels && label != null && <span>{label}</span>}
          </button>
        );
      })}
    </div>
  );
}
