import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { GlassButton, GlassSegmented, GlassSlider, GlassSurface, GlassSwitch } from '../../src';
import { BACKGROUNDS } from '../data/backgrounds';
import { COMPONENTS } from '../data/registry';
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
                <GlassButton size="lg" className="text-white" onClick={() => navigate('/components/glass-surface')}>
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

      {/* Component index */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight text-white">Components</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {COMPONENTS.map((c) => (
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
      </section>
    </div>
  );
}
