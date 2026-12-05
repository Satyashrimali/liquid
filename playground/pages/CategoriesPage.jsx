import { Link } from 'react-router';
import { CATEGORIES, COMPONENTS } from '../data/registry';
import { Icon } from '../ui/Icon';

/** /categories — every category, each linking to its own page. */
export function CategoriesPage() {
  return (
    <article className="space-y-10">
      <header>
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Components</h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-zinc-400">
          {COMPONENTS.length} components in {CATEGORIES.length} categories. Pick a category to see what’s in it.
        </p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.slug}
            to={`/categories/${cat.slug}`}
            className="group flex flex-col rounded-2xl bg-panel p-5 ring-1 ring-line transition hover:bg-white/[0.045] hover:ring-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="m-0 text-[17px] font-semibold text-white">{cat.title}</h2>
              <span className="font-mono text-[12px] text-zinc-600">{cat.entries.length}</span>
            </div>
            <p className="mt-2 mb-0 line-clamp-3 text-[13.5px] leading-relaxed text-zinc-400">{cat.blurb}</p>
            <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
              {cat.entries.slice(0, 4).map((e) => (
                <span key={e.slug} className="rounded-md bg-white/[0.05] px-2 py-0.5 text-[12px] text-zinc-400">
                  {e.name}
                </span>
              ))}
              {cat.entries.length > 4 && <span className="px-1 py-0.5 text-[12px] text-zinc-600">+{cat.entries.length - 4} more</span>}
            </div>
            <span className="mt-4 flex items-center gap-1.5 text-[13px] text-zinc-500 transition group-hover:text-white">
              Open {cat.title} <Icon name="arrowRight" size={14} className="transition group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </article>
  );
}
