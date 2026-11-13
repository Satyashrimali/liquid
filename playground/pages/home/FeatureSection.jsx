import { Icon } from '../../ui/Icon';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

const FEATURES = [
  ['eye', 'Real refraction', 'Each component builds a lens shaped to its own corners. The rim bends the background, with optional colour fringing. Full lensing needs Chromium; other browsers get a frosted fallback.'],
  ['move', 'Light that follows you', 'A specular highlight and rim light track your pointer, with no re-renders. Turn it off or tune the intensity.'],
  ['settings', 'Every setting is a prop', 'Thickness, refraction, chromatic aberration, liquidity, blur, tint, radius and more. Set it per component or for a whole tree with GlassProvider.'],
  ['sparkle', 'Plain twins included', 'Every glass component has a non-glass twin, so content can stay plain while controls and navigation use glass.'],
  ['eraser', 'Accessible by default', 'Respects the Reduce Transparency, Increase Contrast and Reduce Motion settings.'],
  ['code', 'Plain JavaScript', 'React 18 or newer, pre-compiled CSS, no Tailwind setup in your app, and a "use client" banner for Next.js.'],
];

export function FeatureSection() {
  return (
    <section className="mx-auto max-w-[1100px] px-4 py-20 sm:px-6">
      <SectionHeading eyebrow="Why glassform" title="Built like the real thing" />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map(([icon, title, body]) => (
          <SpotlightCard key={title} className="p-6">
            <span className="grid size-10 place-items-center rounded-xl bg-white/[0.06] text-brand ring-1 ring-white/10">
              <Icon name={icon} size={20} />
            </span>
            <h3 className="mt-5 font-semibold text-white">{title}</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-zinc-400">{body}</p>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
