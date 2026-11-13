import { forwardRef, useId } from 'react';
import { splitGlassProps } from '../../context.js';
import { cn } from '../../utils';
import { GlassAvatarGroup } from '../data-display/GlassAvatarGroup';
import { GlassMenu } from '../overlays/GlassMenu';
import { SurfaceOrDiv } from '../shared/SurfaceOrDiv';

export const PROJECT_CARD_LABELS = { more: (title) => `More options for ${title}`, starred: 'Starred' };

const DOTS = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true">
    <circle cx="5" cy="12" r="1.7" />
    <circle cx="12" cy="12" r="1.7" />
    <circle cx="19" cy="12" r="1.7" />
  </svg>
);
const STAR = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true">
    <path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z" />
  </svg>
);

/**
 * One project in a grid of projects: name, a short description, who's in
 * it, when it was last updated, a label (“Shared”, “Private”), a star, and a
 * “…” menu. The whole card opens the project; the menu is its own button.
 *
 * @param {import('react').ReactNode} title
 * @param {import('react').ReactNode} [description] clamped to `lines`
 * @param {import('react').ReactNode} [updated] e.g. “Updated 2 days ago”
 * @param {import('react').ReactNode} [icon] before the title
 * @param {import('react').ReactNode} [badge] e.g. “Shared” (any node, e.g. a GlassBadge)
 * @param {boolean} [starred]
 * @param {object[]} [members] GlassAvatarGroup items ({ name, src })
 * @param {string} [href] / [onClick] open the project
 * @param {import('react').ElementType} [linkAs] for href, e.g. a router Link (gets `to`)
 * @param {object[]} [actions] GlassMenu items for “…” (submenus allowed)
 * @param {(item) => void} [onAction]
 * @param {number} [lines=2] description lines before “…”
 * @param {object} [colors] { background, text, muted, hover, divider }
 * @param {Partial<typeof PROJECT_CARD_LABELS>} [labels]
 * @param {{ root?, link?, title?, description?, footer?, more? }} [classNames]
 * Plus every glass setting (radius defaults to 20).
 */
export const GlassProjectCard = forwardRef(function GlassProjectCard(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    title,
    description,
    updated,
    icon,
    badge,
    starred = false,
    members,
    href,
    onClick,
    linkAs,
    actions,
    onAction,
    lines = 2,
    labels,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const L = { ...PROJECT_CARD_LABELS, ...labels };
  const id = useId();
  const Tag = href ? (linkAs ?? 'a') : onClick ? 'button' : 'div';
  const name = typeof title === 'string' ? title : 'project';

  return (
    <SurfaceOrDiv
      ref={ref}
      surface
      {...glass}
      radius={glass.radius ?? 20}
      as="article"
      aria-labelledby={`${id}-title`}
      className={cn('group/project relative flex min-h-40 min-w-0 flex-col text-(--lg-text) transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transform-none', classNames.root, className)}
      style={style}
      {...dom}
    >
      {/* The whole card is the link (its ::after covers the card); the menu sits above it. */}
      <div className="flex flex-1 flex-col gap-2 p-5 pr-12">
        <h3 id={`${id}-title`} className={cn('m-0 flex items-center gap-2 text-[15px] leading-snug font-semibold', classNames.title)}>
          {icon != null && <span className="flex shrink-0 text-(--lg-muted) [&_svg]:size-[1.1em]">{icon}</span>}
          <Tag
            href={Tag === 'a' ? href : undefined}
            to={Tag !== 'a' && Tag !== 'button' && Tag !== 'div' ? href : undefined}
            type={Tag === 'button' ? 'button' : undefined}
            onClick={onClick}
            className={cn(
              'min-w-0 truncate appearance-none border-0 bg-transparent p-0 text-left font-[inherit] text-inherit no-underline',
              Tag !== 'div' && 'cursor-pointer after:absolute after:inset-0 after:rounded-[inherit] after:content-[""] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-current',
              classNames.link,
            )}
          >
            {title}
          </Tag>
          {starred && (
            <span className="flex shrink-0 text-[#f5b301] [&_svg]:size-[0.95em]" aria-label={L.starred} role="img">
              {STAR}
            </span>
          )}
        </h3>
        {description != null && (
          <p className={cn('m-0 text-[13px] leading-relaxed text-(--lg-muted)', classNames.description)} style={{ display: '-webkit-box', WebkitLineClamp: lines, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {description}
          </p>
        )}
      </div>
      {(updated != null || badge != null || members?.length) && (
        <div className={cn('flex items-center gap-3 border-t border-(--lg-divider) px-5 py-3 text-[12px] text-(--lg-muted)', classNames.footer)}>
          {members?.length ? <GlassAvatarGroup items={members} size="xs" max={3} /> : null}
          {updated != null && <span className="min-w-0 truncate">{updated}</span>}
          {badge != null && <span className="ml-auto shrink-0">{badge}</span>}
        </div>
      )}
      {actions?.length ? (
        <div className="absolute top-3 right-3 z-10">
          <GlassMenu
            {...glass}
            size="sm"
            placement="bottom-end"
            items={actions}
            onSelect={onAction}
            trigger={
              <button
                type="button"
                aria-label={L.more(name)}
                className={cn(
                  'grid size-8 cursor-pointer appearance-none place-items-center rounded-[10px] border-0 bg-transparent p-0 text-inherit opacity-0 transition-[opacity,background-color]',
                  'group-hover/project:opacity-100 hover:bg-(--lg-row-hover) focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-current aria-expanded:opacity-100 [@media(hover:none)]:opacity-100',
                  classNames.more,
                )}
              >
                {DOTS}
              </button>
            }
          />
        </div>
      ) : null}
    </SurfaceOrDiv>
  );
});
