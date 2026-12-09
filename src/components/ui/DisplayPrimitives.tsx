import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'subtle' | 'elevated' | 'glass' | 'dark';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  interactive?: boolean;
}

const cardVariantClasses: Record<NonNullable<CardProps['variant']>, string> = {
  default: 'bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-card',
  subtle: 'bg-[var(--bg-subtle)] border border-[var(--border-subtle)]',
  elevated: 'bg-[var(--bg-floating)] border border-[var(--border-strong)] shadow-elevated',
  glass: 'bg-[var(--bg-glass)] backdrop-blur-md border border-[var(--border-subtle)] shadow-card',
  dark: 'bg-[#140D20] text-[#FAF8FF] border border-[#C98AFF]/15 shadow-elevated',
};

const cardPaddingClasses: Record<NonNullable<CardProps['padding']>, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export const Card: React.FC<CardProps> = ({
  variant = 'default',
  padding = 'md',
  interactive = false,
  className = '',
  children,
  ...props
}) => (
  <div
    className={`rounded-[14px] transition-all duration-200 ${cardVariantClasses[variant]} ${cardPaddingClasses[padding]} ${
      interactive ? 'hover:-translate-y-0.5 hover:border-[#8B2CF5]/40 hover:shadow-elevated cursor-pointer' : ''
    } ${className}`}
    {...props}
  >
    {children}
  </div>
);

export type BadgeTone = 'violet' | 'lime' | 'neutral' | 'success' | 'warning' | 'error' | 'info';

const badgeToneClasses: Record<BadgeTone, string> = {
  violet: 'bg-[#E8D5FF]/70 text-[#5B19C9] dark:bg-[#8B2CF5]/25 dark:text-[#E8D5FF] border border-[#8B2CF5]/20',
  lime: 'bg-[#D7FF00] text-[#090511] font-semibold',
  neutral: 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)]',
  success: 'bg-[var(--status-success-bg)] text-[var(--status-success)] border border-[var(--status-success)]/20',
  warning: 'bg-[var(--status-warning-bg)] text-[var(--status-warning)] border border-[var(--status-warning)]/20',
  error: 'bg-[var(--status-error-bg)] text-[var(--status-error)] border border-[var(--status-error)]/20',
  info: 'bg-[var(--status-info-bg)] text-[var(--status-info)] border border-[var(--status-info)]/20',
};

export const Badge: React.FC<{
  tone?: BadgeTone;
  children: React.ReactNode;
  className?: string;
  dot?: boolean;
}> = ({ tone = 'neutral', children, className = '', dot = false }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium leading-tight ${badgeToneClasses[tone]} ${className}`}
  >
    {dot && <span className="w-1.5 h-1.5 rounded-full bg-current" />}
    {children}
  </span>
);

export const Avatar: React.FC<{
  name: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}> = ({ name, src, size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-7 h-7 text-[11px]',
    md: 'w-9 h-9 text-xs',
    lg: 'w-12 h-12 text-sm',
    xl: 'w-16 h-16 text-lg',
  };
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return src ? (
    <img
      src={src}
      alt={name}
      className={`rounded-full object-cover border border-[var(--border-strong)] ${sizes[size]} ${className}`}
    />
  ) : (
    <div
      aria-label={name}
      className={`rounded-full bg-gradient-to-br from-[#8B2CF5] to-[#5B19C9] text-white font-display font-bold flex items-center justify-center shrink-0 ${sizes[size]} ${className}`}
    >
      {initials}
    </div>
  );
};

export const Divider: React.FC<{ className?: string; label?: string }> = ({ className = '', label }) =>
  label ? (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="h-px flex-1 bg-[var(--border-subtle)]" />
      <span className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">{label}</span>
      <div className="h-px flex-1 bg-[var(--border-subtle)]" />
    </div>
  ) : (
    <div className={`h-px w-full bg-[var(--border-subtle)] ${className}`} />
  );

export const Skeleton: React.FC<{ className?: string }> = ({ className = 'h-4 w-full' }) => (
  <div className={`animate-pulse rounded-[8px] bg-[var(--bg-subtle)] ${className}`} />
);

export const ProgressBar: React.FC<{
  value: number;
  max?: number;
  tone?: 'violet' | 'lime' | 'success';
  size?: 'sm' | 'md';
  showLabel?: boolean;
  className?: string;
}> = ({ value, max = 100, tone = 'violet', size = 'md', showLabel = false, className = '' }) => {
  const pct = Math.max(0, Math.min(100, Math.round((value / max) * 100)));
  const fill =
    tone === 'lime'
      ? 'bg-[#D7FF00]'
      : tone === 'success'
      ? 'bg-[var(--status-success)]'
      : 'bg-gradient-to-r from-[#5B19C9] via-[#8B2CF5] to-[#A855F7]';

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        className={`flex-1 rounded-full bg-[var(--bg-subtle)] overflow-hidden ${size === 'sm' ? 'h-1.5' : 'h-2.5'}`}
      >
        <div className={`h-full rounded-full transition-all duration-500 ${fill}`} style={{ width: `${pct}%` }} />
      </div>
      {showLabel && <span className="type-data text-xs font-medium text-[var(--text-secondary)] w-9 text-right">{pct}%</span>}
    </div>
  );
};

export const ProgressRing: React.FC<{
  value: number;
  size?: number;
  strokeWidth?: number;
  accent?: 'violet' | 'lime';
  label?: string;
}> = ({ value, size = 64, strokeWidth = 6, accent = 'violet', label }) => {
  const pct = Math.max(0, Math.min(100, value));
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  const strokeColor = accent === 'lime' ? '#D7FF00' : '#8B2CF5';

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--border-subtle)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-500"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="type-data text-xs font-semibold text-[var(--text-primary)]">{pct}%</span>
        {label && <span className="text-[9px] text-[var(--text-muted)]">{label}</span>}
      </div>
    </div>
  );
};

export interface TabItem {
  id: string;
  label: string;
  count?: number;
  icon?: React.ReactNode;
}

export const Tabs: React.FC<{
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
}> = ({ items, activeId, onChange, className = '' }) => {
  const activeIndex = items.findIndex((item) => item.id === activeId);

  return (
    <div
      role="tablist"
      className={`flex sm:inline-flex items-center gap-1 p-1 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] overflow-x-auto w-full sm:w-auto max-w-full relative ${className}`}
    >
      {/* Smooth tab indicator (Principle 02) */}
      {activeIndex >= 0 && (
        <motion.div
          layout
          className="absolute inset-0 rounded-[7px] bg-[var(--bg-elevated)] shadow-subtle -z-10 transition-all duration-200 ease-out"
          style={{
            transformOrigin: 'center',
          }}
        />
      )}

      {items.map((item, index) => {
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-[7px] text-xs font-medium whitespace-nowrap relative z-10 transition-all ${
              active
                ? 'text-[var(--text-primary)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
            {typeof item.count === 'number' && (
              <span
                className={`type-data px-1.5 py-0.2 rounded-full text-[10px] ${
                  active ? 'bg-[#E8D5FF] text-[#5B19C9] dark:bg-[#8B2CF5]/30 dark:text-[#E8D5FF]' : 'bg-black/5 dark:bg-white/10'
                }`}
              >
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export const NumberCounter: React.FC<{
  value: number;
  format?: 'plain' | 'percent' | 'currency' | 'compact';
  className?: string;
  animate?: boolean;
}> = ({ value, format = 'plain', className = '', animate = true }) => {
  const [displayValue, setDisplayValue] = useState<number>(value);

  useEffect(() => {
    if (!animate) {
      setDisplayValue(value);
      return;
    }
    const start = displayValue;
    const end = value;
    const duration = 600;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setDisplayValue(start + (end - start) * eased);
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [value, displayValue, animate]);

  const formatValue = (v: number): string => {
    switch (format) {
      case 'percent':
        return `${Math.round(v)}%`;
      case 'currency':
        return `₹${Math.round(v).toLocaleString()}`;
      case 'compact':
        if (v >= 1000000) return `${(v / 1000000).toFixed(1)}M`;
        if (v >= 1000) return `${(v / 1000).toFixed(1)}K`;
        return Math.round(v).toString();
      default:
        return Math.round(v).toLocaleString();
    }
  };

  return (
    <span
      className={`type-data font-bold tabular-nums ${className}`}
      aria-hidden={animate ? 'true' : undefined}
    >
      {formatValue(displayValue)}
    </span>
  );
};

export const EmptyState: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}> = ({ icon, title, description, action }) => (
  <div className="flex flex-col items-center justify-center text-center py-12 px-6 rounded-[14px] border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)]/50">
    <div className="w-12 h-12 rounded-[12px] bg-[#E8D5FF]/60 dark:bg-[#8B2CF5]/20 text-[#8B2CF5] flex items-center justify-center mb-4">
      {icon}
    </div>
    <h3 className="type-card-title text-[var(--text-primary)] mb-1.5">{title}</h3>
    <p className="text-sm text-[var(--text-muted)] max-w-sm mb-5">{description}</p>
    {action}
  </div>
);

export const IconMorph: React.FC<{
  iconA: React.ReactNode;
  iconB: React.ReactNode;
  isB: boolean;
  className?: string;
  size?: number;
}> = ({ iconA, iconB, isB, className = '', size = 20 }) => {
  return (
    <motion.span
      layout
      className={`inline-block shrink-0 ${className}`}
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: size, height: size }}
    >
      {isB ? iconB : iconA}
    </motion.span>
  );
};
