import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion';
import { AppScreen } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { SectionGuides } from './SectionGuides';

const MANUAL_STEPS = [
  { text: 'Pick a random course playlist', active: false },
  { text: 'Watch hours without diagnostics', active: false },
  { text: 'Ask generic AI with zero context', active: false },
  { text: 'Forget what you studied last week', active: false },
  { text: 'List unverified skills on a resume', active: true },
];

const PRABODHA_STEPS = [
  { text: 'One daily priority from your roadmap', active: true },
  { text: 'Gap-targeted 15-minute learning', active: true },
  { text: 'Context-aware AI Mentor guidance', active: true },
  { text: 'Diagnostics update your Growth Graph', active: true },
  { text: 'Ship proof to your Evidence Portfolio', active: true },
];

const CountUpMetric: React.FC<{ target: number; shouldReduce: boolean }> = ({
  target,
  shouldReduce,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const count = useMotionValue(shouldReduce ? target : 0);
  const rounded = useTransform(count, (v) => Math.round(v));
  const [display, setDisplay] = useState(shouldReduce ? target : 0);

  useEffect(() => {
    if (shouldReduce) {
      setDisplay(target);
      return;
    }
    const unsub = rounded.on('change', (v) => setDisplay(v));
    if (inView) {
      const controls = animate(count, target, {
        duration: 1.15,
        ease: [0.22, 1, 0.36, 1],
      });
      return () => {
        controls.stop();
        unsub();
      };
    }
    return () => unsub();
  }, [inView, target, shouldReduce, count, rounded]);

  return <span ref={ref}>{display}</span>;
};

export const ResponseComparison: React.FC<{ onLaunchWorkspace: (screen?: AppScreen) => void }> = ({
  onLaunchWorkspace,
}) => {
  const [mobileTab, setMobileTab] = useState<'manual' | 'prabodha'>('prabodha');
  const { reducedMotion: themeReducedMotion } = useTheme();
  const framerReduced = useReducedMotion();
  const shouldReduce = themeReducedMotion || Boolean(framerReduced);

  const pillListVariants = (stagger: number) => ({
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduce ? 0 : stagger,
        delayChildren: shouldReduce ? 0 : 0.12,
      },
    },
  });

  const pillItemVariants = {
    hidden: shouldReduce ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: 'spring', damping: 28, stiffness: 180 },
    },
  };

  const manualPanel = (
    <div className="flex flex-col justify-between bg-[#EDE9FE] dark:bg-[#140D20] min-h-[460px] sm:min-h-[540px] pt-10 pb-10 pl-6 sm:pl-12 pr-0 overflow-hidden h-full">
      <div className="pr-6 max-w-md">
        <h3 className="font-display font-medium text-2xl sm:text-[30px] tracking-tight text-[#090511] dark:text-white">
          Scattered Learning
        </h3>
        <p className="text-sm sm:text-base text-[#3D3550] dark:text-[#C8BEDE] mt-3 leading-snug">
          The traditional approach to upskilling, often requiring hours of setup with no proof of readiness.
        </p>
      </div>

      <div className="relative flex items-end min-h-[300px] mt-8">
        {/* Giant Metric Counter bottom-left */}
        <div className="flex items-end gap-2 pb-1">
          <strong className="font-display font-normal tracking-[-0.07em] text-[68px] sm:text-[96px] leading-[0.75] text-[#090511] dark:text-white">
            <CountUpMetric target={45} shouldReduce={shouldReduce} />
          </strong>
          <div className="flex flex-col items-start gap-1">
            <span className="px-2.5 py-1 rounded-[10px] bg-white text-[#8B2CF5] font-mono text-base font-bold leading-none">
              +
            </span>
            <span className="text-sm font-medium text-[#090511] dark:text-[#C8BEDE]">Hrs / mo</span>
          </div>
        </div>

        {/* Right-aligned Flush Pill Steps */}
        <motion.ul
          variants={pillListVariants(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="ml-auto w-[62%] sm:w-[64%] space-y-2"
        >
          {MANUAL_STEPS.map((s) => (
            <motion.li
              key={s.text}
              variants={pillItemVariants}
              className={`flex items-center gap-2.5 min-h-[44px] px-3.5 rounded-l-[14px] bg-white dark:bg-[#1B122B] text-xs sm:text-sm text-[#090511] dark:text-[#FAF8FF] ${
                s.active ? 'border border-r-0 border-red-400/70' : ''
              }`}
            >
              <span
                className={`w-4 h-4 rounded-full border-2 shrink-0 ${
                  s.active ? 'border-red-500' : 'border-[#D4C5F9] dark:border-white/20'
                }`}
              />
              <span className="truncate">{s.text}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </div>
  );

  const prabodhaPanel = (
    <div
      onClick={() => onLaunchWorkspace('overview')}
      className="flex flex-col justify-between bg-[#DFCCFF] dark:bg-[#22123B] min-h-[460px] sm:min-h-[540px] pt-10 pb-10 pl-6 sm:pl-12 pr-0 overflow-hidden cursor-pointer h-full group"
    >
      <div className="pr-6 max-w-md">
        <h3 className="font-display font-medium text-2xl sm:text-[30px] tracking-tight text-[#090511] dark:text-white">
          Prabodha AI
        </h3>
        <p className="text-sm sm:text-base text-[#1E0E38] dark:text-[#E8D5FF] mt-3 leading-snug">
          One connected growth system where every lesson, practice drill, and project updates your readiness.
        </p>
      </div>

      <div className="relative flex items-end min-h-[300px] mt-8">
        {/* Giant Metric Counter bottom-left */}
        <div className="flex items-end gap-2 pb-1">
          <strong className="font-display font-normal tracking-[-0.07em] text-[76px] sm:text-[104px] leading-[0.75] text-[#5B19C9] dark:text-[#D7FF00]">
            <CountUpMetric target={15} shouldReduce={shouldReduce} />
          </strong>
          <div className="flex flex-col items-start pb-1">
            <span className="text-sm sm:text-base font-semibold text-[#090511] dark:text-white">Mins</span>
            <span className="text-xs text-[#3D3550] dark:text-[#C8BEDE]">Focused daily</span>
          </div>
        </div>

        {/* Right-aligned Flush Pill Steps */}
        <motion.ul
          variants={pillListVariants(0.055)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="ml-auto w-[62%] sm:w-[64%] space-y-2"
        >
          {PRABODHA_STEPS.map((s) => (
            <motion.li
              key={s.text}
              variants={pillItemVariants}
              whileHover={shouldReduce ? undefined : { x: -4 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className="flex items-center gap-2.5 min-h-[44px] px-3.5 rounded-l-[14px] bg-white dark:bg-[#140D20] text-xs sm:text-sm text-[#090511] dark:text-[#FAF8FF] border border-r-0 border-[#8B2CF5]/40 shadow-sm"
            >
              <span className="w-4 h-4 rounded-full border-2 border-[#8B2CF5] bg-[#D7FF00] shrink-0" />
              <span className="truncate font-medium">{s.text}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </div>
  );

  return (
    <section className="section-guided section-guided--light relative bg-[var(--bg-base)] text-[var(--text-primary)] overflow-hidden">
      <SectionGuides />

      <div className="mx-[var(--section-guide-inset)]">
        {/* Centered Heading */}
        <div className="text-center px-6 pt-16 pb-10 sm:pb-14">
          <h2 className="font-display font-medium tracking-[-0.045em] text-[2.25rem] sm:text-[3.25rem] lg:text-[4rem] leading-[1.05] text-[var(--text-primary)] flex flex-col items-center">
            <motion.span
              initial={shouldReduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ type: 'spring', damping: 28, stiffness: 130 }}
            >
              Go from guesswork to
            </motion.span>
            <motion.span
              initial={shouldReduce ? false : { opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ type: 'spring', damping: 28, stiffness: 130, delay: shouldReduce ? 0 : 0.12 }}
              className="inline-flex items-center gap-2.5 text-[#8B2CF5] mt-2"
            >
              <span>15 mins a day.</span>
            </motion.span>
          </h2>
          <motion.p
            initial={shouldReduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ type: 'spring', damping: 28, stiffness: 130, delay: shouldReduce ? 0 : 0.18 }}
            className="mt-4 text-sm sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto"
          >
            Stop scattering your focus across disconnected videos, notes, and generic chat threads.
          </motion.p>
        </div>

        {/* Mobile Tab Switcher */}
        <div className="flex justify-center pb-5 md:hidden px-4">
          <div className="grid grid-cols-2 gap-1 p-1.5 rounded-[10px] bg-[#F4F4F4] dark:bg-[#140D20] border border-[#E3E3E3] dark:border-white/10 w-full max-w-[260px]">
            <button
              type="button"
              onClick={() => setMobileTab('manual')}
              className={`h-10 rounded-[8px] text-sm font-medium transition-colors ${
                mobileTab === 'manual'
                  ? 'bg-white dark:bg-[#8B2CF5] text-[var(--text-primary)] dark:text-white shadow-sm'
                  : 'text-[var(--text-muted)]'
              }`}
            >
              Without
            </button>
            <button
              type="button"
              onClick={() => setMobileTab('prabodha')}
              className={`h-10 rounded-[8px] text-sm font-medium transition-colors ${
                mobileTab === 'prabodha'
                  ? 'bg-white dark:bg-[#8B2CF5] text-[var(--text-primary)] dark:text-white shadow-sm'
                  : 'text-[var(--text-muted)]'
              }`}
            >
              Prabodha
            </button>
          </div>
        </div>

        {/* Mobile Animated Tab Content */}
        <div className="md:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={mobileTab}
              initial={shouldReduce ? false : { opacity: 0, x: mobileTab === 'prabodha' ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={shouldReduce ? undefined : { opacity: 0, x: mobileTab === 'prabodha' ? -20 : 20 }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
            >
              {mobileTab === 'manual' ? manualPanel : prabodhaPanel}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Desktop 2-Column Split Comparison */}
        <div className="hidden md:grid grid-cols-2 gap-1">
          <motion.div
            initial={shouldReduce ? false : { opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', damping: 28, stiffness: 130 }}
          >
            {manualPanel}
          </motion.div>

          <motion.div
            initial={shouldReduce ? false : { opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', damping: 28, stiffness: 130, delay: shouldReduce ? 0 : 0.08 }}
          >
            {prabodhaPanel}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
