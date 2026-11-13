import { GlassTabBar } from '../../src';
import { pickGlass } from '../data/glass';
import { buildItems, ICON_SETS } from '../data/items';
import { useDemoValue } from '../lib/useDemoValue';
import { Icon } from '../ui/Icon';
import { EmptyHint } from './EmptyHint';

export function TabBarDemo({ p }) {
  const items = buildItems(p.labels, ICON_SETS[p.set].items);
  const [value, setValue] = useDemoValue(items);
  if (!items.length) return <EmptyHint />;
  return (
    <GlassTabBar
      {...pickGlass(p)}
      className="text-white"
      showLabels={p.showLabels}
      indicator={p.indicator}
      surface={p.surface}
      items={items.map(({ value, label, icon }) => ({ value, label, icon: <Icon name={icon} /> }))}
      value={value}
      onChange={setValue}
    />
  );
}
