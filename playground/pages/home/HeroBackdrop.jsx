/** Film grain, so the large gradients don't show banding. */
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")";

/**
 * Hero background: a deep navy base, slowly drifting aurora glows (cyan, blue,
 * violet), a fading grid, a glowing horizon line and fine grain. CSS only;
 * the drift stops with Reduce Motion.
 */
export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* base */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#05070f_0%,#070b1a_38%,#04050a_72%,#000_100%)]" />

      {/* aurora glows */}
      <div className="hero-drift-a absolute top-[-260px] left-[8%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(closest-side,rgb(94_231_255/0.4),transparent)] blur-3xl" />
      <div className="hero-drift-b absolute top-[-180px] right-[6%] h-[560px] w-[640px] rounded-full bg-[radial-gradient(closest-side,rgb(167_139_250/0.4),transparent)] blur-3xl" />
      <div className="hero-drift-c absolute top-[120px] left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(10_132_255/0.32),transparent)] blur-3xl" />

      {/* fading grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-size-[56px_56px] [mask-image:radial-gradient(ellipse_60%_45%_at_50%_28%,#000,transparent)]" />

      {/* grain */}
      <div className="absolute inset-0 opacity-[0.07] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />

      {/* fade into the page below */}
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-black" />
    </div>
  );
}
