import { useState } from 'react';
import { GlassChatComposer, GlassFileCard } from '../../../../src';
import { useAurora } from '../auroraStore';

/** The message box: text, file attachments, send / stop. Glass (a control), per the Design guidelines. */
export function Composer({ value, onChange, onSend, placeholder = 'Reply to Aurora…', autoFocus, footer = 'Aurora gives sample replies: no AI is connected.' }) {
  const { streaming, stop } = useAurora();
  const [files, setFiles] = useState([]);

  return (
    <GlassChatComposer
      value={value}
      onChange={onChange}
      autoFocus={autoFocus}
      placeholder={placeholder}
      streaming={!!streaming}
      onStop={stop}
      onFiles={(list) => setFiles((f) => [...f, ...list])}
      attachments={
        files.length
          ? files.map((f, i) => <GlassFileCard key={`${f.name}-${i}`} file={f} material="solid" onRemove={() => setFiles((all) => all.filter((_, j) => j !== i))} className="w-56" />)
          : undefined
      }
      onSubmit={(text) => {
        const note = files.length ? `\n\n(Attached: ${files.map((f) => f.name).join(', ')})` : '';
        onSend((text.trim() || 'Please look at the attached files.') + note);
        setFiles([]);
      }}
      footer={footer}
      maxRows={8}
      className="text-[#f5f4ef]"
    />
  );
}
