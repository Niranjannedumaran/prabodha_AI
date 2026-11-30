import React, { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowUp, ArrowUpRight, Sparkles } from 'lucide-react';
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

export const Footer: React.FC<{
  onLaunchWorkspace: (screen?: AppScreen) => void;
  onOpenWaitlist: () => void;
}> = ({ onLaunchWorkspace, onOpenWaitlist }) => {
  const footerRef = useRef<HTMLElement>(null);
  const { reducedMotion: themeReducedMotion } = useTheme();
  const framerReduced = useReducedMotion();
  const shouldReduce = themeReducedMotion || Boolean(framerReduced);

  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(25);
  const smoothX = useSpring(pointerX, { stiffness: 100, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 100, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(520px circle at ${smoothX}% ${smoothY}%, rgba(139,44,245,0.16), rgba(215,255,0,0.03) 45%, transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduce || !footerRef.current) return;
    const rect = footerRef.current.getBoundingClientRect();
    pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
    pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: shouldReduce ? 'auto' : 'smooth' });
  };

  return (
    <footer
      ref={footerRef}
      id="footer"
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[#090511] text-[#F5F5F7] pt-12 sm:pt-16 pb-10"
    >
      {/* Top hairline violet gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#8B2CF5]/50 to-transparent"
      />

      {/* Seamless cursor spotlight */}
      {!shouldReduce && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg }}
          className="pointer-events-none absolute inset-0"
        />
      )}

      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 relative z-10">
        {/* 1. Apple-Style Flagship Glass Callout Card */}
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: 'spring', damping: 28, stiffness: 140 }}
          className="rounded-[28px] bg-gradient-to-br from-white/[0.07] via-[#1B0D35]/70 to-white/[0.03] border border-white/[0.1] p-6 sm:p-10 mb-12 sm:mb-14 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-xl">
              <div className="inline-flex items-center gap-2.5">
                <AnimatedPrabodhaEmblem size={34} />
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D7FF00]">
                  Prabodha AI · V2
                </span>
              </div>
              <h2 className="font-display font-semibold tracking-[-0.035em] text-2xl sm:text-3xl lg:text-[2.2rem] leading-[1.12] text-white">
                Your growth. Intelligently guided.
              </h2>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                Explore the 13-screen interactive workspace or reserve early access for upcoming autonomous growth agents.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
              <motion.button
                type="button"
                onClick={onOpenWaitlist}
                whileHover={shouldReduce ? undefined : { scale: 1.03, y: -1 }}
                whileTap={shouldReduce ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className="flex-1 sm:flex-none h-11 px-6 rounded-full bg-white text-[#090511] hover:bg-[#D7FF00] text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>Join Waitlist</span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.button>
              <motion.button
                type="button"
                onClick={() => onLaunchWorkspace('overview')}
                whileHover={shouldReduce ? undefined : { scale: 1.03, y: -1 }}
                whileTap={shouldReduce ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className="flex-1 sm:flex-none h-11 px-6 rounded-full bg-[#8B2CF5] hover:bg-[#9D4BFF] text-white text-sm font-semibold transition-colors inline-flex items-center justify-center"
              >
                Open Workspace
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* 2. Apple-Style Clean Directory Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-white/[0.08]">
          {/* Brand Summary */}
          <div className="col-span-2 sm:col-span-1 space-y-3">
            <div className="flex items-center gap-2.5">
              <AnimatedPrabodhaEmblem size={28} />
              <span className="font-display font-semibold text-base tracking-tight text-white">
                Prabodha AI
              </span>
            </div>
            <p className="text-xs text-[#8E8E93] leading-relaxed max-w-[220px]">
              Outcome-driven personal growth platform connecting skills, learning, and verifiable evidence.
            </p>
            <div className="inline-flex items-center gap-2 pt-1">
              <span className="w-2 h-2 rounded-full bg-[#D7FF00]" />
              <span className="font-mono text-[10px] uppercase tracking-wider text-white/60">
                Prototype Online
              </span>
            </div>
          </div>

          {/* Workspace Column */}
          <div className="col-span-1 space-y-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/45">
              Workspace
            </h3>
            <ul className="space-y-2 text-[13px] text-[#A1A1AA]">
              {WORKSPACE_LINKS.map((item) => (
                <li key={item.screen}>
                  <button
                    type="button"
                    onClick={() => onLaunchWorkspace(item.screen)}
                    className="hover:text-white transition-colors text-left py-0.5"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Column */}
          <div className="col-span-1 space-y-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/45">
              Explore
            </h3>
            <ul className="space-y-2 text-[13px] text-[#A1A1AA]">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors inline-block py-0.5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Prototype & Contact Column */}
          <div className="col-span-2 sm:col-span-1 space-y-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/45">
              Architecture
            </h3>
            <ul className="space-y-2 text-[13px] text-[#A1A1AA]">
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

        {/* 3. Apple-Style Minimal Legal & Back-to-Top Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8E8E93]">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1">
            <span>Copyright © 2026 Prabodha AI.</span>
            <span className="hidden sm:inline text-white/20">|</span>
            <span className="inline-flex items-center gap-1.5 text-white/60">
              <Sparkles className="w-3 h-3 text-[#C98AFF]" />
              Quiet Intelligence for Every Goal
            </span>
          </div>

          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={shouldReduce ? undefined : { y: -2 }}
            whileTap={shouldReduce ? undefined : { scale: 0.96 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-medium text-white/80 hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};
