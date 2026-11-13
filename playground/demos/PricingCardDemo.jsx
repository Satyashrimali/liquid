import { useState } from 'react';
import { GlassPricingCard, GlassSegmented } from '../../src';
import { pickGlass } from '../data/glass';
import { PLANS } from '../data/landingSamples';
import { Icon } from '../ui/Icon';

export function PricingCardDemo({ p }) {
  const [group, setGroup] = useState('individual');
  const [chosen, setChosen] = useState(null);
  const plans = PLANS[group];
  const middle = Math.floor(plans.length / 2);

  return (
    <div className="flex max-h-[700px] w-full max-w-[1040px] flex-col items-center gap-6 overflow-y-auto px-1 pt-4 pb-2">
      <GlassSegmented
        options={[
          { value: 'individual', label: 'Individual' },
          { value: 'team', label: 'Team & Enterprise' },
        ]}
        value={group}
        onChange={setGroup}
        className="shrink-0 text-[14px] text-white"
      />
      <div className="grid w-full gap-5 pt-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(250px, 100%), 1fr))' }}>
        {plans.map((plan, i) => (
          <GlassPricingCard
            key={plan.name}
            {...pickGlass(p)}
            radius={p.radius}
            size={p.size}
            name={plan.name}
            tagline={plan.tagline}
            icon={p.icons ? <Icon name={plan.icon} size={40} strokeWidth={1.3} /> : undefined}
            price={plan.price}
            period={plan.period}
            priceNote={plan.priceNote}
            cta={{ label: chosen === plan.name ? 'Selected ✓' : plan.cta, onClick: () => setChosen(plan.name) }}
            ctaNote={p.ctaNote ? plan.ctaNote : undefined}
            featuresTitle={plan.featuresTitle}
            features={plan.features}
            highlighted={p.highlight && i === middle}
            badge={p.highlight && p.badge && i === middle ? 'Most popular' : undefined}
            className="text-white"
          />
        ))}
      </div>
    </div>
  );
}
