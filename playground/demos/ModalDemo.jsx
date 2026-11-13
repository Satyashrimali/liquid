import { GlassButton, GlassModal } from '../../src';
import { pickColors, pickGlass } from '../data/glass';

export function ModalDemo({ p }) {
  return (
    <GlassModal
      {...pickGlass(p)}
      key={p.placement}
      radius={p.radius}
      trigger={
        <GlassButton size="lg" className="text-white">
          {p.placement === 'center' || p.placement === 'top' ? 'Open dialog' : 'Open sheet'}
        </GlassButton>
      }
      title={p.title || undefined}
      description={p.description || undefined}
      placement={p.placement}
      size={p.size}
      width={p.width}
      closeButton={p.closeButton}
      dismissible={p.dismissible}
      colors={pickColors({ overlay: p.overlay })}
      className="text-white"
      footer={({ close }) => (
        <>
          <GlassButton onClick={close} className="text-white" thickness={10} refraction={35}>
            Cancel
          </GlassButton>
          <GlassButton prominent onClick={close} thickness={10} refraction={35}>
            {p.confirm}
          </GlassButton>
        </>
      )}
    >
      {p.body}
    </GlassModal>
  );
}
