import { useState } from 'react';
import { GlassProvider } from '../../src';
import { plainNames } from '../lib/codegen';
import { CodeBlock } from '../ui/CodeBlock';
import { BackgroundPicker } from '../ui/BackgroundPicker';
import { ControlsGrid } from '../ui/controls/ControlsGrid';
import { Icon } from '../ui/Icon';
import { PropsTable } from '../ui/PropsTable';
import { Stage } from '../ui/Stage';

export function ComponentPage({ entry, bgId, setBgId }) {
  const [values, setValues] = useState(entry.defaults);
  const [tab, setTab] = useState('preview');
  const { Demo } = entry;

  const onChange = (key, value) =>
    setValues((prev) => (entry.onChange ? entry.onChange(key, value, prev) : { ...prev, [key]: value }));

  const tabClass =
    'flex items-center gap-2 rounded-lg px-3 py-1.5 text-[13px] font-medium text-zinc-400 transition hover:text-white aria-selected:bg-white/10 aria-selected:text-white';

  return (
    <article className="space-y-8">
      <header>
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">{entry.name}</h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-zinc-400">{entry.tagline}</p>
        {entry.defaults.material && (
          <p className="mt-3 text-[13px] text-zinc-500">
            Also ships without glass as{' '}
            <code className="rounded-md bg-white/[0.07] px-1.5 py-0.5 font-mono text-[12px] text-zinc-300">{entry.name.replace(/^Glass /, '').replace(/ /g, '')}</code>. Set
            Material to Solid below to preview it.
          </p>
        )}
      </header>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="tablist" className="flex gap-1 rounded-xl bg-white/[0.04] p-1 ring-1 ring-line">
            <button role="tab" aria-selected={tab === 'preview'} className={tabClass} onClick={() => setTab('preview')}>
              <Icon name="eye" size={15} /> Preview
            </button>
            <button role="tab" aria-selected={tab === 'code'} className={tabClass} onClick={() => setTab('code')}>
              <Icon name="code" size={15} /> Code
            </button>
          </div>
          <BackgroundPicker value={bgId} onChange={setBgId} />
        </div>

        {tab === 'preview' ? (
          <Stage bgId={bgId} height={entry.stageHeight}>
            {/* Provider, not just the prop: reaches glass parts a demo doesn't pass settings to. */}
            <GlassProvider material={values.material}>
              <Demo p={values} />
            </GlassProvider>
          </Stage>
        ) : (
          <CodeBlock code={values.material === 'solid' ? plainNames(entry.code(values)) : entry.code(values)} />
        )}
      </div>

      <section className="rounded-2xl bg-panel p-2 ring-1 ring-line">
        <header className="flex items-center justify-between px-3 pt-2 pb-3">
          <h2 className="text-[15px] font-semibold text-white">Customize</h2>
          <button
            type="button"
            onClick={() => setValues(entry.defaults)}
            className="flex items-center gap-1.5 rounded-md px-2 py-1 text-[12px] text-zinc-400 transition hover:bg-white/5 hover:text-white"
          >
            <Icon name="reset" size={13} /> Reset
          </button>
        </header>
        <div className="rounded-xl bg-black/40 p-2">
          <ControlsGrid schema={entry.controls} values={values} onChange={onChange} />
        </div>
      </section>

      <PropsTable rows={entry.props} />
    </article>
  );
}
