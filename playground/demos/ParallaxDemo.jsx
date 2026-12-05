import { GlassButton, GlassSurface, Parallax } from '../../src';
import { PHOTOS } from '../data/motionSamples';
import { ScrollBox } from '../ui/ScrollBox';

/* A hero whose photo lags behind while the glass card runs ahead, then three photos moving at different speeds. */
export function ParallaxDemo({ p }) {
  const shared = { axis: p.axis, scale: p.scale, rotate: p.rotate, fade: p.fade };
  return (
    <ScrollBox>
      {(ref) => (
        <div className="pb-32">
          <div className="h-[200px]" />
          <section className="relative h-[460px] overflow-hidden">
            <Parallax scrollContainer={ref} distance={-p.distance} axis={p.axis} className="absolute inset-x-0 -top-[18%] -bottom-[18%]" classNames={{ inner: 'size-full' }}>
              <img src={PHOTOS.jellyfish} alt="" className="size-full object-cover" />
            </Parallax>
            <div className="absolute inset-0 grid place-items-center">
              <Parallax scrollContainer={ref} distance={p.distance} {...shared}>
                <GlassSurface radius={28} className="flex w-[320px] max-w-[calc(100vw-48px)] flex-col gap-3 p-6 text-white">
                  <div className="text-[22px] font-semibold">Depth, for free.</div>
                  <div className="text-[14px] leading-relaxed text-white/75">The photo lags behind the scroll while this card runs ahead.</div>
                  <GlassButton size="sm" prominent className="self-start">
                    Explore
                  </GlassButton>
                </GlassSurface>
              </Parallax>
            </div>
          </section>
          <div className="mx-auto mt-24 grid max-w-[880px] grid-cols-3 gap-4 px-6">
            {[
              [PHOTOS.berries, 0.5],
              [PHOTOS.fjord, 1.2],
              [PHOTOS.concert, 0.8],
            ].map(([src, k]) => (
              <Parallax key={src} scrollContainer={ref} distance={p.distance * k} {...shared}>
                <img src={src} alt="" className="aspect-[3/4] w-full rounded-2xl object-cover" />
              </Parallax>
            ))}
          </div>
          <div className="h-[260px]" />
        </div>
      )}
    </ScrollBox>
  );
}
