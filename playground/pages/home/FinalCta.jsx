import { useNavigate } from 'react-router';
import { GlassButton } from '../../../src';
import { BACKGROUNDS } from '../../data/backgrounds';
import { Backdrop } from '../../ui/Backdrop';
import { InstallPill } from './InstallPill';

export function FinalCta() {
  const navigate = useNavigate();
  const bg = BACKGROUNDS.find((b) => b.id === 'fjord');
  return (
    <section className="mx-auto max-w-[1100px] px-4 py-16 sm:px-6">
      <div className="relative isolate overflow-hidden rounded-3xl ring-1 ring-white/10">
        <Backdrop bg={bg} />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative grid justify-items-center gap-6 px-6 py-20 text-center">
          <h2 className="max-w-xl text-4xl font-bold tracking-tight text-white sm:text-5xl">Start building with glass.</h2>
          <p className="max-w-md text-[15px] text-white/75">Free and MIT licensed. Install it, or open the docs and tune a component first.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <GlassButton size="lg" prominent onClick={() => navigate('/installation')}>
              Get started
            </GlassButton>
            <GlassButton size="lg" className="text-white" onClick={() => navigate('/components/glass-surface')}>
              Open the docs
            </GlassButton>
          </div>
          <InstallPill />
        </div>
      </div>
    </section>
  );
}
