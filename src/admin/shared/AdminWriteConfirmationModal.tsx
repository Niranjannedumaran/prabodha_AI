import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Loader2, ShieldAlert } from 'lucide-react';
import { Badge } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';

export interface WriteConfirmationDraft {
  title: string;
  description: string;
  currentValue?: string;
  proposedValue: string;
  affectedScope: string;
  effectiveDate?: string;
  notificationSent?: boolean;
  reversible?: boolean;
  consequences: string;
  highRisk?: boolean;
  onConfirm: (reason: string) => Promise<void>;
}

export const AdminWriteConfirmationModal: React.FC<{
  draft: WriteConfirmationDraft | null;
  onClose: () => void;
}> = ({ draft, onClose }) => {
  const [reason, setReason] = useState('');
  const [typedConfirm, setTypedConfirm] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  if (!draft) return null;

  const highRiskOk = !draft.highRisk || typedConfirm.trim() === 'CONFIRM';
  const reasonOk = reason.trim().length >= 3;

  const handleConfirm = async () => {
    if (!highRiskOk || !reasonOk) return;
    setSubmitting(true);
    setServerError(null);
    try {
      await draft.onConfirm(reason.trim());
      setReason('');
      setTypedConfirm('');
      onClose();
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Server rejected this operation.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={() => !submitting && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-write-confirm-title"
        className="w-full max-w-lg rounded-[20px] bg-[var(--bg-elevated)] border border-[var(--border-strong)] p-6 space-y-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-3">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              draft.highRisk
                ? 'bg-[var(--status-error-bg)] text-[var(--status-error)]'
                : 'bg-[var(--status-warning-bg)] text-[var(--status-warning)]'
            }`}
          >
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge tone={draft.highRisk ? 'error' : 'warning'}>
                {draft.highRisk ? 'High-Risk Mutation' : 'Confirmation Required'}
              </Badge>
              <Badge tone={draft.reversible ? 'info' : 'neutral'}>
                {draft.reversible ? 'Reversible' : 'Irreversible / Audited'}
              </Badge>
            </div>
            <h3
              id="admin-write-confirm-title"
              className="font-display font-bold text-lg text-[var(--text-primary)] mt-1.5"
            >
              {draft.title}
            </h3>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">{draft.description}</p>
          </div>
        </div>

        {/* Before / After Preview */}
        <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 p-3.5 space-y-2 text-xs">
          {draft.currentValue !== undefined && (
            <div className="flex items-start justify-between gap-3">
              <span className="text-[var(--text-muted)] shrink-0">Current Value:</span>
              <span className="font-mono text-[var(--text-secondary)] text-right break-all">
                {draft.currentValue}
              </span>
            </div>
          )}
          <div className="flex items-start justify-between gap-3">
            <span className="text-[var(--text-muted)] shrink-0">Proposed Value:</span>
            <span className="font-mono font-semibold text-[#8B2CF5] dark:text-[#C98AFF] text-right break-all">
              {draft.proposedValue}
            </span>
          </div>
          <div className="flex items-start justify-between gap-3 pt-1.5 border-t border-[var(--border-subtle)]">
            <span className="text-[var(--text-muted)] shrink-0">Affected Scope:</span>
            <span className="font-semibold text-[var(--text-primary)] text-right">
              {draft.affectedScope}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3 text-[11px] text-[var(--text-muted)]">
            <span>Effective: {draft.effectiveDate ?? 'Immediate'}</span>
            <span>Notification: {draft.notificationSent ? 'Yes' : 'No'}</span>
          </div>
        </div>

        <div className="p-2.5 rounded-[10px] bg-amber-500/10 border border-amber-500/25 text-[11px] text-[var(--text-secondary)]">
          <strong>Consequence:</strong> {draft.consequences}
        </div>

        <div className="space-y-2.5">
          <label className="block space-y-1">
            <span className="text-[11px] font-semibold text-[var(--text-secondary)]">
              Audit Log Reason (min 3 chars)
            </span>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Explain why this change is being applied..."
              className="w-full h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)]"
            />
          </label>

          {draft.highRisk && (
            <label className="block space-y-1">
              <span className="text-[11px] font-semibold text-[var(--status-error)]">
                Type CONFIRM to authorize this high-risk operation
              </span>
              <input
                type="text"
                value={typedConfirm}
                onChange={(e) => setTypedConfirm(e.target.value)}
                placeholder="CONFIRM"
                className="w-full h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--status-error)]/40 text-xs font-mono text-[var(--text-primary)]"
              />
            </label>
          )}
        </div>

        {serverError && (
          <div
            role="alert"
            className="p-3 rounded-[10px] bg-[var(--status-error-bg)] border border-[var(--status-error)]/30 text-xs text-[var(--status-error)] flex items-start gap-2"
          >
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{serverError}</span>
          </div>
        )}

        <div className="flex items-center justify-end gap-2 pt-2 border-t border-[var(--border-subtle)]">
          <Button
            size="sm"
            variant="ghost"
            disabled={submitting}
            onClick={() => {
              setServerError(null);
              onClose();
            }}
          >
            Cancel / Review
          </Button>
          <Button
            size="sm"
            variant={draft.highRisk ? 'danger' : 'primary'}
            disabled={submitting || !reasonOk || !highRiskOk}
            leftIcon={
              submitting ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <CheckCircle2 className="w-3.5 h-3.5" />
              )
            }
            onClick={handleConfirm}
          >
            {submitting ? 'Applying to Server...' : 'Confirm and Apply'}
          </Button>
        </div>
      </div>
    </div>
  );
};
