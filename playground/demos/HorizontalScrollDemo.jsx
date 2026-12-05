import { HorizontalScroll, MediaCard } from '../../src';
import { PRODUCTS } from '../data/motionSamples';
import { ScrollBox } from '../ui/ScrollBox';

export function HorizontalScrollDemo({ p }) {
  return (
    <ScrollBox>
      {(ref) => (
        <>
          <div className="grid h-[260px] place-items-center text-[15px] text-white/50">Scroll down: the shelf pins and slides sideways.</div>
          <HorizontalScroll
            scrollContainer={ref}
            gap={p.gap}
            padding={p.padding}
            progress={p.progress}
            header={<h2 className="m-0 text-[clamp(26px,4vw,40px)] font-semibold tracking-tight text-white">Explore the lineup.</h2>}
            className="text-white"
          >
            {PRODUCTS.map((item) => (
              <MediaCard
                key={item.id}
                media={item.src}
                title={`${item.name}.`}
                description={item.line}
                footnote={item.price}
                aspectRatio="4 / 5"
                className="text-white"
                style={{ width: p.cardWidth }}
              />
            ))}
          </HorizontalScroll>
          <div className="grid h-[360px] place-items-center text-[15px] text-white/50">And the page carries on.</div>
        </>
      )}
    </ScrollBox>
  );
}
