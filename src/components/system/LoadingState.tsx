import React from 'react';
import { Loader2 } from 'lucide-react';
import { MascotIllustration } from '../illustrations/MascotIllustration';
import { ProgressBar } from '../ui/DisplayPrimitives';

export const Skeleton: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`animate-pulse rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)]/50 ${className}`}
  />
);

export const CardSkeleton: React.FC = () => (
  <div
    aria-busy="true"
    aria-label="Loading card"
    className="rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 space-y-3"
  >
    <div className="flex items-center justify-between gap-3">
      <Skeleton className="h-4 w-24 rounded-full" />
      <Skeleton className="h-4 w-12 rounded-full" />
    </div>
    <Skeleton className="h-5 w-3/4" />
    <Skeleton className="h-3.5 w-full" />
    <Skeleton className="h-3.5 w-5/6" />
    <Skeleton className="h-2 w-full rounded-full mt-2" />
  </div>
);

export const TableSkeleton: React.FC<{ rows?: number }> = ({ rows = 5 }) => (
  <div
    aria-busy="true"
    aria-label="Loading table"
    className="rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] overflow-hidden"
  >
    <div className="px-5 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-4">
      <Skeleton className="h-5 w-48" />
      <Skeleton className="h-8 w-36 rounded-[10px]" />
    </div>
    <div className="divide-y divide-[var(--border-subtle)]">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="px-5 py-3.5 flex items-center justify-between gap-4">
          <div className="space-y-1.5 flex-1">
            <Skeleton className="h-4 w-44" />
            <Skeleton className="h-3 w-28" />
          </div>
          <Skeleton className="h-5 w-24 rounded-full" />
          <Skeleton className="h-3 w-28 rounded-full hidden sm:block" />
          <Skeleton className="h-7 w-14 rounded-full" />
        </div>
      ))}
    </div>
  </div>
);

export const DashboardSkeleton: React.FC = () => (
  <div aria-busy="true" aria-label="Loading dashboard" className="space-y-6">
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {[0, 1, 2, 3].map((k) => (
        <CardSkeleton key={k} />
      ))}
    </div>
    <TableSkeleton rows={4} />
  </div>
);

export interface LoadingStateProps {
  mode?: 'page' | 'inline' | 'upload' | 'ai' | 'document' | 'search';
  label?: string;
  progress?: number;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  mode = 'inline',
  label,
  progress,
}) => {
  const defaultLabels: Record<NonNullable<LoadingStateProps['mode']>, string> = {
    page: 'Preparing your workspace…',
    inline: 'Loading…',
    upload: 'Uploading document…',
    ai: 'AI Mentor is reasoning over your graph…',
    document: 'Parsing study document…',
    search: 'Searching workspace…',
  };

  const text = label ?? defaultLabels[mode];

  if (mode === 'inline' || mode === 'search') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="inline-flex items-center gap-2 text-xs text-[var(--text-muted)]"
      >
        <Loader2 className="w-3.5 h-3.5 animate-spin text-[#8B2CF5]" />
        <span>{text}</span>
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8 text-center flex flex-col items-center gap-4"
    >
      <MascotIllustration
        category="loading"
        seedKey={`loading-${mode}`}
        size="sm"
      />
      <div className="space-y-2 w-full max-w-xs">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
          <Loader2 className="w-3.5 h-3.5 animate-spin text-[#8B2CF5]" />
          <span>{text}</span>
        </div>
        {typeof progress === 'number' && (
          <ProgressBar value={progress} showLabel size="sm" tone="violet" />
        )}
      </div>
    </div>
  );
};
