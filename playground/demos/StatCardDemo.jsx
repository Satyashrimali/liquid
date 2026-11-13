import { GlassStatCard } from '../../src';
import { pickGlass } from '../data/glass';
import { TREND } from '../data/tableData';
import { Icon } from '../ui/Icon';

export function StatCardDemo({ p }) {
  const falling = p.delta < 0;
  return (
    <GlassStatCard
      {...pickGlass(p)}
      radius={p.radius}
      label={p.label}
      value={p.value}
      animate={p.animate ? { duration: p.duration } : false}
      prefix={p.prefix}
      suffix={p.suffix}
      delta={p.delta}
      deltaLabel={p.deltaLabel || undefined}
      invertTrend={p.invertTrend}
      icon={p.icon ? <Icon name="bag" size={18} /> : undefined}
      data={falling ? [...TREND].reverse() : TREND}
      chart={p.chart}
      size={p.size}
      loading={p.loading}
      interactive={p.interactive}
      style={{ width: p.width, maxWidth: '100%' }}
    />
  );
}
