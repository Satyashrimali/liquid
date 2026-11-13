import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { GlassButton, GlassSegmented, GlassSlider, GlassSurface, GlassSwitch } from '../../src';
import { BACKGROUNDS } from '../data/backgrounds';
import { CATEGORIES, COMPONENTS, FEATURED } from '../data/registry';
import { Backdrop } from '../ui/Backdrop';
import { BackgroundPicker } from '../ui/BackgroundPicker';
import { Icon } from '../ui/Icon';

export function Home({ bgId, setBgId }) {
  const bg = BACKGROUNDS.find((b) => b.id === bgId) ?? BACKGROUNDS[0];
  const [range, setRange] = useState('Week');
  const navigate = useNavigate();

  return (
    <div className="space-y-16">
      {/* Hero — glass objects floating over a high-contrast photo */}
      <section className="relative isolate overflow-hidden rounded-3xl ring-1 ring-line">
        <Backdrop bg={bg} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/70" />
        <div className="relative grid min-h-[620px] grid-rows-[1fr_auto] p-6 sm:p-10">
          <div className="grid place-items-center">
            <div className="grid w-full max-w-[560px] gap-5">
              <div className="flex flex-wrap items-center justify-center gap-4">
                <GlassSurface radius={9999} className="grid size-24 place-items-center text-white" thickness={26} refraction={60} chromatic={0.4}>
                  <Icon name="plus" size={38} strokeWidth={2.2} />
                </GlassSurface>
                <GlassSurface radius={9999} className="flex h-20 items-center gap-6 px-7 text-white" thickness={20}>
                  <Icon name="home" size={24} />
                  <Icon name="search" size={24} />
                  <Icon name="heart" size={24} />
                  <Icon name="user" size={24} />
                </GlassSurface>
              </div>
              <GlassSurface radius={32} className="flex flex-col gap-5 p-6 text-white" thickness={24}>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-full bg-[#0a84ff]">
                      <Icon name="wifi" size={20} />
                    </span>
                    <div>
                      <p className="font-semibold">Wi-Fi</p>
                      <p className="text-[13px] text-white/65">Glass Network</p>
                    </div>
                  </div>
                  <GlassSwitch defaultChecked aria-label="Wi-Fi" />
                </div>
                <GlassSlider defaultValue={62} aria-label="Brightness" className="px-3" />
                <div className="flex items-center justify-between gap-3">
                  <GlassSegmented
                    aria-label="Range"
                    value={range}
                    onChange={setRange}
                    options={['Day', 'Week', 'Month'].map((v) => ({ value: v, label: v }))}
                  />
                  <GlassButton aria-label="Notifications" className="size-11 px-0 text-white">
                    <Icon name="bell" size={20} />
                  </GlassButton>
                </div>
              </GlassSurface>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
                Liquid glass,
                <br />
                for React.
              </h1>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/75">
                Real lensing, light that follows your cursor and springy motion — every property tunable. Move your mouse
                over the glass.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <GlassButton size="lg" prominent onClick={() => navigate('/installation')}>
                  Get started
                </GlassButton>
                <GlassButton size="lg" className="text-white" onClick={() => document.getElementById('components').scrollIntoView({ behavior: 'smooth' })}>
                  Browse components
                </GlassButton>
              </div>
            </div>
            <div className="rounded-2xl bg-black/50 p-2 backdrop-blur-md">
              <BackgroundPicker value={bgId} onChange={setBgId} />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="grid gap-4 sm:grid-cols-3">
        {[
          ['Real refraction', 'Each component builds a lens shaped to its own size. The rim bends the background like a thick slab of glass, with optional rainbow fringing.'],
          ['Light that follows you', 'A specular highlight and rim light track your pointer. Turn them off, or tune the intensity.'],
          ['Every matrix exposed', 'Thickness, refraction, chromatic aberration, liquidity, blur, saturation, brightness and shadow — per component or app-wide via GlassProvider.'],
        ].map(([t, d]) => (
          <div key={t} className="rounded-2xl bg-panel p-6 ring-1 ring-line">
            <h3 className="font-semibold text-white">{t}</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-zinc-400">{d}</p>
          </div>
        ))}
      </section>

      {/* Featured: a few of the best, live. Template pages will take this spot. */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight text-white">Featured</h2>
        <p className="mt-1.5 text-[14px] text-zinc-500">A few favourites, live. Click, drag and type in them.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {FEATURED.map(({ entry, bg: photo, values }) => (
            <div key={entry.slug} className="overflow-hidden rounded-2xl bg-panel ring-1 ring-line">
              <div className="relative isolate grid h-72 grid-cols-[minmax(0,1fr)] place-items-center overflow-hidden p-5">
                <Backdrop bg={BACKGROUNDS.find((b) => b.id === photo)} />
                {/* positioned, so plain text paints above the photo */}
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

      {/* Component index, by category (same order as the sidebar) */}
      <section id="components" className="scroll-mt-20">
        <h2 className="text-2xl font-bold tracking-tight text-white">All components</h2>
        <p className="mt-1.5 text-[14px] text-zinc-500">
          {COMPONENTS.length} components in {CATEGORIES.length} categories. Each one also ships without glass.
        </p>
        <div className="mt-8 space-y-10">
          {CATEGORIES.map((cat) => (
            <div key={cat.title}>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-line pb-3">
                <h3 className="text-[17px] font-semibold text-white">{cat.title}</h3>
                <span className="font-mono text-[12px] text-zinc-600">{cat.entries.length}</span>
                <p className="text-[13px] text-zinc-500">{cat.blurb}</p>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {cat.entries.map((c) => (
                  <Link
                    key={c.slug}
                    to={`/components/${c.slug}`}
                    className="group rounded-2xl bg-panel p-5 ring-1 ring-line transition hover:bg-white/[0.04] hover:ring-white/15"
                  >
                    <p className="font-semibold text-white">{c.name}</p>
                    <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-zinc-500 group-hover:text-zinc-400">{c.tagline}</p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
