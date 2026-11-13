import { useState } from 'react';
import { GlassButton, GlassShareDialog } from '../../src';
import { pickGlass } from '../data/glass';
import { Icon } from '../ui/Icon';

export function ShareDialogDemo({ p }) {
  const [access, setAccess] = useState('private');
  const [url, setUrl] = useState(p.existingLink ? 'https://aurora.app/share/7f3c-launch-plan' : null);
  const [copied, setCopied] = useState(false);

  return (
    <div className="flex flex-col items-center gap-3">
      <GlassShareDialog
        {...pickGlass(p)}
        key={String(p.existingLink)}
        access={access}
        onAccessChange={setAccess}
        url={url ?? undefined}
        onCreateLink={() => new Promise((done) => setTimeout(() => done(setUrl('https://aurora.app/share/7f3c-launch-plan')), 900))}
        onCopy={() => setCopied(true)}
        note={p.note ? 'Messages you send after sharing aren’t added to the link.' : undefined}
        description={p.description ? 'Launch plan for the spring campaign' : undefined}
        trigger={
          <GlassButton size="lg" className="text-white">
            <Icon name="share" size={18} /> Share
          </GlassButton>
        }
        className="text-white"
      />
      <p className="m-0 text-[13px] text-white/80 drop-shadow">
        {access === 'private' ? 'Private' : url ? (copied ? 'Link copied' : 'Link ready') : 'Shared, no link yet'}
      </p>
    </div>
  );
}
