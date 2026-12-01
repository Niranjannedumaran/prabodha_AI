import React, { useState } from 'react';
import { AppScreen, useWorkspace } from '../context/WorkspaceContext';
import { MarketingNav } from './sections/MarketingNav';
import { HeroSection } from './sections/HeroSection';
import { AudienceMarquee } from './sections/AudienceMarquee';
import { PreparationSection } from './sections/PreparationSection';
import { HatchedDivider } from './sections/SectionGuides';
import { HowStepsSticky } from './sections/HowStepsSticky';
import { ResponseComparison } from './sections/ResponseComparison';
import { FeaturesBento } from './sections/FeaturesBento';
import { DownloadBanner } from './sections/DownloadBanner';
import { FAQ } from './sections/FAQ';
import { FutureNextSection } from './sections/FutureNextSection';
import { Footer } from './sections/Footer';
import { WaitlistModal } from './sections/WaitlistModal';

export const MarketingWebsite: React.FC = () => {
  const { navigateTo } = useWorkspace();
  const [waitlistOpen, setWaitlistOpen] = useState(false);

  const launchWorkspace = (target: AppScreen = 'overview') => {
    navigateTo(target);
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[var(--bg-base)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#8B2CF5] focus:text-white focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* 01. Fixed Header (transparent over Hero, glass on scroll) */}
      <MarketingNav
        onLaunchWorkspace={launchWorkspace}
        onOpenWaitlist={() => setWaitlistOpen(true)}
      />

      <main id="main-content" tabIndex={-1}>
        {/* 02. Full-Bleed Brand Hero + Floating Connected Card + Trust Strip */}
        <HeroSection
          onLaunchWorkspace={launchWorkspace}
          onOpenWaitlist={() => setWaitlistOpen(true)}
        />

        {/* 03. "Built for:" Infinite Marquee Strip */}
        <AudienceMarquee onLaunchWorkspace={launchWorkspace} />

        {/* 04. "Clarity changes everything." 4-Story Interactive Showcase */}
        <PreparationSection onLaunchWorkspace={launchWorkspace} />

        <HatchedDivider />

        {/* 05. "Built to guide quietly. Designed to act daily." Sticky 3-Step Scroll */}
        <HowStepsSticky onLaunchWorkspace={launchWorkspace} />

        <HatchedDivider />

        {/* 06. "Go from guesswork to 15 mins a day." 45+ Hrs vs 15 Mins Split Comparison */}
        <ResponseComparison onLaunchWorkspace={launchWorkspace} />

        <HatchedDivider />

        {/* 07. "Intelligently designed for more than courses." Framed 5-Card Bento */}
        <FeaturesBento onLaunchWorkspace={launchWorkspace} />

        <HatchedDivider />

        {/* 08. Dark Immersive CTA Banner */}
        <DownloadBanner
          onLaunchWorkspace={launchWorkspace}
          onOpenWaitlist={() => setWaitlistOpen(true)}
        />

        {/* 09. Frequently Asked Questions */}
        <FAQ onLaunchWorkspace={launchWorkspace} />

        <HatchedDivider />

        {/* 10. "What we are building next" Hatched Future Vision */}
        <FutureNextSection />

        <HatchedDivider />
      </main>

      {/* 11. Dark Footer + Giant Watermark */}
      <Footer
        onLaunchWorkspace={launchWorkspace}
        onOpenWaitlist={() => setWaitlistOpen(true)}
      />

      {/* Join the Waitlist Modal (triggered by Waitlist CTAs) */}
      <WaitlistModal
        open={waitlistOpen}
        onClose={() => setWaitlistOpen(false)}
        onLaunchWorkspace={() => launchWorkspace('overview')}
      />
    </div>
  );
};
