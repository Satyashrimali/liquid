import { GlassOrbGroup } from '../../src';
import { pickGlass } from '../data/glass';
import { ORB_TOOLS } from '../data/orbTools';
import { Icon } from '../ui/Icon';

export function OrbGroupDemo({ p }) {
  const items = ORB_TOOLS.slice(0, p.count).map((t) => ({ ...t, icon: <Icon name={t.icon} size="1em" strokeWidth={2} /> }));
  return (
    <GlassOrbGroup
      {...pickGlass(p)}
      key={p.selectable}
      items={items}
      size={p.size}
      labelPosition={p.labelPosition}
      orientation={p.orientation}
      selectable={p.selectable}
      gap={p.gap}
      className="text-white"
      orbClassNames={{ label: 'drop-shadow-[0_1px_3px_rgb(0_0_0/0.5)]' }}
    />
  );
}
