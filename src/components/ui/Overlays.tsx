import React, { useEffect, useState } from 'react';
import { X, Search } from 'lucide-react';
import { IconButton } from './Button';

export const Dialog: React.FC<{
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl';
  children: React.ReactNode;
}> = ({ open, onClose, title, description, maxWidth = 'md', children }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const widthMap = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-[#090511]/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        className={`relative w-full ${widthMap[maxWidth]} rounded-[20px] bg-[var(--bg-floating)] border border-[var(--border-strong)] shadow-floating overflow-hidden max-h-[90vh] flex flex-col`}
      >
        {(title || description) && (
          <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[var(--border-subtle)]">
            <div>
              {title && <h2 className="type-section-title text-[var(--text-primary)]">{title}</h2>}
              {description && <p className="text-xs text-[var(--text-muted)] mt-1">{description}</p>}
            </div>
            <IconButton label="Close dialog" onClick={onClose} size="sm">
              <X className="w-4 h-4" />
            </IconButton>
          </div>
        )}
        <div className="p-6 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
};

export const Drawer: React.FC<{
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  side?: 'right' | 'left';
}> = ({ open, onClose, title, subtitle, children, side = 'right' }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="fixed inset-0 bg-[#090511]/55 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <aside
        role="dialog"
        aria-modal="true"
        className={`relative z-10 w-full max-w-md bg-[var(--bg-floating)] border-[var(--border-strong)] shadow-floating flex flex-col h-full ${
          side === 'right' ? 'ml-auto border-l' : 'mr-auto border-r'
        }`}
      >
        <div className="flex items-start justify-between gap-3 px-6 py-5 border-b border-[var(--border-subtle)]">
          <div>
            <h2 className="type-section-title text-[var(--text-primary)]">{title}</h2>
            {subtitle && <p className="text-xs text-[var(--text-muted)] mt-0.5">{subtitle}</p>}
          </div>
          <IconButton label="Close panel" onClick={onClose} size="sm">
            <X className="w-4 h-4" />
          </IconButton>
        </div>
        <div className="flex-1 overflow-y-auto p-6">{children}</div>
      </aside>
    </div>
  );
};

export interface CommandItem {
  id: string;
  label: string;
  category: string;
  hint?: string;
  icon?: React.ReactNode;
  onSelect: () => void;
}

export const CommandPalette: React.FC<{
  open: boolean;
  onClose: () => void;
  items: CommandItem[];
}> = ({ open, onClose, items }) => {
  const [query, setQuery] = React.useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const filtered = items.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4">
      <div className="fixed inset-0 bg-[#090511]/60 backdrop-blur-sm" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="relative w-full max-w-xl rounded-[16px] bg-[var(--bg-floating)] border border-[var(--border-strong)] shadow-floating overflow-hidden"
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border-subtle)]">
          <Search className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search commands and destinations"
            placeholder="Jump to screen, skill, career, or project..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[var(--bg-subtle)] text-[var(--text-muted)] border border-[var(--border-subtle)]">
            ESC
          </kbd>
        </div>
        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-sm text-[var(--text-muted)]">No matching destinations found.</div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  item.onSelect();
                  onClose();
                }}
                className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-[10px] text-left hover:bg-[var(--bg-subtle)] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {item.icon && <span className="text-[#8B2CF5] shrink-0">{item.icon}</span>}
                  <span className="text-sm font-medium text-[var(--text-primary)] truncate">{item.label}</span>
                </div>
                <span className="text-[11px] text-[var(--text-muted)] shrink-0">{item.category}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export const Tooltip: React.FC<{
  label: string;
  children: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  disabled?: boolean;
}> = ({ label, children, position = 'top', disabled = false }) => {
  const [open, setOpen] = useState<boolean>(false);

  const positionClasses: Record<string, string> = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  };

  const arrowClasses: Record<string, string> = {
    top: 'top-full left-1/2 -translate-x-1/2 border-t border-[#090511]',
    bottom: '-top-px left-1/2 -translate-x-1/2 border-b border-[#090511]',
    left: 'top-1/2 -translate-y-1/2 right-full border-l border-[#090511]',
    right: 'top-1/2 -translate-y-1/2 left-full border-r border-[#090511]',
  };

  if (disabled) return <span>{children}</span>;

  return (
    <div className="relative inline-block" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      {children}
      {open && (
        <div
          className={`absolute z-50 px-2 py-1.5 rounded-[6px] bg-[#090511] text-[#FAF8FF] text-[10px] font-medium whitespace-nowrap shadow-floating ${positionClasses[position]}`}
        >
          {label}
          <span
            className={`absolute w-2 h-2 rotate-45 bg-[#090511] ${arrowClasses[position]}`}
          />
        </div>
      )}
    </div>
  );
};
