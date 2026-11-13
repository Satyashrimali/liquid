import { useState } from 'react';
import { GlassLightbox } from '../../src';
import { pickColors, pickGlass } from '../data/glass';
import { SLIDES } from '../data/slides';

const PHOTOS = SLIDES.map((s) => ({ src: s.src, alt: s.title, caption: s.title }));

export function LightboxDemo({ p }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  return (
    <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5">
      {PHOTOS.map((photo, i) => (
        <button
          key={photo.src}
          type="button"
          aria-label={`Open ${photo.alt}`}
          onClick={() => {
            setIndex(i);
            setOpen(true);
          }}
          className="size-24 cursor-zoom-in overflow-hidden rounded-[16px] border-0 p-0 ring-1 ring-white/30 transition hover:scale-[1.04] sm:size-28"
        >
          <img src={photo.src} alt="" className="size-full object-cover" draggable={false} />
        </button>
      ))}
      <GlassLightbox
        {...pickGlass(p)}
        items={PHOTOS}
        open={open}
        onOpenChange={setOpen}
        index={index}
        onIndexChange={setIndex}
        loop={p.loop}
        counter={p.counter}
        arrows={p.arrows}
        controlSize={p.controlSize}
        renderCaption={p.captions ? undefined : () => null}
        colors={pickColors({ overlay: p.overlay })}
      />
    </div>
  );
}
