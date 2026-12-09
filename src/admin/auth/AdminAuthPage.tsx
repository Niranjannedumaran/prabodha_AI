import React, { useState } from 'react';
import {
  ArrowLeft,
  Lock,
  Mail,
  ShieldAlert,
  ShieldCheck,
  UserX,
} from 'lucide-react';
import { ADMIN_ROLE_META } from '../permissions/rbac';
import { DEMO_STAFF_DIRECTORY, useAdminAuth } from '../context/AdminAuthContext';
import { AdminRole } from '../types/admin';
import { Badge, Card } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';

export const AdminUnauthorizedScreen: React.FC<{
  reason?: string;
  onReturnToStudent: () => void;
  onGoToAdminLogin: () => void;
}> = ({ reason, onReturnToStudent, onGoToAdminLogin }) => (
  <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] flex items-center justify-center p-6">
    <Card padding="lg" className="max-w-md w-full space-y-5 border-[var(--status-error)]/30">
      <div className="flex items-start gap-3">
        <div className="w-11 h-11 rounded-2xl bg-[var(--status-error-bg)] text-[var(--status-error)] flex items-center justify-center shrink-0">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <div>
          <Badge tone="error">403 · Unauthorized Access</Badge>
          <h1 className="font-display font-bold text-xl mt-2">Admin Portal Access Denied</h1>
          <p className="text-xs text-[var(--text-secondary)] mt-1.5 leading-relaxed">
            {reason ??
              'Your current account does not hold an authorized Prabodha administrator role. Student accounts are strictly isolated from administrative operations.'}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-[var(--border-subtle)]">
        <Button size="sm" variant="outline" onClick={onReturnToStudent}>
          Return to Student Portal
        </Button>
        <Button size="sm" variant="primary" onClick={onGoToAdminLogin}>
          Staff Sign In
        </Button>
      </div>
    </Card>
  </div>
);

export const AdminAuthPage: React.FC<{
  onBackToStudentPortal: () => void;
  onBackToWebsite: () => void;
}> = ({ onBackToStudentPortal, onBackToWebsite }) => {
  const { signInDemoAdmin, unauthorizedAttempt, setUnauthorizedAttempt } = useAdminAuth();
  const [email, setEmail] = useState('kavitha.admin@prabodha.ai');
  const [password, setPassword] = useState('••••••••••••');
  const [selectedRole, setSelectedRole] = useState<AdminRole>('super_admin');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Enter your staff email to sign in.');
      return;
    }
    // Demo build: no password store exists, so the field is required for the
    // ceremony but identity is resolved from the staff directory by email.
    if (!password.trim()) {
      setError('Enter your staff password to sign in.');
      return;
    }
    const res = await signInDemoAdmin(email);
    if (!res.ok) {
      setError(res.error ?? 'Unauthorized account.');
    } else {
      setError(null);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 rounded-[24px] overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl">
        {/* Left: Admin Brand & Tablet Mascot */}
        <section className="lg:col-span-5 bg-gradient-to-br from-[#140D20] via-[#1E1035] to-[#090511] text-white p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <img
                src="/assets/brand/prabodha-logo.png"
                alt="Prabodha AI logo"
                className="w-9 h-9 rounded-xl object-cover"
              />
              <div>
                <div className="font-display font-bold text-base">Prabodha Admin</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C98AFF]">
                  Operations &amp; Governance
                </div>
              </div>
            </div>

            <div className="flex justify-center py-2">
              <img
                src="/assets/admin/tablet.png"
                alt="Prabodha Admin Tablet Mascot"
                className="w-44 sm:w-52 h-44 sm:h-52 object-contain drop-shadow-[0_20px_36px_rgba(139,44,245,0.45)] transition-transform duration-300 hover:scale-[1.03]"
              />
            </div>

            <div className="space-y-2 text-xs text-[#C8BEDE]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D7FF00] shrink-0" />
                <span>Isolated from Student Workspace</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#C98AFF] shrink-0" />
                <span>Role-based governance across 9 staff roles</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10 text-xs">
            <button
              type="button"
              onClick={onBackToStudentPortal}
              className="inline-flex items-center gap-1.5 text-[#D7FF00] hover:underline font-medium"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Student Login
            </button>
            <span className="text-white/30">·</span>
            <button
              type="button"
              onClick={onBackToWebsite}
              className="text-white/70 hover:text-white transition-colors"
            >
              Back to Website
            </button>
          </div>
        </section>

        {/* Right: Staff Sign-In */}
        <section className="lg:col-span-7 p-6 sm:p-8 space-y-6">
          <div>
            <Badge tone="violet">Authorized Staff Portal</Badge>
            <h1 className="font-display font-bold text-2xl mt-2">Sign in to Prabodha Admin</h1>
            <p className="text-xs text-[var(--text-muted)] mt-1">
              For authorized administrators and Prabodha team members managing the platform.
            </p>
          </div>

          {(error || unauthorizedAttempt) && (
            <div
              role="alert"
              className="p-3.5 rounded-[12px] bg-[var(--status-error-bg)] border border-[var(--status-error)]/30 text-xs text-[var(--status-error)] flex items-start gap-2.5"
            >
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error ?? unauthorizedAttempt}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                Staff Email
              </span>
              <div className="relative">
                <Mail className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError(null);
                    setUnauthorizedAttempt(null);
                  }}
                  placeholder="name@prabodha.ai"
                  className="w-full h-10 pl-9 pr-3 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] outline-none focus:border-[#8B2CF5]"
                />
              </div>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                Password
              </span>
              <div className="relative">
                <Lock className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-10 pl-9 pr-3 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] outline-none focus:border-[#8B2CF5]"
                />
              </div>
            </label>

            <Button type="submit" variant="primary" className="w-full">
              Sign In to Admin Console
            </Button>
          </form>

          {/* Role Switcher & Unauthorized Student Guard Test */}
          <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                Quick Staff Role Access
              </span>
              <button
                type="button"
                onClick={() => signInDemoAdmin('student@gmail.com')}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--status-error)] hover:underline"
              >
                <UserX className="w-3.5 h-3.5" />
                Verify Student Block (403)
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(ADMIN_ROLE_META) as AdminRole[]).map((roleKey) => {
                const staff = DEMO_STAFF_DIRECTORY.find((s) => s.role === roleKey);
                return (
                  <button
                    key={roleKey}
                    type="button"
                    disabled={!staff}
                    title={
                      staff
                        ? `Sign in as ${staff.name}`
                        : `No demo seat for ${ADMIN_ROLE_META[roleKey].label} — provision one in Staff & Roles`
                    }
                    onClick={() => {
                      if (!staff) return;
                      setSelectedRole(roleKey);
                      setEmail(staff.email);
                      void signInDemoAdmin(staff.email);
                    }}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${!staff
                        ? 'bg-[var(--bg-subtle)] text-[var(--text-disabled)] border-[var(--border-subtle)] cursor-not-allowed opacity-60'
                        : selectedRole === roleKey
                          ? 'bg-[#8B2CF5]/15 text-[#8B2CF5] dark:text-[#C98AFF] border-[#8B2CF5]/35'
                          : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[#8B2CF5]/30'
                      }`}
                  >
                    {ADMIN_ROLE_META[roleKey].shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
