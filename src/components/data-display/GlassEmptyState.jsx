import { forwardRef } from 'react';
import { splitGlassProps } from '../../context.js';
import { cn } from '../../utils';
import { SurfaceOrDiv } from '../shared/SurfaceOrDiv';

const SIZES = {
  sm: { pad: 'px-5 py-6 gap-2', icon: 'size-9 text-[18px]', title: 'text-[14px]', text: 'text-[12.5px]' },
  md: { pad: 'px-6 py-10 gap-3', icon: 'size-12 text-[22px]', title: 'text-[16px]', text: 'text-[13.5px]' },
  lg: { pad: 'px-8 py-14 gap-4', icon: 'size-16 text-[28px]', title: 'text-[19px]', text: 'text-[15px]' },
};

/**
 * What a list or page shows when there is nothing in it yet: an icon, a
 * title, a line of help and the action that fills it (“No projects yet ·
 * Create a project”). Also for “no results” and error states.
 *
 * @param {import('react').ReactNode} [icon]
 * @param {import('react').ReactNode} title
 * @param {import('react').ReactNode} [description]
 * @param {import('react').ReactNode} [actions] buttons or links
 * @param {'plain'|'dashed'|'surface'} [appearance='plain'] dashed = an outlined box (a drop target, an empty slot); surface = on glass
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {object} [colors] { text, muted, divider }
 * @param {{ root?, icon?, title?, description?, actions? }} [classNames]
 * Plus every glass setting (for appearance="surface"; radius defaults to 20).
 */
export const GlassEmptyState = forwardRef(function GlassEmptyState(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const { icon, title, description, actions, appearance = 'plain', size = 'md', classNames = {}, className, style, ...dom } = rest;
  const S = SIZES[size] ?? SIZES.md;

  return (
    <SurfaceOrDiv
      ref={ref}
      surface={appearance === 'surface'}
      {...glass}
      radius={glass.radius ?? 20}
      className={cn(
        'flex w-full flex-col items-center text-center text-(--lg-text)',
        S.pad,
        appearance === 'dashed' && 'rounded-[20px] border-[1.5px] border-dashed border-(--lg-divider)',
        classNames.root,
        className,
      )}
      style={style}
      {...dom}
    >
      {icon != null && (
        <span className={cn('mb-1 grid shrink-0 place-items-center rounded-full bg-(--lg-field) text-(--lg-muted) [&_svg]:size-[1em]', S.icon, classNames.icon)}>{icon}</span>
      )}
      <p className={cn('m-0 font-semibold', S.title, classNames.title)}>{title}</p>
      {description != null && <p className={cn('m-0 max-w-sm leading-relaxed text-(--lg-muted)', S.text, classNames.description)}>{description}</p>}
      {actions != null && <div className={cn('mt-2 flex flex-wrap items-center justify-center gap-2', classNames.actions)}>{actions}</div>}
    </SurfaceOrDiv>
  );
});
