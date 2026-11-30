import React from 'react';
import { Card } from './DisplayPrimitives';

export const StatDisplay: React.FC<{
  label: string;
  value: string | number;
  delta?: string;
  hint?: string;
  accent?: 'violet' | 'lime' | 'default';
}> = ({ label, value, delta, hint, accent = 'default' }) => (
  <div className="flex flex-col gap-1">
    <span className="type-label text-[var(--text-muted)]">{label}</span>
    <div className="flex items-baseline gap-2">
      <span
        className={`type-data text-2xl font-bold ${
          accent === 'violet'
            ? 'text-[#8B2CF5]'
            : accent === 'lime'
            ? 'text-[#5B19C9] dark:text-[#D7FF00]'
            : 'text-[var(--text-primary)]'
        }`}
      >
        {value}
      </span>
      {delta && (
        <span className="text-xs font-medium text-[var(--status-success)] bg-[var(--status-success-bg)] px-1.5 py-0.5 rounded">
          {delta}
        </span>
      )}
    </div>
    {hint && <span className="text-xs text-[var(--text-muted)]">{hint}</span>}
  </div>
);

export const ChartContainer: React.FC<{
  title: string;
  question: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}> = ({ title, question, action, children, className = '' }) => (
  <Card className={`flex flex-col gap-4 ${className}`}>
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h3 className="type-card-title text-[var(--text-primary)]">{title}</h3>
        <p className="text-xs text-[var(--text-muted)] mt-0.5">{question}</p>
      </div>
      {action}
    </div>
    <div className="w-full">{children}</div>
  </Card>
);

export const ActivityItem: React.FC<{
  icon: React.ReactNode;
  title: string;
  meta: string;
  time: string;
  onClick?: () => void;
}> = ({ icon, title, meta, time, onClick }) => (
  <div
    onClick={onClick}
    className={`flex items-start gap-3 py-3 border-b border-[var(--border-subtle)] last:border-b-0 ${
      onClick ? 'cursor-pointer hover:bg-[var(--bg-subtle)]/50 -mx-2 px-2 rounded-[10px] transition-colors' : ''
    }`}
  >
    <div className="w-8 h-8 rounded-[8px] bg-[#E8D5FF]/60 dark:bg-[#8B2CF5]/20 text-[#8B2CF5] flex items-center justify-center shrink-0 mt-0.5">
      {icon}
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-sm font-medium text-[var(--text-primary)] truncate">{title}</p>
      <p className="text-xs text-[var(--text-muted)] truncate">{meta}</p>
    </div>
    <span className="type-data text-[11px] text-[var(--text-muted)] shrink-0">{time}</span>
  </div>
);
