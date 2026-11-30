import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { AppScreen } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { ScrollWordReveal } from '../../components/motion/ScrollWordReveal';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: '01',
    short: 'Baseline',
    title: 'Map your current state',
    desc: 'Log your existing skills, projects, and learning history in seconds. Prabodha separates self-declared confidence from assessment-supported proof.',
    screen: 'growth' as AppScreen,
    tag: 'Growth Graph · Baseline',
    previewTitle: '8-Category Capability Graph',
    previewItems: ['Identity & Goals', '6 Tracked Skills', '4 Evidence Artifacts'],
    mascot: '/assets/mascots/robot-idea.png',
  },
  {
    num: '02',
    short: 'Direction',
    title: 'Connect your target direction',
    desc: 'Compare career roles side-by-side and lock in a target. Your roadmap automatically sequences the highest-leverage gaps first.',
    screen: 'career' as AppScreen,
    tag: 'Roadmap · Sequenced',
    previewTitle: 'Target: Senior Frontend Systems',
    previewItems: ['Phase 01: Core Architecture', 'Phase 02: Web Performance', 'Phase 03: System Proof'],
    mascot: '/assets/mascots/robot-compass.png',
  },
  {
    num: '03',
    short: 'Proof',
    title: 'Execute & build real proof',
    desc: 'Complete focused 15-minute lessons, run diagnostics, and ship Project Studio deliverables that feed directly into your Evidence Portfolio.',
    screen: 'portfolio' as AppScreen,
    tag: 'Evidence · Verified',
    previewTitle: 'Private-by-Default Portfolio',
    previewItems: ['Interactive Diagnostics', 'Project Milestones', 'Shareable Proof'],
    mascot: '/assets/mascots/robot-cheer.png',
  },
];

export const HowStepsSticky: React.FC<{ onLaunchWorkspace: (screen?: AppScreen) => void }> = ({
  onLaunchWorkspace,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const mascotFloatRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [stepProgress, setStepProgress] = useState(0.25);
  const { reducedMotion: themeReducedMotion } = useTheme();
  const framerReduced = useReducedMotion();
  const shouldReduce = themeReducedMotion || Boolean(framerReduced);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      if (!shouldReduce && mascotFloatRef.current) {
        gsap.to(mascotFloatRef.current, {
          y: -6,
          duration: 2.5,
          yoyo: true,
          repeat: -1,
          ease: 'sine.inOut',
        });
      }

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 65%',
        end: 'bottom 45%',
        scrub: 0.5,
        onUpdate: (self) => {
          if (window.innerWidth < 1024) return;
          const p = self.progress;
          setStepProgress(p);
          if (p < 0.34) setActiveStep(0);
          else if (p < 0.68) setActiveStep(1);
          else setActiveStep(2);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduce]);

  const current = STEPS[activeStep];

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="relative bg-[var(--bg-base)] text-[var(--text-primary)] py-14 sm:py-20"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Apple-style Centered Intro */}
        <div className="max-w-3xl mx-auto pb-8 sm:pb-12 text-center">
          <motion.span
            initial={shouldReduce ? false : { opacity: 0, y: -8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ type: 'spring', damping: 26, stiffness: 180 }}
            className="inline-block px-3 py-1 rounded-full bg-[#F3EEFF] dark:bg-[#8B2CF5]/20 font-mono text-[11px] uppercase tracking-[0.14em] text-[#8B2CF5] dark:text-[#C98AFF] font-semibold"
          >
            How it works
          </motion.span>
          <ScrollWordReveal
            as="h2"
            mode="scrub"
            text="Built to guide quietly. Designed to act daily."
            className="font-display font-semibold tracking-[-0.04em] text-[2rem] sm:text-[3.1rem] lg:text-[3.75rem] leading-[1.08] mt-3 text-[var(--text-primary)]"
          />
          <motion.p
            initial={shouldReduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
            className="mt-3 sm:mt-4 text-[15px] sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed"
          >
            It begins with a clear baseline before you study. Once your target is set, Prabodha keeps your daily priorities, practice, and evidence aligned.
          </motion.p>
        </div>

        {/* Apple iOS Segmented Control for Mobile */}
        <div className="flex lg:hidden justify-center mb-5">
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#EFEAF8] dark:bg-white/10 border border-[rgba(91,25,201,0.1)] dark:border-white/10">
            {STEPS.map((step, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={`mob-step-${step.num}`}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-white dark:bg-[#8B2CF5] text-[#090511] dark:text-white shadow-sm'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {step.num} · {step.short}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Apple Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left Visual Stage */}
          <div className="lg:col-span-6 min-w-0">
            <div className="rounded-[28px] bg-[#F5F2FA] dark:bg-[#140D20] border border-[rgba(91,25,201,0.08)] dark:border-white/10 p-6 sm:p-8 flex flex-col justify-between min-h-[380px] sm:min-h-[450px] relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`step-hdr-${current.num}`}
                  initial={shouldReduce ? false : { opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduce ? undefined : { opacity: 0, y: 6 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-center justify-between"
                >
                  <span className="font-mono text-xs text-[#8B2CF5] dark:text-[#D7FF00] font-semibold">
                    {current.tag}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    STEP {current.num}
                  </span>
                </motion.div>
              </AnimatePresence>

              <div className="my-auto py-4 flex flex-col items-center text-center space-y-5">
                <div ref={mascotFloatRef} className="flex justify-center">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={current.mascot}
                      src={current.mascot}
                      alt={current.title}
                      initial={shouldReduce ? false : { opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={shouldReduce ? undefined : { opacity: 0, scale: 0.9 }}
                      transition={{ type: 'spring', damping: 24, stiffness: 200 }}
                      className="w-36 sm:w-44 h-36 sm:h-44 object-contain drop-shadow-[0_18px_32px_rgba(139,44,245,0.22)]"
                    />
                  </AnimatePresence>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`preview-${current.num}`}
                    initial={shouldReduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduce ? undefined : { opacity: 0, y: -10 }}
                    transition={{ type: 'spring', damping: 26, stiffness: 220 }}
                    className="w-full max-w-sm rounded-[18px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4 text-left shadow-card"
                  >
                    <div className="font-display font-bold text-sm text-[var(--text-primary)]">
                      {current.previewTitle}
                    </div>
                    <div className="mt-2.5 space-y-1.5">
                      {current.previewItems.map((item) => (
                        <div key={item} className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#8B2CF5]" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <motion.button
                type="button"
                whileHover={shouldReduce ? undefined : { x: 3 }}
                onClick={() => onLaunchWorkspace(current.screen)}
                className="text-xs font-semibold text-[#8B2CF5] dark:text-[#D7FF00] hover:underline text-left w-fit"
              >
                Try Step {current.num} in Workspace →
              </motion.button>
            </div>
          </div>

          {/* Mobile Active Step Copy */}
          <div className="lg:hidden px-1">
            <h3 className="font-display font-semibold text-xl text-[var(--text-primary)]">
              {current.title}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] mt-1.5 leading-relaxed">
              {current.desc}
            </p>
          </div>

          {/* Desktop 3-Step Track List */}
          <div className="hidden lg:block lg:col-span-6 min-w-0 space-y-8">
            {STEPS.map((step, idx) => {
              const isActive = idx === activeStep;
              const fillScale =
                idx < activeStep
                  ? 1
                  : idx === activeStep
                  ? Math.max(0.28, (stepProgress * 3) % 1 || 0.7)
                  : 0;
              return (
                <motion.button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  initial={shouldReduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{
                    opacity: isActive ? 1 : 0.55,
                    y: 0,
                    scale: isActive && !shouldReduce ? 1.01 : 1,
                  }}
                  viewport={{ once: true, amount: 0.25 }}
                  animate={{
                    opacity: isActive ? 1 : 0.55,
                    scale: isActive && !shouldReduce ? 1.01 : 1,
                  }}
                  whileHover={{ opacity: isActive ? 1 : 0.85 }}
                  transition={{ type: 'spring', damping: 28, stiffness: 180 }}
                  className="relative pl-8 text-left block w-full origin-left"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#E8E8E8] dark:bg-white/10"
                  />
                  <motion.span
                    aria-hidden="true"
                    animate={{ height: `${Math.round(fillScale * 100)}%` }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="absolute left-0 top-0 w-[2px] bg-[#8B2CF5]"
                  />

                  <h3 className="font-display font-medium tracking-[-0.03em] text-2xl lg:text-[28px] text-[var(--text-primary)] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                    {step.desc}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
