import { ScrollTilt } from '../../src';
import { ScrollBox } from '../ui/ScrollBox';
import { TiltScreen } from './TiltScreen';

export function ScrollTiltDemo({ p }) {
  return (
    <ScrollBox>
      {(ref) => (
        <div className="mx-auto max-w-[860px] px-6 pt-[320px] pb-[260px]">
          <ScrollTilt
            scrollContainer={ref}
            frame={p.frame}
            rotate={p.rotate}
            startScale={p.startScale}
            header={
              <div className="text-center">
                <h2 className="m-0 text-[clamp(28px,5vw,52px)] font-bold tracking-tight text-white">Your library, beautifully.</h2>
                <p className="mt-2 text-[15px] text-white/60">Scroll: the screen stands up to meet you.</p>
              </div>
            }
          >
            <TiltScreen />
          </ScrollTilt>
        </div>
      )}
    </ScrollBox>
  );
}
