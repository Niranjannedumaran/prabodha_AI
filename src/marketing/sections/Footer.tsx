import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Sparkles, ArrowUp } from 'lucide-react';
import { AppScreen } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { AnimatedPrabodhaEmblem } from '../../components/svg/PrabodhaMotionSVGs';

const WATERMARK_CHARS = 'PRABODHA AI'.split('');

const QUICK_LAUNCH_PILLS: { label: string; screen: AppScreen }[] = [
  { label: 'Growth Graph', screen: 'growth' },
  { label: 'AI Mentor', screen: 'mentor' },
  { label: 'Skill Intelligence', screen: 'skills' },
  { label: 'Project Studio', screen: 'projects' },
];

const InteractiveWatermarkLetter: React.FC<{
  char: string;
  index: number;
  hoveredIdx: number | null;
  rippleTick: number;
  shouldReduce: boolean;
  onHover: (idx: number | null) => void;
}> = ({ char, index, hoveredIdx, rippleTick, shouldReduce, onHover }) => {
  const distance = hoveredIdx === null ? 99 : Math.abs(hoveredIdx - index);
  const isActive = distance === 0;
  const isNear = distance === 1;
  const isMid = distance === 2;

  const targetY = shouldReduce ? 0 : isActive ? -10 : isNear ? -5 : isMid ? -2 : 0;
  const targetScale = shouldReduce ? 1 : isActive ? 1.06 : isNear ? 1.025 : 1;
  const targetColor = isActive
    ? '#D7FF00'
    : isNear
    ? 'rgba(201, 138, 255, 0.72)'
    : isMid
    ? 'rgba(139, 44, 245, 0.42)'
    : 'rgba(255, 255, 255, 0.09)';

  return (
    <motion.span
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
      initial={shouldReduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      animate={{
        y: rippleTick > 0 && !shouldReduce ? [0, -10, 0] : targetY,
        scale: targetScale,
        color: targetColor,
      }}
      transition={{
        y:
          rippleTick > 0
            ? { duration: 0.45, delay: index * 0.03, ease: [0.22, 1, 0.36, 1] }
            : { type: 'spring', stiffness: 320, damping: 24 },
        scale: { type: 'spring', stiffness: 340, damping: 24 },
        color: { duration: 0.2 },
        opacity: { duration: 0.5, delay: shouldReduce ? 0 : index * 0.03 },
      }}
      className={`inline-block cursor-pointer select-none ${char === ' ' ? 'w-[0.28em]' : ''}`}
      style={{
        textShadow: isActive
          ? '0 0 38px rgba(215, 255, 0, 0.35)'
          : isNear
          ? '0 0 24px rgba(139, 44, 245, 0.3)'
          : 'none',
      }}
    >
      {char === ' ' ? '\u00A0' : char}
    </motion.span>
  );
};

export const Footer: React.FC<{
  onLaunchWorkspace: (screen?: AppScreen) => void;
  onOpenWaitlist: () => void;
}> = ({ onLaunchWorkspace, onOpenWaitlist }) => {
  const footerRef = useRef<HTMLElement>(null);
  const { reducedMotion: themeReducedMotion } = useTheme();
  const framerReduced = useReducedMotion();
  const shouldReduce = themeReducedMotion || Boolean(framerReduced);

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [rippleTick, setRippleTick] = useState(0);

  // Full-footer cursor spotlight (eliminates any rectangular box clipping seam)
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(85);
  const smoothPointerX = useSpring(pointerX, { stiffness: 110, damping: 24 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 110, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(560px circle at ${smoothPointerX}% ${smoothPointerY}%, rgba(139,44,245,0.16), rgba(215,255,0,0.035) 42%, transparent 72%)`;

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });
  const watermarkY = useTransform(scrollYProgress, [0, 1], [18, 0]);

  const handleFooterMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduce || !footerRef.current) return;
    const rect = footerRef.current.getBoundingClientRect();
    pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
    pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: shouldReduce ? 'auto' : 'smooth' });
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduce ? 0 : 0.08,
      },
    },
  };

  const colVariants = {
    hidden: shouldReduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', damping: 28, stiffness: 150 },
    },
  };

  return (
    <footer
      ref={footerRef}
      id="footer"
      onMouseMove={handleFooterMouseMove}
      className="relative overflow-hidden bg-[#090511] text-white pt-14 sm:pt-20 pb-0"
    >
      {/* Top Hairline Violet Gradient Border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#8B2CF5]/60 to-transparent"
      />

      {/* Ambient Top Aurora Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[820px] h-[240px] rounded-full bg-gradient-to-r from-[#8B2CF5]/20 via-[#A855F7]/15 to-[#D7FF00]/8 blur-[90px]"
      />

      {/* Full-Footer Seamless Cursor Spotlight */}
      {!shouldReduce && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg }}
          className="pointer-events-none absolute inset-0 z-0"
        />
      )}

      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 relative z-10">
        {/* Interactive Prototype Bar */}
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: 'spring', damping: 28, stiffness: 160 }}
          className="mb-12 rounded-[16px] bg-white/[0.03] border border-white/[0.09] px-4 sm:px-6 py-3.5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 backdrop-blur-md"
        >
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D7FF00] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#D7FF00]" />
            </span>
            <span className="font-mono text-[11px] sm:text-xs text-white/75 tracking-wider">
              PRABODHA V2 INTERACTIVE PROTOTYPE · READY TO EXPLORE
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {QUICK_LAUNCH_PILLS.map((pill) => (
              <motion.button
                key={pill.screen}
                type="button"
                whileHover={shouldReduce ? undefined : { y: -2, scale: 1.03 }}
                whileTap={shouldReduce ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                onClick={() => onLaunchWorkspace(pill.screen)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.05] hover:bg-[#8B2CF5]/25 border border-white/10 hover:border-[#C98AFF]/50 text-xs font-medium text-white/85 hover:text-white transition-colors"
              >
                <span>{pill.label}</span>
                <ArrowUpRight className="w-3 h-3 text-[#D7FF00]" />
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Main Footer Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-2 md:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-white/[0.08]"
        >
          {/* Left Brand + Early Access */}
          <motion.div variants={colVariants} className="col-span-2 md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <AnimatedPrabodhaEmblem size={38} />
              <div>
                <span className="font-display font-bold text-xl tracking-tight block leading-none">
                  Prabodha AI
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#C98AFF] mt-1 block">
                  Growth Intelligence
                </span>
              </div>
            </div>
            <p className="text-sm text-white/65 max-w-sm leading-relaxed">
              Personal growth intelligence built for real capability. Connect your skills, learning, and evidence in one calm system.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.button
                type="button"
                onClick={onOpenWaitlist}
                whileHover={shouldReduce ? undefined : { scale: 1.03, y: -1 }}
                whileTap={shouldReduce ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className="shiny-button relative overflow-hidden h-10 px-5 rounded-[10px] bg-[#8B2CF5] hover:bg-[#9D4BFF] text-white text-xs font-semibold transition-colors shadow-[0_4px_20px_rgba(139,44,245,0.35)]"
              >
                <span
                  aria-hidden="true"
                  className="shiny-glint pointer-events-none absolute -top-3/4 -bottom-3/4 left-0 w-full bg-gradient-to-r from-transparent via-white/30 to-transparent"
                />
                <span className="relative z-10">Join the Waitlist</span>
              </motion.button>
              <motion.button
                type="button"
                onClick={() => onLaunchWorkspace('overview')}
                whileHover={shouldReduce ? undefined : { scale: 1.03, y: -1 }}
                whileTap={shouldReduce ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className="h-10 px-5 rounded-[10px] bg-white/[0.08] hover:bg-white/[0.14] border border-white/10 text-white text-xs font-medium transition-colors"
              >
                Open Workspace
              </motion.button>
            </div>
          </motion.div>

          {/* Product Column */}
          <motion.div variants={colVariants} className="col-span-1 md:col-span-3 space-y-3.5">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">
              Workspace
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {[
                { label: 'Growth Graph', screen: 'growth' as AppScreen },
                { label: 'AI Mentor', screen: 'mentor' as AppScreen },
                { label: 'Skill Intelligence', screen: 'skills' as AppScreen },
                { label: 'Learning Sessions', screen: 'learn' as AppScreen },
                { label: 'Evidence Portfolio', screen: 'portfolio' as AppScreen },
              ].map((item) => (
                <li key={item.screen}>
                  <motion.button
                    type="button"
                    whileHover={shouldReduce ? undefined : { x: 4 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                    onClick={() => onLaunchWorkspace(item.screen)}
                    className="group inline-flex items-center gap-2 hover:text-[#D7FF00] transition-colors"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#8B2CF5] group-hover:bg-[#D7FF00] transition-colors" />
                    <span>{item.label}</span>
                  </motion.button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Explore Column */}
          <motion.div variants={colVariants} className="col-span-1 md:col-span-2 space-y-3.5">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {[
                { href: '#preparation', label: 'Clarity' },
                { href: '#how-it-works', label: 'How it works' },
                { href: '#features', label: 'Features' },
                { href: '#faq', label: 'FAQ' },
              ].map((link) => (
                <li key={link.href}>
                  <motion.a
                    href={link.href}
                    whileHover={shouldReduce ? undefined : { x: 4 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                    className="hover:text-[#D7FF00] transition-colors inline-block"
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Prototype / Contact Column */}
          <motion.div variants={colVariants} className="col-span-2 md:col-span-2 space-y-3.5">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">
              Prototype
            </h3>
            <ul className="space-y-2.5 text-sm text-white/65">
              <li>Frontend Only</li>
              <li>Local Mock Data</li>
              <li>
                <motion.a
                  href="mailto:hello@prabodha.example"
                  whileHover={shouldReduce ? undefined : { x: 3 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                  className="hover:text-[#C98AFF] transition-colors inline-block"
                >
                  hello@prabodha.example
                </motion.a>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Copyright & Back-to-Top Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 py-5 text-xs text-white/45">
          <span>© 2026 Prabodha AI. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-white/60">
              <Sparkles className="w-3 h-3 text-[#C98AFF]" />
              <span>Your growth. Intelligently guided.</span>
            </span>
            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={shouldReduce ? undefined : { y: -2 }}
              whileTap={shouldReduce ? undefined : { scale: 0.95 }}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-colors"
            >
              <span>Top</span>
              <ArrowUp className="w-3 h-3" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Seamless Interactive Giant Watermark */}
      <div
        onMouseLeave={() => setHoveredIdx(null)}
        onClick={() => setRippleTick((t) => t + 1)}
        title="Hover or click to animate"
        className="relative z-10 w-full overflow-hidden pt-2 pb-4"
        style={{
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 45%, rgba(0,0,0,0.3) 100%)',
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 45%, rgba(0,0,0,0.3) 100%)',
        }}
      >
        <motion.div
          style={shouldReduce ? undefined : { y: watermarkY }}
          className="font-display font-extrabold text-[13vw] leading-[0.86] tracking-[-0.05em] text-center whitespace-nowrap"
        >
          {WATERMARK_CHARS.map((char, idx) => (
            <InteractiveWatermarkLetter
              key={`${char}-${idx}`}
              char={char}
              index={idx}
              hoveredIdx={hoveredIdx}
              rippleTick={rippleTick}
              shouldReduce={shouldReduce}
              onHover={setHoveredIdx}
            />
          ))}
        </motion.div>
      </div>
    </footer>
  );
};
