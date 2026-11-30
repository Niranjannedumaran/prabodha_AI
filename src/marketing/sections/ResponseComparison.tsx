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
import { Check, Circle } from 'lucide-react';
import { AppScreen } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { ScrollWordReveal } from '../../components/motion/ScrollWordReveal';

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
        delayChildren: shouldReduce ? 0 : 0.1,
      },
    },
  });

  const pillItemVariants = {
    hidden: shouldReduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', damping: 28, stiffness: 180 },
    },
  };

  const manualPanel = (
    <div className="flex flex-col justify-between rounded-[28px] bg-[#F4F2F8] dark:bg-[#140D20] border border-[rgba(91,25,201,0.08)] dark:border-white/10 p-6 sm:p-9 h-full">
      <div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              Traditional
            </span>
            <h3 className="font-display font-semibold text-2xl sm:text-[28px] tracking-tight text-[#090511] dark:text-white mt-1">
              Scattered Learning
            </h3>
          </div>
          <div className="text-right shrink-0">
            <div className="font-display font-semibold tracking-[-0.04em] text-4xl sm:text-5xl leading-none text-[#090511] dark:text-white">
              <CountUpMetric target={45} shouldReduce={shouldReduce} />+
            </div>
            <div className="text-xs font-medium text-[var(--text-muted)] mt-1">Hrs / month</div>
          </div>
        </div>
        <p className="text-sm sm:text-base text-[#3D3550] dark:text-[#C8BEDE] mt-3 leading-relaxed">
          Hours spent hunting tutorials and chatting with zero proof of readiness.
        </p>
      </div>

      <motion.ul
        variants={pillListVariants(0.07)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mt-6 space-y-2.5"
      >
        {MANUAL_STEPS.map((s) => (
          <motion.li
            key={s.text}
            variants={pillItemVariants}
            className={`flex items-center gap-3 px-4 py-3 rounded-[16px] bg-white dark:bg-[#1B122B] text-sm text-[#090511] dark:text-[#FAF8FF] border ${
              s.active ? 'border-red-400/50' : 'border-black/5 dark:border-white/10'
            }`}
          >
            <Circle
              className={`w-4 h-4 shrink-0 ${
                s.active ? 'text-red-500' : 'text-[#C8BEDE] dark:text-white/25'
              }`}
            />
            <span className="leading-snug">{s.text}</span>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );

  const prabodhaPanel = (
    <div
      onClick={() => onLaunchWorkspace('overview')}
      className="flex flex-col justify-between rounded-[28px] bg-gradient-to-br from-[#EFE4FF] via-[#E4D0FF] to-[#D8BCFF] dark:from-[#22123B] dark:via-[#1C0E33] dark:to-[#140D20] border border-[#8B2CF5]/25 p-6 sm:p-9 h-full cursor-pointer shadow-card hover:shadow-elevated transition-shadow"
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#5B19C9] dark:text-[#D7FF00] font-semibold">
              Guided System
            </span>
            <h3 className="font-display font-semibold text-2xl sm:text-[28px] tracking-tight text-[#090511] dark:text-white mt-1">
              Prabodha AI
            </h3>
          </div>
          <div className="text-right shrink-0">
            <div className="font-display font-semibold tracking-[-0.04em] text-4xl sm:text-5xl leading-none text-[#5B19C9] dark:text-[#D7FF00]">
              <CountUpMetric target={15} shouldReduce={shouldReduce} />
            </div>
            <div className="text-xs font-semibold text-[#1E0E38] dark:text-[#E8D5FF] mt-1">
              Mins / day
            </div>
          </div>
        </div>
        <p className="text-sm sm:text-base text-[#1E0E38] dark:text-[#E8D5FF] mt-3 leading-relaxed">
          One connected growth system where every lesson, drill, and project updates your readiness.
        </p>
      </div>

      <motion.ul
        variants={pillListVariants(0.055)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mt-6 space-y-2.5"
      >
        {PRABODHA_STEPS.map((s) => (
          <motion.li
            key={s.text}
            variants={pillItemVariants}
            whileHover={shouldReduce ? undefined : { x: 4 }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            className="flex items-center gap-3 px-4 py-3 rounded-[16px] bg-white/95 dark:bg-[#090511]/85 text-sm font-medium text-[#090511] dark:text-[#FAF8FF] border border-[#8B2CF5]/20 shadow-sm"
          >
            <span className="w-5 h-5 rounded-full bg-[#D7FF00] text-[#090511] flex items-center justify-center shrink-0">
              <Check className="w-3 h-3 stroke-[3]" />
            </span>
            <span className="leading-snug">{s.text}</span>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );

  return (
    <section className="relative bg-[var(--bg-base)] text-[var(--text-primary)] py-14 sm:py-20 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Centered Heading */}
        <div className="text-center pb-8 sm:pb-12">
          <h2 className="font-display font-semibold tracking-[-0.045em] text-[2.1rem] sm:text-[3.25rem] lg:text-[4rem] leading-[1.06] text-[var(--text-primary)] flex flex-col items-center">
            <ScrollWordReveal as="span" text="Go from guesswork to" />
            <ScrollWordReveal
              as="span"
              text="15 mins a day."
              delay={0.18}
              className="inline-flex items-center text-[#8B2CF5] mt-1.5"
            />
          </h2>
          <motion.p
            initial={shouldReduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ type: 'spring', damping: 28, stiffness: 130, delay: shouldReduce ? 0 : 0.16 }}
            className="mt-3 sm:mt-4 text-[15px] sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto"
          >
            Stop scattering your focus across disconnected videos, notes, and generic chat threads.
          </motion.p>
        </div>

        {/* Apple iOS Segmented Tab Switcher on Mobile */}
        <div className="flex justify-center pb-5 md:hidden">
          <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-[#EFEAF8] dark:bg-white/10 border border-[rgba(91,25,201,0.1)] dark:border-white/10 w-full max-w-[260px]">
            <button
              type="button"
              onClick={() => setMobileTab('manual')}
              className={`h-9 rounded-full text-xs font-semibold transition-colors ${
                mobileTab === 'manual'
                  ? 'bg-white dark:bg-[#8B2CF5] text-[#090511] dark:text-white shadow-sm'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              Without
            </button>
            <button
              type="button"
              onClick={() => setMobileTab('prabodha')}
              className={`h-9 rounded-full text-xs font-semibold transition-colors ${
                mobileTab === 'prabodha'
                  ? 'bg-white dark:bg-[#8B2CF5] text-[#090511] dark:text-white shadow-sm'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              Prabodha AI
            </button>
          </div>
        </div>

        {/* Mobile Animated Tab Content */}
        <div className="md:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={mobileTab}
              initial={shouldReduce ? false : { opacity: 0, x: mobileTab === 'prabodha' ? 18 : -18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={shouldReduce ? undefined : { opacity: 0, x: mobileTab === 'prabodha' ? -18 : 18 }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
            >
              {mobileTab === 'manual' ? manualPanel : prabodhaPanel}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Desktop 2-Column Apple Card Comparison */}
        <div className="hidden md:grid grid-cols-2 gap-5">
          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', damping: 28, stiffness: 130 }}
          >
            {manualPanel}
          </motion.div>

          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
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
