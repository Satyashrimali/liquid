/** Backdrop behind the preview: a flat colour, a photo, an animated background, or the synthetic test grid. */
export function Backdrop({ bg, className = '' }) {
  if (bg.Component) {
    return <bg.Component aria-hidden="true" className={`absolute inset-0 ${className}`} />;
  }
  if (bg.color) {
    return <div aria-hidden="true" className={`absolute inset-0 ${className}`} style={{ background: bg.color }} />;
  }
  if (!bg.src) {
    // Hard edges + bold type make bending obvious.
    return (
      <div aria-hidden="true" className={`absolute inset-0 overflow-hidden bg-black ${className}`}>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.9)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,0.9)_1px,transparent_1px)] bg-size-[32px_32px] opacity-40" />
        <div className="absolute inset-0 bg-[repeating-linear-gradient(115deg,#ff2d55_0_18px,transparent_18px_60px,#0a84ff_60px_78px,transparent_78px_120px,#ffd60a_120px_138px,transparent_138px_180px)] opacity-80" />
        <div className="absolute inset-0 grid place-items-center text-[clamp(64px,14vw,180px)] font-black tracking-tighter text-white">GLASS</div>
      </div>
    );
  }
  return (
    <img
      src={bg.src}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`absolute inset-0 size-full select-none object-cover ${className}`}
    />
  );
}
