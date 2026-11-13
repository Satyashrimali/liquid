import { Children, forwardRef, useId } from 'react';
import { splitGlassProps } from '../../context.js';
import { cn } from '../../utils';
import { SurfaceOrDiv } from '../shared/SurfaceOrDiv';

/**
 * A titled group of settings rows, with lines between them. Flat by default
 * (like most settings pages); `surface` puts the rows on their own card.
 *
 * @param {import('react').ReactNode} [title]
 * @param {import('react').ReactNode} [description] under the title
 * @param {import('react').ReactNode} [actions] on the right of the title (e.g. “Reset”)
 * @param {import('react').ReactNode} children GlassSettingsRow elements (or anything)
 * @param {boolean} [dividers=true] lines between the rows
 * @param {boolean} [surface=false] rows on a glass card
 * @param {object} [colors] { background, text, muted, divider }
 * @param {{ root?, header?, title?, description?, body? }} [classNames]
 * Plus every glass setting (for `surface`; radius defaults to 18).
 */
export const GlassSettingsSection = forwardRef(function GlassSettingsSection(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const { title, description, actions, children, dividers = true, surface = false, classNames = {}, className, style, ...dom } = rest;
  const id = useId();
  const rows = Children.toArray(children);

  return (
    <section ref={ref} aria-labelledby={title != null ? `${id}-title` : undefined} className={cn('flex min-w-0 flex-col gap-2 text-(--lg-text)', classNames.root, className)} style={style} {...dom}>
      {(title != null || actions != null) && (
        <div className={cn('flex items-end justify-between gap-4', classNames.header)}>
          <div className="min-w-0">
            {title != null && (
              <h3 id={`${id}-title`} className={cn('m-0 text-[16px] leading-snug font-semibold', classNames.title)}>
                {title}
              </h3>
            )}
            {description != null && <p className={cn('m-0 mt-1 text-[13px] leading-snug text-(--lg-muted)', classNames.description)}>{description}</p>}
          </div>
          {actions != null && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
        </div>
      )}
      <SurfaceOrDiv surface={surface} {...glass} radius={glass.radius ?? 18} className={cn('flex flex-col', surface && 'px-4', classNames.body)}>
        {rows.map((row, i) => (
          <div key={row.key ?? i} className={cn(dividers && i > 0 && 'border-t border-(--lg-divider)')}>
            {row}
          </div>
        ))}
      </SurfaceOrDiv>
    </section>
  );
});
