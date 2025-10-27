import React from 'react';
import { LandingNav } from './sections/LandingNav';
import { HeroSection } from './sections/HeroSection';
import { FeatureGrid } from './sections/FeatureGrid';
import { UseCaseSection } from './sections/UseCaseSection';
import { StatisticsBar } from './sections/StatisticsBar';
import { TrustSection } from './sections/TrustSection';
import { AboutSection } from './sections/AboutSection';
import { ResourcesSection } from './sections/ResourcesSection';
import { CTASection } from './sections/CTASection';
import { Footer } from './sections/Footer';

export function WelcomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-100 to-secondary-400">
      <LandingNav />
      <HeroSection />
      <div id="features" className="scroll-mt-20">
        <FeatureGrid />
      </div>
      <StatisticsBar />
      <div id="who-uses" className="scroll-mt-20">
        <UseCaseSection />
      </div>
      <div id="about" className="scroll-mt-20">
        <AboutSection />
      </div>
      <TrustSection />
      <ResourcesSection />
      <CTASection />
      <Footer />
    </div>
  );
}