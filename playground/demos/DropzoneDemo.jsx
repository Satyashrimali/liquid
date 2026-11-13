import { useState } from 'react';
import { GlassDropzone, GlassFileCard } from '../../src';
import { pickGlass } from '../data/glass';

export function DropzoneDemo({ p }) {
  const [files, setFiles] = useState([]);

  return (
    <div className="flex w-[520px] max-w-full flex-col gap-4">
      <GlassDropzone
        {...pickGlass(p)}
        radius={p.radius}
        appearance={p.appearance}
        size={p.size}
        accept={p.accept || undefined}
        maxSize={p.maxSizeMb ? p.maxSizeMb * 1024 * 1024 : undefined}
        multiple={p.multiple}
        title="Add to project knowledge"
        description={`PDF, docs, text, code or images${p.maxSizeMb ? ` · up to ${p.maxSizeMb} MB each` : ''}`}
        onFiles={(list) => setFiles((fs) => [...fs, ...list])}
        className="text-white"
      />
      {files.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {files.map((f, i) => (
            <GlassFileCard key={`${f.name}-${i}`} file={f} meta="Added just now" onRemove={() => setFiles((fs) => fs.filter((x) => x !== f))} className="text-white" />
          ))}
        </div>
      )}
    </div>
  );
}
