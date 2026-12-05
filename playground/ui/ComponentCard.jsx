import { Link } from 'react-router';
import { Icon } from './Icon';

/** A component on a category page: its name, what it does, and whether it is glass. */
export function ComponentCard({ entry }) {
  const glass = Boolean(entry.defaults?.material);
  const live = entry.fullBleed;
  return (
    <Link
      to={`/components/${entry.slug}`}
      className="group flex flex-col rounded-2xl bg-panel p-5 ring-1 ring-line transition hover:bg-white/[0.045] hover:ring-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="m-0 text-[16px] font-semibold text-white">{entry.name}</h3>
        <Icon name="arrowRight" size={16} className="mt-1 shrink-0 text-zinc-600 transition group-hover:translate-x-0.5 group-hover:text-white" />
      </div>
      <p className="mt-2 mb-0 line-clamp-3 text-[13.5px] leading-relaxed text-zinc-400">{entry.tagline}</p>
      <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
        {glass && <span className="rounded-md bg-[#0a84ff]/15 px-2 py-0.5 text-[11.5px] text-[#64b5ff]">Glass + solid twin</span>}
        {live && <span className="rounded-md bg-white/[0.06] px-2 py-0.5 text-[11.5px] text-zinc-400">Full-width preview</span>}
      </div>
    </Link>
  );
}
