/** Numbered step on the Installation page. */
export function Step({ n, title, children }) {
  return (
    <section className="space-y-3">
      <h2 className="flex items-center gap-3 text-lg font-semibold text-white">
        <span className="grid size-7 place-items-center rounded-full bg-white/10 text-[13px]">{n}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}
