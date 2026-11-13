import { useState } from 'react';
import { CodeSection } from './home/CodeSection';
import { ComponentMarquee } from './home/ComponentMarquee';
import { CategorySection } from './home/CategorySection';
import { FeatureSection } from './home/FeatureSection';
import { FinalCta } from './home/FinalCta';
import { HeroSection } from './home/HeroSection';
import { HomeFooter } from './home/HomeFooter';
import { HomeNav } from './home/HomeNav';
import { LiveDemosSection } from './home/LiveDemosSection';
import { StatsStrip } from './home/StatsStrip';

/** Landing page: full width, no docs sidebar. */
export function Home() {
  const [bgId, setBgId] = useState('jellyfish');
  return (
    <>
      <HomeNav />
      <main className="-mt-17">
        <HeroSection bgId={bgId} setBgId={setBgId} />
        <ComponentMarquee />
        <StatsStrip />
        <CategorySection />
        <LiveDemosSection />
        <FeatureSection />
        <CodeSection />
        <FinalCta />
      </main>
      <HomeFooter />
    </>
  );
}
