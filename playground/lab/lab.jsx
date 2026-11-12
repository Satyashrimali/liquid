// Visual test bench (dev only): compare lens settings side by side over the test grid.
import { createRoot } from 'react-dom/client';
import { GlassSurface } from '../../src';
import { edgeMap } from '../../src/engine/edgeMap';
import { Backdrop } from '../ui/Backdrop';
import { BACKGROUNDS } from '../data/backgrounds';
import '../site.css';

const q = new URLSearchParams(location.search);
const bg = BACKGROUNDS.find((b) => b.id === (q.get('bg') || 'grid'));
const cases = JSON.parse(q.get('cases') || '[]');
createRoot(document.getElementById('root')).render(
  <div className="relative h-screen w-screen overflow-hidden">
    <Backdrop bg={bg} />
    <div className="relative grid grid-cols-2 gap-10 p-10">
      <img src={edgeMap({ width: 460, height: 220, radius: 60, thickness: 22 })} width={460} height={220} />
      {cases.map((c, i) => (
        <div key={i} className="space-y-2">
          <p className="w-fit bg-black px-2 font-mono text-xs text-white">{JSON.stringify(c)}</p>
          <GlassSurface {...c} radius={60} light={false} style={{ width: 460, height: 220 }} />
        </div>
      ))}
    </div>
  </div>,
);
