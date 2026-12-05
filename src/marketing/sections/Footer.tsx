import React, { useCallback, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowUp, ArrowUpRight, Sparkles, Zap } from 'lucide-react';
import { AppScreen } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { AnimatedPrabodhaEmblem } from '../../components/svg/PrabodhaMotionSVGs';

const WORKSPACE_LINKS: { label: string; screen: AppScreen }[] = [
  { label: 'Overview', screen: 'overview' },
  { label: 'Growth Graph', screen: 'growth' },
  { label: 'AI Mentor', screen: 'mentor' },
  { label: 'Skill Intelligence', screen: 'skills' },
  { label: 'Project Studio', screen: 'projects' },
  { label: 'Evidence Portfolio', screen: 'portfolio' },
];

const EXPLORE_LINKS = [
  { href: '#top', label: 'Home' },
  { href: '#preparation', label: 'Clarity' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#features', label: 'Features' },
  { href: '#faq', label: 'FAQ' },
];

const QUICK_LAUNCH: { label: string; screen: AppScreen }[] = [
  { label: 'Growth Graph', screen: 'growth' },
  { label: 'AI Mentor', screen: 'mentor' },
  { label: 'Project Studio', screen: 'projects' },
  { label: 'Skill Intelligence', screen: 'skills' },
];

const BRAND_LETTERS = 'PRABODHA AI'.split('');

export const Footer: React.FC<{
  onLaunchWorkspace: (screen?: AppScreen) => void;
  onOpenWaitlist: () => void;
}> = ({ onLaunchWorkspace, onOpenWaitlist }) => {
  const footerRef = useRef<HTMLElement>(null);
  const { reducedMotion: themeReducedMotion } = useTheme();
  const framerReduced = useReducedMotion();
  const shouldReduce = themeReducedMotion || Boolean(framerReduced);

  // Pointer spotlight (works for mouse, pen, and touch drag)
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(25);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(560px circle at ${smoothX}% ${smoothY}%, rgba(139,44,245,0.22), rgba(215,255,0,0.05) 40%, transparent 70%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (shouldReduce || !footerRef.current) return;
    const rect = footerRef.current.getBoundingClientRect();
    pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
    pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  // Interactive quick-launch pill highlight
  const [activeQuick, setActiveQuick] = useState<AppScreen>('growth');

  // Interactive kinetic brand wave on click/tap
  const [waveTick, setWaveTick] = useState(0);
  const triggerWave = useCallback(() => {
    if (shouldReduce) return;
    setWaveTick((t) => t + 1);
  }, [shouldReduce]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: shouldReduce ? 'auto' : 'smooth' });
  };

  return (
    <footer
      ref={footerRef}
      id="footer"
      onPointerMove={handlePointerMove}
      className="relative overflow-hidden bg-[#090511] text-[#F5F5F7] pt-10 sm:pt-16 pb-8 sm:pb-10"
    >
      {/* Top hairline violet gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#8B2CF5]/60 to-transparent"
      />

      {/* Ambient corner glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-[#8B2CF5]/[0.08] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[320px] h-[320px] rounded-full bg-[#D7FF00]/[0.04] blur-[100px]"
      />

      {/* Interactive pointer spotlight */}
      {!shouldReduce && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg }}
          className="pointer-events-none absolute inset-0 z-0"
        />
      )}

      <div className="max-w-[1160px] mx-auto px-4 sm:px-8 relative z-10">
        {/* 1. Compact Apple-Style Interactive Glass CTA Card */}
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', damping: 26, stiffness: 140 }}
          className="rounded-2xl sm:rounded-[28px] bg-gradient-to-br from-white/[0.08] via-[#1B0D35]/75 to-white/[0.03] border border-white/[0.11] p-5 sm:p-9 mb-10 sm:mb-12 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.45)] relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_25%_0%,rgba(139,44,245,0.2),transparent_60%)]"
          />

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
            <div className="space-y-3 max-w-xl w-full">
              <div className="inline-flex items-center gap-2.5">
                <AnimatedPrabodhaEmblem size={32} />
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#D7FF00]">
                  Prabodha AI · V2 Interactive
                </span>
              </div>

              <h2 className="font-display font-semibold tracking-[-0.035em] text-xl sm:text-3xl lg:text-[2.25rem] leading-[1.12] text-white">
                Your growth. Intelligently guided.
              </h2>

              <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                Explore the 13-screen interactive workspace or reserve early access for upcoming autonomous growth agents.
              </p>

              {/* Interactive Quick-Launch Switcher */}
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-1">
                {QUICK_LAUNCH.map((item) => {
                  const isActive = activeQuick === item.screen;
                  return (
                    <motion.button
                      key={item.screen}
                      type="button"
                      onPointerEnter={() => setActiveQuick(item.screen)}
                      onClick={() => {
                        setActiveQuick(item.screen);
                        onLaunchWorkspace(item.screen);
                      }}
                      whileTap={shouldReduce ? undefined : { scale: 0.95 }}
                      className="relative inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-medium text-white/80 hover:text-white border border-white/[0.1] transition-colors"
                    >
                      {isActive && (
                        <motion.span
                          layoutId="footer-quick-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-[#8B2CF5]/35 border border-[#C98AFF]/40 -z-10"
                        />
                      )}
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-70" />
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 w-full lg:w-auto lg:min-w-[210px]">
              <motion.button
                type="button"
                onClick={onOpenWaitlist}
                whileHover={shouldReduce ? undefined : { scale: 1.03, y: -1 }}
                whileTap={shouldReduce ? undefined : { scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                className="w-full h-11 px-6 rounded-full bg-white text-[#090511] hover:bg-[#D7FF00] text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(255,255,255,0.14)]"
              >
                <span>Join Waitlist</span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => onLaunchWorkspace('overview')}
                whileHover={shouldReduce ? undefined : { scale: 1.03, y: -1 }}
                whileTap={shouldReduce ? undefined : { scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                className="w-full h-11 px-6 rounded-full bg-[#8B2CF5] hover:bg-[#9D4BFF] text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(139,44,245,0.35)]"
              >
                <Zap className="w-4 h-4" />
                <span>Open Workspace</span>
              </motion.button>

              <div className="inline-flex items-center justify-center gap-2 pt-0.5">
                <motion.span
                  animate={
                    shouldReduce
                      ? undefined
                      : { scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }
                  }
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-2 h-2 rounded-full bg-[#D7FF00] inline-block"
                />
                <span className="font-mono text-[10px] uppercase tracking-wider text-white/55">
                  Prototype Online
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 2. Clean Responsive Directory Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-8 sm:gap-10 pb-8 sm:pb-10 border-b border-white/[0.08]">
          {/* Brand Summary */}
          <div className="col-span-2 sm:col-span-1 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <AnimatedPrabodhaEmblem size={26} />
              <span className="font-display font-semibold text-base tracking-tight text-white">
                Prabodha AI
              </span>
            </div>
            <p className="text-xs text-[#8E8E93] leading-relaxed max-w-[240px]">
              Outcome-driven personal growth platform connecting skills, learning, and verifiable evidence.
            </p>
          </div>

          {/* Workspace Links */}
          <div className="col-span-1 space-y-2.5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">
              Workspace
            </h3>
            <ul className="space-y-1.5 text-[13px] text-[#A1A1AA]">
              {WORKSPACE_LINKS.map((item) => (
                <li key={item.screen}>
                  <motion.button
                    type="button"
                    onClick={() => onLaunchWorkspace(item.screen)}
                    whileHover={shouldReduce ? undefined : { x: 4, color: '#ffffff' }}
                    whileTap={shouldReduce ? undefined : { scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                    className="text-left py-0.5 transition-colors"
                  >
                    {item.label}
                  </motion.button>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Links */}
          <div className="col-span-1 space-y-2.5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">
              Explore
            </h3>
            <ul className="space-y-1.5 text-[13px] text-[#A1A1AA]">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <motion.a
                    href={link.href}
                    whileHover={shouldReduce ? undefined : { x: 4, color: '#ffffff' }}
                    whileTap={shouldReduce ? undefined : { scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                    className="inline-block py-0.5 transition-colors"
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Architecture Links */}
          <div className="col-span-2 sm:col-span-1 space-y-2.5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">
              Architecture
            </h3>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-1.5 text-[13px] text-[#A1A1AA]">
              <li>Frontend Prototype</li>
              <li>Private by Default</li>
              <li>Local Mock Data</li>
              <li>
                <a
                  href="mailto:hello@prabodha.example"
                  className="text-[#C98AFF] hover:text-[#D7FF00] transition-colors inline-block py-0.5"
                >
                  hello@prabodha.example
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* 3. Interactive Kinetic Brand Signature + Legal + Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8E8E93]">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span>© 2026 Prabodha AI.</span>
            <span className="hidden sm:inline text-white/20">|</span>
            <span className="inline-flex items-center gap-1.5 text-white/60">
              <Sparkles className="w-3 h-3 text-[#C98AFF]" />
              Quiet Intelligence for Every Goal
            </span>
          </div>

          {/* Compact Interactive Kinetic Wordmark (tap/click or hover) */}
          <button
            type="button"
            onClick={triggerWave}
            aria-label="Animate Prabodha AI wordmark"
            className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] transition-colors cursor-pointer select-none"
          >
            <span className="font-display font-bold text-xs tracking-[0.18em] text-white/75 flex items-center">
              {BRAND_LETTERS.map((char, idx) =>
                char === ' ' ? (
                  <span key={idx} className="w-1.5 inline-block" />
                ) : (
                  <motion.span
                    key={`${idx}-${waveTick}`}
                    initial={waveTick > 0 && !shouldReduce ? { y: 0, color: '#D7FF00' } : false}
                    animate={
                      waveTick > 0 && !shouldReduce
                        ? { y: [0, -5, 0], color: ['#D7FF00', '#C98AFF', 'rgba(255,255,255,0.75)'] }
                        : undefined
                    }
                    whileHover={shouldReduce ? undefined : { y: -3, color: '#D7FF00' }}
                    transition={{
                      duration: 0.45,
                      delay: waveTick > 0 ? idx * 0.035 : 0,
                      ease: 'easeOut',
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                )
              )}
            </span>
          </button>

          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={shouldReduce ? undefined : { y: -2, backgroundColor: 'rgba(255,255,255,0.12)' }}
            whileTap={shouldReduce ? undefined : { scale: 0.95 }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.06] border border-white/10 text-xs font-medium text-white/80 hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </motion.button>
        </div>

        {/* Legal & grievance links */}
        <div className="pt-5 mt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#8E8E93]">
          <span>All prices include GST · Grievance Officer responds within 30 days</span>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <a href="mailto:legal@prabodha.ai" className="hover:text-white transition-colors">
              Terms of Use
            </a>
            <a href="mailto:privacy@prabodha.ai" className="hover:text-white transition-colors">
              Privacy Notice
            </a>
            <a href="mailto:legal@prabodha.ai?subject=Content%20Report%20%2F%20Takedown" className="hover:text-white transition-colors">
              Report Content
            </a>
            <a href="mailto:security@prabodha.ai" className="hover:text-white transition-colors">
              Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
