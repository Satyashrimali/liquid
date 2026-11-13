export function PropsTable({ rows: all }) {
  // A page's own row for a prop (e.g. colors) comes first and replaces the shared one.
  const rows = all.filter((r, i) => all.findIndex((x) => x[0] === r[0]) === i);
  return (
    <section className="overflow-hidden rounded-2xl bg-panel ring-1 ring-line">
      <header className="flex items-center justify-between px-5 py-4">
        <h2 className="text-[15px] font-semibold text-white">Props</h2>
        <span className="text-[12px] text-zinc-500">{rows.length} properties</span>
      </header>

      {/* Phones: one card per prop, no sideways scrolling. */}
      <ul className="divide-y divide-line border-t border-line sm:hidden">
        {rows.map(([name, type, def, desc]) => (
          <li key={name} className="flex flex-col gap-1.5 px-5 py-3.5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <span className="font-mono text-[13px] break-all text-sky-300">{name}</span>
              {def !== '-' && (
                <code className="rounded-md bg-white/[0.06] px-1.5 py-0.5 font-mono text-[11.5px] text-zinc-200">
                  <span className="text-zinc-500">default </span>
                  {def}
                </code>
              )}
            </div>
            <span className="font-mono text-[11.5px] break-words text-zinc-500">{type}</span>
            <p className="m-0 text-[13px] leading-relaxed text-zinc-400">{desc}</p>
          </li>
        ))}
      </ul>

      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full min-w-[640px] text-left text-[13px]">
          <thead className="border-y border-line bg-white/[0.02] text-[12px] text-zinc-500">
            <tr>
              <th className="px-5 py-3 font-medium">Property</th>
              <th className="px-5 py-3 font-medium">Type</th>
              <th className="px-5 py-3 font-medium">Default</th>
              <th className="px-5 py-3 font-medium">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map(([name, type, def, desc]) => (
              <tr key={name} className="align-top">
                <td className="px-5 py-3.5 font-mono text-[12.5px] text-sky-300">{name}</td>
                <td className="px-5 py-3.5 font-mono text-[12px] text-zinc-400">{type}</td>
                <td className="px-5 py-3.5">
                  <code className="rounded-md bg-white/[0.06] px-1.5 py-0.5 font-mono text-[12px] text-zinc-200">{def}</code>
                </td>
                <td className="px-5 py-3.5 leading-relaxed text-zinc-400">{desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
