import { Icon } from '../ui/Icon';

/** "Now playing" content for the Glass Surface panel preset. */
export function PanelContent() {
  return (
    <div className="flex size-full flex-col justify-between p-6 text-white">
      <div>
        <p className="text-[13px] font-medium uppercase tracking-wider text-white/60">Now Playing</p>
        <p className="mt-2 text-2xl font-bold">Midnight Tide</p>
        <p className="text-white/70">Glass Hours</p>
      </div>
      <div className="flex items-center justify-center gap-8">
        <Icon name="prev" size={26} />
        <Icon name="play" size={34} />
        <Icon name="next" size={26} />
      </div>
    </div>
  );
}
