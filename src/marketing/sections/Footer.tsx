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
import { AppScreen } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { AnimatedPrabodhaEmblem } from '../../components/svg/PrabodhaMotionSVGs';

const WATERMARK_CHARS = 'PRABODHA AI'.split('');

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

  const targetY = shouldReduce ? 0 : isActive ? -12 : isNear ? -6 : isMid ? -2 : 0;
  const targetScale = shouldReduce ? 1 : isActive ? 1.08 : isNear ? 1.03 : 1;
  const targetColor =
    isActive
      ? '#D7FF00'
      : isNear
      ? 'rgba(201, 138, 255, 0.55)'
      : isMid
      ? 'rgba(139, 44, 245, 0.28)'
      : 'rgba(255, 255, 255, 0.055)';

  return (
    <motion.span
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
      initial={shouldReduce ? false : { opacity: 0, y: 28 }}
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
            : { type: 'spring', stiffness: 320, damping: 22 },
        scale: { type: 'spring', stiffness: 340, damping: 22 },
        color: { duration: 0.22 },
        opacity: { duration: 0.5, delay: shouldReduce ? 0 : index * 0.035 },
      }}
      className={`inline-block cursor-pointer select-none transition-shadow ${
        char === ' ' ? 'w-[0.28em]' : ''
      }`}
      style={{
        textShadow: isActive ? '0 0 42px rgba(215, 255, 0, 0.32)' : 'none',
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
  const spotlightBg = useMotionTemplate`radial-gradient(360px circle at ${smoothPointerX}% ${smoothPointerY}%, rgba(139,44,245,0.22), rgba(215,255,0,0.06) 45%, transparent 72%)`;

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });
  const watermarkY = useTransform(scrollYProgress, [0, 1], [28, -4]);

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
      className="relative overflow-hidden bg-[#101010] text-white pt-16 sm:pt-20 pb-6"
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 relative z-10">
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
          <span>Your growth. Intelligently guided.</span>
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
