import { GlassButton, GlassSurface } from '../../src';

/** What sits on top of a background in its preview: a hero, or a glass card, so the glass has something to bend. */
export function BackgroundContent({ kind }) {
  if (kind === 'none') return null;
  if (kind === 'card') {
    return (
      <GlassSurface radius={28} className="flex w-[340px] max-w-[calc(100%-32px)] flex-col gap-3 p-6 text-white">
        <div className="text-[12px] font-semibold tracking-[0.14em] text-white/70 uppercase">Now playing</div>
        <div className="text-[22px] leading-tight font-semibold">Midnight Tide</div>
        <div className="text-[14px] leading-relaxed text-white/75">Glass bends whatever moves behind it — the background gives it something to work with.</div>
        <div className="mt-2 flex gap-2">
          <GlassButton size="sm" prominent>
            Play
          </GlassButton>
          <GlassButton size="sm" className="text-white">
            Add to list
          </GlassButton>
        </div>
      </GlassSurface>
    );
  }
  return (
    <div className="flex max-w-[640px] flex-col items-center gap-6 px-6 text-center text-white">
      <h2 className="m-0 text-[clamp(32px,6vw,60px)] leading-[1.04] font-bold tracking-tight">Make something beautiful.</h2>
      <p className="m-0 max-w-[44ch] text-[15px] leading-relaxed text-white/70">A moving background for your hero, sign-in page or empty state, with liquid glass on top.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <GlassButton size="lg" prominent>
          Get started
        </GlassButton>
        <GlassButton size="lg" className="text-white">
          Learn more
        </GlassButton>
      </div>
    </div>
  );
}
