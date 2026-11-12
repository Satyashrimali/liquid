import { GlassCard, GlassDescriptionList } from '../../src';
import { ORDER_DETAILS } from '../data/dataSamples';
import { pickGlass } from '../data/glass';

export function DescriptionListDemo({ p }) {
  const list = (
    <GlassDescriptionList
      items={ORDER_DETAILS}
      layout={p.layout}
      columns={p.columns}
      dividers={p.dividers}
      valueAlign={p.valueAlign}
      size={p.size}
      title={p.surface ? 'Order summary' : undefined}
      surface={p.surface}
      {...(p.surface ? pickGlass(p) : {})}
      style={p.surface ? { width: p.width, maxWidth: '100%' } : undefined}
    />
  );
  if (p.surface) return list;
  return (
    <GlassCard {...pickGlass(p)} title="Order summary" subtitle="Thanks for shopping with us" style={{ width: p.width, maxWidth: '100%' }}>
      {list}
    </GlassCard>
  );
}
