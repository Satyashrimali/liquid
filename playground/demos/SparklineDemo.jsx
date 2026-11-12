import { GlassCard, Sparkline } from '../../src';
import { PEOPLE } from '../data/tableData';

const COLORS = {
  accent: 'var(--lg-accent)',
  positive: 'var(--lg-positive)',
  negative: 'var(--lg-negative)',
  white: '#ffffff',
  pink: '#ff7ab6',
};

// A longer series built from the sample data.
const SERIES = [...PEOPLE[2].activity, ...PEOPLE[5].activity];

export function SparklineDemo({ p }) {
  return (
    <GlassCard title="Visitors" subtitle="Last 24 hours" style={{ width: p.width, maxWidth: '100%' }}>
      <Sparkline
        data={SERIES.slice(0, p.points)}
        type={p.type}
        color={COLORS[p.color]}
        height={p.height}
        strokeWidth={p.strokeWidth}
        smooth={p.smooth}
        fillOpacity={p.fillOpacity}
        barGap={p.barGap}
        aria-label="Visitors over the last 24 hours"
      />
    </GlassCard>
  );
}
