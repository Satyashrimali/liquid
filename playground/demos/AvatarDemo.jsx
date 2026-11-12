import { GlassAvatar, GlassBadge, GlassCard } from '../../src';
import concert from '../assets/bg/concert.jpg';
import { pickGlass } from '../data/glass';
import { Icon } from '../ui/Icon';

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'];

export function AvatarDemo({ p }) {
  const one = {
    src: p.source === 'photo' ? concert : p.source === 'broken' ? '/does-not-exist.jpg' : undefined,
    name: p.source === 'icon' ? undefined : p.name,
    icon: <Icon name="user" size="1em" />,
    shape: p.shape,
    appearance: p.appearance,
    status: p.status === 'none' ? undefined : p.status,
    statusLabel: p.status === 'none' ? undefined : p.status,
    ring: p.ring,
    ...pickGlass(p),
  };
  return (
    <GlassCard style={{ width: 460, maxWidth: '100%' }}>
      <div className="flex flex-col items-center gap-6">
        <GlassAvatar {...one} size={p.size} badge={p.badge ? <GlassBadge tone="negative" appearance="solid" size="sm">3</GlassBadge> : undefined} />
        <div className="flex items-end gap-3">
          {SIZES.map((s) => (
            <GlassAvatar key={s} {...one} size={s} />
          ))}
        </div>
        <p className="m-0 text-center text-[13px] text-(--lg-muted)">Same name, same colour — set “Source” to Broken URL to see the initials fallback.</p>
      </div>
    </GlassCard>
  );
}
