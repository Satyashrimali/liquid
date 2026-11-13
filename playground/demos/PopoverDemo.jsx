import { GlassButton, GlassPopover, GlassSwitch } from '../../src';
import { pickColors, pickGlass } from '../data/glass';
import { Icon } from '../ui/Icon';

const ROWS = ['Show completed', 'Only mine', 'Due this week'];

export function PopoverDemo({ p }) {
  return (
    <GlassPopover
      {...pickGlass(p)}
      key={p.placement}
      radius={p.radius}
      placement={p.placement}
      offset={p.offset}
      width={p.width}
      matchWidth={p.matchWidth}
      colors={pickColors({ divider: p.dividerColor })}
      className="text-white"
      trigger={
        <GlassButton size="lg" className="text-white">
          <Icon name="settings" size={18} /> Filters
        </GlassButton>
      }
    >
      {({ close }) => (
        <div className="flex flex-col">
          <p className="m-0 px-2 pt-1 pb-2 text-[13px] font-semibold">Filters</p>
          {ROWS.map((label, i) => (
            <label key={label} className="flex items-center justify-between gap-6 border-t border-(--lg-divider) px-2 py-2.5 text-[14px]">
              {label}
              <GlassSwitch defaultChecked={i === 0} aria-label={label} />
            </label>
          ))}
          <GlassButton size="sm" prominent className="mt-2" onClick={close} thickness={10} refraction={35}>
            Apply
          </GlassButton>
        </div>
      )}
    </GlassPopover>
  );
}
