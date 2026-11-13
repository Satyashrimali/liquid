import { CodeBlock } from '../../ui/CodeBlock';

const USAGE = `import { GlassCard, GlassButton } from 'glassform';
import 'glassform/styles.css';

export function Promo() {
  return (
    <GlassCard thickness={28} chromatic={0.4}>
      <h3>Liquid glass</h3>
      <GlassButton prominent>Continue</GlassButton>
    </GlassCard>
  );
}`;

export function CodeSection() {
  return (
    <section className="mx-auto grid max-w-[1100px] items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2">
      <div>
        <p className="text-[13px] font-medium tracking-wide text-brand uppercase">Quick start</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">Install, import, done.</h2>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-zinc-400">
          No server, no tracking and no setup in your app. Import the stylesheet once and use the components. Glass needs something
          behind it, so it looks best over photos, video or busy content.
        </p>
      </div>
      <div className="grid gap-3">
        <CodeBlock title="terminal" code="npm install glassform" />
        <CodeBlock title="Promo.jsx" code={USAGE} />
      </div>
    </section>
  );
}
