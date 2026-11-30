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
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { AppScreen } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { AnimatedPrabodhaEmblem } from '../../components/svg/PrabodhaMotionSVGs';

const WATERMARK_CHARS = 'PRABODHA AI'.split('');

const QUICK_LAUNCH_PILLS: { label: string; screen: AppScreen }[] = [
  { label: 'Growth Graph', screen: 'growth' },
  { label: 'AI Mentor', screen: 'mentor' },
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

  const targetY = shouldReduce ? 0 : isActive ? -14 : isNear ? -7 : isMid ? -2 : 0;
  const targetScale = shouldReduce ? 1 : isActive ? 1.09 : isNear ? 1.035 : 1;
  const targetColor =
    isActive
      ? '#D7FF00'
      : isNear
      ? 'rgba(201, 138, 255, 0.72)'
      : isMid
      ? 'rgba(139, 44, 245, 0.42)'
      : 'rgba(255, 255, 255, 0.11)';

  return (
    <motion.span
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
      initial={shouldReduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      animate={{
        y: rippleTick > 0 && !shouldReduce ? [0, -12, 0] : targetY,
        scale: targetScale,
        color: targetColor,
      }}
      transition={{
        y:
          rippleTick > 0
            ? { duration: 0.45, delay: index * 0.03, ease: [0.22, 1, 0.36, 1] }
            : { type: 'spring', stiffness: 320, damping: 22 },
        scale: { type: 'spring', stiffness: 340, damping: 22 },
        color: { duration: 0.2 },
        opacity: { duration: 0.5, delay: shouldReduce ? 0 : index * 0.035 },
      }}
      className={`inline-block cursor-pointer select-none ${
        char === ' ' ? 'w-[0.28em]' : ''
      }`}
      style={{
        textShadow: isActive
          ? '0 0 46px rgba(215, 255, 0, 0.38)'
          : isNear
          ? '0 0 28px rgba(139, 44, 245, 0.35)'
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
  const watermarkRef = useRef<HTMLDivElement>(null);
  const { reducedMotion: themeReducedMotion } = useTheme();
  const framerReduced = useReducedMotion();
  const shouldReduce = themeReducedMotion || Boolean(framerReduced);

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [rippleTick, setRippleTick] = useState(0);

  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);
  const smoothPointerX = useSpring(pointerX, { stiffness: 140, damping: 24 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 140, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(380px circle at ${smoothPointerX}% ${smoothPointerY}%, rgba(139,44,245,0.28), rgba(215,255,0,0.08) 45%, transparent 72%)`;

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });
  const watermarkY = useTransform(scrollYProgress, [0, 1], [24, -4]);

  const handleWatermarkMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduce || !watermarkRef.current) return;
    const rect = watermarkRef.current.getBoundingClientRect();
    pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
    pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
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
    hidden: shouldReduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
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
      className="relative overflow-hidden bg-[#0D0816] text-white pt-16 sm:pt-20 pb-6"
    >
      {/* Ambient top aurora glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[760px] h-[220px] rounded-full bg-gradient-to-r from-[#8B2CF5]/25 via-[#A855F7]/20 to-[#D7FF00]/10 blur-[80px]"
      />

      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 relative z-10">
        {/* Interactive Status & Quick-Jump Strip */}
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: 'spring', damping: 28, stiffness: 160 }}
          className="mb-12 rounded-[16px] bg-white/[0.04] border border-white/10 px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 backdrop-blur-md"
        >
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D7FF00] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#D7FF00]" />
            </span>
            <span className="font-mono text-xs text-white/80 tracking-wide">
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
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-[#8B2CF5]/30 border border-white/10 hover:border-[#C98AFF]/50 text-xs font-medium text-white/85 hover:text-white transition-colors"
              >
                <span>{pill.label}</span>
                <ArrowUpRight className="w-3 h-3 text-[#D7FF00]" />
              </motion.button>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/10"
        >
          {/* Left Brand + Early Access */}
          <motion.div variants={colVariants} className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-2.5">
              <AnimatedPrabodhaEmblem size={32} />
              <span className="font-display font-bold text-lg tracking-tight">Prabodha AI</span>
            </div>
            <p className="text-sm text-white/65 max-w-xs leading-relaxed">
              Personal growth intelligence built for real capability. Your growth. Intelligently guided.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.button
                type="button"
                onClick={onOpenWaitlist}
                whileHover={shouldReduce ? undefined : { scale: 1.03 }}
                whileTap={shouldReduce ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className="h-10 px-4 rounded-[8px] bg-[#8B2CF5] hover:bg-[#A855F7] text-white text-xs font-semibold transition-colors"
              >
                Join the Waitlist
              </motion.button>
              <motion.button
                type="button"
                onClick={() => onLaunchWorkspace('overview')}
                whileHover={shouldReduce ? undefined : { scale: 1.03 }}
                whileTap={shouldReduce ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className="h-10 px-4 rounded-[8px] bg-white/10 hover:bg-white/15 text-white text-xs font-medium transition-colors"
              >
                Open Workspace
              </motion.button>
            </div>
          </motion.div>

          {/* Product Column */}
          <motion.div variants={colVariants} className="md:col-span-3 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-white/50">Workspace</h3>
            <ul className="space-y-2 text-sm text-white/75">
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
                    whileHover={shouldReduce ? undefined : { x: 3 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                    onClick={() => onLaunchWorkspace(item.screen)}
                    className="hover:text-[#D7FF00] transition-colors inline-block"
                  >
                    {item.label}
                  </motion.button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Explore Column */}
          <motion.div variants={colVariants} className="md:col-span-2 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-white/50">Explore</h3>
            <ul className="space-y-2 text-sm text-white/75">
              {[
                { href: '#preparation', label: 'Clarity' },
                { href: '#how-it-works', label: 'How it works' },
                { href: '#features', label: 'Features' },
                { href: '#faq', label: 'FAQ' },
              ].map((link) => (
                <li key={link.href}>
                  <motion.a
                    href={link.href}
                    whileHover={shouldReduce ? undefined : { x: 3 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                    className="hover:text-[#D7FF00] transition-colors inline-block"
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact / Legal Column */}
          <motion.div variants={colVariants} className="md:col-span-2 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-white/50">Prototype</h3>
            <ul className="space-y-2 text-sm text-white/65">
              <li>Frontend Only</li>
              <li>Local Mock Data</li>
              <li>
                <motion.a
                  href="mailto:hello@prabodha.example"
                  whileHover={shouldReduce ? undefined : { x: 3 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                  className="hover:text-white transition-colors inline-block"
                >
                  hello@prabodha.example
                </motion.a>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 py-6 text-xs text-white/45">
          <span>© 2026 Prabodha AI. All rights reserved.</span>
          <span className="inline-flex items-center gap-1.5 text-white/55">
            <Sparkles className="w-3 h-3 text-[#C98AFF]" />
            <span>Your growth. Intelligently guided.</span>
          </span>
        </div>
      </div>

      {/* Interactive Giant Watermark Wordmark with Cursor Spotlight + Magnetic Wave */}
      <div
        ref={watermarkRef}
        onMouseMove={handleWatermarkMove}
        onMouseLeave={() => setHoveredIdx(null)}
        onClick={() => setRippleTick((t) => t + 1)}
        title="Hover or click to animate"
        className="relative w-full overflow-hidden pt-4 pb-2"
      >
        {!shouldReduce && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlightBg }}
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          />
        )}
        <motion.div
          style={shouldReduce ? undefined : { y: watermarkY }}
          className="relative z-10 font-display font-extrabold text-[13vw] leading-[0.86] tracking-[-0.05em] text-center whitespace-nowrap"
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
