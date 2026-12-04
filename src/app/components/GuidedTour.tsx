import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { useWorkspace, type AppScreen } from '../../context/WorkspaceContext';
import { Button } from '../../components/ui/Button';

type TourStep = {
  id: string;
  title: string;
  body: string;
  target?: string;
  goTo?: AppScreen;
};

const STEPS: TourStep[] = [
  {
    id: 'welcome',
    title: 'Welcome to your workspace',
    body: 'This short tour points at the real controls. Use Next to move through the dashboard, or Skip anytime.',
  },
  {
    id: 'modules',
    target: 'sidebar-nav',
    title: 'Module navigation',
    body: 'Left sidebar on desktop, top tabs on mobile/tablet. Every module lives here: Overview, Growth, Career, Skills, Learn, Practice, Assessment, Mentor, Projects, Portfolio, Roadmap, Analytics and Settings.',
  },
  {
    id: 'overview',
    target: 'nav-overview',
    goTo: 'overview',
    title: 'Overview — daily command center',
    body: 'Start here for today’s priority, XP/streak, quests, focus logging and quick actions.',
  },
  {
    id: 'learn',
    target: 'nav-learn',
    goTo: 'learn',
    title: 'Learn — Knowledge Hub',
    body: 'Articles, courses, videos, flashcards and practice resources. Use Ask AI Mentor inside lessons when you need explanations.',
  },
  {
    id: 'skills',
    target: 'nav-skills',
    goTo: 'skills',
    title: 'Skills — capability matrix',
    body: 'Track proficiency, verification state and skill gaps. Assessments feed this matrix and your roadmap.',
  },
  {
    id: 'career',
    target: 'nav-career',
    goTo: 'career',
    title: 'Career Studio',
    body: 'Explore roles, compare pathways, build resumes, track jobs and prepare for interviews from one studio.',
  },
  {
    id: 'roadmap',
    target: 'nav-roadmap',
    goTo: 'roadmap',
    title: 'Roadmap — your plan',
    body: 'Milestones, study schedule, revision cycles and deadlines turn skill gaps into an executable path.',
  },
  {
    id: 'projects',
    target: 'nav-projects',
    goTo: 'projects',
    title: 'Projects & Portfolio',
    body: 'Build practical deliverables, connect GitHub, generate docs and publish evidence to your portfolio.',
  },
  {
    id: 'topbar',
    target: 'topbar-controls',
    title: 'Topbar utilities',
    body: 'Command/search (Ctrl K), notifications, help, theme toggle and your profile avatar live here on every screen.',
  },
  {
    id: 'profile',
    target: 'profile-avatar',
    goTo: 'profile',
    title: 'Profile — identity dossier',
    body: 'Edit personal details, choose your academic stream, set career direction, and manage goals, experience, certifications and documents.',
  },
  {
    id: 'settings',
    target: 'nav-settings',
    goTo: 'settings',
    title: 'Settings — platform controls',
    body: 'Account, security, privacy, preferences, notifications, integrations, billing and data exports are controlled here — not in Profile.',
  },
  {
    id: 'done',
    title: 'You are ready',
    body: 'Your first 15 minutes: complete Profile → pick stream/target → run one assessment → open Roadmap → log a 15-minute focus block.',
  },
];

export const GuidedTour: React.FC = () => {
  const { guidedTourOpen, endGuidedTour, navigateTo } = useWorkspace();
  const [idx, setIdx] = useState(0);
  const step = STEPS[idx];
  const isLast = idx === STEPS.length - 1;

  useEffect(() => {
    if (guidedTourOpen) setIdx(0);
  }, [guidedTourOpen]);

  useEffect(() => {
    if (!guidedTourOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') endGuidedTour();
      if (e.key === 'ArrowRight' && !isLast) setIdx((i) => i + 1);
      if (e.key === 'ArrowLeft' && idx > 0) setIdx((i) => i - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [guidedTourOpen, endGuidedTour, idx, isLast]);

  useEffect(() => {
    if (!guidedTourOpen || !step) return;
    let target: HTMLElement | null = null;
    let timer = 0;
    if (step.goTo) navigateTo(step.goTo);
    timer = window.setTimeout(() => {
      if (!step.target) return;
      const nodes = Array.from(document.querySelectorAll<HTMLElement>(`[data-tour="${step.target}"]`));
      target =
        nodes.find((n) => {
          const r = n.getBoundingClientRect();
          return r.width > 0 && r.height > 0;
        }) ?? null;
      if (target) {
        target.scrollIntoView({ block: 'center', inline: 'center', behavior: 'smooth' });
        target.classList.add('guided-tour-target');
      }
    }, step.goTo ? 380 : 60);
    return () => {
      window.clearTimeout(timer);
      target?.classList.remove('guided-tour-target');
      document
        .querySelectorAll('.guided-tour-target')
        .forEach((n) => n.classList.remove('guided-tour-target'));
    };
  }, [guidedTourOpen, idx, step, navigateTo]);

  if (!guidedTourOpen || !step) return null;

  return (
    <div className="fixed inset-0 z-[90] pointer-events-none">
      <style>{`
        .guided-tour-target {
          outline: 3px solid #8B2CF5 !important;
          outline-offset: 3px;
          border-radius: 12px;
          box-shadow: 0 0 0 8px rgba(139,44,245,.20), 0 0 34px rgba(139,44,245,.35) !important;
          position: relative;
          z-index: 85;
        }
      `}</style>
      <div className="absolute left-1/2 bottom-4 sm:bottom-6 -translate-x-1/2 w-[min(92vw,430px)] pointer-events-auto rounded-[20px] border border-[#8B2CF5]/35 bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-floating p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8B2CF5]">
              Step {idx + 1} of {STEPS.length}
            </div>
            <h3 className="font-display font-bold text-base sm:text-lg tracking-tight">{step.title}</h3>
          </div>
          <button
            type="button"
            onClick={endGuidedTour}
            aria-label="Close guided tour"
            className="p-1.5 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">{step.body}</p>
        <div className="mt-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {STEPS.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Tour step ${i + 1}`}
                onClick={() => setIdx(i)}
                className={`h-1.5 rounded-full transition-all ${i === idx ? 'w-6 bg-[#8B2CF5]' : 'w-1.5 bg-[var(--border-strong)]'}`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            {idx > 0 && (
              <Button size="sm" variant="outline" onClick={() => setIdx((i) => i - 1)}>
                Back
              </Button>
            )}
            {isLast ? (
              <Button size="sm" variant="primary" leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />} onClick={endGuidedTour}>
                Done
              </Button>
            ) : (
              <Button size="sm" variant="primary" rightIcon={<ArrowRight className="w-3.5 h-3.5" />} onClick={() => setIdx((i) => i + 1)}>
                Next
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
