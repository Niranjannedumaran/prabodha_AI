import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Lock, ShieldCheck, Check } from 'lucide-react';
import { AppScreen } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { SectionGuides } from './SectionGuides';

export const HeroSection: React.FC<{
  onLaunchWorkspace: (screen?: AppScreen) => void;
  onOpenWaitlist: () => void;
}> = ({ onLaunchWorkspace, onOpenWaitlist }) => {
  const heroRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useTheme();

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 14,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power2.out',
      });
    }, heroRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={heroRef}
      id="top"
      className="section-guided section-guided--hero relative overflow-hidden text-white min-h-[760px] lg:min-h-[100vh] flex items-center pt-28 pb-24 lg:pt-32 lg:pb-24"
      style={{
        background:
          'radial-gradient(circle at 75% 30%, rgba(168,85,247,0.45) 0%, transparent 48%), linear-gradient(155deg, #1E074D 0%, #4C15B3 45%, #7C22E8 100%)',
      }}
    >
      {/* Subtle bottom radial sheen matching iAurora hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#240A54]/70 to-transparent"
      />
      <SectionGuides hideTopDots />

      <div className="max-w-[1290px] mx-auto px-6 sm:px-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center relative z-10">
        {/* Left Copy Column (matches iAurora 0.84fr left column) */}
        <div className="lg:col-span-5 min-w-0 space-y-6 lg:-translate-y-4 text-center lg:text-left">
          <h1 className="hero-anim font-display font-semibold tracking-[-0.035em] text-[1.9rem] sm:text-[3.25rem] lg:text-[4rem] leading-[1.06] text-white">
            Quiet Intelligence for Every Goal.
          </h1>

          <p className="hero-anim text-[15px] sm:text-[17px] text-white/85 leading-[1.38] max-w-[430px] mx-auto lg:mx-0">
            From where you stand today until you reach your target role, Prabodha AI keeps your skills, learning, and evidence connected at every step.
          </p>

          <div className="hero-anim flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1">
            {/* Primary Shiny Button (matches iAurora .hero-button) */}
            <button
              type="button"
              onClick={onOpenWaitlist}
              className="shiny-button relative overflow-hidden inline-flex items-center justify-center gap-2.5 min-w-[164px] h-[52px] px-5 rounded-[10px] bg-[#8B2CF5] hover:bg-[#9D4BFF] text-white text-sm font-medium shadow-[0_6px_24px_rgba(9,5,17,0.3)] transition-all hover:-translate-y-0.5"
            >
              <span
                aria-hidden="true"
                className="shiny-glint pointer-events-none absolute -top-3/4 -bottom-3/4 left-0 w-full bg-gradient-to-r from-transparent via-white/35 to-transparent"
              />
              <span className="relative z-10">Join the Waitlist</span>
            </button>

            {/* Secondary White Frosted Button (matches iAurora .demo-button) */}
            <button
              type="button"
              onClick={() => onLaunchWorkspace('overview')}
              className="inline-flex items-center justify-center gap-2.5 min-w-[152px] h-[52px] px-5 rounded-[10px] bg-white/95 hover:bg-white text-[#140D20] text-sm font-medium border border-[#E8D5FF] shadow-sm transition-all hover:-translate-y-0.5"
            >
              <span className="w-0 h-0 border-y-[6px] border-y-transparent border-l-[10px] border-l-[#140D20]" />
              <span>Explore App</span>
            </button>
          </div>
        </div>

        {/* Right Hero Visual (matches iAurora .hero-visual + floating connected card) */}
        <div className="lg:col-span-7 min-w-0 relative flex items-end justify-center lg:justify-end">
          <div className="relative w-full max-w-[660px] flex items-end justify-center">
            <img
              src="/assets/mascots/duo-hero-showcase.png"
              alt="Prabodha AI learner and mentor companion"
              className="hero-anim w-[88%] sm:w-[78%] lg:w-[86%] max-w-[540px] h-auto object-contain drop-shadow-[0_28px_56px_rgba(9,5,17,0.55)]"
            />

            {/* Floating Connected Status Card (mirrors iAurora's Trip Connected to Mum/Dad/Babe card) */}
            <div className="hero-anim hidden sm:block absolute top-6 right-0 lg:right-4 w-[215px] rounded-[14px] bg-white/95 backdrop-blur-xl text-[#090511] p-3.5 shadow-[0_20px_48px_rgba(9,5,17,0.32)] border border-white">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#5B19C9] mb-2.5">
                <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
                <span>Growth Connected to</span>
              </div>
              <div className="space-y-2">
                {[
                  { name: 'React Architecture', meta: '72%', active: true },
                  { name: 'System Design', meta: 'Next', active: true },
                  { name: 'Evidence Portfolio', meta: '4 Items', active: true },
                ].map((row) => (
                  <div key={row.name} className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-5 h-5 rounded-full bg-[#E8D5FF] text-[#5B19C9] font-bold text-[10px] flex items-center justify-center shrink-0">
                        {row.name[0]}
                      </span>
                      <span className="font-medium truncate">{row.name}</span>
                    </div>
                    <span className="w-4 h-4 rounded-full bg-[#8B2CF5] text-white flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5" />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom-Left Frosted Trust Strip (exact iAurora .hero-trust-strip) */}
      <div className="hero-anim hidden md:flex items-center gap-7 px-5 h-14 rounded-[9px] bg-white/85 backdrop-blur-md border border-white/60 shadow-[inset_0_4px_14px_rgba(255,255,255,0.9)] absolute bottom-7 left-[max(32px,calc(50vw-615px))] z-20">
        <span className="inline-flex items-center gap-2.5 text-sm font-medium">
          <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#D7FF00] to-[#98FF98] flex items-center justify-center shadow-[0_0_12px_rgba(215,255,0,0.65)]">
            <Lock className="w-3.5 h-3.5 text-[#090511]" />
          </span>
          <span className="trust-label-shine">Provenance First</span>
        </span>
        <span className="inline-flex items-center gap-2.5 text-sm font-medium">
          <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#D7FF00] to-[#98FF98] flex items-center justify-center shadow-[0_0_12px_rgba(215,255,0,0.65)]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#090511]" />
          </span>
          <span className="trust-label-shine">Private By Default</span>
        </span>
      </div>
    </section>
  );
};
