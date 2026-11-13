import { Link, useNavigate } from 'react-router';
import { GlassButton } from '../../../src';
import { COMPONENTS } from '../../data/registry';
import { HeroStage } from './HeroStage';
import { InstallPill } from './InstallPill';

export function HeroSection({ bgId, setBgId }) {
  const navigate = useNavigate();
  return (
    <section className="relative isolate overflow-hidden">
      {/* backdrop: glow + fading dot grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[-220px] left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(94_231_255/0.22),rgb(167_139_250/0.12)_55%,transparent)] blur-2xl" />
        <div className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.16)_1px,transparent_1px)] bg-size-[26px_26px] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_30%,#000,transparent)]" />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 pt-20 pb-16 text-center sm:px-6 sm:pt-28">
        <Link
          to="/installation"
          className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] py-1.5 pr-4 pl-1.5 text-[13px] text-zinc-300 ring-1 ring-white/10 transition hover:bg-white/10"
        >
          <span className="rounded-full bg-[#0a84ff] px-2.5 py-0.5 text-[11px] font-semibold text-white">New</span>
          glassform v0.0.1 is live on npm
          <span aria-hidden="true">→</span>
        </Link>

        <h1 className="mx-auto mt-7 max-w-4xl bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-5xl leading-[1.04] font-bold tracking-tight text-transparent sm:text-7xl">
          Liquid glass components for React
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-zinc-400">
          Real refraction at the rim, light that follows your cursor and springy motion. {COMPONENTS.length} components, every
          setting a prop, one import.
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

      <div className="mx-auto max-w-[1100px] px-4 pb-4 sm:px-6">
        <HeroStage bgId={bgId} setBgId={setBgId} />
      </div>
    </section>
  );
}
