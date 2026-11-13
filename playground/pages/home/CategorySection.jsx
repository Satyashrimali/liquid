import { Link } from 'react-router';
import { CATEGORIES } from '../../data/registry';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

/** One card per category, in the same order as the sidebar. */
export function CategorySection() {
  return (
    <section className="mx-auto max-w-[1100px] px-4 py-20 sm:px-6">
      <SectionHeading eyebrow="Components" title="Everything a real app needs">
        Controls and navigation in glass, content in plain surfaces. Each component also ships without glass.
      </SectionHeading>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((cat) => (
          <SpotlightCard key={cat.title} as={Link} to={`/components/${cat.entries[0].slug}`} className="flex flex-col p-6">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-[17px] font-semibold text-white">{cat.title}</h3>
              <span className="font-mono text-[12px] text-zinc-600">{cat.entries.length}</span>
            </div>
            <p className="mt-2 text-[14px] leading-relaxed text-zinc-500">{cat.blurb}</p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {cat.entries.slice(0, 4).map((e) => (
                <span key={e.slug} className="rounded-md bg-white/[0.05] px-2 py-1 text-[12px] text-zinc-400">
                  {e.name}
                </span>
              ))}
              {cat.entries.length > 4 && <span className="px-1 py-1 text-[12px] text-zinc-600">+{cat.entries.length - 4} more</span>}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
