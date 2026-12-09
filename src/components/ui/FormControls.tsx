import React, { useState } from 'react';
import { Check, Eye, EyeOff } from 'lucide-react';

interface FieldWrapperProps {
  label?: string;
  hint?: string;
  error?: string;
  id?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}

export const FieldWrapper: React.FC<FieldWrapperProps> = ({
  label,
  hint,
  error,
  id,
  required = false,
  children,
  className = '',
}) => (
  <div className={`flex flex-col gap-1.5 ${className}`}>
    {label && (
      <label htmlFor={id} className="text-xs font-semibold text-[var(--text-secondary)] flex items-center gap-1">
        {label}
        {required && <span className="text-[var(--status-error)]">*</span>}
      </label>
    )}
    {children}
    {error ? (
      <span className="text-xs text-[var(--status-error)]">{error}</span>
    ) : hint ? (
      <span className="text-xs text-[var(--text-muted)]">{hint}</span>
    ) : null}
  </div>
);

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
  required?: boolean;
  showPasswordToggle?: boolean;
}

export const Input: React.FC<InputProps> = ({
  label,
  hint,
  error,
  leftSlot,
  rightSlot,
  id,
  required = false,
  showPasswordToggle = false,
  className = '',
  ...props
}) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  const [passwordVisible, setPasswordVisible] = useState<boolean>(false);

  const isPassword = props.type === 'password';
  const showToggle = isPassword && showPasswordToggle;

  return (
    <FieldWrapper label={label} hint={hint} error={error} id={inputId} required={required}>
      <div className={`relative flex items-center ${showToggle ? 'pr-10' : ''}`}>
        {leftSlot && (
          <span className="absolute left-3 text-[var(--text-muted)] pointer-events-none flex items-center">
            {leftSlot}
          </span>
        )}
        <input
          id={inputId}
          type={showToggle ? (passwordVisible ? 'text' : 'password') : props.type}
          className={`w-full h-10 rounded-[10px] border bg-[var(--bg-elevated)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:outline-none focus:ring-2 focus:ring-[#8B2CF5]/30 focus:border-[#8B2CF5] disabled:opacity-50 ${
            error ? 'border-[var(--status-error)]' : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
          } ${leftSlot ? 'pl-9' : 'px-3.5'} ${rightSlot ? 'pr-9' : 'px-3.5'} ${className}`}
          {...props}
        />
        {showToggle && (
          <button
            type="button"
            onClick={() => setPasswordVisible((prev) => !prev)}
            aria-label={passwordVisible ? 'Hide password' : 'Show password'}
            className="absolute right-3 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
          >
            {passwordVisible ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        )}
        {rightSlot && <span className="absolute right-3 flex items-center">{rightSlot}</span>}
      </div>
    </FieldWrapper>
  );
};

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Textarea: React.FC<TextareaProps> = ({
  label,
  hint,
  error,
  id,
  className = '',
  ...props
}) => {
  const areaId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  return (
    <FieldWrapper label={label} hint={hint} error={error} id={areaId}>
      <textarea
        id={areaId}
        className={`w-full min-h-[96px] rounded-[10px] border bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:outline-none focus:ring-2 focus:ring-[#8B2CF5]/30 focus:border-[#8B2CF5] disabled:opacity-50 ${
          error ? 'border-[var(--status-error)]' : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
        } ${className}`}
        {...props}
      />
    </FieldWrapper>
  );
};

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export const Select: React.FC<SelectProps> = ({
  label,
  hint,
  error,
  options,
  id,
  className = '',
  ...props
}) => {
  const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  return (
    <FieldWrapper label={label} hint={hint} error={error} id={selectId}>
      <select
        id={selectId}
        className={`w-full h-10 rounded-[10px] border bg-[var(--bg-elevated)] px-3 text-sm text-[var(--text-primary)] transition-colors focus:outline-none focus:ring-2 focus:ring-[#8B2CF5]/30 focus:border-[#8B2CF5] disabled:opacity-50 ${
          error ? 'border-[var(--status-error)]' : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
        } ${className}`}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </FieldWrapper>
  );
};

export interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}) => (
  <label className={`flex items-start gap-2.5 cursor-pointer select-none ${disabled ? 'opacity-50 pointer-events-none' : ''}`}>
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`mt-0.5 w-4 h-4 rounded-[5px] border flex items-center justify-center transition-colors ${
        checked
          ? 'bg-[#8B2CF5] border-[#8B2CF5] text-white'
          : 'bg-[var(--bg-elevated)] border-[var(--border-strong)] hover:border-[#8B2CF5]'
      }`}
    >
      {checked && <Check className="w-3 h-3 stroke-[3]" />}
    </button>
    {(label || description) && (
      <span className="flex flex-col">
        {label && <span className="text-sm font-medium text-[var(--text-primary)]">{label}</span>}
        {description && <span className="text-xs text-[var(--text-muted)]">{description}</span>}
      </span>
    )}
  </label>
);

export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
}

export const Switch: React.FC<SwitchProps> = ({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}) => (
  <div className={`flex items-center justify-between gap-4 ${disabled ? 'opacity-50 pointer-events-none' : ''}`}>
    {(label || description) && (
      <div className="flex flex-col">
        {label && <span className="text-sm font-medium text-[var(--text-primary)]">{label}</span>}
        {description && <span className="text-xs text-[var(--text-muted)]">{description}</span>}
      </div>
    )}
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B2CF5] ${
        checked ? 'bg-[#8B2CF5]' : 'bg-[var(--border-strong)]'
      }`}
    >
      <span
        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition duration-200 ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  </div>
);
