import { useEffect, useState } from 'react';
import { GlassFileCard } from '../../src';
import { pickGlass } from '../data/glass';
import { FILES_SAMPLE } from '../data/workspaceSamples';
import photo from '../assets/bg/fjord.jpg';

export function FileCardDemo({ p }) {
  const [files, setFiles] = useState(FILES_SAMPLE);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (!p.uploading) return undefined;
    setProgress(0);
    const t = setInterval(() => setProgress((x) => (x >= 100 ? 0 : x + 4)), 120);
    return () => clearInterval(t);
  }, [p.uploading]);

  const common = { ...pickGlass(p), radius: p.radius, appearance: p.appearance, className: 'text-white' };

  return (
    <div className="flex max-w-[600px] flex-wrap justify-center gap-3">
      <GlassFileCard {...common} name="fjord.jpg" size={3_200_000} type="image/jpeg" src={photo} onRemove={p.removable ? () => {} : undefined} />
      {files.map((f) => (
        <GlassFileCard key={f.name} {...common} {...f} onRemove={p.removable ? () => setFiles((fs) => fs.filter((x) => x !== f)) : undefined} />
      ))}
      {p.uploading && <GlassFileCard {...common} name="quarterly-report.docx" size={1_100_000} progress={progress} />}
      {p.error && <GlassFileCard {...common} name="big-video.mov" size={2_400_000_000} error="Too large (max 500 MB)" onRetry={() => {}} onRemove={() => {}} />}
    </div>
  );
}
