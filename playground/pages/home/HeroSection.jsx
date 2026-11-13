import { Link, useNavigate } from 'react-router';
import { GlassButton } from '../../../src';
import { COMPONENTS } from '../../data/registry';
import { Icon } from '../../ui/Icon';
import { HeroStage } from './HeroStage';
import { InstallPill } from './InstallPill';

const POINTS = ['Real refraction at the rim', 'Every setting is a prop', 'Solid twin of every component', 'Keyboard and screen-reader ready'];

/** Headline and actions on the left, the live glass on the right (stacked on phones). */
export function HeroSection({ bgId, setBgId }) {
  const navigate = useNavigate();
  return (
    <section className="relative isolate overflow-hidden">
      {/* backdrop: two soft glows + a fading dot grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[-200px] left-[-120px] h-[620px] w-[760px] rounded-full bg-[radial-gradient(closest-side,rgb(94_231_255/0.2),rgb(167_139_250/0.1)_55%,transparent)] blur-2xl" />
        <div className="absolute top-[80px] right-[-160px] h-[560px] w-[680px] rounded-full bg-[radial-gradient(closest-side,rgb(10_132_255/0.18),transparent)] blur-2xl" />
        <div className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.14)_1px,transparent_1px)] bg-size-[26px_26px] [mask-image:radial-gradient(ellipse_70%_60%_at_40%_30%,#000,transparent)]" />
      </div>

      <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-4 pt-28 pb-20 sm:px-6 sm:pt-28 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14 lg:pt-32 lg:pb-24">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <Link
            to="/templates/aurora"
            className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] py-1.5 pr-4 pl-1.5 text-[13px] text-zinc-300 ring-1 ring-white/10 transition hover:bg-white/10"
          >
            <span className="rounded-full bg-[#0a84ff] px-2.5 py-0.5 text-[11px] font-semibold text-white">New</span>
            <span className="sm:hidden">AI chat components</span>
            <span className="hidden sm:inline">AI chat components and a full chat app template</span>
            <span aria-hidden="true">→</span>
          </Link>

          <h1 className="mt-7 bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-[clamp(44px,6.2vw,82px)] leading-[1.02] font-bold tracking-tight text-transparent">
            <span className="block">Liquid glass</span>
            <span className="block">components</span>
            <span className="block">for React</span>
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-zinc-400 sm:text-[18px]">
            Apple-style glass that really bends the light behind it, with {COMPONENTS.length} components from buttons to full AI chat screens. One import, no setup.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <GlassButton size="lg" prominent onClick={() => navigate('/installation')}>
              Get started
            </GlassButton>
            <GlassButton size="lg" className="text-white" onClick={() => navigate('/components/glass-surface')}>
              Browse components
            </GlassButton>
          </div>
          <div className="mt-6">
            <InstallPill />
          </div>

          <ul className="mt-10 grid w-full max-w-xl grid-cols-1 gap-x-6 gap-y-2.5 text-left text-[14px] text-zinc-300 sm:grid-cols-2">
            {POINTS.map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[#0a84ff]/20 text-[#5ee7ff]">
                  <Icon name="check" size={12} strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <HeroStage bgId={bgId} setBgId={setBgId} />
      </div>
    </section>
  );
}
