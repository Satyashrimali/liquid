import { useEffect, useState } from 'react';
import { GlassButton, StatusMark } from '../../src';
import { pickGlass } from '../data/glass';
import { Icon } from '../ui/Icon';

const ROW = ['success', 'error', 'warning', 'info', 'loading'];

/* The chosen mark, big, with a replay and a "loading → done" run; every status in a row under it. */
export function StatusMarkDemo({ p }) {
  const [status, setStatus] = useState(p.status);
  const [play, setPlay] = useState(0);
  useEffect(() => setStatus(p.status), [p.status]);

  const run = () => {
    setStatus('loading');
    setTimeout(() => setStatus(p.status === 'loading' ? 'success' : p.status), 1600);
  };
  const mark = (s, size, key) => (
    <StatusMark
      key={key}
      status={s}
      appearance={p.appearance}
      size={size}
      strokeWidth={p.strokeWidth}
      burst={p.burst}
      ripple={p.ripple}
      duration={p.duration}
      playKey={play}
      className="text-white"
      {...pickGlass(p)}
    />
  );

  return (
    <div className="flex flex-col items-center gap-9 text-white">
      {mark(status, p.size)}
      <div className="flex flex-wrap justify-center gap-2.5">
        <GlassButton size="sm" className="text-white" onClick={() => setPlay((n) => n + 1)}>
          <Icon name="reset" size={15} /> Replay
        </GlassButton>
        <GlassButton size="sm" prominent onClick={run}>
          Loading → {p.status === 'loading' ? 'success' : p.status}
        </GlassButton>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-6">{ROW.map((s) => mark(s, 44, s))}</div>
    </div>
  );
}
