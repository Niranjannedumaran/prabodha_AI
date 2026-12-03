import React from 'react';
import { ArrowRight } from 'lucide-react';
import { MascotIllustration } from '../illustrations/MascotIllustration';
import { IllustrationCategory } from '../illustrations/IllustrationRegistry';
import { Button } from '../ui/Button';

export type EmptyStateType =
  | 'empty-dashboard'
  | 'no-learning'
  | 'empty-library'
  | 'no-results'
  | 'no-notifications'
  | 'no-conversations'
  | 'no-documents'
  | 'empty-projects'
  | 'no-assessments'
  | 'no-goals'
  | 'no-achievements'
  | 'no-evidence'
  | 'no-growth-graph'
  | 'no-career'
  | 'no-mentors'
  | 'no-recent-activity'
  | 'empty-search'
  | 'no-data';

const EMPTY_META: Record<
  EmptyStateType,
  { category: IllustrationCategory; title: string; description: string; why: string }
> = {
  'empty-dashboard': {
    category: 'no-data',
    title: 'Your growth workspace is ready',
    description: 'Select a target role or start a 15-minute focus sprint to populate your live metrics.',
    why: 'Daily activity turns inferred estimates into verified skill signals.',
  },
  'no-learning': {
    category: 'empty-library',
    title: 'No learning activity logged yet',
    description: 'Open an article or structured course lesson in Learn Hub to build momentum.',
    why: 'Each completed lesson raises capability confidence and unlocks XP.',
  },
  'empty-library': {
    category: 'empty-library',
    title: 'Your saved library is waiting',
    description: 'Bookmark articles, courses, videos, or playbooks to build your study queue.',
    why: 'Keeping high-signal resources in one place eliminates search friction.',
  },
  'no-results': {
    category: 'no-results',
    title: 'No matching results found',
    description: 'Try clearing one or more filters or broadening your search query.',
    why: 'Your full catalog is still available under All.',
  },
  'no-notifications': {
    category: 'no-notifications',
    title: 'You’re all caught up',
    description: 'New milestone reminders, skill gap alerts, and quest updates will appear here.',
    why: 'Quiet notifications help you stay focused on deep work.',
  },
  'no-conversations': {
    category: 'no-mentors',
    title: 'Start a thread with AI Mentor',
    description: 'Ask about a skill gap, article trade-off, or weekly sprint priority.',
    why: 'Every thread stays grounded in your live capability graph.',
  },
  'no-documents': {
    category: 'no-documents',
    title: 'No study documents selected',
    description: 'Pick a technical RFC or upload notes to generate contextual explanations.',
    why: 'Active Q&A speeds up retention over passive reading.',
  },
  'empty-projects': {
    category: 'empty-projects',
    title: 'No active projects yet',
    description: 'Start a scoped build in Project Studio to turn theory into verifiable proof.',
    why: 'Completed project deliverables feed directly into your Portfolio and Resume.',
  },
  'no-assessments': {
    category: 'no-data',
    title: 'No diagnostics completed yet',
    description: 'Run a 6-minute diagnostic to benchmark your current proficiency.',
    why: 'Assessments upgrade AI-inferred skills into verified capabilities.',
  },
  'no-goals': {
    category: 'no-career',
    title: 'Choose a target career direction',
    description: 'Select a target role in Career Studio to calibrate your roadmap and gap priorities.',
    why: 'Clear role benchmarks focus your daily 15-minute sprints.',
  },
  'no-achievements': {
    category: 'achievement',
    title: 'Your first badge is one quest away',
    description: 'Complete an article, practice challenge, or 15-minute sprint to unlock badges.',
    why: 'Consistent daily milestones compound into measurable readiness.',
  },
  'no-evidence': {
    category: 'empty-projects',
    title: 'No portfolio evidence published yet',
    description: 'Save a project snapshot or work sample to back your skills with real artifacts.',
    why: 'Recruiters trust verifiable proof over self-declared claims.',
  },
  'no-growth-graph': {
    category: 'no-career',
    title: 'No graph nodes match this filter',
    description: 'Enable additional node categories to inspect connections across your graph.',
    why: 'Your Growth Graph connects knowledge, skills, evidence, and career outcomes.',
  },
  'no-career': {
    category: 'no-career',
    title: 'No matching roles for this filter',
    description: 'Adjust role level or remote filters to explore more matched opportunities.',
    why: 'Comparing adjacent roles surfaces high-leverage skill overlaps.',
  },
  'no-mentors': {
    category: 'no-mentors',
    title: 'AI Mentor is ready when you are',
    description: 'Launch a guided session for explanations, drills, or readiness calibration.',
    why: 'Targeted feedback closes blind spots faster.',
  },
  'no-recent-activity': {
    category: 'no-data',
    title: 'No recent activity recorded',
    description: 'Log a focus sprint or complete a task to see your timeline update.',
    why: 'Activity logs keep your growth audit trail transparent.',
  },
  'empty-search': {
    category: 'empty-search',
    title: 'Nothing matched your search',
    description: 'Double-check spelling or try a broader keyword.',
    why: 'Resetting filters restores all available items immediately.',
  },
  'no-data': {
    category: 'no-data',
    title: 'No telemetry available yet',
    description: 'Complete an initial module or diagnostic to generate live charts.',
    why: 'Metrics update automatically as you progress.',
  },
};

export interface EmptyStateProps {
  type: EmptyStateType;
  title?: string;
  description?: string;
  why?: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryLabel?: string;
  onSecondaryAction?: () => void;
  seedKey?: string;
  compact?: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  type,
  title,
  description,
  why,
  actionLabel,
  onAction,
  secondaryLabel,
  onSecondaryAction,
  seedKey,
  compact = false,
}) => {
  const meta = EMPTY_META[type] ?? EMPTY_META['no-data'];

  return (
    <div
      className={`rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-center flex flex-col items-center justify-center ${
        compact ? 'p-6 space-y-3' : 'p-8 sm:p-10 space-y-4'
      }`}
    >
      <MascotIllustration
        category={meta.category}
        seedKey={seedKey ?? type}
        size={compact ? 'sm' : 'md'}
      />
      <div className="max-w-md space-y-1.5">
        <h3 className="type-card-title text-[var(--text-primary)]">{title ?? meta.title}</h3>
        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
          {description ?? meta.description}
        </p>
        <p className="text-[11px] text-[var(--text-muted)]">{why ?? meta.why}</p>
      </div>

      {(actionLabel || secondaryLabel) && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {actionLabel && onAction && (
            <Button
              size="sm"
              variant="primary"
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
              onClick={onAction}
            >
              {actionLabel}
            </Button>
          )}
          {secondaryLabel && onSecondaryAction && (
            <Button size="sm" variant="outline" onClick={onSecondaryAction}>
              {secondaryLabel}
            </Button>
          )}
        </div>
      )}
    </div>
  );
};
