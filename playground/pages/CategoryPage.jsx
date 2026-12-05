import { Link } from 'react-router';
import { CATEGORIES } from '../data/registry';
import { ComponentCard } from '../ui/ComponentCard';
import { Icon } from '../ui/Icon';

/** /categories/:slug — every component of one category, as cards. */
export function CategoryPage({ category }) {
  const i = CATEGORIES.indexOf(category);
  const prev = CATEGORIES[i - 1];
  const next = CATEGORIES[i + 1];
  return (
    <article className="space-y-10">
      <header>
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] text-zinc-500">
          <Link to="/categories" className="transition hover:text-white">
            Components
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-zinc-300">{category.title}</span>
        </nav>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">{category.title}</h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-zinc-400">{category.blurb}</p>
        <p className="mt-2 text-[13px] text-zinc-600">
          {category.entries.length} component{category.entries.length === 1 ? '' : 's'}
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {category.entries.map((entry) => (
          <ComponentCard key={entry.slug} entry={entry} />
        ))}
      </div>

      <nav aria-label="Other categories" className="grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
        {prev ? (
          <Link to={`/categories/${prev.slug}`} className="group rounded-xl p-3 ring-1 ring-line transition hover:bg-white/[0.04]">
            <span className="flex items-center gap-1.5 text-[12px] text-zinc-500">
              <Icon name="arrowLeft" size={13} /> Previous
            </span>
            <span className="mt-0.5 block text-[15px] font-medium text-white">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={`/categories/${next.slug}`} className="group rounded-xl p-3 text-right ring-1 ring-line transition hover:bg-white/[0.04]">
            <span className="flex items-center justify-end gap-1.5 text-[12px] text-zinc-500">
              Next <Icon name="arrowRight" size={13} />
            </span>
            <span className="mt-0.5 block text-[15px] font-medium text-white">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
