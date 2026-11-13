import { useState } from 'react';
import { Button, GlassArtifactPanel, Surface } from '../../src';
import { chatSolidVars } from '../data/chatTheme';
import { pickGlass } from '../data/glass';
import { withIcons } from '../lib/withIcons';
import { ARTIFACT_CODE, ARTIFACT_VERSIONS } from '../data/workspaceSamples';
import { Icon } from '../ui/Icon';

export function ArtifactPanelDemo({ p }) {
  const [version, setVersion] = useState(ARTIFACT_VERSIONS.length);
  const [open, setOpen] = useState(true);
  const [log, setLog] = useState(null);
  const plan = ARTIFACT_VERSIONS[version - 1];

  if (!open)
    return (
      <Button onClick={() => setOpen(true)}>
        <Icon name="doc" size={16} /> Open “Launch plan”
      </Button>
    );

  return (
    <div className="flex w-[620px] max-w-full flex-col items-center gap-3">
      <Surface radius={20} className="h-[440px] w-full overflow-hidden" style={chatSolidVars()}>
        <GlassArtifactPanel
          {...pickGlass(p)}
          title="Launch plan"
          subtitle={p.subtitle ? 'Document · Edited just now' : undefined}
          preview={
            <article className="space-y-3 p-6 text-[14px] leading-relaxed">
              <h3 className="text-[20px] font-semibold">Spring campaign launch</h3>
              <p className="text-white/80">Goal: {plan.goal}.</p>
              <ol className="list-decimal space-y-1 pl-5 text-white/85">
                {plan.weeks.map((w, i) => (
                  <li key={i}>
                    Week {i + 1}: {w}
                  </li>
                ))}
              </ol>
            </article>
          }
          code={p.code ? ARTIFACT_CODE : undefined}
          language="html"
          versions={p.versions ? ARTIFACT_VERSIONS.length : undefined}
          version={version}
          onVersionChange={setVersion}
          streaming={p.streaming}
          actions={
            p.actions ? (
              <Button size="sm" onClick={() => setLog('Copied')}>
                Copy
              </Button>
            ) : undefined
          }
          menu={withIcons([
            { label: 'Download as PDF', icon: 'download' },
            { label: 'Download as Markdown', icon: 'doc' },
            { type: 'separator' },
            { label: 'Publish', icon: 'globe' },
          ])}
          onMenuSelect={(item) => setLog(item.label)}
          onClose={() => setOpen(false)}
          className="text-white"
        />
      </Surface>
      <p className="m-0 text-[13px] text-white/80 drop-shadow">{log ?? 'Switch Preview / Code, step through versions, open “…”'}</p>
    </div>
  );
}
