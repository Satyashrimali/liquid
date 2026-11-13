import { GlassButton, GlassTooltip } from '../../src';
import { pickColors, pickGlass } from '../data/glass';
import { Icon } from '../ui/Icon';

const TOOLS = [
  ['share', 'Share'],
  ['heart', 'Add to favourites'],
  ['copy', 'Duplicate'],
  ['settings', 'Settings'],
];

export function TooltipDemo({ p }) {
  return (
    <div className="flex gap-3">
      {TOOLS.map(([icon, label], i) => (
        <GlassTooltip
          key={icon}
          {...pickGlass(p)}
          radius={p.radius}
          content={i === 0 && p.long ? 'Send a link to this page by message, mail or AirDrop.' : label}
          placement={p.placement}
          arrow={p.arrow}
          delay={p.delay}
          size={p.size}
          maxWidth={p.maxWidth}
          defaultOpen={i === 0 && p.pinned}
          colors={pickColors({ background: p.background })}
          className="text-white"
        >
          <GlassButton aria-label={label} className="size-12 px-0 text-white" thickness={12} refraction={40}>
            <Icon name={icon} size={20} />
          </GlassButton>
        </GlassTooltip>
      ))}
    </div>
  );
}
