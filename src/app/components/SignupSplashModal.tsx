import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Bell,
  BookOpen,
  Bot,
  Briefcase,
  CheckCircle2,
  Compass,
  FileText,
  Flame,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  Map,
  MessageSquare,
  Rocket,
  Search,
  Settings,
  Sparkles,
  Trophy,
  User,
  Users,
  X,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Button } from '../../components/ui/Button';
import { StreamSelectorGrid } from './StreamSelectorGrid';

type TourStep = {
  id: string;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  icon: React.ElementType;
  image?: string;
};

const TOUR_STEPS: TourStep[] = [
  {
    id: 'overview',
    badge: 'Orientation · Dashboard',
    title: 'Start at Overview — your daily command center.',
    description:
      'Overview shows today’s priority, XP/streak, weekly focus, daily quests, quick actions and stream-aware recommendations. It is the fastest way to decide what to do next.',
    highlights: ['Daily priority briefing', 'XP, streaks and quests', 'Quick links into every module'],
    icon: LayoutDashboard,
    image: '/assets/auth/login-guidance.png',
  },
  {
    id: 'profile',
    badge: 'Identity · Profile',
    title: 'Profile is your personal intelligence dossier.',
    description:
      'Keep identity, education, experience, interests, verified links, goals, certifications and documents here. Choose your academic stream and target career direction from the Career & Stream tab.',
    highlights: ['CS, CA, Engineering or Medical stream', 'Career & exam track switcher', 'Goals, experience, certs and uploads'],
    icon: User,
  },
  {
    id: 'career',
    badge: 'Discovery · Career Studio',
    title: 'Career Studio turns direction into options.',
    description:
      'Explore roles, compare pathways, inspect salary/market signals, check qualification requirements and generate personalized career reports before you commit roadmap time.',
    highlights: ['Role and industry exploration', 'Path comparison and progression', 'Personalized career reports'],
    icon: Briefcase,
    image: '/assets/auth/login-achievement.png',
  },
  {
    id: 'skills',
    badge: 'Measure · Skills & Assessments',
    title: 'Assessments measure what you can actually do.',
    description:
      'Use diagnostics, coding challenges, logical reasoning, domain tests and interview-style checks to update skill levels, confidence and gap analysis.',
    highlights: ['Skill matrix and proficiency', 'Stream-aware domain tests', 'Assessment history and analytics'],
    icon: GraduationCap,
  },
  {
    id: 'roadmap',
    badge: 'Grow · Roadmap',
    title: 'Roadmap turns gaps into a plan you can follow.',
    description:
      'Your personalized roadmap sequences learning objectives, practical exercises, milestones, deadlines, revision cycles and resource recommendations around your target role.',
    highlights: ['Milestones and checkpoints', 'Daily/weekly study schedule', 'Revision planner and progress tracking'],
    icon: Map,
  },
  {
    id: 'learn',
    badge: 'Learn · Knowledge & Mentor',
    title: 'Learn combines content, practice and AI help.',
    description:
      'Read articles, complete lessons, review flashcards, solve practice challenges and ask the AI mentor for explanations, summaries, coding help and revision support.',
    highlights: ['Articles, lessons and flashcards', 'Practice arena challenges', 'Mentor chat with saved threads'],
    icon: BookOpen,
    image: '/assets/auth/login-learning.png',
  },
  {
    id: 'projects',
    badge: 'Build · Projects & Portfolio',
    title: 'Projects create proof, not just activity.',
    description:
      'Pick beginner-to-advanced project paths, break work into tasks, connect GitHub, generate README/docs and publish verified evidence to your portfolio.',
    highlights: ['Project recommendations and plans', 'GitHub/repo health utilities', 'Evidence portfolio showcase'],
    icon: FolderKanban,
  },
  {
    id: 'resume',
    badge: 'Prove · Resume & Interview',
    title: 'Resume and interview prep convert proof into offers.',
    description:
      'Build ATS-friendly resumes, optimize for job descriptions, generate cover letters and run mock technical/HR/behavioral interviews with feedback history.',
    highlights: ['ATS analysis and keyword gaps', 'Role-specific resume versions', 'Mock interview reports'],
    icon: FileText,
  },
  {
    id: 'jobs',
    badge: 'Connect · Jobs',
    title: 'Jobs matches opportunities to your evidence.',
    description:
      'Discover internships and roles, inspect eligibility and compensation, compare resume-to-job fit, save opportunities and track applications through stages.',
    highlights: ['Job discovery and matching', 'Eligibility and salary insights', 'Application tracker and alerts'],
    icon: Search,
  },
  {
    id: 'agent',
    badge: 'Orchestrate · Agent, Analytics & Community',
    title: 'Agent, analytics and community keep momentum visible.',
    description:
      'Use the AI agent for multi-step planning, review growth analytics and reports, and preview community/study-group collaboration features.',
    highlights: ['Agent task planner and approvals', 'Weekly/monthly growth reports', 'Community preview for peer learning'],
    icon: Bot,
  },
  {
    id: 'settings',
    badge: 'Control · Settings, Notifications & Billing',
    title: 'Settings controls the platform, not your profile.',
    description:
      'Manage account security, privacy, appearance, learning defaults, notifications, integrations, exports, billing and local data from Settings. Personal details stay in Profile.',
    highlights: ['Security & privacy controls', 'Notification and integration prefs', 'Plans, exports and data controls'],
    icon: Settings,
  },
  {
    id: 'start',
    badge: 'Action · Your First 15 Minutes',
    title: 'Do these five things first.',
    description:
      'Complete your profile, pick your stream and target role, run one assessment, open your roadmap, and log a 15-minute focus block. Prabodha will keep the loop moving from there.',
    highlights: ['Profile → Career & Stream', 'Assessment → Roadmap → Learn', 'Focus timer → XP → next priority'],
    icon: Rocket,
  },
];

const TOTAL_STEPS = 1 + TOUR_STEPS.length;

export const SignupSplashModal: React.FC = () => {
  const { showSignupSplash, dismissSignupSplash, startGuidedTour, profile } = useWorkspace();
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
  const isStreamStep = stepIdx === 0;
  const tourStep = TOUR_STEPS[stepIdx - 1];
  const IconComp = tourStep?.icon ?? Compass;
  const isLast = stepIdx === TOTAL_STEPS - 1;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-tour-title"
        className="fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-4 bg-[#090511]/85 backdrop-blur-md overflow-y-auto"
      >
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-[24px] border border-[#8B2CF5]/35 bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-floating"
        >
          <div className="px-4 py-3 sm:px-6 sm:py-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#8B2CF5]">
              <Sparkles className="w-4 h-4" />
              <span className="text-[11px] sm:text-xs">Welcome to Prabodha AI, {firstName}! Product Tour</span>
            </div>
            <button
              type="button"
              onClick={dismissSignupSplash}
              aria-label="Skip product tour"
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] px-2.5 py-1 rounded-full hover:bg-[var(--bg-subtle)] transition-colors"
            >
              <span>Skip</span>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {isStreamStep ? (
            <div className="p-4 sm:p-6 lg:p-8 space-y-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E8D5FF]/60 dark:bg-[#8B2CF5]/20 text-[#5B19C9] dark:text-[#E8D5FF] font-mono text-[11px] font-semibold">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Step 1 of {TOTAL_STEPS} · Your Academic Stream</span>
                </div>
                <h2 id="product-tour-title" className="font-display font-bold text-xl sm:text-2xl tracking-tight text-[var(--text-primary)]">
                  Personalize Prabodha AI for your discipline
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  Select CS, CA, Engineering or Medical. You can switch anytime in Profile without losing progress.
                </p>
              </div>
              <StreamSelectorGrid compact confirmOnSwitch={false} />
            </div>
          ) : tourStep ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-4 sm:gap-6 p-4 sm:p-6 lg:p-8">
              <div className="lg:col-span-5 rounded-[18px] bg-[#090511] border border-[#8B2CF5]/25 p-4 sm:p-5 flex items-center justify-center min-h-[180px] sm:min-h-[200px] lg:min-h-[220px] relative overflow-hidden">
                <div aria-hidden="true" className="pointer-events-none absolute inset-4 rounded-full bg-[#8B2CF5]/25 blur-2xl" />
                {tourStep.image ? (
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={tourStep.id}
                      src={tourStep.image}
                      alt=""
                      initial={shouldReduce ? false : { opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={shouldReduce ? undefined : { opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.25 }}
                      className="relative z-10 w-40 h-32 sm:w-52 sm:h-44 object-contain drop-shadow-[0_18px_36px_rgba(139,44,245,0.45)]"
                    />
                  </AnimatePresence>
                ) : (
                  <motion.div
                    key={tourStep.id}
                    initial={shouldReduce ? false : { opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 240, damping: 20 }}
                    className="relative z-10 w-20 h-20 rounded-[18px] sm:w-24 sm:h-24 sm:rounded-[22px] bg-[#8B2CF5]/20 border border-[#8B2CF5]/40 grid place-items-center text-[#C98AFF]"
                  >
                    <IconComp className="w-9 h-9 sm:w-11 sm:h-11" />
                  </motion.div>
                )}
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E8D5FF]/60 dark:bg-[#8B2CF5]/20 text-[#5B19C9] dark:text-[#E8D5FF] font-mono text-[11px] font-semibold">
                  <IconComp className="w-3.5 h-3.5" />
                  <span>Step {stepIdx + 1} of {TOTAL_STEPS} · {tourStep.badge}</span>
                </div>
                <h2 id="product-tour-title" className="font-display font-bold text-xl sm:text-2xl tracking-tight text-[var(--text-primary)]">
                  {tourStep.title}
                </h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{tourStep.description}</p>
                <ul className="space-y-2 pt-1">
                  {tourStep.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs font-medium text-[var(--text-primary)]">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}

          <div className="px-4 py-3 sm:px-6 sm:py-4 border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]/50 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {Array.from({ length: TOTAL_STEPS }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Go to step ${idx + 1}`}
                  onClick={() => setStepIdx(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === stepIdx ? 'w-7 bg-[#8B2CF5]' : 'w-2 bg-[var(--border-strong)]'
                  }`}
                />
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2 ml-auto">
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
                  onClick={() => {
                    dismissSignupSplash();
                    startGuidedTour();
                  }}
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
