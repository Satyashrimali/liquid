import { useState } from 'react';
import { GlassCopyField, Surface } from '../../src';
import { chatSolidVars } from '../data/chatTheme';
import { Icon } from '../ui/Icon';

export function CopyFieldDemo({ p }) {
  const [copied, setCopied] = useState(null);

  return (
    <Surface radius={20} className="flex w-[480px] max-w-full flex-col gap-5 p-6" style={chatSolidVars()}>
      <GlassCopyField
        label="Share link"
        value="https://aurora.app/share/7f3c-launch-plan"
        leading={p.icon ? <Icon name="share" /> : undefined}
        description={p.description ? 'Anyone with the link can view this chat.' : undefined}
        size={p.size}
        onCopy={() => setCopied('link')}
      />
      <GlassCopyField label="API key" value="sk-aurora-3f9a7c21e4b84d56a0f1" mono mask={p.mask} size={p.size} onCopy={() => setCopied('key')} />
      <GlassCopyField label="Install" value="npm install glassform" mono size={p.size} onCopy={() => setCopied('command')} />
      <p className="m-0 text-[12px] text-white/60">{copied ? `Copied the ${copied}` : 'Press Copy, or click a field to select it'}</p>
    </Surface>
  );
}
