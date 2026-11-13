import { Link, useNavigate } from 'react-router';
import { GlassButton } from '../../../src';
import { COMPONENTS } from '../../data/registry';
import { HeroBackdrop } from './HeroBackdrop';
import { HeroStage } from './HeroStage';
import { InstallPill } from './InstallPill';

/** Centred headline and actions, the live glass below, on the aurora backdrop. */
export function HeroSection({ bgId, setBgId }) {
  const navigate = useNavigate();
  return (
    <section className="relative isolate overflow-hidden">
      <HeroBackdrop />

      <div className="mx-auto max-w-[1100px] px-4 pt-32 pb-16 text-center sm:px-6 sm:pt-36">
        <Link
          to="/templates/aurora"
          className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] py-1.5 pr-4 pl-1.5 text-[13px] text-zinc-300 ring-1 ring-white/10 backdrop-blur-md transition hover:bg-white/10"
        >
          <span className="rounded-full bg-[#0a84ff] px-2.5 py-0.5 text-[11px] font-semibold text-white">New</span>
          <span className="sm:hidden">AI chat components</span>
          <span className="hidden sm:inline">AI chat components and a full chat app template</span>
          <span aria-hidden="true">→</span>
        </Link>

        <h1 className="mx-auto mt-7 max-w-4xl bg-gradient-to-b from-white via-white to-zinc-400 bg-clip-text text-5xl leading-[1.04] font-bold tracking-tight text-transparent sm:text-7xl">
          Liquid glass components for React
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-zinc-300/80">
          Real refraction at the rim, light that follows your cursor and springy motion. {COMPONENTS.length} components, every setting a prop, one import.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <GlassButton size="lg" prominent onClick={() => navigate('/installation')}>
            Get started
          </GlassButton>
          <GlassButton size="lg" className="text-white" onClick={() => navigate('/components/glass-surface')}>
            Browse components
          </GlassButton>
        </div>
        <div className="mt-6 flex justify-center">
          <InstallPill />
        </div>
      </div>

      <div className="relative mx-auto max-w-[1100px] px-4 pb-4 sm:px-6">
        {/* horizon: a thin glowing line and a soft glow just above the live demo */}
        <div aria-hidden="true" className="pointer-events-none absolute -top-10 left-1/2 h-[140px] w-[85%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(94_231_255/0.2),transparent)] blur-2xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -top-px left-1/2 h-px w-full -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgb(94_231_255/0.75),rgb(167_139_250/0.75),transparent)]" />
        <div className="relative pt-10">
          <HeroStage bgId={bgId} setBgId={setBgId} />
        </div>
      </div>
    </section>
  );
}
