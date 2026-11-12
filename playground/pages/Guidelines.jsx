import { GUIDELINES } from '../data/guidelines';
import { Prose } from '../ui/Prose';

export function Guidelines() {
  return (
    <Prose title="Design guidelines" intro="A summary of Apple’s Human Interface Guidelines for Liquid Glass, and how liquid applies them.">
      <div className="grid gap-3">
        {GUIDELINES.map(([title, text], i) => (
          <section key={title} className="flex gap-4 rounded-2xl bg-panel p-5 ring-1 ring-line">
            <span className="font-mono text-[13px] text-zinc-600">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h2 className="font-semibold text-white">{title}</h2>
              <p className="mt-1.5 text-[14px] leading-relaxed text-zinc-400">{text}</p>
            </div>
          </section>
        ))}
      </div>
      <p className="text-[13px] text-zinc-500">Source: Apple Human Interface Guidelines — Materials, Color, and “Adopting Liquid Glass” (developer.apple.com).</p>
    </Prose>
  );
}
