import { GLASS_DEFAULTS } from '../../../src';
import { CATEGORIES, COMPONENTS } from '../../data/registry';

const STATS = [
  [COMPONENTS.length, 'components'],
  [CATEGORIES.length, 'categories'],
  [Object.keys(GLASS_DEFAULTS).length, 'glass settings'],
  [1, 'runtime dependency'],
];

export function StatsStrip() {
  return (
    <section className="mx-auto max-w-[1100px] px-4 py-12 sm:px-6">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line md:grid-cols-4">
        {STATS.map(([value, label]) => (
          <div key={label} className="bg-black px-6 py-7 text-center">
            <dt className="order-2 mt-1 text-[13px] text-zinc-500">{label}</dt>
            <dd className="text-4xl font-bold tracking-tight text-white">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
