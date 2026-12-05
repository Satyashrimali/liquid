import { ScrollTimeline } from '../../src';
import { PALETTES } from '../data/palettes';
import { ScrollBox } from '../ui/ScrollBox';

const ITEMS = [
  { date: 'Oct 2026', title: 'The first lens', content: 'A rounded rectangle that bent the picture behind it. Everything started here.' },
  { date: 'Nov 2026', title: 'Fifty components', content: 'Buttons, tables, menus and a full chat app, all on the same glass.' },
  { date: '13 Nov 2026', title: 'Published to npm', content: 'glassform 0.0.1 went live. Anyone can install it.' },
  { date: '14 Nov 2026', title: 'Backgrounds and motion', content: 'Shaders, scroll stories, text effects and celebrations.' },
  { date: '23 Nov 2026', title: 'Version 1.0', content: 'A stable API, a hundred-plus components and a hosted docs site.' },
];

export function ScrollTimelineDemo({ p }) {
  return (
    <ScrollBox>
      {(ref) => (
        <div className="mx-auto max-w-[760px] px-6 pt-[200px] pb-[320px] text-white" style={{ '--lg-muted': 'rgb(255 255 255 / 0.6)', '--lg-track': 'rgb(255 255 255 / 0.12)' }}>
          <h2 className="mt-0 mb-14 text-center text-[clamp(28px,5vw,48px)] font-bold tracking-tight">How we got here</h2>
          <ScrollTimeline scrollContainer={ref} items={ITEMS} layout={p.layout} palette={PALETTES[p.palette]} readLine={p.readLine} />
        </div>
      )}
    </ScrollBox>
  );
}
