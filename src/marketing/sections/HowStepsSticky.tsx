import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { AppScreen } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { SectionGuides } from './SectionGuides';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: '01',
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
  const scrollWrapRef = useRef<HTMLDivElement>(null);
  const mascotFloatRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [stepProgress, setStepProgress] = useState(0.15);
  const { reducedMotion: themeReducedMotion } = useTheme();
  const framerReduced = useReducedMotion();
  const shouldReduce = themeReducedMotion || Boolean(framerReduced);

  // GSAP ScrollTrigger scrub for sticky scroll progress + continuous gentle float
  useEffect(() => {
    if (!scrollWrapRef.current) return;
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
        trigger: scrollWrapRef.current,
        start: 'top top+=64',
        end: 'bottom bottom',
        scrub: 0.6,
        onUpdate: (self) => {
          if (window.innerWidth < 1024) return;
          const p = self.progress;
          setStepProgress(p);
          if (p < 0.34) setActiveStep(0);
          else if (p < 0.68) setActiveStep(1);
          else setActiveStep(2);
        },
      });
    }, scrollWrapRef);

    return () => ctx.revert();
  }, [shouldReduce]);

  const current = STEPS[activeStep];

  return (
    <section
      id="how-it-works"
      className="section-guided section-guided--light relative bg-[var(--bg-base)] text-[var(--text-primary)]"
    >
      <SectionGuides />

      {/* Centered Intro */}
      <div className="max-w-[1100px] mx-auto px-6 pt-12 pb-6 text-center">
        <motion.span
          initial={shouldReduce ? false : { opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ type: 'spring', damping: 26, stiffness: 180 }}
          className="inline-block font-mono text-xs uppercase tracking-[0.14em] text-[#8B2CF5] font-semibold"
        >
          How it works
        </motion.span>
        <motion.h2
          initial={shouldReduce ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: 'spring', damping: 30, stiffness: 110, delay: shouldReduce ? 0 : 0.06 }}
          className="font-display font-medium tracking-[-0.04em] text-[2rem] sm:text-[3rem] lg:text-[3.75rem] leading-[1.08] mt-3 text-[var(--text-primary)]"
        >
          Built to guide quietly. Designed to act daily.
        </motion.h2>
        <motion.p
          initial={shouldReduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: 'spring', damping: 30, stiffness: 110, delay: shouldReduce ? 0 : 0.14 }}
          className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed"
        >
          It begins with a clear baseline before you study. Once your target is set, Prabodha keeps your daily priorities, practice, and evidence aligned.
        </motion.p>
      </div>

      {/* Sticky 3-Step Container */}
      <div ref={scrollWrapRef} className="relative lg:h-[185vh]">
        <div className="lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] lg:flex lg:items-center">
          <div className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Left Visual Stage */}
            <div className="lg:col-span-6 min-w-0">
              <div className="aspect-square max-h-[500px] w-full rounded-[22px] bg-[#F6F2FF] dark:bg-[#140D20] border border-[rgba(91,25,201,0.14)] dark:border-[#C98AFF]/15 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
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

                <div className="my-auto py-6 flex flex-col items-center text-center space-y-5">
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
                        className="w-40 sm:w-48 h-40 sm:h-48 object-contain drop-shadow-[0_18px_32px_rgba(139,44,245,0.22)]"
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
                      className="w-full max-w-sm rounded-[14px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4 text-left shadow-card"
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

            {/* Right 3-Step Track List */}
            <div className="lg:col-span-6 min-w-0 space-y-8 sm:space-y-10">
              {STEPS.map((step, idx) => {
                const isActive = idx === activeStep;
                const fillScale =
                  idx < activeStep
                    ? 1
                    : idx === activeStep
                    ? Math.max(0.25, (stepProgress * 3) % 1 || 0.65)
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
                    {/* Vertical Track + Violet Fill */}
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

                    <h3 className="font-display font-medium tracking-[-0.03em] text-xl sm:text-2xl lg:text-[28px] text-[var(--text-primary)] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                      {step.desc}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
