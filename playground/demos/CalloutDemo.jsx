import { useState } from 'react';
import { Button, GlassCallout } from '../../src';
import { pickGlass } from '../data/glass';

const TEXT = {
  info: ['Usage resets every five hours', 'Long chats with many files use your limit faster.'],
  positive: ['Your data export is ready', 'We sent a download link to maya@aurora.app.'],
  warning: ['You’ve used most of this week’s limit', 'It resets on Monday at 09:00.'],
  negative: ['We couldn’t save your changes', 'Check your connection and try again.'],
  accent: ['New: memory across chats', 'Aurora can now remember context from earlier chats.'],
  neutral: ['Settings sync across devices', 'Changes here apply everywhere you’re signed in.'],
};

export function CalloutDemo({ p }) {
  const [hidden, setHidden] = useState(false);
  const [title, text] = TEXT[p.tone] ?? TEXT.info;

  return (
    <div className="flex w-[600px] max-w-full flex-col items-center gap-4">
      {hidden ? (
        <Button size="sm" onClick={() => setHidden(false)}>
          Show it again
        </Button>
      ) : (
        <GlassCallout
          {...pickGlass(p)}
          radius={p.radius}
          tone={p.tone}
          appearance={p.appearance}
          size={p.size}
          title={p.title ? title : undefined}
          action={p.action ? <Button size="sm">{p.tone === 'warning' ? 'Upgrade' : 'View'}</Button> : undefined}
          onDismiss={p.dismissible ? () => setHidden(true) : undefined}
          className="w-full text-white"
        >
          {p.title ? text : title}
        </GlassCallout>
      )}
    </div>
  );
}
