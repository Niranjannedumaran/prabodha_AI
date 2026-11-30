import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Lock, ShieldCheck, Check, Sparkles } from 'lucide-react';
import { AppScreen } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';

const HEADLINE_WORDS = ['Quiet', 'Intelligence', 'for', 'Every', 'Goal.'];

export const HeroSection: React.FC<{
  onLaunchWorkspace: (screen?: AppScreen) => void;
  onOpenWaitlist: () => void;
}> = ({ onLaunchWorkspace, onOpenWaitlist }) => {
  const heroRef = useRef<HTMLElement>(null);
  const mascotFloatRef = useRef<HTMLDivElement>(null);
  const cardFloatRef = useRef<HTMLDivElement>(null);
  const { reducedMotion: themeReducedMotion } = useTheme();
  const framerReduced = useReducedMotion();
  const shouldReduce = themeReducedMotion || Boolean(framerReduced);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 24, mass: 0.6 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const visualParallaxY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  useEffect(() => {
    if (shouldReduce) return;
    const ctx = gsap.context(() => {
      if (mascotFloatRef.current) {
        gsap.to(mascotFloatRef.current, {
          y: -8,
          duration: 2.6,
          yoyo: true,
          repeat: -1,
          ease: 'sine.inOut',
        });
      }
      if (cardFloatRef.current) {
        gsap.to(cardFloatRef.current, {
          y: 5,
          duration: 3.1,
          yoyo: true,
          repeat: -1,
          ease: 'sine.inOut',
          delay: 0.4,
        });
      }
    }, heroRef);
    return () => ctx.revert();
  }, [shouldReduce]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduce || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(normX * 24);
    mouseY.set(normY * 18);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const wordContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduce ? 0 : 0.07,
        delayChildren: shouldReduce ? 0 : 0.05,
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
      transition: {
        type: 'spring',
        damping: 30,
        stiffness: 210,
      },
    },
  };

  return (
    <section
      ref={heroRef}
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden text-white lg:min-h-[92vh] flex items-center pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20"
      style={{
        background:
          'radial-gradient(circle at 75% 28%, rgba(168,85,247,0.45) 0%, transparent 48%), linear-gradient(155deg, #16053A 0%, #3F1099 48%, #7C22E8 100%)',
      }}
    >
      {/* Scroll-parallax ambient radial glow */}
      <motion.div
        aria-hidden="true"
        style={shouldReduce ? undefined : { y: bgParallaxY }}
        className="pointer-events-none absolute -top-24 right-[8%] w-[520px] h-[520px] rounded-full bg-[#A855F7]/25 blur-[96px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#16053A]/75 to-transparent"
      />

      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center relative z-10">
        {/* Left Copy Column */}
        <div className="lg:col-span-6 min-w-0 space-y-5 sm:space-y-6 text-center lg:text-left">
          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-medium text-[#E8D5FF]"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D7FF00]" />
            <span>Prabodha AI · Growth Intelligence</span>
          </motion.div>

          <motion.h1
            variants={wordContainerVariants}
            initial="hidden"
            animate="visible"
            className="font-display font-semibold tracking-[-0.04em] text-[2.25rem] sm:text-[3.4rem] lg:text-[4.15rem] leading-[1.08] text-white"
          >
            {HEADLINE_WORDS.map((word, idx) => (
              <motion.span
                key={word}
                variants={wordVariants}
                className="inline-block mr-[0.23em] last:mr-0"
              >
                {word}
                {idx === 1 && <br className="hidden lg:inline" />}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={shouldReduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: 'spring',
              damping: 28,
              stiffness: 180,
              delay: shouldReduce ? 0 : 0.34,
            }}
            className="text-[15px] sm:text-[18px] text-white/85 leading-[1.45] max-w-[460px] mx-auto lg:mx-0"
          >
            From where you stand today until you reach your target role, Prabodha AI keeps your skills, learning, and evidence connected at every step.
          </motion.p>

          {/* Apple-style Pill CTAs */}
          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: 'spring',
              damping: 26,
              stiffness: 190,
              delay: shouldReduce ? 0 : 0.44,
            }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-1"
          >
            <motion.button
              type="button"
              onClick={onOpenWaitlist}
              whileHover={shouldReduce ? undefined : { y: -2, scale: 1.02 }}
              whileTap={shouldReduce ? undefined : { scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className="shiny-button relative overflow-hidden inline-flex items-center justify-center gap-2.5 h-12 px-7 rounded-full bg-[#8B2CF5] hover:bg-[#9D4BFF] text-white text-sm font-semibold shadow-[0_8px_28px_rgba(9,5,17,0.35)] transition-colors"
            >
              <span
                aria-hidden="true"
                className="shiny-glint pointer-events-none absolute -top-3/4 -bottom-3/4 left-0 w-full bg-gradient-to-r from-transparent via-white/35 to-transparent"
              />
              <span className="relative z-10">Join the Waitlist</span>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => onLaunchWorkspace('overview')}
              whileHover={shouldReduce ? undefined : { y: -2, scale: 1.02 }}
              whileTap={shouldReduce ? undefined : { scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className="inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-full bg-white/95 hover:bg-white text-[#140D20] text-sm font-semibold border border-white/60 shadow-sm transition-colors"
            >
              <span className="w-0 h-0 border-y-[5px] border-y-transparent border-l-[9px] border-l-[#140D20]" />
              <span>Explore App</span>
            </motion.button>
          </motion.div>

          {/* Compact Trust Pills (visible on mobile & desktop) */}
          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: 'spring',
              damping: 26,
              stiffness: 170,
              delay: shouldReduce ? 0 : 0.56,
            }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-2"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-medium text-white/90">
              <Lock className="w-3.5 h-3.5 text-[#D7FF00]" />
              <span>Provenance First</span>
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-medium text-white/90">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D7FF00]" />
              <span>Private By Default</span>
            </span>
          </motion.div>
        </div>

        {/* Right Hero Visual + Floating Connected Card */}
        <motion.div
          style={shouldReduce ? undefined : { y: visualParallaxY }}
          className="lg:col-span-6 min-w-0 relative flex items-center justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[540px] flex items-center justify-center">
            <motion.div
              initial={shouldReduce ? false : { opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                type: 'spring',
                damping: 25,
                stiffness: 120,
                delay: shouldReduce ? 0 : 0.2,
              }}
              style={shouldReduce ? undefined : { x: smoothX, y: smoothY }}
              className="w-full flex justify-center"
            >
              <div ref={mascotFloatRef} className="w-full flex justify-center">
                <img
                  src="/assets/mascots/duo-hero-showcase.png"
                  alt="Prabodha AI learner and mentor companion"
                  className="w-[78%] sm:w-[74%] lg:w-[88%] max-w-[300px] sm:max-w-[420px] lg:max-w-[490px] h-auto object-contain drop-shadow-[0_28px_56px_rgba(9,5,17,0.55)]"
                />
              </div>
            </motion.div>

            {/* Floating Connected Status Card */}
            <motion.div
              initial={shouldReduce ? false : { opacity: 0, x: 36 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                type: 'spring',
                damping: 26,
                stiffness: 160,
                delay: shouldReduce ? 0 : 0.54,
              }}
              className="hidden sm:block absolute top-4 right-0 w-[212px]"
            >
              <div
                ref={cardFloatRef}
                className="rounded-[18px] bg-white/95 backdrop-blur-xl text-[#090511] p-3.5 shadow-[0_20px_48px_rgba(9,5,17,0.32)] border border-white"
              >
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#5B19C9] mb-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse" />
                  <span>Growth Connected to</span>
                </div>
                <div className="space-y-2">
                  {[
                    { name: 'React Architecture', meta: '72%' },
                    { name: 'System Design', meta: 'Next' },
                    { name: 'Evidence Portfolio', meta: '4 Items' },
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
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
