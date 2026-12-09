import React, { useEffect, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'lime' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  selected?: boolean;
  magnetic?: boolean;
}

const variantClasses: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary:
    'bg-[#8B2CF5] text-white hover:bg-[#5B19C9] active:scale-[0.98] shadow-subtle hover:shadow-violet-glow dark:hover:bg-[#A855F7]',
  secondary:
    'bg-[#F3EEFF] text-[#5B19C9] hover:bg-[#E8D5FF] active:scale-[0.98] dark:bg-[#8B2CF5]/20 dark:text-[#E8D5FF] dark:hover:bg-[#8B2CF5]/30',
  outline:
    'border border-[var(--border-strong)] bg-transparent text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] active:scale-[0.98]',
  ghost:
    'bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] active:scale-[0.98]',
  lime:
    'bg-[#D7FF00] text-[#090511] hover:brightness-95 active:scale-[0.98] font-semibold shadow-subtle',
  danger:
    'bg-[#DC2626] text-white hover:bg-[#B91C1C] active:scale-[0.98]',
};

const sizeClasses: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-11 px-5 text-sm gap-2.5',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  leftIcon,
  rightIcon,
  selected = false,
  disabled,
  className = '',
  children,
  type = 'button',
  magnetic = false,
  ...props
}) => {
  const isDisabled = disabled || loading;
  const reducedMotion = useReducedMotion();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion || !magnetic || isDisabled || !buttonRef.current) return;
    const el = buttonRef.current;
    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const distance = Math.sqrt(x * x + y * y);
      if (distance < 80) {
        const force = (80 - distance) / 80;
        setOffset({ x: x * force * 0.3, y: y * force * 0.3 });
      } else {
        setOffset({ x: 0, y: 0 });
      }
    };
    const handleLeave = () => setOffset({ x: 0, y: 0 });
    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);
    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
    };
  }, [reducedMotion, magnetic, isDisabled]);

  const isTouchDevice = typeof window !== 'undefined' && 'ontouchstart' in window;

  return (
    <button
      ref={buttonRef}
      type={type}
      disabled={isDisabled}
      aria-pressed={selected || undefined}
      style={{
        transform: isTouchDevice || reducedMotion || !magnetic ? undefined : `translate(${offset.x}px, ${offset.y}px)`,
        transition: isTouchDevice || reducedMotion || !magnetic ? undefined : 'transform 0.1s ease-out',
      }}
      className={`inline-flex items-center justify-center rounded-[8px] font-medium transition-all duration-150 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B2CF5] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#090511] disabled:opacity-45 disabled:pointer-events-none active:shadow-none ${variantClasses[variant]} ${sizeClasses[size]} ${
        selected ? 'ring-2 ring-[#8B2CF5] bg-[#E8D5FF]/60 dark:bg-[#8B2CF5]/25' : ''
      } ${className}`}
      {...props}
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
      ) : (
        leftIcon && <span className="shrink-0 flex items-center">{leftIcon}</span>
      )}
      {children && <span>{children}</span>}
      {!loading && rightIcon && <span className="shrink-0 flex items-center">{rightIcon}</span>}
    </button>
  );
};

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: 'ghost' | 'outline' | 'secondary' | 'primary';
  size?: 'sm' | 'md' | 'lg';
  selected?: boolean;
}

const iconSizeClasses: Record<NonNullable<IconButtonProps['size']>, string> = {
  sm: 'w-8 h-8',
  md: 'w-9 h-9',
  lg: 'w-10 h-10',
};

export const IconButton: React.FC<IconButtonProps> = ({
  label,
  variant = 'ghost',
  size = 'md',
  selected = false,
  className = '',
  children,
  type = 'button',
  ...props
}) => {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      aria-pressed={selected || undefined}
      className={`inline-flex items-center justify-center rounded-[8px] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B2CF5] disabled:opacity-45 disabled:pointer-events-none ${variantClasses[variant]} ${iconSizeClasses[size]} ${
        selected ? 'bg-[#E8D5FF] text-[#5B19C9] dark:bg-[#8B2CF5]/25 dark:text-[#E8D5FF]' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
