import { useState } from 'react';
import { GlassCodeBlock } from '../../src';
import { CODE_SAMPLES } from '../data/chatContent';
import { pickGlass } from '../data/glass';

export function CodeBlockDemo({ p }) {
  const sample = CODE_SAMPLES[p.language] ?? CODE_SAMPLES.tsx;
  const [copied, setCopied] = useState(false);

  return (
    <div className="flex w-[640px] max-w-full flex-col items-center gap-3">
      <GlassCodeBlock
        {...pickGlass(p)}
        radius={p.radius}
        code={sample.code}
        language={p.language}
        filename={p.filename ? sample.filename : undefined}
        lineNumbers={p.lineNumbers}
        wrap={p.wrap}
        header={p.header}
        streaming={p.streaming}
        size={p.size}
        surface={p.surface}
        onCopy={() => setCopied(true)}
        className="w-full text-white"
      />
      <p className="m-0 text-[13px] text-white/80 drop-shadow">{copied ? 'Copied to the clipboard' : 'Press Copy in the header'}</p>
    </div>
  );
}
