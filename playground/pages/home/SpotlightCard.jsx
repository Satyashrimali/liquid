/** Dark card with a soft light that follows the pointer (React Bits style). `as` renders it as a Link, a button… */
export function SpotlightCard({ as: Tag = 'div', className = '', children, ...rest }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <Tag
      onPointerMove={move}
      className={`group relative isolate overflow-hidden rounded-2xl bg-panel ring-1 ring-line transition hover:ring-white/15 ${className}`}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: 'radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), rgb(94 231 255 / 0.13), transparent 70%)' }}
      />
      {children}
    </Tag>
  );
}
