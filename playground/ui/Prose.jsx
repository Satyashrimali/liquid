/** Page wrapper for text pages: big title, intro, then content. */
export function Prose({ title, intro, children }) {
  return (
    <article className="max-w-3xl space-y-8">
      <header>
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">{title}</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">{intro}</p>
      </header>
      {children}
    </article>
  );
}
