import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Info, Loader2, X } from 'lucide-react';

export type ToastTone = 'success' | 'error' | 'warning' | 'info' | 'progress';

export interface NotificationToastProps {
  message: string;
  tone?: ToastTone;
  undoLabel?: string;
  onUndo?: () => void;
  onDismiss?: () => void;
  undoTtlMs?: number;
}

const TONE_META: Record<
  ToastTone,
  { label: string; border: string; icon: React.ReactNode }
> = {
  success: {
    label: 'Success',
    border: 'border-[#10B981]/45',
    icon: <CheckCircle2 className="w-4 h-4 text-[#D7FF00] shrink-0" />,
  },
  error: {
    label: 'Error',
    border: 'border-[#EF4444]/55',
    icon: <AlertCircle className="w-4 h-4 text-[#F87171] shrink-0" />,
  },
  warning: {
    label: 'Warning',
    border: 'border-[#F59E0B]/55',
    icon: <AlertTriangle className="w-4 h-4 text-[#FBBF24] shrink-0" />,
  },
  info: {
    label: 'Info',
    border: 'border-[#8B2CF5]/50',
    icon: <Info className="w-4 h-4 text-[#C98AFF] shrink-0" />,
  },
  progress: {
    label: 'In Progress',
    border: 'border-[#8B2CF5]/50',
    icon: <Loader2 className="w-4 h-4 text-[#D7FF00] animate-spin shrink-0" />,
  },
};

export const NotificationToast: React.FC<NotificationToastProps> = ({
  message,
  tone = 'success',
  undoLabel = 'Undo',
  onUndo,
  onDismiss,
  undoTtlMs = 5000,
}) => {
  const meta = TONE_META[tone];
  const [timeLeft, setTimeLeft] = useState<number>(undoTtlMs);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!onUndo) return;
    let start = Date.now();
    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - start;
      const remaining = Math.max(0, undoTtlMs - elapsed);
      setTimeLeft(remaining);
      if (remaining <= 0) {
        clearInterval(timerRef.current!);
        timerRef.current = null;
      }
    }, 50);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [onUndo, undoTtlMs]);

  const pct = onUndo ? Math.max(0, (timeLeft / undoTtlMs) * 100) : 100;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-20 lg:bottom-6 right-6 z-50 max-w-sm flex items-center gap-2.5 px-4 py-3 rounded-[12px] bg-[#090511] text-[#FAF8FF] border ${meta.border} shadow-floating text-xs font-medium`}
    >
      {meta.icon}
      <span className="sr-only">{meta.label}:</span>
      <span className="flex-1 min-w-0">{message}</span>
      {onUndo && (
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-16 h-1 rounded-full bg-white/10 overflow-hidden shrink-0">
            <div
              className="h-full bg-[#D7FF00] transition-all duration-[50ms]"
              style={{ width: `${pct}%` }}
            />
          </div>
          <button
            type="button"
            onClick={onUndo}
            className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-[#D7FF00] font-semibold transition-colors shrink-0 text-[10px]"
          >
            {undoLabel}
          </button>
        </div>
      )}
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="p-0.5 rounded text-white/60 hover:text-white transition-colors shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};
