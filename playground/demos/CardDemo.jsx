import { GlassButton, GlassCard } from '../../src';
import fjord from '../assets/bg/fjord.jpg';
import { pickGlass } from '../data/glass';
import { Icon } from '../ui/Icon';

const PADDING = { none: 'none', sm: 'sm', md: 'md', lg: 'lg', xl: 'xl' };

export function CardDemo({ p }) {
  const horizontal = p.media === 'left' || p.media === 'right';
  return (
    <GlassCard
      {...pickGlass(p)}
      radius={p.radius}
      media={p.media === 'none' ? undefined : fjord}
      mediaAlt="A fjord between steep green cliffs"
      mediaPosition={p.media === 'none' ? undefined : p.media}
      mediaInset={p.mediaInset}
      mediaSize={horizontal ? `${p.mediaSize}%` : p.mediaHeight}
      eyebrow={p.eyebrow || undefined}
      title={p.title || undefined}
      subtitle={p.subtitle || undefined}
      leading={
        p.leading ? (
          <span className="grid size-11 place-items-center rounded-2xl bg-[conic-gradient(from_200deg,#5ee7ff,#a78bfa,#ff7ab6,#ffd166,#5ee7ff)] text-white">
            <Icon name="map" size={20} />
          </span>
        ) : undefined
      }
      badge={
        p.badge ? (
          <span className="rounded-full bg-(--lg-field) px-2.5 py-1 text-[12px] font-semibold">{p.badge}</span>
        ) : undefined
      }
      actions={
        p.actions ? (
          <GlassButton size="sm" aria-label="Save" className="w-9 px-0">
            <Icon name="heart" size={16} />
          </GlassButton>
        ) : undefined
      }
      footer={
        p.footer ? (
          <>
            <span className="mr-auto text-[15px] font-semibold">$1,240</span>
            <GlassButton size="sm">Details</GlassButton>
            <GlassButton size="sm" prominent>
              Book
            </GlassButton>
          </>
        ) : undefined
      }
      footerDivider={p.footerDivider}
      padding={PADDING[p.padding]}
      interactive={p.interactive}
      selected={p.selected}
      style={{ width: p.width, maxWidth: '100%' }}
    >
      {p.body ? (
        <p className="m-0 text-[14px] leading-relaxed text-(--lg-muted)">
          Steep green cliffs, waterfalls and still water. Cruise the fjord at sunrise, then hike to the Skageflå farm.
        </p>
      ) : null}
    </GlassCard>
  );
}
