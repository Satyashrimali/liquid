import { useState } from 'react';
import { Link } from 'react-router';
import { GlassProvider } from '../../src';
import { categoryOf } from '../data/registry';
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
  const category = categoryOf(entry.slug);
  const siblings = category?.entries ?? [];
  const at = siblings.indexOf(entry);
  const prev = siblings[at - 1];
  const next = siblings[at + 1];

  const onChange = (key, value) =>
    setValues((prev) => (entry.onChange ? entry.onChange(key, value, prev) : { ...prev, [key]: value }));

  const tabClass =
    'flex items-center gap-2 rounded-lg px-3 py-1.5 text-[13px] font-medium text-zinc-400 transition hover:text-white aria-selected:bg-white/10 aria-selected:text-white';

  return (
    <article className="space-y-8">
      <header>
        {category && (
          <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-1.5 text-[13px] text-zinc-500">
            <Link to="/categories" className="transition hover:text-white">
              Components
            </Link>
            <span aria-hidden="true">/</span>
            <Link to={`/categories/${category.slug}`} className="transition hover:text-white">
              {category.title}
            </Link>
          </nav>
        )}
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
          {!entry.fullBleed && <BackgroundPicker value={bgId} onChange={setBgId} />}
        </div>

        {tab === 'preview' ? (
          <Stage bgId={bgId} height={entry.stageHeight} fullBleed={entry.fullBleed}>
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

      {category && (
        <nav aria-label={`More in ${category.title}`} className="grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
          {prev ? (
            <Link to={`/components/${prev.slug}`} className="rounded-xl p-3 ring-1 ring-line transition hover:bg-white/[0.04]">
              <span className="flex items-center gap-1.5 text-[12px] text-zinc-500">
                <Icon name="arrowLeft" size={13} /> Previous
              </span>
              <span className="mt-0.5 block text-[15px] font-medium text-white">{prev.name}</span>
            </Link>
          ) : (
            <Link to={`/categories/${category.slug}`} className="rounded-xl p-3 ring-1 ring-line transition hover:bg-white/[0.04]">
              <span className="flex items-center gap-1.5 text-[12px] text-zinc-500">
                <Icon name="arrowLeft" size={13} /> Back to
              </span>
              <span className="mt-0.5 block text-[15px] font-medium text-white">{category.title}</span>
            </Link>
          )}
          {next ? (
            <Link to={`/components/${next.slug}`} className="rounded-xl p-3 text-right ring-1 ring-line transition hover:bg-white/[0.04]">
              <span className="flex items-center justify-end gap-1.5 text-[12px] text-zinc-500">
                Next <Icon name="arrowRight" size={13} />
              </span>
              <span className="mt-0.5 block text-[15px] font-medium text-white">{next.name}</span>
            </Link>
          ) : (
            <Link to="/categories" className="rounded-xl p-3 text-right ring-1 ring-line transition hover:bg-white/[0.04]">
              <span className="flex items-center justify-end gap-1.5 text-[12px] text-zinc-500">
                All categories <Icon name="arrowRight" size={13} />
              </span>
              <span className="mt-0.5 block text-[15px] font-medium text-white">Components</span>
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
