import React, { useCallback, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUp, ArrowUpRight, Sparkles, Zap } from 'lucide-react';
import { AppScreen } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { AnimatedPrabodhaEmblem } from '../../components/svg/PrabodhaMotionSVGs';

/* ─────────────────────────── data ─────────────────────────── */
const WORKSPACE_LINKS: { label: string; screen: AppScreen }[] = [
  { label: 'Overview',           screen: 'overview' },
  { label: 'Growth Graph',       screen: 'growth' },
  { label: 'AI Mentor',          screen: 'mentor' },
  { label: 'Skill Intelligence', screen: 'skills' },
  { label: 'Project Studio',     screen: 'projects' },
  { label: 'Evidence Portfolio', screen: 'portfolio' },
];

const EXPLORE_LINKS = [
  { href: '#top',          label: 'Home' },
  { href: '#preparation',  label: 'Clarity' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#features',     label: 'Features' },
  { href: '#faq',          label: 'FAQ' },
];

const QUICK_LAUNCH: { label: string; screen: AppScreen }[] = [
  { label: 'Growth Graph',       screen: 'growth' },
  { label: 'AI Mentor',          screen: 'mentor' },
  { label: 'Project Studio',     screen: 'projects' },
];

const WATERMARK_CHARS = 'PRABODHA AI'.split('');

/* ─────────────────────── magnetic letter ─────────────────────── */
interface LetterProps {
  char: string;
  idx: number;
  hoveredIdx: number | null;
  rippleTick: number;
  shouldReduce: boolean;
  onHover: (idx: number | null) => void;
}

const InteractiveLetter: React.FC<LetterProps> = ({
  char,
  idx,
  hoveredIdx,
  rippleTick,
  shouldReduce,
  onHover,
}) => {
  const isSelf    = hoveredIdx === idx;
  const isNeighbor =
    hoveredIdx !== null && Math.abs(hoveredIdx - idx) <= 2 && !isSelf;
  const dist = hoveredIdx !== null ? Math.abs(hoveredIdx - idx) : 99;

  // lift: self = -26px, nearest neighbor = -14px, 2nd = -6px
  const lift = isSelf ? -26 : isNeighbor ? (dist === 1 ? -14 : -6) : 0;
  const scaleV = isSelf ? 1.28 : isNeighbor ? (dist === 1 ? 1.1 : 1.04) : 1;

  // ripple: stagger based on distance from first char
  const rippleDelay = idx * 0.045;
  const rippleY = rippleTick > 0 && !shouldReduce ? -18 : 0;

  const color = isSelf
    ? '#D7FF00'
    : isNeighbor
    ? '#C98AFF'
    : 'rgba(255,255,255,0.11)';

  if (char === ' ') {
    return <span style={{ display: 'inline-block', width: '0.6ch' }} />;
  }

  return (
    <motion.span
      style={{ display: 'inline-block', color, originY: 1 }}
      animate={
        shouldReduce
          ? {}
          : {
              y: rippleTick > 0 ? rippleY : lift,
              scale: scaleV,
              color,
            }
      }
      transition={
        rippleTick > 0
          ? {
              type: 'spring',
              stiffness: 420,
              damping: 18,
              delay: rippleDelay,
            }
          : { type: 'spring', stiffness: 320, damping: 22 }
      }
      onMouseEnter={() => onHover(idx)}
      onMouseLeave={() => onHover(null)}
      className="cursor-default select-none"
    >
      {char}
    </motion.span>
  );
};

/* ─────────────────────────── footer ─────────────────────────── */
export const Footer: React.FC<{
  onLaunchWorkspace: (screen?: AppScreen) => void;
  onOpenWaitlist: () => void;
}> = ({ onLaunchWorkspace, onOpenWaitlist }) => {
  const footerRef = useRef<HTMLElement>(null);
  const { reducedMotion: themeReducedMotion } = useTheme();
  const framerReduced = useReducedMotion();
  const shouldReduce  = themeReducedMotion || Boolean(framerReduced);

  /* cursor spotlight */
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(25);
  const smoothX  = useSpring(pointerX, { stiffness: 90, damping: 22 });
  const smoothY  = useSpring(pointerY, { stiffness: 90, damping: 22 });
  const spotlightBg = useMotionTemplate`radial-gradient(640px circle at ${smoothX}% ${smoothY}%, rgba(139,44,245,0.20), rgba(215,255,0,0.04) 42%, transparent 68%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduce || !footerRef.current) return;
    const rect = footerRef.current.getBoundingClientRect();
    pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
    pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  /* scroll-parallax watermark */
  const { scrollYProgress } = useScroll({ target: footerRef, offset: ['start end', 'end start'] });
  const watermarkY = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);

  /* magnetic hover state */
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  /* click ripple */
  const [rippleTick, setRippleTick] = useState(0);
  const triggerRipple = useCallback(() => {
    if (shouldReduce) return;
    setRippleTick(t => t + 1);
    setTimeout(() => setRippleTick(0), 700);
  }, [shouldReduce]);

  const scrollToTop = () =>
    window.scrollTo({ top: 0, behavior: shouldReduce ? 'auto' : 'smooth' });

  /* pulsing status dot */
  const pulseVariants = {
    pulse: { scale: [1, 1.6, 1], opacity: [1, 0.3, 1], transition: { duration: 2, repeat: Infinity } },
  };

  return (
    <footer
      ref={footerRef}
      id="footer"
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[#090511] text-[#F5F5F7] pt-14 sm:pt-20 pb-10"
    >
      {/* Top hairline violet gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#8B2CF5]/60 to-transparent"
      />

      {/* Subtle ambient blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-[#8B2CF5]/[0.07] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 right-0 w-[400px] h-[400px] rounded-full bg-[#D7FF00]/[0.04] blur-[100px]"
      />

      {/* Cursor spotlight */}
      {!shouldReduce && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg }}
          className="pointer-events-none absolute inset-0 z-0"
        />
      )}

      {/* ────────── Interactive Watermark ────────── */}
      <motion.div
        aria-hidden="true"
        style={shouldReduce ? {} : { y: watermarkY }}
        onClick={triggerRipple}
        className="pointer-events-auto absolute bottom-[-0.5rem] left-0 right-0 w-full select-none z-0 cursor-pointer overflow-hidden"
      >
        <span
          className="font-display font-black leading-none tracking-[-0.02em] flex items-center justify-center"
          style={{
            fontSize: 'clamp(2.8rem, 7.5vw, 7rem)',
            WebkitTextStroke: '1px rgba(255,255,255,0.08)',
            color: 'transparent',
            display: 'flex',
          }}
        >
          {WATERMARK_CHARS.map((char, i) => (
            <InteractiveLetter
              key={i}
              char={char}
              idx={i}
              hoveredIdx={hoveredIdx}
              rippleTick={rippleTick}
              shouldReduce={shouldReduce}
              onHover={setHoveredIdx}
            />
          ))}
        </span>
        {/* click-hint label */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="text-center font-mono text-[9px] uppercase tracking-widest text-white/20 mt-1"
        >
          hover · click to ripple
        </motion.p>
      </motion.div>

      {/* ────────── Main Content ────────── */}
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 relative z-10">

        {/* 1 ─ Flagship Glass CTA Card */}
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: 'spring', damping: 26, stiffness: 130 }}
          className="rounded-[28px] bg-gradient-to-br from-white/[0.08] via-[#1B0D35]/70 to-white/[0.03] border border-white/[0.1] p-6 sm:p-10 mb-14 backdrop-blur-xl shadow-[0_28px_70px_rgba(0,0,0,0.5)] relative overflow-hidden"
        >
          {/* inner glow ring */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[28px] bg-[radial-gradient(ellipse_at_30%_0%,rgba(139,44,245,0.18),transparent_60%)]"
          />

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative z-10">
            <div className="space-y-3 max-w-xl">
              <div className="inline-flex items-center gap-2.5">
                <AnimatedPrabodhaEmblem size={36} />
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D7FF00]">
                  Prabodha AI · V2 Interactive
                </span>
              </div>
              <h2 className="font-display font-semibold tracking-[-0.038em] text-2xl sm:text-[2rem] lg:text-[2.4rem] leading-[1.1] text-white">
                Your growth.<br className="hidden sm:block" /> Intelligently guided.
              </h2>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                Explore the 13-screen interactive workspace — or reserve early access for
                upcoming autonomous growth agents.
              </p>

              {/* Quick-launch pills */}
              <div className="flex flex-wrap gap-2 pt-1">
                {QUICK_LAUNCH.map(item => (
                  <motion.button
                    key={item.screen}
                    type="button"
                    onClick={() => onLaunchWorkspace(item.screen)}
                    whileHover={shouldReduce ? undefined : { y: -2, scale: 1.04 }}
                    whileTap={shouldReduce ? undefined : { scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.07] hover:bg-[#8B2CF5]/30 border border-white/[0.1] hover:border-[#8B2CF5]/50 text-[12px] font-medium text-white/70 hover:text-white transition-all"
                  >
                    {item.label}
                    <ArrowUpRight className="w-3 h-3 opacity-60" />
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 w-full lg:w-auto lg:min-w-[200px]">
              <motion.button
                type="button"
                onClick={onOpenWaitlist}
                whileHover={shouldReduce ? undefined : { scale: 1.04, y: -2 }}
                whileTap={shouldReduce ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                className="w-full h-12 px-7 rounded-full bg-white text-[#090511] hover:bg-[#D7FF00] text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 shadow-[0_4px_24px_rgba(255,255,255,0.15)]"
              >
                <span>Join Waitlist</span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => onLaunchWorkspace('overview')}
                whileHover={shouldReduce ? undefined : { scale: 1.04, y: -2 }}
                whileTap={shouldReduce ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                className="w-full h-12 px-7 rounded-full bg-[#8B2CF5] hover:bg-[#9D4BFF] text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 shadow-[0_4px_24px_rgba(139,44,245,0.35)]"
              >
                <Zap className="w-4 h-4" />
                Open Workspace
              </motion.button>

              {/* Live status */}
              <div className="inline-flex items-center justify-center gap-2 pt-1">
                <motion.span
                  variants={pulseVariants}
                  animate={shouldReduce ? {} : 'pulse'}
                  className="w-2 h-2 rounded-full bg-[#D7FF00] inline-block"
                />
                <span className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                  Prototype · Ready to Explore
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 2 ─ Directory Grid */}
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ type: 'spring', damping: 28, stiffness: 120, delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-white/[0.07]"
        >
          {/* Brand col */}
          <div className="col-span-2 sm:col-span-1 space-y-3">
            <div className="flex items-center gap-2.5">
              <AnimatedPrabodhaEmblem size={28} />
              <span className="font-display font-semibold text-base tracking-tight text-white">
                Prabodha AI
              </span>
            </div>
            <p className="text-xs text-[#8E8E93] leading-relaxed max-w-[220px]">
              Outcome-driven personal growth platform connecting skills, learning,
              and verifiable evidence.
            </p>
          </div>

          {/* Workspace col */}
          <div className="col-span-1 space-y-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/40">
              Workspace
            </h3>
            <ul className="space-y-2.5 text-[13px] text-[#A1A1AA]">
              {WORKSPACE_LINKS.map(item => (
                <li key={item.screen}>
                  <motion.button
                    type="button"
                    onClick={() => onLaunchWorkspace(item.screen)}
                    whileHover={shouldReduce ? undefined : { x: 4, color: '#ffffff' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                    className="text-left py-0.5 transition-colors"
                  >
                    {item.label}
                  </motion.button>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore col */}
          <div className="col-span-1 space-y-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/40">
              Explore
            </h3>
            <ul className="space-y-2.5 text-[13px] text-[#A1A1AA]">
              {EXPLORE_LINKS.map(link => (
                <li key={link.href}>
                  <motion.a
                    href={link.href}
                    whileHover={shouldReduce ? undefined : { x: 4, color: '#ffffff' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                    className="inline-block py-0.5 transition-colors"
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Architecture col */}
          <div className="col-span-2 sm:col-span-1 space-y-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/40">
              Architecture
            </h3>
            <ul className="space-y-2.5 text-[13px] text-[#A1A1AA]">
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
        </motion.div>

        {/* 3 ─ Legal + Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8E8E93]">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1">
            <span>Copyright © 2026 Prabodha AI.</span>
            <span className="hidden sm:inline text-white/20">|</span>
            <span className="inline-flex items-center gap-1.5 text-white/55">
              <Sparkles className="w-3 h-3 text-[#C98AFF]" />
              Quiet Intelligence for Every Goal
            </span>
          </div>

          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={shouldReduce ? undefined : { y: -3, backgroundColor: 'rgba(255,255,255,0.14)' }}
            whileTap={shouldReduce ? undefined : { scale: 0.95 }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.06] border border-white/10 text-xs font-medium text-white/80 hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </motion.button>
        </div>

        {/* spacer so watermark text doesn't overlap legal row */}
        <div className="h-28 sm:h-36" />
      </div>
    </footer>
  );
};
