/** Film grain, so the large gradients don't show banding. */
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")";

/**
 * Hero background: a deep navy base, one cyan-to-violet highlight centred at
 * the top (gently breathing), a fading dot grid and fine grain. CSS only;
 * the breathing stops with Reduce Motion.
 */
export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* base */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#05070f_0%,#070b1a_38%,#04050a_72%,#000_100%)]" />

      {/* one highlight, centred at the top (as in the original hero), breathing gently */}
      <div className="hero-glow absolute top-[-150px] left-1/2 h-[600px] w-[min(980px,140vw)] rounded-full bg-[radial-gradient(closest-side,rgb(94_231_255/0.36),rgb(167_139_250/0.2)_55%,transparent)] blur-2xl" />
      {/* soft depth under the headline, also centred */}
      <div className="absolute top-[180px] left-1/2 h-[420px] w-[min(760px,120vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(10_132_255/0.14),transparent)] blur-3xl" />

      {/* fading dot grid */}
      <div className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.16)_1px,transparent_1px)] bg-size-[26px_26px] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_30%,#000,transparent)]" />

      {/* grain */}
      <div className="absolute inset-0 opacity-[0.07] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />

      {/* fade into the page below */}
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-black" />
    </div>
  );
}
