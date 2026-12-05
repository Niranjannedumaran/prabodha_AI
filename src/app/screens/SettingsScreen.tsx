import React, { useState } from 'react';
import {
  Bell,
  Calendar,
  Check,
  Code2,
  Crown,
  Database,
  Download,
  ExternalLink,
  FileJson,
  Fingerprint,
  Globe,
  GraduationCap,
  KeyRound,
  Link2,
  Lock,
  LogOut,
  Mail,
  Palette,
  ShieldCheck,
  Sparkles,
  Trash2,
  User,
} from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { ACADEMIC_STREAMS } from '../../data/streamsData';
import { CAREER_ROLES } from '../../data/prabodhaData';
import { exportFocusReminderICS, exportWorkspaceDataJSON, clearPrabodhaLocalData } from '../../utils/exportReport';
import { DpdpNoticeModal, DATA_FIDUCIARY } from '../components/DpdpNoticeModal';
import { TermsOfUseModal } from '../components/TermsOfUseModal';
import { Avatar, Badge, Card, Tabs } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { Input, Switch, Select } from '../../components/ui/FormControls';

type SettingsTab = 'account' | 'security' | 'preferences' | 'notifications' | 'integrations' | 'data';

type DisplayPrefs = {
  learningPace: 'light' | 'steady' | 'intensive';
  language: string;
  compactMode: boolean;
  timezone: string;
};

type PrivacyPrefs = {
  twoFactor: boolean;
  sessionTimeout: '15' | '30' | '60' | 'never';
  analyticsOptOut: boolean;
  personalization: boolean;
  dataSharing: boolean;
  publicProfile: boolean;
  emailDigest: boolean;
};

const DEFAULT_DISPLAY_PREFS: DisplayPrefs = {
  learningPace: 'steady',
  language: 'English',
  compactMode: false,
  timezone: 'Asia/Kolkata',
};

const DEFAULT_PRIVACY_PREFS: PrivacyPrefs = {
  twoFactor: false,
  sessionTimeout: '30',
  analyticsOptOut: false,
  personalization: true,
  dataSharing: false,
  publicProfile: false,
  emailDigest: false,
};

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be unavailable in private or restricted contexts.
  }
}

export const SettingsScreen: React.FC = () => {
  const {
    profile,
    showToast,
    planTier,
    setPlanTier,
    subscription,
    openCheckout,
    authSession,
    signOut,
    navigateTo,
    notificationPrefs,
    updateNotificationPrefs,
    resetDemoState,
    academicStream,
    replayProductTour,
  } = useWorkspace();
  const { theme, setTheme, reducedMotion, setReducedMotion } = useTheme();

  const [tab, setTab] = useState<SettingsTab>('account');
  const [displayPrefs, setDisplayPrefs] = useState<DisplayPrefs>(() =>
    loadJSON('prabodha_display_prefs', DEFAULT_DISPLAY_PREFS)
  );
  const [privacyPrefs, setPrivacyPrefs] = useState<PrivacyPrefs>(() =>
    loadJSON('prabodha_privacy_prefs', DEFAULT_PRIVACY_PREFS)
  );
  const [passwordForm, setPasswordForm] = useState({ current: '', next: '', confirm: '' });
  const [passwordError, setPasswordError] = useState('');
  const [legalModal, setLegalModal] = useState<'terms' | 'privacy' | null>(null);

  const targetRole = CAREER_ROLES.find((r) => r.id === profile.targetCareerId)?.title ?? profile.roleTitle;
  const streamMeta = ACADEMIC_STREAMS.find((s) => s.id === academicStream);

  const updateDisplayPrefs = (patch: Partial<DisplayPrefs>, message?: string) => {
    setDisplayPrefs((prev) => {
      const next = { ...prev, ...patch };
      saveJSON('prabodha_display_prefs', next);
      return next;
    });
    if (message) showToast(message);
  };

  const updatePrivacyPrefs = (patch: Partial<PrivacyPrefs>, message?: string) => {
    setPrivacyPrefs((prev) => {
      const next = { ...prev, ...patch };
      saveJSON('prabodha_privacy_prefs', next);
      return next;
    });
    if (message) showToast(message);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordForm.current) {
      setPasswordError('Enter your current password to continue.');
      return;
    }
    if (passwordForm.next.length < 8) {
      setPasswordError('New password must be at least 8 characters.');
      return;
    }
    if (passwordForm.next !== passwordForm.confirm) {
      setPasswordError('New passwords do not match.');
      return;
    }
    setPasswordError('');
    setPasswordForm({ current: '', next: '', confirm: '' });
    showToast('Password change is simulated locally; no backend auth service is connected.');
  };

  const handleResetDemo = () => {
    resetDemoState();
    showToast('Demo workspace reset to baseline data.');
  };

  const handleClearLocalData = () => {
    const ok = window.confirm('This will erase local Prabodha data and sign you out. Continue?');
    if (!ok) return;
    clearPrabodhaLocalData();
    signOut();
    window.location.reload();
  };

  const linkStatus = (url?: string) => (url ? 'Connected' : 'Not linked');

  return (
    <div className="space-y-6">
      <Card padding="lg" className="relative overflow-hidden border-[var(--border-strong)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#8B2CF5]/15 blur-3xl"
        />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <Badge tone="violet">Platform Controls</Badge>
            <h2 className="font-display font-bold text-2xl tracking-tight text-[var(--text-primary)]">
              Settings
            </h2>
            <p className="text-sm text-[var(--text-muted)]">
              Account, security, privacy, preferences, integrations and local data controls.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={planTier === 'free' ? 'neutral' : 'violet'}>
              {planTier === 'student' ? 'Student (-30%)' : planTier === 'pro' ? 'Pro' : 'Freemium'}
            </Badge>
            <Button size="sm" variant="secondary" leftIcon={<Sparkles className="w-3.5 h-3.5" />} onClick={replayProductTour}>
              Product Tour
            </Button>
            <Button size="sm" variant="outline" leftIcon={<User className="w-3.5 h-3.5" />} onClick={() => navigateTo('profile')}>
              Edit Profile
            </Button>
          </div>
        </div>
      </Card>

      <Tabs
        activeId={tab}
        onChange={(id) => setTab(id as SettingsTab)}
        items={[
          { id: 'account', label: 'Account & Billing', icon: <User className="w-3.5 h-3.5" /> },
          { id: 'security', label: 'Security & Privacy', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
          { id: 'preferences', label: 'Preferences', icon: <Palette className="w-3.5 h-3.5" /> },
          { id: 'notifications', label: 'Notifications', icon: <Bell className="w-3.5 h-3.5" /> },
          { id: 'integrations', label: 'Integrations', icon: <Link2 className="w-3.5 h-3.5" /> },
          { id: 'data', label: 'Data & Danger', icon: <Database className="w-3.5 h-3.5" /> },
        ]}
      />

      {tab === 'account' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <Card padding="lg" className="lg:col-span-7 space-y-5">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-3">
                <Avatar name={profile.name} size="lg" />
                <div>
                  <h3 className="type-section-title text-[var(--text-primary)]">Account Identity</h3>
                  <p className="text-xs text-[var(--text-muted)]">Read-only summary — edit personal details in Profile.</p>
                </div>
              </div>
              <Badge tone="info">Local Session</Badge>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-3 rounded-[10px] bg-[var(--bg-subtle)]">
                <div className="type-label text-[var(--text-muted)]">Display Name</div>
                <div className="font-semibold text-[var(--text-primary)] mt-1">{profile.name}</div>
              </div>
              <div className="p-3 rounded-[10px] bg-[var(--bg-subtle)]">
                <div className="type-label text-[var(--text-muted)]">Account Email</div>
                <div className="font-semibold text-[var(--text-primary)] mt-1">{profile.email || authSession?.email || '—'}</div>
              </div>
              <div className="p-3 rounded-[10px] bg-[var(--bg-subtle)]">
                <div className="type-label text-[var(--text-muted)]">Current Focus</div>
                <div className="font-semibold text-[var(--text-primary)] mt-1">{profile.roleTitle}</div>
              </div>
              <div className="p-3 rounded-[10px] bg-[var(--bg-subtle)]">
                <div className="type-label text-[var(--text-muted)]">Target Direction</div>
                <div className="font-semibold text-[var(--text-primary)] mt-1">{targetRole}</div>
              </div>
              <div className="p-3 rounded-[10px] bg-[var(--bg-subtle)]">
                <div className="type-label text-[var(--text-muted)]">Education</div>
                <div className="font-semibold text-[var(--text-primary)] mt-1">{profile.education}</div>
              </div>
              <div className="p-3 rounded-[10px] bg-[var(--bg-subtle)]">
                <div className="type-label text-[var(--text-muted)]">Academic Stream</div>
                <div className="font-semibold text-[var(--text-primary)] mt-1">{streamMeta?.name ?? academicStream.toUpperCase()}</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--border-subtle)] text-xs">
              <span className="text-[var(--text-muted)]">
                {authSession
                  ? `Signed in as ${authSession.email} · Session persists for the demo TTL.`
                  : 'No authenticated session metadata available.'}
              </span>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="secondary" onClick={() => navigateTo('profile')}>
                  Open Profile
                </Button>
                <Button size="sm" variant="danger" leftIcon={<LogOut className="w-3.5 h-3.5" />} onClick={signOut}>
                  Sign Out
                </Button>
              </div>
            </div>
          </Card>

          <div className="lg:col-span-5 space-y-6">
            <Card padding="lg" className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="type-section-title text-[var(--text-primary)]">Workspace Edition & Billing</h3>
                  <p className="text-xs text-[var(--text-muted)]">Plan controls and payment simulation.</p>
                </div>
                <Badge tone={planTier === 'free' ? 'neutral' : 'violet'}>
                  {planTier === 'student' ? 'Student (-30%)' : planTier === 'pro' ? 'Pro' : 'Freemium'}
                </Badge>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {(
                  [
                    { id: 'free' as const, label: 'Freemium', price: '₹0 / mo', icon: <User className="w-3.5 h-3.5" /> },
                    { id: 'student' as const, label: 'Student', price: '₹349/mo (-30%)', icon: <GraduationCap className="w-3.5 h-3.5" /> },
                    { id: 'pro' as const, label: 'Pro', price: '₹499 / mo', icon: <Crown className="w-3.5 h-3.5" /> },
                  ]
                ).map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setPlanTier(plan.id)}
                    className={`p-3 rounded-[12px] border text-left transition-all ${
                      planTier === plan.id
                        ? 'border-[#8B2CF5] bg-[#E8D5FF]/35 dark:bg-[#8B2CF5]/20 ring-1 ring-[#8B2CF5]'
                        : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1">
                        {plan.icon} {plan.label}
                      </span>
                      {planTier === plan.id && <Check className="w-3.5 h-3.5 text-[#8B2CF5]" />}
                    </div>
                    <div className="font-mono text-[11px] text-[var(--text-muted)] mt-1">{plan.price}</div>
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-[10px] bg-[var(--bg-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[var(--text-secondary)]">
                  {subscription
                    ? `Active payment: ${subscription.detail} (${subscription.txId})`
                    : 'No active Card or UPI method linked yet.'}
                </span>
                <Button size="sm" variant="primary" onClick={() => openCheckout('student')}>
                  {subscription ? 'Change Card / UPI' : 'Open Payment Checkout'}
                </Button>
              </div>

              <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2 text-xs">
                <div className="font-semibold text-[var(--text-primary)]">Payment History & Institutional Plans</div>
                {subscription ? (
                  <div className="p-2.5 rounded-[9px] border border-[var(--border-subtle)] flex items-center justify-between">
                    <span>{subscription.tier === 'student' ? 'Student Pro (-30%)' : 'Pro Edition'} · {subscription.detail}</span>
                    <span className="font-mono text-[#10B981]">₹{subscription.amountPaid} · {subscription.date}</span>
                  </div>
                ) : (
                  <div className="text-[var(--text-muted)]">No paid invoices recorded in this local session yet.</div>
                )}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="text-[var(--text-muted)]">College & Institutional Cohort Licensing available on request.</span>
                  <Button size="sm" variant="outline" onClick={() => navigateTo('admin')}>
                    Open Admin Console
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}

      {tab === 'security' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <Card padding="lg" className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-[var(--border-subtle)]">
              <div className="w-10 h-10 rounded-[12px] bg-[#8B2CF5]/15 text-[#8B2CF5] grid place-items-center">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h3 className="type-section-title text-[var(--text-primary)]">Password & Sign-In Security</h3>
                <p className="text-xs text-[var(--text-muted)]">Local credential controls only; no backend auth provider is connected.</p>
              </div>
            </div>
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <Input
                label="Current Password"
                type="password"
                value={passwordForm.current}
                onChange={(e) => setPasswordForm((f) => ({ ...f, current: e.target.value }))}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="New Password"
                  type="password"
                  value={passwordForm.next}
                  onChange={(e) => setPasswordForm((f) => ({ ...f, next: e.target.value }))}
                />
                <Input
                  label="Confirm New Password"
                  type="password"
                  value={passwordForm.confirm}
                  error={passwordError}
                  onChange={(e) => setPasswordForm((f) => ({ ...f, confirm: e.target.value }))}
                />
              </div>
              <div className="flex justify-end">
                <Button type="submit" variant="primary" leftIcon={<Lock className="w-4 h-4" />}>
                  Update Password
                </Button>
              </div>
            </form>
          </Card>

          <div className="lg:col-span-5 space-y-6">
            <Card padding="lg" className="space-y-4">
              <h3 className="type-section-title text-[var(--text-primary)]">Session & Access</h3>
              <Switch
                checked={privacyPrefs.twoFactor}
                onChange={(val) => updatePrivacyPrefs({ twoFactor: val }, val ? 'Two-factor preference enabled locally.' : 'Two-factor preference disabled locally.')}
                label="Two-Factor Authentication"
                description="Requires backend auth to enforce; stored as a local preference only."
              />
              <Select
                label="Session Timeout"
                value={privacyPrefs.sessionTimeout}
                onChange={(e) =>
                  updatePrivacyPrefs(
                    { sessionTimeout: e.target.value as PrivacyPrefs['sessionTimeout'] },
                    'Session timeout preference saved.'
                  )
                }
                options={[
                  { value: '15', label: '15 minutes' },
                  { value: '30', label: '30 minutes' },
                  { value: '60', label: '60 minutes' },
                  { value: 'never', label: 'Never (demo session)' },
                ]}
              />
              <div className="p-3 rounded-[10px] bg-[var(--bg-subtle)] text-xs text-[var(--text-secondary)]">
                Active session: {authSession ? authSession.email : 'local demo'} · Auth TTL is 10 minutes.
              </div>
            </Card>

            <Card padding="lg" className="space-y-4">
              <h3 className="type-section-title text-[var(--text-primary)]">Privacy Controls</h3>
              <Switch
                checked={privacyPrefs.analyticsOptOut}
                onChange={(val) => updatePrivacyPrefs({ analyticsOptOut: val }, val ? 'Analytics sharing disabled locally.' : 'Analytics sharing enabled locally.')}
                label="Opt out of analytics"
                description="Local-only flag; no telemetry is sent from this demo."
              />
              <Switch
                checked={privacyPrefs.personalization}
                onChange={(val) => updatePrivacyPrefs({ personalization: val }, val ? 'Personalization enabled.' : 'Personalization paused.')}
                label="Personalized recommendations"
                description="Allow stream, role and skill signals to shape suggestions."
              />
              <Switch
                checked={privacyPrefs.dataSharing}
                onChange={(val) => updatePrivacyPrefs({ dataSharing: val }, val ? 'Data sharing preference enabled locally.' : 'Data sharing preference disabled locally.')}
                label="Share anonymized progress"
                description="Stored locally only; requires backend consent before real sharing."
              />
              <Switch
                checked={privacyPrefs.publicProfile}
                onChange={(val) => updatePrivacyPrefs({ publicProfile: val }, val ? 'Public profile flag enabled locally.' : 'Public profile flag disabled locally.')}
                label="Public profile visibility"
                description="Controls whether profile evidence can be showcased publicly."
              />
            </Card>
          </div>
        </div>
      )}

      {tab === 'preferences' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <Card padding="lg" className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-[var(--border-subtle)]">
              <div className="w-10 h-10 rounded-[12px] bg-[#8B2CF5]/15 text-[#8B2CF5] grid place-items-center">
                <Palette className="w-5 h-5" />
              </div>
              <div>
                <h3 className="type-section-title text-[var(--text-primary)]">Appearance & Accessibility</h3>
                <p className="text-xs text-[var(--text-muted)]">Theme and motion preferences apply immediately.</p>
              </div>
            </div>
            <Select
              label="Color Theme"
              value={theme}
              onChange={(e) => {
                setTheme(e.target.value as 'light' | 'dark');
                showToast(`Switched to ${e.target.value} theme.`);
              }}
              options={[
                { value: 'light', label: 'Warm White (Light)' },
                { value: 'dark', label: 'Obsidian Violet (Dark)' },
              ]}
            />
            <Switch
              checked={reducedMotion}
              onChange={(val) => {
                setReducedMotion(val);
                showToast(val ? 'Reduced motion enabled.' : 'Standard motion enabled.');
              }}
              label="Reduce Motion"
              description="Minimizes transitions across the app for accessibility."
            />
            <Switch
              checked={displayPrefs.compactMode}
              onChange={(val) => updateDisplayPrefs({ compactMode: val }, val ? 'Compact mode enabled.' : 'Comfortable density enabled.')}
              label="Compact density"
              description="Local preference; dense cards are not yet globally applied."
            />
          </Card>

          <div className="lg:col-span-5 space-y-6">
            <Card padding="lg" className="space-y-4">
              <h3 className="type-section-title text-[var(--text-primary)]">Learning Defaults</h3>
              <Select
                label="Weekly Learning Pace"
                value={displayPrefs.learningPace}
                onChange={(e) =>
                  updateDisplayPrefs(
                    { learningPace: e.target.value as DisplayPrefs['learningPace'] },
                    'Learning pace preference saved.'
                  )
                }
                options={[
                  { value: 'light', label: 'Light (2–3 hrs/week)' },
                  { value: 'steady', label: 'Steady (5–7 hrs/week)' },
                  { value: 'intensive', label: 'Intensive (10+ hrs/week)' },
                ]}
              />
              <Select
                label="Interface Language"
                value={displayPrefs.language}
                onChange={(e) => updateDisplayPrefs({ language: e.target.value }, 'Language preference saved locally.')}
                options={[
                  { value: 'English', label: 'English' },
                  { value: 'Hindi', label: 'Hindi' },
                  { value: 'Tamil', label: 'Tamil' },
                  { value: 'Telugu', label: 'Telugu' },
                ]}
              />
              <Select
                label="Timezone"
                value={displayPrefs.timezone}
                onChange={(e) => updateDisplayPrefs({ timezone: e.target.value }, 'Timezone preference saved locally.')}
                options={[
                  { value: 'Asia/Kolkata', label: 'Asia/Kolkata (IST)' },
                  { value: 'UTC', label: 'UTC' },
                  { value: 'America/New_York', label: 'America/New_York' },
                  { value: 'Europe/London', label: 'Europe/London' },
                ]}
              />
            </Card>

            <Card padding="lg" className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="type-section-title text-[var(--text-primary)]">Academic Stream</h3>
                  <p className="text-xs text-[var(--text-muted)]">Managed in Profile so stream changes stay with identity context.</p>
                </div>
                <Badge tone="violet">{streamMeta?.name ?? academicStream.toUpperCase()}</Badge>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(streamMeta?.subjects ?? []).slice(0, 5).map((s) => (
                  <span key={s} className="px-2 py-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[10px] font-medium text-[var(--text-secondary)]">
                    {s}
                  </span>
                ))}
              </div>
              <Button size="sm" variant="secondary" onClick={() => navigateTo('profile')}>
                Manage Stream in Profile
              </Button>
            </Card>
          </div>
        </div>
      )}

      {tab === 'notifications' && (
        <Card padding="lg" className="max-w-3xl space-y-5">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
            <div>
              <h3 className="type-section-title text-[var(--text-primary)]">Notification Preferences</h3>
              <p className="text-xs text-[var(--text-muted)]">Persisted locally and used to filter in-app notifications.</p>
            </div>
            <Badge tone="violet">{Object.values(notificationPrefs).filter(Boolean).length} active</Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Switch checked={notificationPrefs.dailyPriorities} onChange={(val) => { updateNotificationPrefs({ dailyPriorities: val }); showToast(val ? 'Daily priority alerts enabled.' : 'Daily priority alerts paused.'); }} label="Daily Priority Briefing" description="Surface one high-leverage action each morning" />
            <Switch checked={notificationPrefs.skillGapAlerts} onChange={(val) => { updateNotificationPrefs({ skillGapAlerts: val }); showToast(val ? 'Skill gap reminders enabled.' : 'Skill gap reminders paused.'); }} label="Skill Gap Reminders" description="Notify when an inferred skill needs assessment" />
            <Switch checked={notificationPrefs.jobAlerts} onChange={(val) => { updateNotificationPrefs({ jobAlerts: val }); showToast(val ? 'Job & application alerts enabled.' : 'Job & application alerts paused.'); }} label="Job & Application Alerts" description="Notify on saved matches, stage changes, and follow-ups" />
            <Switch checked={notificationPrefs.interviewReminders} onChange={(val) => { updateNotificationPrefs({ interviewReminders: val }); showToast(val ? 'Interview reminders enabled.' : 'Interview reminders paused.'); }} label="Interview Reminders" description="Remind you before mock sessions and deadlines" />
            <Switch checked={notificationPrefs.roadmapMilestones} onChange={(val) => { updateNotificationPrefs({ roadmapMilestones: val }); showToast(val ? 'Roadmap milestone alerts enabled.' : 'Roadmap milestone alerts paused.'); }} label="Roadmap Milestone Alerts" description="Notify when checkpoints or milestones complete" />
            <Switch checked={notificationPrefs.weeklySummary} onChange={(val) => { updateNotificationPrefs({ weeklySummary: val }); showToast(val ? 'Weekly summary enabled.' : 'Weekly summary paused.'); }} label="Weekly Growth Summary" description="Receive a weekly readiness and focus digest" />
            <Switch checked={privacyPrefs.emailDigest} onChange={(val) => updatePrivacyPrefs({ emailDigest: val }, val ? 'Email digest preference enabled locally.' : 'Email digest preference disabled locally.')} label="Email Digest" description="Requires backend mailer; stored as a local preference." />
          </div>
        </Card>
      )}

      {tab === 'integrations' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <Card padding="lg" className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-[var(--border-subtle)]">
              <div className="w-10 h-10 rounded-[12px] bg-[#8B2CF5]/15 text-[#8B2CF5] grid place-items-center">
                <Link2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="type-section-title text-[var(--text-primary)]">External Accounts & Links</h3>
                <p className="text-xs text-[var(--text-muted)]">Status is derived from Profile links; edit URLs in Profile.</p>
              </div>
            </div>
            {(
              [
                { label: 'GitHub', value: profile.githubUrl, icon: <Code2 className="w-4 h-4" />, tone: 'violet' as const },
                { label: 'LinkedIn', value: profile.linkedinUrl, icon: <Globe className="w-4 h-4" />, tone: 'neutral' as const },
                { label: 'Portfolio', value: profile.portfolioUrl, icon: <ExternalLink className="w-4 h-4" />, tone: 'lime' as const },
              ]
            ).map((item) => (
              <div key={item.label} className="p-3 rounded-[10px] border border-[var(--border-subtle)] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-[10px] bg-[var(--bg-subtle)] grid place-items-center text-[#8B2CF5]">{item.icon}</div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[var(--text-primary)]">{item.label}</div>
                    <div className="text-xs text-[var(--text-muted)] truncate">{item.value || 'No URL saved'}</div>
                  </div>
                </div>
                <Badge tone={item.value ? 'success' : 'neutral'}>{linkStatus(item.value)}</Badge>
              </div>
            ))}
            <div className="flex justify-end">
              <Button size="sm" variant="secondary" onClick={() => navigateTo('profile')}>
                Manage Links in Profile
              </Button>
            </div>
          </Card>

          <div className="lg:col-span-5 space-y-6">
            <Card padding="lg" className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[12px] bg-[#D7FF00]/20 text-[#4D7C0F] dark:text-[#D7FF00] grid place-items-center">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="type-section-title text-[var(--text-primary)]">Calendar & Reminders</h3>
                  <p className="text-xs text-[var(--text-muted)]">Export a focus reminder to your calendar app.</p>
                </div>
              </div>
              <Button
                size="sm"
                variant="primary"
                leftIcon={<Download className="w-4 h-4" />}
                onClick={() => {
                  exportFocusReminderICS(profile.name, 25);
                  showToast('Focus reminder .ics downloaded.');
                }}
              >
                Export Focus Reminder (.ics)
              </Button>
              <div className="text-xs text-[var(--text-muted)]">Creates a 25-minute protected focus block for tomorrow at 15:00 local time.</div>
            </Card>

            <Card padding="lg" className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[12px] bg-[#8B2CF5]/15 text-[#8B2CF5] grid place-items-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="type-section-title text-[var(--text-primary)]">Email Digest</h3>
                  <p className="text-xs text-[var(--text-muted)]">No mailer is connected; this stores intent only.</p>
                </div>
              </div>
              <Switch
                checked={privacyPrefs.emailDigest}
                onChange={(val) => updatePrivacyPrefs({ emailDigest: val }, val ? 'Email digest preference enabled locally.' : 'Email digest preference disabled locally.')}
                label="Weekly email digest"
                description="Would send readiness, jobs and roadmap summaries once a backend mailer exists."
              />
            </Card>
          </div>
        </div>
      )}

      {tab === 'data' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <Card padding="lg" className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-[var(--border-subtle)]">
              <div className="w-10 h-10 rounded-[12px] bg-[#8B2CF5]/15 text-[#8B2CF5] grid place-items-center">
                <FileJson className="w-5 h-5" />
              </div>
              <div>
                <h3 className="type-section-title text-[var(--text-primary)]">Export & Backup</h3>
                <p className="text-xs text-[var(--text-muted)]">Download local workspace state and preferences.</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="primary"
                leftIcon={<Download className="w-4 h-4" />}
                onClick={() => {
                  exportWorkspaceDataJSON(profile.name);
                  showToast('Workspace JSON export downloaded.');
                }}
              >
                Export Workspace JSON
              </Button>
              <Button
                size="sm"
                variant="secondary"
                leftIcon={<Calendar className="w-4 h-4" />}
                onClick={() => {
                  exportFocusReminderICS(profile.name, 25);
                  showToast('Focus reminder .ics downloaded.');
                }}
              >
                Export Calendar Reminder
              </Button>
            </div>
            <div className="text-xs text-[var(--text-muted)]">
              Export includes workspace state and local preferences. Auth session tokens are included only as stored locally and should be treated as sensitive.
            </div>
          </Card>

          <div className="lg:col-span-5 space-y-6">
            <Card padding="lg" className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[12px] bg-[#F59E0B]/15 text-[#B45309] dark:text-[#FBBF24] grid place-items-center">
                  <Fingerprint className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="type-section-title text-[var(--text-primary)]">Reset Demo Data</h3>
                  <p className="text-xs text-[var(--text-muted)]">Restore baseline skills, roadmap and demo records.</p>
                </div>
              </div>
              <Button size="sm" variant="secondary" onClick={handleResetDemo}>
                Reset Demo State
              </Button>
            </Card>

            <Card padding="lg" className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[12px] bg-[#8B2CF5]/15 text-[#8B2CF5] grid place-items-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="type-section-title text-[var(--text-primary)]">Legal & Grievance</h3>
                  <p className="text-xs text-[var(--text-muted)]">{DATA_FIDUCIARY} · Incorporated in India</p>
                </div>
              </div>
              <div className="space-y-2 text-xs text-[var(--text-secondary)]">
                <div className="p-2.5 rounded-[9px] bg-[var(--bg-subtle)]">
                  <span className="font-semibold text-[var(--text-primary)]">Grievance Officer:</span> Data Protection
                  Cell · <span className="text-[#8B2CF5] font-medium">privacy@prabodha.ai</span> — acknowledged within
                  24h, resolved within 30 days (DPDP Act, 2023).
                </div>
                <div className="p-2.5 rounded-[9px] bg-[var(--bg-subtle)]">
                  <span className="font-semibold text-[var(--text-primary)]">Content reports & takedown:</span> Use the
                  Report button on community posts or email{' '}
                  <span className="text-[#8B2CF5] font-medium">legal@prabodha.ai</span>. Valid court orders are actioned
                  within 36 hours (IT Rules, 2021).
                </div>
                <div className="p-2.5 rounded-[9px] bg-[var(--bg-subtle)]">
                  <span className="font-semibold text-[var(--text-primary)]">Copyright complaints:</span> All platform
                  content is original or licensed. Report infringement to{' '}
                  <span className="text-[#8B2CF5] font-medium">legal@prabodha.ai</span> with the work and URL.
                </div>
                <div className="p-2.5 rounded-[9px] bg-[var(--bg-subtle)]">
                  <span className="font-semibold text-[var(--text-primary)]">Security:</span> Suspected vulnerabilities
                  or data breaches: <span className="text-[#8B2CF5] font-medium">security@prabodha.ai</span>. Incidents
                  are reported to CERT-In within mandated timelines.
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <Button size="sm" variant="secondary" onClick={() => setLegalModal('terms')}>
                  Terms of Use
                </Button>
                <Button size="sm" variant="secondary" onClick={() => setLegalModal('privacy')}>
                  Privacy Notice (DPDP)
                </Button>
              </div>
            </Card>

            <Card padding="lg" className="space-y-4 border-[#EF4444]/40">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[12px] bg-[#EF4444]/15 text-[#DC2626] grid place-items-center">
                  <Trash2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="type-section-title text-[var(--text-primary)]">Erase Local Data</h3>
                  <p className="text-xs text-[var(--text-muted)]">Signs out and removes all Prabodha local storage keys.</p>
                </div>
              </div>
              <Button size="sm" variant="danger" leftIcon={<Trash2 className="w-3.5 h-3.5" />} onClick={handleClearLocalData}>
                Erase & Sign Out
              </Button>
            </Card>
          </div>
        </div>
      )}

      <TermsOfUseModal open={legalModal === 'terms'} onClose={() => setLegalModal(null)} />
      <DpdpNoticeModal open={legalModal === 'privacy'} onClose={() => setLegalModal(null)} />
    </div>
  );
};
