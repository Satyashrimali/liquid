import { Link } from 'react-router';
import { COMPONENTS } from '../../data/registry';

/** Endless row of component names; each one links to its page. Pauses on hover and for Reduce Motion. */
export function ComponentMarquee() {
  const row = [...COMPONENTS, ...COMPONENTS];
  return (
    <section aria-label="All components" className="group relative overflow-hidden py-6 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div className="marquee flex w-max gap-3 group-hover:[animation-play-state:paused]">
        {row.map((c, i) => (
          <Link
            key={`${c.slug}-${i}`}
            to={`/components/${c.slug}`}
            aria-hidden={i >= COMPONENTS.length ? 'true' : undefined}
            tabIndex={i >= COMPONENTS.length ? -1 : undefined}
            className="rounded-full bg-white/[0.04] px-4 py-2 text-[14px] whitespace-nowrap text-zinc-300 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white"
          >
            {c.name}
          </Link>
        ))}
      </div>
    </section>
  );
}
