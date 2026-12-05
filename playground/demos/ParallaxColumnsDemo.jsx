import { GlassSurface, ParallaxColumns } from '../../src';
import { PHOTOS } from '../data/motionSamples';
import { SLIDES } from '../data/slides';
import { ScrollBox } from '../ui/ScrollBox';

const ITEMS = [...SLIDES.map((s) => s.src), PHOTOS.clouds, PHOTOS.berries, PHOTOS.fjord];

export function ParallaxColumnsDemo({ p }) {
  return (
    <ScrollBox>
      {(ref) => (
        <div className="py-[160px]">
          <div className="relative">
            <ParallaxColumns scrollContainer={ref} items={ITEMS} columns={p.columns} distance={p.distance} height={p.height} gap={p.gap} itemRadius={p.itemRadius} fade={p.fade} className="mx-auto max-w-[900px] px-4" />
            <div className="pointer-events-none absolute inset-0 grid place-items-center">
              <GlassSurface radius={24} className="px-7 py-5 text-center text-white">
                <div className="text-[clamp(22px,3.5vw,34px)] font-bold tracking-tight">A year in pictures</div>
                <div className="mt-1 text-[14px] text-white/70">Scroll — the columns slide past each other.</div>
              </GlassSurface>
            </div>
          </div>
          <div className="h-[200px]" />
        </div>
      )}
    </ScrollBox>
  );
}
