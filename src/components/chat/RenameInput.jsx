import { useEffect, useRef, useState } from 'react';
import { cn } from '../../utils';

/** Inline title editor for a row. Enter / blur saves, Escape cancels. */
export function RenameInput({ initial, label, className, onDone }) {
  const [text, setText] = useState(initial);
  const input = useRef(null);
  const done = useRef(false);
  useEffect(() => {
    input.current?.focus();
    input.current?.select();
  }, []);
  const finish = (v) => {
    if (done.current) return;
    done.current = true;
    onDone(v);
  };
  return (
    <input
      ref={input}
      aria-label={label}
      value={text}
      onChange={(e) => setText(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') finish(text);
        if (e.key === 'Escape') {
          e.preventDefault();
          finish(null);
        }
      }}
      onBlur={() => finish(text)}
      className={cn('lg-input min-w-0 flex-1 rounded-[6px] border-0 bg-transparent font-[inherit] text-inherit outline-2 outline-(--lg-accent) outline-offset-1', className)}
    />
  );
}
