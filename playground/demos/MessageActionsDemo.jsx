import { useState } from 'react';
import { GlassMessageActions, Surface } from '../../src';
import { chatSolidVars } from '../data/chatTheme';
import { pickGlass } from '../data/glass';
import { Icon } from '../ui/Icon';

export function MessageActionsDemo({ p }) {
  const [log, setLog] = useState('Hover a button for its tooltip');
  const [feedback, setFeedback] = useState(null);

  return (
    <div className="flex flex-col items-center gap-3">
      <Surface radius={18} className="flex max-w-[480px] flex-col gap-2 px-5 py-4 text-white" style={chatSolidVars()}>
        <p className="m-0 text-[15px] leading-relaxed">Sure! Pack layers, a rain jacket and comfortable shoes: Lisbon is hilly and the weather changes fast.</p>
        <GlassMessageActions
          {...pickGlass(p)}
          size={p.size}
          tooltips={p.tooltips}
          copyText={p.copy ? 'Sure! Pack layers, a rain jacket and comfortable shoes.' : undefined}
          onCopy={() => setLog('Copied to the clipboard')}
          onRetry={p.retry ? () => setLog('Retry pressed') : undefined}
          onEdit={p.edit ? () => setLog('Edit pressed') : undefined}
          feedback={p.thumbs ? feedback : undefined}
          onFeedback={
            p.thumbs
              ? (v) => {
                  setFeedback(v);
                  setLog(v ? `Feedback: ${v}` : 'Feedback cleared');
                }
              : undefined
          }
          onShare={p.share ? () => setLog('Share pressed') : undefined}
          items={p.extra ? [{ key: 'read', label: 'Read aloud', icon: <Icon name="music" />, onClick: () => setLog('Read aloud pressed') }] : []}
          className="-ml-1.5"
        />
      </Surface>
      <p className="m-0 text-[13px] text-white/80 drop-shadow">{log}</p>
    </div>
  );
}
