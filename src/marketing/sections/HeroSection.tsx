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
import { Lock, ShieldCheck, Check } from 'lucide-react';
import { AppScreen } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { SectionGuides } from './SectionGuides';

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

  // Subtle mouse-driven parallax for the hero mascot
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 24, mass: 0.6 });

  // Subtle scroll-linked parallax for background sheen & visual stage
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const visualParallaxY = useTransform(scrollYProgress, [0, 1], [0, 36]);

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
    mouseX.set(normX * 26);
    mouseY.set(normY * 20);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const wordContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduce ? 0 : 0.075,
        delayChildren: shouldReduce ? 0 : 0.06,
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
      className="section-guided section-guided--hero relative overflow-hidden text-white min-h-[640px] sm:min-h-[720px] lg:min-h-[100vh] flex items-center pt-24 pb-12 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
      style={{
        background:
          'radial-gradient(circle at 75% 30%, rgba(168,85,247,0.45) 0%, transparent 48%), linear-gradient(155deg, #1E074D 0%, #4C15B3 45%, #7C22E8 100%)',
      }}
    >
      {/* Scroll-parallax ambient radial glow */}
      <motion.div
        aria-hidden="true"
        style={shouldReduce ? undefined : { y: bgParallaxY }}
        className="pointer-events-none absolute -top-24 right-[8%] w-[520px] h-[520px] rounded-full bg-[#A855F7]/25 blur-[96px]"
      />

      {/* Subtle bottom radial sheen matching iAurora hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#240A54]/70 to-transparent"
      />
      <SectionGuides hideTopDots />

      <div className="max-w-[1290px] mx-auto px-6 sm:px-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center relative z-10">
        {/* Left Copy Column */}
        <div className="lg:col-span-5 min-w-0 space-y-6 lg:-translate-y-4 text-center lg:text-left">
          <motion.h1
            variants={wordContainerVariants}
            initial="hidden"
            animate="visible"
            className="font-display font-semibold tracking-[-0.035em] text-[1.9rem] sm:text-[3.25rem] lg:text-[4rem] leading-[1.12] text-white"
          >
            {HEADLINE_WORDS.map((word, idx) => (
              <motion.span
                key={word}
                variants={wordVariants}
                className="inline-block mr-[0.24em] last:mr-0"
              >
                {word}
                {idx === 1 && <br className="hidden lg:inline" />}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={shouldReduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: 'spring',
              damping: 28,
              stiffness: 180,
              delay: shouldReduce ? 0 : 0.36,
            }}
            className="text-[15px] sm:text-[17px] text-white/85 leading-[1.38] max-w-[430px] mx-auto lg:mx-0"
          >
            From where you stand today until you reach your target role, Prabodha AI keeps your skills, learning, and evidence connected at every step.
          </motion.p>

          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: 'spring',
              damping: 26,
              stiffness: 190,
              delay: shouldReduce ? 0 : 0.48,
            }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1"
          >
            {/* Primary Shiny Button */}
            <motion.button
              type="button"
              onClick={onOpenWaitlist}
              whileHover={shouldReduce ? undefined : { y: -2, scale: 1.02 }}
              whileTap={shouldReduce ? undefined : { scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className="shiny-button relative overflow-hidden inline-flex items-center justify-center gap-2.5 min-w-[164px] h-[52px] px-5 rounded-[10px] bg-[#8B2CF5] hover:bg-[#9D4BFF] text-white text-sm font-medium shadow-[0_6px_24px_rgba(9,5,17,0.3)] transition-colors"
            >
              <span
                aria-hidden="true"
                className="shiny-glint pointer-events-none absolute -top-3/4 -bottom-3/4 left-0 w-full bg-gradient-to-r from-transparent via-white/35 to-transparent"
              />
              <span className="relative z-10">Join the Waitlist</span>
            </motion.button>

            {/* Secondary White Frosted Button */}
            <motion.button
              type="button"
              onClick={() => onLaunchWorkspace('overview')}
              whileHover={shouldReduce ? undefined : { y: -2, scale: 1.02 }}
              whileTap={shouldReduce ? undefined : { scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className="inline-flex items-center justify-center gap-2.5 min-w-[152px] h-[52px] px-5 rounded-[10px] bg-white/95 hover:bg-white text-[#140D20] text-sm font-medium border border-[#E8D5FF] shadow-sm transition-colors"
            >
              <span className="w-0 h-0 border-y-[6px] border-y-transparent border-l-[10px] border-l-[#140D20]" />
              <span>Explore App</span>
            </motion.button>
          </motion.div>
        </div>

        {/* Right Hero Visual + Floating Connected Card */}
        <motion.div
          style={shouldReduce ? undefined : { y: visualParallaxY }}
          className="lg:col-span-7 min-w-0 relative flex items-end justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[660px] flex items-end justify-center">
            <motion.div
              initial={shouldReduce ? false : { opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                type: 'spring',
                damping: 25,
                stiffness: 120,
                delay: shouldReduce ? 0 : 0.22,
              }}
              style={shouldReduce ? undefined : { x: smoothX, y: smoothY }}
              className="w-full flex justify-center"
            >
              <div ref={mascotFloatRef} className="w-full flex justify-center">
                <img
                  src="/assets/mascots/duo-hero-showcase.png"
                  alt="Prabodha AI learner and mentor companion"
                  className="w-[74%] sm:w-[76%] lg:w-[86%] max-w-[330px] sm:max-w-[460px] lg:max-w-[540px] h-auto object-contain drop-shadow-[0_28px_56px_rgba(9,5,17,0.55)]"
                />
              </div>
            </motion.div>

            {/* Floating Connected Status Card */}
            <motion.div
              initial={shouldReduce ? false : { opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                type: 'spring',
                damping: 26,
                stiffness: 160,
                delay: shouldReduce ? 0 : 0.56,
              }}
              className="hidden sm:block absolute top-6 right-0 lg:right-4 w-[215px]"
            >
              <div
                ref={cardFloatRef}
                className="rounded-[14px] bg-white/95 backdrop-blur-xl text-[#090511] p-3.5 shadow-[0_20px_48px_rgba(9,5,17,0.32)] border border-white"
              >
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#5B19C9] mb-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse" />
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
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bottom-Left Frosted Trust Strip */}
      <motion.div
        initial={shouldReduce ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          type: 'spring',
          damping: 26,
          stiffness: 170,
          delay: shouldReduce ? 0 : 0.68,
        }}
        className="hidden md:flex items-center gap-7 px-5 h-14 rounded-[9px] bg-white/85 backdrop-blur-md border border-white/60 shadow-[inset_0_4px_14px_rgba(255,255,255,0.9)] absolute bottom-7 left-[max(32px,calc(50vw-615px))] z-20"
      >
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
      </motion.div>
    </section>
  );
};
