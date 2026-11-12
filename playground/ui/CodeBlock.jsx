import { useState } from 'react';
import { highlight } from '../lib/highlight';
import { Icon } from './Icon';

/** Code snippet with syntax colours and a copy button. */
export function CodeBlock({ code, title }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* clipboard blocked — ignore */
    }
  };
  return (
    <div className="overflow-hidden rounded-2xl bg-panel ring-1 ring-line">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="font-mono text-[12px] text-zinc-500">{title ?? 'jsx'}</span>
        <button
          type="button"
          onClick={copy}
          className="flex items-center gap-1.5 rounded-md px-2 py-1 text-[12px] text-zinc-400 transition hover:bg-white/5 hover:text-white"
        >
          <Icon name={copied ? 'check' : 'copy'} size={14} />
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-zinc-200">
        <code>{highlight(code)}</code>
      </pre>
    </div>
  );
}
