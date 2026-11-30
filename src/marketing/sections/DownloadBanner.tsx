import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { AppScreen } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { SectionGuides } from './SectionGuides';

const BANNER_WORDS = ['Intelligent', 'growth', 'that', 'works', 'in', 'the', 'background.'];

export const DownloadBanner: React.FC<{
  onLaunchWorkspace: (screen?: AppScreen) => void;
  onOpenWaitlist: () => void;
}> = ({ onLaunchWorkspace, onOpenWaitlist }) => {
  const bannerRef = useRef<HTMLElement>(null);
  const mascotFloatRef = useRef<HTMLDivElement>(null);
  const { reducedMotion: themeReducedMotion } = useTheme();
  const framerReduced = useReducedMotion();
  const shouldReduce = themeReducedMotion || Boolean(framerReduced);

  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });
  const glowY = useTransform(scrollYProgress, [0, 1], ['-6%', '8%']);

  useEffect(() => {
    if (shouldReduce || !mascotFloatRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(mascotFloatRef.current, {
        y: -10,
        duration: 2.9,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      });
    }, bannerRef);
    return () => ctx.revert();
  }, [shouldReduce]);

  const wordContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduce ? 0 : 0.055,
      },
    },
  };

  const wordVariants = {
    hidden: shouldReduce
      ? { opacity: 1, y: 0, clipPath: 'inset(-14% 0% -24% 0%)' }
      : { opacity: 0, y: 18, clipPath: 'inset(-14% 100% -24% 0%)' },
    visible: {
      opacity: 1,
      y: 0,
      clipPath: 'inset(-14% 0% -24% 0%)',
      transition: { type: 'spring', damping: 28, stiffness: 190 },
    },
  };

  return (
    <section
      ref={bannerRef}
      id="waitlist"
      className="section-guided section-guided--light relative bg-[var(--bg-base)] px-[var(--section-guide-inset)] py-4"
    >
      <SectionGuides />

      <div className="relative overflow-hidden rounded-[24px] bg-[#090511] text-white px-5 sm:px-14 py-12 sm:py-24">
        {/* Parallax Ambient Radial Glow */}
        <motion.div
          aria-hidden="true"
          style={shouldReduce ? undefined : { y: glowY }}
          className="pointer-events-none absolute -inset-16"
        >
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                'radial-gradient(circle at 80% 30%, rgba(139,44,245,0.38) 0%, transparent 50%), radial-gradient(circle at 15% 85%, rgba(91,25,201,0.32) 0%, transparent 45%)',
            }}
          />
        </motion.div>

        <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10 text-center lg:text-left">
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <motion.h2
              variants={wordContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="font-display font-medium tracking-[-0.04em] text-[2.25rem] sm:text-[3.5rem] lg:text-[4.25rem] leading-[1.1] text-white"
            >
              {BANNER_WORDS.map((word) => (
                <motion.span
                  key={word}
                  variants={wordVariants}
                  className="inline-block mr-[0.24em] last:mr-0"
                >
                  {word}
                </motion.span>
              ))}
            </motion.h2>

            <motion.p
              initial={shouldReduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: 'spring', damping: 28, stiffness: 150, delay: shouldReduce ? 0 : 0.22 }}
              className="text-sm sm:text-base text-[#C8BEDE] max-w-lg leading-relaxed"
            >
              Every lesson, practice session, and shipped project keeps your personal Growth Graph accurate—so you always know what to do next.
            </motion.p>

            <motion.div
              initial={shouldReduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: 'spring', damping: 28, stiffness: 150, delay: shouldReduce ? 0 : 0.32 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2"
            >
              <motion.button
                type="button"
                onClick={onOpenWaitlist}
                whileHover={shouldReduce ? undefined : { scale: 1.04, y: -2 }}
                whileTap={shouldReduce ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                className="shiny-button relative overflow-hidden inline-flex items-center justify-center min-w-[164px] h-[52px] px-6 rounded-[10px] bg-[#8B2CF5] hover:bg-[#A855F7] text-white text-sm font-medium transition-colors"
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
                whileHover={shouldReduce ? undefined : { scale: 1.03, y: -2 }}
                whileTap={shouldReduce ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                className="inline-flex items-center justify-center gap-2.5 min-w-[152px] h-[52px] px-6 rounded-[10px] bg-white text-[#090511] text-sm font-medium hover:bg-[#D7FF00] transition-colors"
              >
                <span className="w-0 h-0 border-y-[6px] border-y-transparent border-l-[10px] border-l-[#090511]" />
                <span>Explore App</span>
              </motion.button>
            </motion.div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={shouldReduce ? false : { opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: 'spring', damping: 24, stiffness: 130 }}
            >
              <div ref={mascotFloatRef}>
                <img
                  src="/assets/mascots/robot-cheer.png"
                  alt="Prabodha AI companion"
                  className="w-52 sm:w-64 h-auto object-contain drop-shadow-[0_24px_48px_rgba(139,44,245,0.4)]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
