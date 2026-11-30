import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  GraduationCap,
  BookOpen,
  Briefcase,
  Compass,
  Code2,
  Sparkles,
  Award,
} from 'lucide-react';
import { AppScreen } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';

const AUDIENCES = [
  { label: 'Exam Aspirants', icon: BookOpen },
  { label: 'College Students', icon: GraduationCap },
  { label: 'Fresh Graduates', icon: Award },
  { label: 'Working Professionals', icon: Briefcase },
  { label: 'Career Switchers', icon: Compass },
  { label: 'Practicing Builders', icon: Code2 },
  { label: 'Lifelong Learners', icon: Sparkles },
];

export const AudienceMarquee: React.FC<{ onLaunchWorkspace: (screen?: AppScreen) => void }> = ({
  onLaunchWorkspace,
}) => {
  const { reducedMotion: themeReducedMotion } = useTheme();
  const framerReduced = useReducedMotion();
  const shouldReduce = themeReducedMotion || Boolean(framerReduced);

  return (
    <motion.section
      id="audiences"
      initial={shouldReduce ? false : { opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ type: 'spring', damping: 28, stiffness: 170 }}
      className="relative flex items-stretch min-h-[68px] sm:min-h-[96px] border-b border-[rgba(91,25,201,0.14)] dark:border-white/10 bg-[var(--bg-base)] overflow-hidden"
    >
      {/* Left Pinned Label */}
      <motion.div
        initial={shouldReduce ? false : { opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ type: 'spring', damping: 28, stiffness: 190, delay: shouldReduce ? 0 : 0.08 }}
        className="relative z-10 flex items-center px-5 sm:px-10 bg-[var(--bg-base)] border-r border-[rgba(91,25,201,0.12)] dark:border-white/10 shrink-0"
      >
        <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)] whitespace-nowrap">
          Built for:
        </h2>
      </motion.div>

      {/* Continuous Marquee Track */}
      <div className="flex-1 overflow-hidden flex items-center group">
        <div className="use-cases-marquee-track items-center group-hover:[animation-play-state:paused]">
          {[...AUDIENCES, ...AUDIENCES].map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={`${item.label}-${idx}`}
                type="button"
                whileHover={shouldReduce ? undefined : { y: -2, scale: 1.04 }}
                whileTap={shouldReduce ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                onClick={() => onLaunchWorkspace('overview')}
                className="inline-flex items-center gap-2.5 px-6 sm:px-9 py-3 text-sm sm:text-base font-medium text-[var(--text-primary)] hover:text-[#8B2CF5] transition-colors whitespace-nowrap"
              >
                <span className="w-7 h-7 rounded-[8px] bg-[#F3EEFF] dark:bg-[#8B2CF5]/20 text-[#8B2CF5] dark:text-[#C98AFF] flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </span>
                <span>{item.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
};
