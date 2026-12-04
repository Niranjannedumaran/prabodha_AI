import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Compass, Flame, Sparkles, Trophy, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Button } from '../../components/ui/Button';
import { StreamSelectorGrid } from './StreamSelectorGrid';

const SPLASH_STEPS = [
  {
    id: 'step-1',
    badge: 'Step 1 of 3 · Your Growth Graph',
    title: 'Map real skills, not guesswork.',
    description:
      'Prabodha AI connects what you study, practice, and build into one live capability graph calibrated to your target career.',
    image: '/assets/auth/login-guidance.png',
    alt: 'Prabodha AI guiding skill mapping and milestone progress',
    highlights: ['Skill Matrix & Gap Tracking', '6-Minute Verified Diagnostics', 'Phase-by-Phase Career Roadmap'],
    icon: Compass,
  },
  {
    id: 'step-2',
    badge: 'Step 2 of 3 · Learn & Gamified Quests',
    title: '15 minutes a day compounds fast.',
    description:
      'Read curated articles, finish interactive lessons, solve Practice Arena challenges, and climb Local & Global scoreboards with daily XP chests.',
    image: '/assets/auth/login-learning.png',
    alt: 'Student and Prabodha AI companion studying together',
    highlights: ['Knowledge Hub + Ask AI Mentor', '+75 XP Daily Learning Chest', 'Local Cohort & Global Scoreboard'],
    icon: Flame,
  },
  {
    id: 'step-3',
    badge: 'Step 3 of 3 · Career Studio',
    title: 'Turn verified proof into career outcomes.',
    description:
      'Every completed project feeds directly into your Evidence Portfolio, ATS-friendly Resume Builder, Job Matches, and AI Interview Prep.',
    image: '/assets/auth/login-achievement.png',
    alt: 'Learner and Prabodha AI companion celebrating career milestones',
    highlights: ['Zero-Fabrication ATS Resume', 'Jobs & Applications Tracker', '24/7 AI Mentor Copilot'],
    icon: Trophy,
  },
];

export const SignupSplashModal: React.FC = () => {
  const { showSignupSplash, dismissSignupSplash, profile } = useWorkspace();
  const { reducedMotion: themeReduced } = useTheme();
  const shouldReduce = themeReduced || Boolean(useReducedMotion());
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    if (showSignupSplash) setStepIdx(0);
  }, [showSignupSplash]);

  useEffect(() => {
    if (!showSignupSplash) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismissSignupSplash();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showSignupSplash, dismissSignupSplash]);

  if (!showSignupSplash) return null;

  const firstName = profile.name.split(' ')[0] || 'there';
  const current = SPLASH_STEPS[stepIdx];
  const IconComp = current.icon;
  const isLast = stepIdx === SPLASH_STEPS.length - 1;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="signup-splash-title"
        className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-[#090511]/85 backdrop-blur-md overflow-y-auto"
      >
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="relative w-full max-w-3xl rounded-[24px] border border-[#8B2CF5]/35 bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-floating overflow-hidden my-auto"
        >
          {/* Top Welcome Header */}
          <div className="px-6 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#8B2CF5]">
              <Sparkles className="w-4 h-4" />
              <span>Welcome to Prabodha AI, {firstName}! Quick Intro</span>
            </div>
            <button
              type="button"
              onClick={dismissSignupSplash}
              aria-label="Skip intro"
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] px-2.5 py-1 rounded-full hover:bg-[var(--bg-subtle)] transition-colors"
            >
              <span>Skip</span>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Slide Body */}
          {stepIdx === 0 ? (
            <div className="p-6 sm:p-8 space-y-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E8D5FF]/60 dark:bg-[#8B2CF5]/20 text-[#5B19C9] dark:text-[#E8D5FF] font-mono text-[11px] font-semibold">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Step 1 of 3 · Choose Your Academic Stream</span>
                </div>
                <h2
                  id="signup-splash-title"
                  className="font-display font-bold text-2xl tracking-tight text-[var(--text-primary)]"
                >
                  Personalize Prabodha AI for your discipline
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  Select your stream below. You can switch anytime in Profile or Settings without losing progress.
                </p>
              </div>
              <StreamSelectorGrid compact />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-6 p-6 sm:p-8">
              <div className="md:col-span-5 rounded-[18px] bg-[#090511] border border-[#8B2CF5]/25 p-5 flex items-center justify-center min-h-[220px] relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-full bg-[#8B2CF5]/25 blur-2xl"
                />
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.id}
                    src={current.image}
                    alt={current.alt}
                    initial={shouldReduce ? false : { opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={shouldReduce ? undefined : { opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.25 }}
                    className="relative z-10 w-52 h-44 object-contain drop-shadow-[0_18px_36px_rgba(139,44,245,0.45)]"
                  />
                </AnimatePresence>
              </div>

              <div className="md:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E8D5FF]/60 dark:bg-[#8B2CF5]/20 text-[#5B19C9] dark:text-[#E8D5FF] font-mono text-[11px] font-semibold">
                  <IconComp className="w-3.5 h-3.5" />
                  <span>{current.badge}</span>
                </div>

                <h2
                  id="signup-splash-title"
                  className="font-display font-bold text-2xl tracking-tight text-[var(--text-primary)]"
                >
                  {current.title}
                </h2>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {current.description}
                </p>

                <ul className="space-y-2 pt-1">
                  {current.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs font-medium text-[var(--text-primary)]">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Footer Navigation */}
          <div className="px-6 py-4 border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]/50 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {SPLASH_STEPS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Intro step ${idx + 1}`}
                  onClick={() => setStepIdx(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === stepIdx ? 'w-7 bg-[#8B2CF5]' : 'w-2 bg-[var(--border-strong)]'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              {stepIdx > 0 && (
                <Button size="sm" variant="outline" onClick={() => setStepIdx((i) => i - 1)}>
                  Back
                </Button>
              )}
              {isLast ? (
                <Button
                  size="sm"
                  variant="primary"
                  rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                  onClick={dismissSignupSplash}
                >
                  Enter My Workspace
                </Button>
              ) : (
                <Button
                  size="sm"
                  variant="primary"
                  rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                  onClick={() => setStepIdx((i) => i + 1)}
                >
                  Next
                </Button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
