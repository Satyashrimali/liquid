import { useState } from 'react';
import { RingGallery } from '../../src';
import { SLIDES } from '../data/slides';

const ITEMS = [...SLIDES, ...SLIDES].map((s, i) => ({ id: `${s.id}-${i}`, src: s.src, title: s.title, kicker: s.kicker }));

export function RingGalleryDemo({ p }) {
  const [active, setActive] = useState(0);
  return (
    <div className="flex w-full flex-col items-center gap-2 text-white">
      <RingGallery
        items={ITEMS}
        itemWidth={p.itemWidth}
        itemHeight={p.itemHeight}
        gap={p.gap}
        itemRadius={p.itemRadius}
        tilt={p.tilt}
        autoRotate={p.autoRotate}
        snap={p.snap}
        backOpacity={p.backOpacity}
        onActiveChange={setActive}
        className="w-full"
        renderItem={(item) => (
          <div className="relative size-full">
            <img src={item.src} alt="" draggable={false} className="size-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4">
              <div className="text-[11px] font-semibold tracking-[0.14em] text-white/70 uppercase">{item.kicker}</div>
              <div className="text-[17px] font-semibold">{item.title}</div>
            </div>
          </div>
        )}
      />
      <div className="text-[13px] text-white/70">
        Facing you: <span className="font-semibold text-white">{ITEMS[active]?.title}</span>
      </div>
    </div>
  );
}
