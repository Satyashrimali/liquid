import { PHOTOS, PRODUCTS } from '../data/motionSamples';

/* A made-up photo app as the "screenshot". */
export function TiltScreen() {
  return (
    <div className="grid size-full grid-cols-[22%_1fr] bg-[#101014] text-white">
      <div className="flex flex-col gap-2 border-r border-white/10 p-3">
        <div className="mb-2 h-3 w-16 rounded-full bg-white/70" />
        {['Library', 'For you', 'Albums', 'Shared'].map((l, i) => (
          <div key={l} className={`rounded-md px-2 py-1.5 text-[clamp(8px,1.1vw,12px)] ${i === 0 ? 'bg-white/12' : 'text-white/55'}`}>
            {l}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 content-start gap-2 p-3">
        {PRODUCTS.map((item) => (
          <img key={item.id} src={item.src} alt="" className="aspect-square w-full rounded-md object-cover" />
        ))}
        <img src={PHOTOS.clouds} alt="" className="col-span-3 aspect-[3/1] w-full rounded-md object-cover" />
      </div>
    </div>
  );
}
