import { GlassMediaCard, GlassOrbGroup } from '../../src';
import clouds from '../assets/bg/clouds.jpg';
import { pickGlass } from '../data/glass';
import { ORB_TOOLS } from '../data/orbTools';
import { Icon } from '../ui/Icon';

const TOOLS = ORB_TOOLS.slice(0, 3).map((t) => ({ ...t, icon: <Icon name={t.icon} size="1em" strokeWidth={2} /> }));

export function MediaCardDemo({ p }) {
  return (
    <GlassMediaCard
      {...pickGlass(p)}
      radius={p.radius}
      media={clouds}
      alt="Clouds lit by the sunset"
      aspectRatio={p.aspect}
      title={p.title || undefined}
      description={p.description || undefined}
      footnote={p.footnote || undefined}
      captionPosition={p.captionPosition}
      overlay={p.overlay ? <GlassOrbGroup {...pickGlass(p)} dim items={TOOLS} size="sm" className="text-white" /> : undefined}
      overlayPosition={p.overlayPosition}
      zoomOnHover={p.zoom}
      className="text-white"
      style={{ width: p.width, maxWidth: '100%' }}
    />
  );
}
