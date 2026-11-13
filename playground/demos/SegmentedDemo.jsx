import { GlassSegmented } from '../../src';
import { pickGlass } from '../data/glass';
import { buildItems, SEG_ICONS } from '../data/items';
import { useDemoValue } from '../lib/useDemoValue';
import { Icon } from '../ui/Icon';
import { EmptyHint } from './EmptyHint';

export function SegmentedDemo({ p }) {
  const items = buildItems(p.labels, SEG_ICONS);
  const [value, setValue] = useDemoValue(items);
  if (!items.length) return <EmptyHint />;
  return (
    <div className={p.fullWidth ? 'w-[560px] max-w-full' : 'max-w-full'}>
      <GlassSegmented
        {...pickGlass(p)}
        className="max-w-full text-white"
        fullWidth={p.fullWidth}
        indicator={p.indicator}
        surface={p.surface}
        showLabels={p.content !== 'icon'}
        options={items.map(({ value, label, icon }) => ({
          value,
          label,
          icon: p.content === 'text' ? undefined : <Icon name={icon} />,
        }))}
        value={value}
        onChange={setValue}
      />
    </div>
  );
}
