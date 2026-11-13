import { Link, useNavigate } from 'react-router';
import { Card, GlassAccordion, GlassButton, GlassFooter, GlassNavbar, Message, PricingCard } from '../../../../src';
import { Icon } from '../../../ui/Icon';
import { APP, BASE, FAQ, FEATURES, FOOTER_COLUMNS, NAV_MENUS, PLANS } from '../auroraData';
import { useAurora } from '../auroraStore';
import { BrandMark } from '../parts/BrandMark';
import { SignInCard } from '../parts/SignInCard';

/** Template data uses `to` for in-app links; glassform takes `href` plus a `linkAs` router Link. */
const withLinks = (menu) => ({
  ...menu,
  columns: menu.columns.map((c) => ({ ...c, items: c.items.map((it) => ({ ...it, href: it.to, icon: it.icon ? <Icon name={it.icon} /> : undefined })) })),
});

/** The marketing home page: navbar with mega menus, hero with sign-in, features, pricing, FAQ, footer. */
export function LandingPage() {
  const { state } = useAurora();
  const navigate = useNavigate();
  const go = () => navigate(state.signedIn ? APP : `${BASE}/login`);

  return (
    <div className="relative min-h-dvh overflow-x-clip bg-[#141413]">
      {/* Soft colour behind the glass bar and cards, so the material has something to show. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[900px] bg-[radial-gradient(700px_420px_at_15%_10%,rgb(124_140_255/0.22),transparent),radial-gradient(600px_420px_at_85%_30%,rgb(56_189_248/0.12),transparent)]" />

      <div className="relative px-3 pt-3">
        <GlassNavbar
          sticky
          linkAs={Link}
          brand={
            <>
              <BrandMark size={24} /> <span className="font-serif text-[21px] font-normal">Aurora</span>
            </>
          }
          brandHref={BASE}
          links={[
            { label: 'Product', menu: withLinks(NAV_MENUS.product) },
            { label: 'Resources', menu: withLinks(NAV_MENUS.resources) },
            { label: 'Pricing', onClick: () => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' }) },
            { label: state.signedIn ? 'Open app' : 'Log in', href: state.signedIn ? APP : `${BASE}/login` },
          ]}
          actions={
            <GlassButton prominent size="sm" onClick={go}>
              Try Aurora
            </GlassButton>
          }
          maxWidth={1180}
          className="text-[#f5f4ef]"
        />
      </div>

      {/* Hero */}
      <section className="relative mx-auto grid max-w-[1180px] items-center gap-12 px-5 pt-16 pb-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:pt-24">
        <div className="flex flex-col items-center gap-8 text-center lg:items-start lg:text-left">
          <div>
            <h1 className="m-0 font-serif text-[clamp(40px,7vw,68px)] leading-[1.05] font-normal tracking-tight text-[#f5f4ef]">Think bigger, together</h1>
            <p className="mt-5 mb-0 max-w-[520px] text-[17px] leading-relaxed text-white/65">An AI assistant for writing, planning, coding and learning, and a template showing what you can build with glassform.</p>
          </div>
          <SignInCard />
        </div>

        {/* A live preview of the chat, built from the same components as the app. */}
        <div className="relative hidden rounded-[32px] bg-[linear-gradient(140deg,#7c8cff_0%,#5b6ef0_35%,#38bdf8_100%)] p-6 sm:block">
          <div className="flex flex-col gap-4 rounded-[24px] bg-[#262624]/95 p-5 shadow-2xl">
            <Message role="user" size="sm" content="Plan a relaxed three-day trip to Lisbon." colors={{ background: '#141413' }} className="text-[#f5f4ef]" />
            <Message role="assistant" size="sm" content={'Here’s a relaxed **three-day plan**:\n\n- **Day 1:** the old town and a viewpoint at sunset\n- **Day 2:** Belém and the river\n- **Day 3:** a day trip to the coast'} className="text-[#f5f4ef]" />
            <div className="rounded-[18px] border border-white/10 bg-[#30302e] px-4 py-3 text-[14px] text-white/45">Reply to Aurora…</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative mx-auto grid max-w-[1180px] gap-5 px-5 pb-24 md:grid-cols-3">
        {FEATURES.map((f) => (
          <Card key={f.title} radius={24} className="flex flex-col gap-3 p-7 text-[#f5f4ef]" style={{ '--lg-solid': '#1f1e1d' }}>
            <span className="grid size-11 place-items-center rounded-[12px] bg-[#7c8cff]/15 text-[#a5b4ff]">
              <Icon name={f.icon} size={20} />
            </span>
            <h3 className="m-0 font-serif text-[22px] font-normal">{f.title}</h3>
            <p className="m-0 text-[14px] leading-relaxed text-white/60">{f.text}</p>
          </Card>
        ))}
      </section>

      {/* Pricing */}
      <section id="pricing" className="relative mx-auto flex max-w-[1180px] scroll-mt-24 flex-col items-center gap-10 px-5 pb-24">
        <h2 className="m-0 font-serif text-[clamp(32px,5vw,48px)] font-normal tracking-tight text-[#f5f4ef]">Plans for everyone</h2>
        <div className="grid w-full gap-5 pt-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(270px, 100%), 1fr))' }}>
          {PLANS.map((plan) => (
            <PricingCard
              key={plan.name}
              {...plan}
              icon={<Icon name={plan.icon} size={36} strokeWidth={1.3} />}
              cta={{ label: plan.cta, onClick: go, prominent: plan.highlighted }}
              badge={plan.highlighted ? 'Most popular' : undefined}
              className="text-[#f5f4ef]"
              style={{ '--lg-solid': '#1f1e1d' }}
            />
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="relative mx-auto flex max-w-[760px] flex-col gap-8 px-5 pb-24">
        <h2 className="m-0 text-center font-serif text-[clamp(30px,5vw,44px)] font-normal tracking-tight text-[#f5f4ef]">Questions</h2>
        <GlassAccordion items={FAQ} indicator="plus" surface={false} className="text-[#f5f4ef]" />
      </section>

      <GlassFooter
        linkAs={Link}
        brand={
          <>
            <BrandMark size={24} /> <span className="font-serif font-normal">Aurora</span>
          </>
        }
        description="A sample AI chat app, built entirely from glassform components."
        columns={FOOTER_COLUMNS.map((c) => ({ ...c, links: c.links.map((l) => ({ ...l, href: l.to ?? l.href })) }))}
        legal="© 2026 Aurora (a glassform template)"
        className="relative border-t border-white/10 text-[#f5f4ef]"
      />
    </div>
  );
}
