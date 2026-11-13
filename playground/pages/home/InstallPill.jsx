import { useState } from 'react';
import { Icon } from '../../ui/Icon';

/** `npm i glassform` with a copy button. */
export function InstallPill() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText('npm install glassform');
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* clipboard blocked: ignore */
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="group inline-flex items-center gap-3 rounded-full bg-white/[0.05] py-2 pr-3 pl-5 font-mono text-[13px] text-zinc-300 ring-1 ring-white/10 transition hover:bg-white/[0.08] hover:text-white"
      aria-label="Copy install command"
    >
      <span className="text-zinc-500">$</span> npm install glassform
      <span className="grid size-7 place-items-center rounded-full bg-white/[0.07] text-zinc-400 group-hover:text-white">
        <Icon name={copied ? 'check' : 'copy'} size={14} />
      </span>
    </button>
  );
}
