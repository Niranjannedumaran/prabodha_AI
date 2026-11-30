import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { AppScreen } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { AnimatedPrabodhaEmblem } from '../../components/svg/PrabodhaMotionSVGs';

export const Footer: React.FC<{
  onLaunchWorkspace: (screen?: AppScreen) => void;
  onOpenWaitlist: () => void;
}> = ({ onLaunchWorkspace, onOpenWaitlist }) => {
  const footerRef = useRef<HTMLElement>(null);
  const { reducedMotion: themeReducedMotion } = useTheme();
  const framerReduced = useReducedMotion();
  const shouldReduce = themeReducedMotion || Boolean(framerReduced);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });
  const watermarkY = useTransform(scrollYProgress, [0, 1], [32, -8]);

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

      {/* Giant Watermark Wordmark with Scroll Parallax */}
      <div aria-hidden="true" className="w-full overflow-hidden select-none pointer-events-none pt-2">
        <motion.div
          style={shouldReduce ? undefined : { y: watermarkY }}
          className="font-display font-extrabold text-[13vw] leading-[0.82] tracking-[-0.05em] text-center text-white/[0.045] whitespace-nowrap"
        >
          PRABODHA AI
        </motion.div>
      </div>
    </footer>
  );
};
