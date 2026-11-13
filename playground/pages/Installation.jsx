import { CodeBlock } from '../ui/CodeBlock';
import { Prose } from '../ui/Prose';
import { Step } from '../ui/Step';

export function Installation() {
  return (
    <Prose title="Installation" intro="glassform is a React component library. No server or backend is needed — it runs entirely in the browser.">
      <Step n="1" title="Install the package">
        <CodeBlock title="terminal" code="npm install glassform" />
      </Step>
      <Step n="2" title="Import the styles once">
        <p className="text-[14px] text-zinc-400">
          Works with or without Tailwind in your app. The stylesheet has no global reset, so it won’t touch the rest of your page.
        </p>
        <CodeBlock code={`// main.jsx or app/layout.jsx\nimport 'glassform/styles.css';`} />
      </Step>
      <Step n="3" title="Use a component">
        <CodeBlock
          code={`import { GlassButton, GlassCard } from 'glassform';\n\nexport function Promo() {\n  return (\n    <GlassCard thickness={28} chromatic={0.4}>\n      <h3>Liquid glass</h3>\n      <GlassButton prominent>Continue</GlassButton>\n    </GlassCard>\n  );\n}`}
        />
      </Step>
      <Step n="4" title="Optional: app-wide defaults">
        <p className="text-[14px] text-zinc-400">Every glass setting can be set once for everything inside a provider. Props on a component still win.</p>
        <CodeBlock code={`import { GlassProvider } from 'glassform';\n\n<GlassProvider thickness={24} refraction={60} light={false}>\n  <App />\n</GlassProvider>`} />
      </Step>
      <Step n="5" title="Theming">
        <p className="text-[14px] text-zinc-400">
          Colours are CSS variables. Dark mode follows the OS, or force it with <code className="text-sky-300">data-theme="dark"</code> on{' '}
          <code className="text-sky-300">&lt;html&gt;</code>.
        </p>
        <CodeBlock
          title="css"
          code={`:root {\n  --lg-accent: #ff375f;   /* prominent buttons, slider fill */\n  --lg-switch-on: #30d158;\n  --lg-tab-active: var(--lg-accent); /* tint the selected tab */\n  --lg-radius: 24px;\n}`}
        />
      </Step>
      <section className="rounded-2xl bg-panel p-5 text-[14px] leading-relaxed text-zinc-400 ring-1 ring-line">
        <p className="font-semibold text-white">Browser support</p>
        <p className="mt-1.5">
          Full lensing and chromatic aberration render in Chromium browsers (Chrome, Edge, Arc, Brave, Opera). Safari and Firefox get a
          frosted-glass fallback with the same light and motion. Reduce Transparency, Increase Contrast and Reduce Motion settings are respected.
        </p>
      </section>
    </Prose>
  );
}
