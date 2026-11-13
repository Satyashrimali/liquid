import { GlassButton, GlassToaster, toast } from '../../src';
import { pickColors, pickGlass } from '../data/glass';

const SAMPLES = [
  ['Default', () => toast('Draft saved', { description: 'Your changes are stored on this device.' })],
  ['Success', () => toast.success('Payment received', { description: '$48.00 from Maya Okafor' })],
  ['Error', () => toast.error('Upload failed', { description: 'The file is over 20 MB.', action: { label: 'Retry', onClick: () => toast('Retrying…') } })],
  ['Warning', () => toast.warning('Storage almost full')],
  ['Info', () => toast.info('New version available', { action: { label: 'Update', onClick() {} } })],
  [
    'Loading → done',
    () => {
      const id = toast({ title: 'Uploading photos…', duration: Infinity });
      setTimeout(() => toast({ id, title: 'Uploaded 12 photos', tone: 'positive' }), 1800);
    },
  ],
];

export function ToastDemo({ p }) {
  return (
    <div className="flex max-w-[520px] flex-wrap justify-center gap-2.5">
      {SAMPLES.map(([label, fire]) => (
        <GlassButton key={label} onClick={fire} className="text-white" thickness={12} refraction={40}>
          {label}
        </GlassButton>
      ))}
      <GlassToaster
        {...pickGlass(p)}
        radius={p.radius}
        position={p.position}
        duration={p.duration}
        max={p.max}
        width={p.width}
        size={p.size}
        closeButton={p.closeButton}
        colors={pickColors({ field: p.actionColor })}
        className="text-white"
      />
    </div>
  );
}
