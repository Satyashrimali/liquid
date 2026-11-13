import { Link } from 'react-router';
import { BACKGROUNDS } from '../../data/backgrounds';
import { FEATURED } from '../../data/registry';
import { Backdrop } from '../../ui/Backdrop';
import { SectionHeading } from './SectionHeading';

/** A few components running live. Click, drag and type in them. */
export function LiveDemosSection() {
  return (
    <section className="mx-auto max-w-[1100px] px-4 py-20 sm:px-6">
      <SectionHeading eyebrow="Live" title="Touch it before you install it">
        These are the real components, not screenshots.
      </SectionHeading>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {FEATURED.map(({ entry, bg: photo, values }) => (
          <div key={entry.slug} className="overflow-hidden rounded-2xl bg-panel ring-1 ring-line">
            <div className="relative isolate grid h-72 grid-cols-[minmax(0,1fr)] place-items-center overflow-hidden p-5">
              <Backdrop bg={BACKGROUNDS.find((b) => b.id === photo)} />
              <div className="relative flex w-full justify-center">
                <entry.Demo p={{ ...entry.defaults, ...values }} />
              </div>
            </div>
            <Link
              to={`/components/${entry.slug}`}
              className="group flex items-center justify-between gap-3 px-5 py-4 text-[14px] font-semibold text-white transition hover:bg-white/[0.04]"
            >
              {entry.name}
              <span className="text-[13px] font-normal text-zinc-500 group-hover:text-zinc-300">Customize →</span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
