import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, Layers, Compass, Map, Award } from 'lucide-react';
import { AppScreen } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { ScrollWordReveal } from '../../components/motion/ScrollWordReveal';
import { SkillGapVisualizationSVG, OutcomeIntelligenceLoopSVG } from '../../components/svg/PrabodhaMotionSVGs';

const STORIES = [
  {
    id: 'clarity',
    short: 'Clarity',
    title: 'Know where you stand',
    desc: 'Separate self-declared confidence from assessment-supported and evidence-backed capability before you commit hours to the wrong topic.',
    icon: Layers,
    screen: 'skills' as AppScreen,
    cta: 'Open Skill Intelligence',
    badge: '01 · Baseline Clarity',
  },
  {
    id: 'direction',
    short: 'Paths',
    title: 'Compare real paths',
    desc: 'Inspect responsibilities, skill benchmarks, and transferable strengths across roles before locking in your next target.',
    icon: Compass,
    screen: 'career' as AppScreen,
    cta: 'Explore Career Paths',
    badge: '02 · Career Direction',
  },
  {
    id: 'action',
    short: 'Action',
    title: 'Turn gaps into action',
    desc: 'Every missing subskill links directly to focused lessons, applied practice drills, and sequenced Project Studio milestones.',
    icon: Map,
    screen: 'roadmap' as AppScreen,
    cta: 'View Growth Roadmap',
    badge: '03 · Sequenced Execution',
  },
  {
    id: 'proof',
    short: 'Proof',
    title: 'Prove with evidence',
    desc: 'Ship reviewable deliverables and curate a private-by-default Evidence Portfolio that demonstrates real capability.',
    icon: Award,
    screen: 'portfolio' as AppScreen,
    cta: 'Inspect Portfolio',
    badge: '04 · Demonstrable Proof',
  },
];

export const PreparationSection: React.FC<{ onLaunchWorkspace: (screen?: AppScreen) => void }> = ({
  onLaunchWorkspace,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const current = STORIES[activeIdx];
  const { reducedMotion: themeReducedMotion } = useTheme();
  const framerReduced = useReducedMotion();
  const shouldReduce = themeReducedMotion || Boolean(framerReduced);

  useEffect(() => {
    if (shouldReduce || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % STORIES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [shouldReduce, isPaused]);

  const listVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduce ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: shouldReduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', damping: 28, stiffness: 160 },
    },
  };

  return (
    <section
      id="preparation"
      className="relative bg-[var(--bg-base)] text-[var(--text-primary)] py-14 sm:py-20"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Apple-style Centered Editorial Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14">
          <ScrollWordReveal
            as="h2"
            mode="scrub"
            text="Clarity changes everything."
            className="font-display font-semibold tracking-[-0.04em] text-[2rem] sm:text-[3.1rem] lg:text-[3.75rem] leading-[1.08] text-[var(--text-primary)]"
          />
          <motion.p
            initial={shouldReduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', damping: 30, stiffness: 110, delay: shouldReduce ? 0 : 0.1 }}
            className="mt-3 sm:mt-4 text-[15px] sm:text-lg text-[var(--text-secondary)] max-w-xl mx-auto leading-relaxed"
          >
            The moments before you start learning are your best chance to align effort with the capabilities that actually matter.
          </motion.p>
        </div>

        {/* Apple iOS Segmented Control for Mobile */}
        <div className="flex lg:hidden justify-center mb-5">
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#EFEAF8] dark:bg-white/10 border border-[rgba(91,25,201,0.1)] dark:border-white/10">
            {STORIES.map((story, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={`mob-${story.id}`}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-white dark:bg-[#8B2CF5] text-[#090511] dark:text-white shadow-sm'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {story.short}
                </button>
              );
            })}
          </div>
        </div>

        {/* Apple-style Rounded-28px Interactive Stage */}
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ type: 'spring', damping: 28, stiffness: 120 }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center rounded-[28px] bg-[#F5F2FA] dark:bg-[#140D20] border border-[rgba(91,25,201,0.08)] dark:border-white/10 p-4 sm:p-8 lg:p-10"
        >
          {/* Left: Interactive Visual Frame */}
          <div className="lg:col-span-6 min-w-0 rounded-[22px] bg-[#090511] text-[#FAF8FF] p-5 sm:p-8 min-h-[300px] sm:min-h-[370px] flex flex-col justify-between border border-white/10 shadow-elevated overflow-hidden">
            <div className="space-y-3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`badge-${current.id}`}
                  initial={shouldReduce ? false : { opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduce ? undefined : { opacity: 0, y: 6 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-center justify-between gap-3"
                >
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#D7FF00]">
                    {current.badge}
                  </span>
                  <span className="text-xs text-[#C8BEDE]">
                    {activeIdx + 1} / {STORIES.length}
                  </span>
                </motion.div>
              </AnimatePresence>
              <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  animate={{ width: `${((activeIdx + 1) / STORIES.length) * 100}%` }}
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  className="h-full bg-gradient-to-r from-[#8B2CF5] to-[#D7FF00]"
                />
              </div>
            </div>

            <div className="my-5 sm:my-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={shouldReduce ? false : { opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={shouldReduce ? undefined : { opacity: 0, scale: 0.96, y: -10 }}
                  transition={{ type: 'spring', damping: 28, stiffness: 240 }}
                >
                  {activeIdx === 0 && (
                    <div className="space-y-4">
                      <SkillGapVisualizationSVG current={72} target={90} label="React Architecture" darkSurface delay={0.04} />
                      <SkillGapVisualizationSVG current={54} target={80} label="System Design" darkSurface delay={0.14} />
                      <SkillGapVisualizationSVG current={81} target={90} label="TypeScript Systems" darkSurface delay={0.24} />
                    </div>
                  )}
                  {activeIdx === 1 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <motion.div
                        initial={shouldReduce ? false : { opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ type: 'spring', damping: 24, stiffness: 220 }}
                        className="rounded-[14px] bg-white/5 border border-white/10 p-4"
                      >
                        <div className="font-mono text-[10px] text-[#C98AFF]">CURRENT</div>
                        <div className="font-display font-bold text-sm mt-1">Frontend Engineer</div>
                        <div className="text-xs text-[#8E82AA] mt-2">72% Match</div>
                      </motion.div>
                      <motion.div
                        initial={shouldReduce ? false : { opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ type: 'spring', damping: 24, stiffness: 220, delay: 0.08 }}
                        className="rounded-[14px] bg-[#8B2CF5]/20 border border-[#D7FF00]/40 p-4"
                      >
                        <div className="font-mono text-[10px] text-[#D7FF00]">TARGET ROLE</div>
                        <div className="font-display font-bold text-sm mt-1">Senior Systems Dev</div>
                        <div className="text-xs text-[#E8D5FF] mt-2">3 Gaps Mapped</div>
                      </motion.div>
                    </div>
                  )}
                  {activeIdx === 2 && (
                    <motion.div
                      initial={shouldReduce ? false : { opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ type: 'spring', damping: 24, stiffness: 200 }}
                    >
                      <OutcomeIntelligenceLoopSVG className="max-h-[220px]" />
                    </motion.div>
                  )}
                  {activeIdx === 3 && (
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                      <motion.img
                        src="/assets/mascots/student-stand-thumb.png"
                        alt="Prabodha learner with verified evidence"
                        animate={shouldReduce ? undefined : { y: [-3, 3, -3] }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                        className="w-24 h-24 sm:w-28 sm:h-28 object-contain shrink-0"
                      />
                      <div className="space-y-2 w-full flex-1">
                        <motion.div
                          initial={shouldReduce ? false : { opacity: 0, x: 12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ type: 'spring', damping: 24, stiffness: 220 }}
                          className="rounded-[12px] bg-white/10 px-3.5 py-2.5 text-xs flex justify-between"
                        >
                          <span>Design System Tokens</span>
                          <span className="text-[#D7FF00] font-mono">Verified</span>
                        </motion.div>
                        <motion.div
                          initial={shouldReduce ? false : { opacity: 0, x: 12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ type: 'spring', damping: 24, stiffness: 220, delay: 0.1 }}
                          className="rounded-[12px] bg-white/10 px-3.5 py-2.5 text-xs flex justify-between"
                        >
                          <span>Perf Audit Case Study</span>
                          <span className="text-[#C98AFF] font-mono">Public</span>
                        </motion.div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <AnimatePresence mode="wait">
              <motion.button
                key={`cta-${current.id}`}
                type="button"
                initial={shouldReduce ? false : { opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldReduce ? undefined : { opacity: 0, x: 10 }}
                transition={{ duration: 0.18 }}
                whileHover={shouldReduce ? undefined : { x: 3 }}
                onClick={() => onLaunchWorkspace(current.screen)}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#D7FF00] hover:underline w-fit"
              >
                <span>{current.cta}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
            </AnimatePresence>
          </div>

          {/* Mobile Active Story Summary (clean, concise, zero clutter) */}
          <div className="lg:hidden px-1 pt-1">
            <h3 className="font-display font-semibold text-lg text-[var(--text-primary)]">
              {current.title}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
              {current.desc}
            </p>
          </div>

          {/* Desktop: 4 Selectable Story Rows */}
          <motion.div
            variants={listVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="hidden lg:block lg:col-span-6 min-w-0 space-y-3"
          >
            {STORIES.map((story, idx) => {
              const Icon = story.icon;
              const isActive = idx === activeIdx;
              return (
                <motion.button
                  key={story.id}
                  variants={itemVariants}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  whileHover={shouldReduce ? undefined : { x: 3 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                  className="relative w-full text-left rounded-[18px] p-5 transition-colors border border-transparent"
                >
                  {isActive && (
                    <motion.span
                      layoutId="preparation-active-card"
                      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                      className="absolute inset-0 rounded-[18px] bg-white dark:bg-[#1B122B] border border-[#8B2CF5]/30 shadow-card"
                    />
                  )}
                  <div className="relative z-10 flex items-start gap-3.5">
                    <motion.div
                      animate={
                        shouldReduce
                          ? undefined
                          : { scale: isActive ? [1, 1.1, 1] : 1 }
                      }
                      transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                      className={`w-9 h-9 rounded-[11px] flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? 'bg-[#8B2CF5] text-white'
                          : 'bg-[#E8D5FF]/70 dark:bg-[#8B2CF5]/20 text-[#5B19C9] dark:text-[#C98AFF]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </motion.div>
                    <div className="min-w-0">
                      <h3 className="font-display font-semibold text-lg text-[var(--text-primary)]">
                        {story.title}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
                        {story.desc}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
