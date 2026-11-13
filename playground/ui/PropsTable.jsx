export function PropsTable({ rows: all }) {
  // A page's own row for a prop (e.g. colors) comes first and replaces the shared one.
  const rows = all.filter((r, i) => all.findIndex((x) => x[0] === r[0]) === i);
  return (
    <section className="overflow-hidden rounded-2xl bg-panel ring-1 ring-line">
      <header className="flex items-center justify-between px-5 py-4">
        <h2 className="text-[15px] font-semibold text-white">Props</h2>
        <span className="text-[12px] text-zinc-500">{rows.length} properties</span>
      </header>
      <div className="overflow-x-auto">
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
