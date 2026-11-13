import { forwardRef, isValidElement } from 'react';
import { splitGlassProps } from '../../context.js';
import { cn } from '../../utils';
import { GlassButton } from '../actions/GlassButton';
import { SurfaceOrDiv } from '../shared/SurfaceOrDiv';

const CHECK = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);
const DASH = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <path d="M7 12h10" />
  </svg>
);

const SIZES = {
  sm: { pad: 'p-5 gap-4', name: 'text-[20px]', price: 'text-[24px]', text: 'text-[13px]' },
  md: { pad: 'p-7 gap-5', name: 'text-[26px]', price: 'text-[30px]', text: 'text-[14px]' },
  lg: { pad: 'p-8 gap-6', name: 'text-[30px]', price: 'text-[36px]', text: 'text-[15px]' },
};

/**
 * One plan on a pricing page: icon, name, who it's for, price with its
 * period and small print, the call-to-action button, and a checklist of what
 * is included (“Everything in Free, plus:”), with “New” labels and items
 * that are not included. `highlighted` gives the recommended plan an accent
 * edge and a badge. Cards in a row line up: put them in a grid with equal heights.
 *
 * Feature shape: string, or { label, badge?, included? = true, description? }
 *
 * @param {import('react').ReactNode} name
 * @param {import('react').ReactNode} [tagline] e.g. “For everyday work”
 * @param {import('react').ReactNode} [icon]
 * @param {import('react').ReactNode} [price] e.g. '$17' or 'Free'
 * @param {import('react').ReactNode} [period] e.g. '/ month'
 * @param {import('react').ReactNode} [priceNote] small print under the price
 * @param {import('react').ReactNode | { label, onClick?, href?, prominent? }} [cta] the button (a node, or props for a GlassButton)
 * @param {import('react').ReactNode} [ctaNote] under the button, e.g. “No commitment · Cancel anytime”
 * @param {import('react').ReactNode} [featuresTitle] e.g. “Everything in Free, plus:”
 * @param {Array<string | object>} [features]
 * @param {boolean} [highlighted=false] the recommended plan: accent edge, prominent button
 * @param {import('react').ReactNode} [badge] e.g. “Most popular” (shown on the top edge)
 * @param {import('react').ReactNode} [footer] at the very bottom
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {boolean} [surface=true] on its own surface (glass or, with material="solid", plain)
 * @param {object} [colors] { background, text, muted, accent (highlight + checks), divider }
 * @param {{ root?, header?, icon?, name?, tagline?, price?, priceNote?, cta?, ctaNote?, features?, featuresTitle?, feature?, badge?, footer? }} [classNames]
 * Plus every glass setting (radius defaults to 24).
 */
export const GlassPricingCard = forwardRef(function GlassPricingCard(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    name,
    tagline,
    icon,
    price,
    period,
    priceNote,
    cta,
    ctaNote,
    featuresTitle,
    features = [],
    highlighted = false,
    badge,
    footer,
    size = 'md',
    surface = true,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const S = SIZES[size] ?? SIZES.md;
  const button =
    cta == null ? null : isValidElement(cta) || typeof cta !== 'object' ? (
      cta
    ) : (
      <GlassButton
        material={glass.material}
        prominent={cta.prominent ?? highlighted}
        href={cta.href}
        onClick={cta.onClick}
        className="w-full justify-center"
      >
        {cta.label}
      </GlassButton>
    );

  return (
    <SurfaceOrDiv
      ref={ref}
      as="article"
      surface={surface}
      {...glass}
      radius={glass.radius ?? 24}
      data-highlighted={highlighted || undefined}
      className={cn(
        'relative flex h-full min-w-0 flex-col text-(--lg-text)',
        S.pad,
        highlighted && 'shadow-[0_0_0_1.5px_var(--lg-accent),0_0_40px_-8px_color-mix(in_srgb,var(--lg-accent)_45%,transparent)]',
        classNames.root,
        className,
      )}
      style={style}
      {...dom}
    >
      {badge != null && (
        <span
          className={cn(
            'absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-(--lg-accent) px-3 py-1 text-[12px] font-semibold whitespace-nowrap text-(--lg-on-accent) shadow',
            classNames.badge,
          )}
        >
          {badge}
        </span>
      )}

      <header className={cn('flex flex-col gap-1.5', classNames.header)}>
        {icon != null && <span className={cn('mb-3 flex text-[44px] [&_svg]:size-[1em]', classNames.icon)}>{icon}</span>}
        <h3 className={cn('m-0 leading-tight font-semibold tracking-tight', S.name, classNames.name)}>{name}</h3>
        {tagline != null && <p className={cn('m-0 text-(--lg-muted)', S.text, classNames.tagline)}>{tagline}</p>}
      </header>

      {price != null && (
        <div className="flex flex-col gap-1">
          <div className={cn('flex items-baseline gap-1.5', classNames.price)}>
            <span className={cn('leading-none font-semibold tracking-tight', S.price)}>{price}</span>
            {period != null && <span className={cn('text-(--lg-muted)', S.text)}>{period}</span>}
          </div>
          {priceNote != null && <p className={cn('m-0 text-[12px] leading-snug text-(--lg-muted)', classNames.priceNote)}>{priceNote}</p>}
        </div>
      )}

      {button != null && (
        <div className={cn('flex flex-col gap-2', classNames.cta)}>
          {button}
          {ctaNote != null && <p className={cn('m-0 text-center text-[12px] text-(--lg-muted)', classNames.ctaNote)}>{ctaNote}</p>}
        </div>
      )}

      {(featuresTitle != null || features.length > 0) && (
        <div className={cn('flex flex-col gap-3 border-t border-(--lg-divider) pt-5', classNames.features)}>
          {featuresTitle != null && <p className={cn('m-0 font-semibold', S.text, classNames.featuresTitle)}>{featuresTitle}</p>}
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
            {features.map((f, i) => {
              const item = typeof f === 'object' && f !== null && !isValidElement(f) ? f : { label: f };
              const included = item.included !== false;
              return (
                <li key={i} className={cn('flex items-start gap-2.5 leading-snug', S.text, !included && 'text-(--lg-muted)', classNames.feature)}>
                  <span className={cn('mt-[0.2em] flex shrink-0 [&_svg]:size-[1.05em]', included ? 'text-(--lg-accent)' : 'opacity-60')}>{included ? CHECK : DASH}</span>
                  <span className="min-w-0">
                    {!included && <span className="sr-only">Not included: </span>}
                    {item.label}
                    {item.badge != null && (
                      <span className="ml-1.5 inline-block rounded-[5px] border border-(--lg-divider) px-1.5 align-[1px] text-[10.5px] font-medium text-(--lg-muted)">{item.badge}</span>
                    )}
                    {item.description != null && <span className="block text-[0.9em] text-(--lg-muted)">{item.description}</span>}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {footer != null && <div className={cn('mt-auto pt-2 text-[12px] text-(--lg-muted)', classNames.footer)}>{footer}</div>}
    </SurfaceOrDiv>
  );
});
