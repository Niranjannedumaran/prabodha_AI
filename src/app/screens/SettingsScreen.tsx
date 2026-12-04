import React, { useState } from 'react';
import { Check, Crown, GraduationCap, LogOut } from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { Card, Badge, Avatar } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { Input, Textarea, Switch, Select } from '../../components/ui/FormControls';
import { StreamSelectorGrid } from '../components/StreamSelectorGrid';

export const SettingsScreen: React.FC = () => {
  const {
    profile,
    updateProfile,
    showToast,
    planTier,
    setPlanTier,
    subscription,
    openCheckout,
    authSession,
    signOut,
    navigateTo,
  } = useWorkspace();
  const { theme, setTheme, reducedMotion, setReducedMotion } = useTheme();

  const [form, setForm] = useState({
    name: profile.name,
    roleTitle: profile.roleTitle,
    intro: profile.intro,
    education: profile.education,
    experience: profile.experience,
  });
  const [nameError, setNameError] = useState('');
  const [notifDaily, setNotifDaily] = useState(true);
  const [notifAssess, setNotifAssess] = useState(true);
  const [learningPace, setLearningPace] = useState('steady');

  const isDirty =
    form.name !== profile.name ||
    form.roleTitle !== profile.roleTitle ||
    form.intro !== profile.intro ||
    form.education !== profile.education ||
    form.experience !== profile.experience;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setNameError('Display name is required.');
      return;
    }
    setNameError('');
    updateProfile(form);
  };

  const handleCancel = () => {
    setForm({
      name: profile.name,
      roleTitle: profile.roleTitle,
      intro: profile.intro,
      education: profile.education,
      experience: profile.experience,
    });
    setNameError('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Profile Form */}
      <Card padding="lg" className="lg:col-span-7">
        <form onSubmit={handleSave} className="space-y-5">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
            <div className="flex items-center gap-3">
              <Avatar name={form.name || profile.name} size="lg" />
              <div>
                <h2 className="type-section-title text-[var(--text-primary)]">Personal Profile</h2>
                <p className="text-xs text-[var(--text-muted)]">Used across your Growth Graph & Portfolio</p>
              </div>
            </div>
            {isDirty && <Badge tone="warning">Unsaved changes</Badge>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              value={form.name}
              error={nameError}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
            <Input
              label="Current Role / Focus"
              value={form.roleTitle}
              onChange={(e) => setForm((f) => ({ ...f, roleTitle: e.target.value }))}
            />
          </div>

          <Textarea
            label="Short Introduction"
            value={form.intro}
            onChange={(e) => setForm((f) => ({ ...f, intro: e.target.value }))}
          />

          <Input
            label="Education"
            value={form.education}
            onChange={(e) => setForm((f) => ({ ...f, education: e.target.value }))}
          />

          <Input
            label="Experience Summary"
            value={form.experience}
            onChange={(e) => setForm((f) => ({ ...f, experience: e.target.value }))}
          />

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-[var(--border-subtle)]">
            <Button type="button" variant="ghost" disabled={!isDirty} onClick={handleCancel}>
              Cancel
            </Button>
            <Button type="submit" disabled={!isDirty}>
              Save Profile
            </Button>
          </div>
        </form>
      </Card>

      {/* Plan UI Switcher + Preferences */}
      <div className="lg:col-span-5 space-y-6">
        <Card padding="lg" className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="type-section-title text-[var(--text-primary)]">Workspace Edition & Billing</h3>
              <p className="text-xs text-[var(--text-muted)]">
                Switch between Freemium, Student (30% off), and Pro UIs
              </p>
            </div>
            <Badge tone={planTier === 'free' ? 'neutral' : 'violet'}>
              {planTier === 'student' ? 'Student (-30%)' : planTier === 'pro' ? 'Pro' : 'Freemium'}
            </Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => setPlanTier('free')}
              className={`p-3 rounded-[12px] border text-left transition-all ${
                planTier === 'free'
                  ? 'border-[#8B2CF5] bg-[#E8D5FF]/35 dark:bg-[#8B2CF5]/20 ring-1 ring-[#8B2CF5]'
                  : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--text-primary)]">Freemium</span>
                {planTier === 'free' && <Check className="w-3.5 h-3.5 text-[#8B2CF5]" />}
              </div>
              <div className="font-mono text-[11px] text-[var(--text-muted)] mt-1">₹0 / mo</div>
            </button>

            <button
              type="button"
              onClick={() => setPlanTier('student')}
              className={`p-3 rounded-[12px] border text-left transition-all ${
                planTier === 'student'
                  ? 'border-[#8B2CF5] bg-[#8B2CF5]/15 ring-1 ring-[#8B2CF5]'
                  : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1">
                  <GraduationCap className="w-3.5 h-3.5 text-[#8B2CF5]" /> Student
                </span>
                {planTier === 'student' && <Check className="w-3.5 h-3.5 text-[#8B2CF5]" />}
              </div>
              <div className="font-mono text-[11px] text-[#8B2CF5] mt-1">₹349/mo (-30%)</div>
            </button>

            <button
              type="button"
              onClick={() => setPlanTier('pro')}
              className={`p-3 rounded-[12px] border text-left transition-all ${
                planTier === 'pro'
                  ? 'border-[#8B2CF5] bg-[#8B2CF5]/15 ring-1 ring-[#8B2CF5]'
                  : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1">
                  <Crown className="w-3.5 h-3.5 text-[#8B2CF5]" /> Pro
                </span>
                {planTier === 'pro' && <Check className="w-3.5 h-3.5 text-[#8B2CF5]" />}
              </div>
              <div className="font-mono text-[11px] text-[var(--text-muted)] mt-1">₹499 / mo</div>
            </button>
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
              <Button
                size="sm"
                variant="outline"
                onClick={() => navigateTo('admin')}
              >
                Open Admin Console
              </Button>
            </div>
          </div>
        </Card>

        <Card padding="lg" className="lg:col-span-2 space-y-4">
          <div>
            <h3 className="type-section-title text-[var(--text-primary)]">Academic Stream Switcher</h3>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Switch between CS, CA, Engineering, and Medical without losing skills, XP, or history.
            </p>
          </div>
          <StreamSelectorGrid />
        </Card>

        <Card padding="lg" className="space-y-4">
          <h3 className="type-section-title text-[var(--text-primary)]">Appearance & Accessibility</h3>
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
            description="Minimizes GSAP & UI transitions across the app"
          />
        </Card>

        <Card padding="lg" className="space-y-4">
          <h3 className="type-section-title text-[var(--text-primary)]">Learning & Notifications</h3>
          <Select
            label="Weekly Learning Pace"
            value={learningPace}
            onChange={(e) => {
              setLearningPace(e.target.value);
              showToast('Learning pace preference saved.');
            }}
            options={[
              { value: 'light', label: 'Light (2–3 hrs/week)' },
              { value: 'steady', label: 'Steady (5–7 hrs/week)' },
              { value: 'intensive', label: 'Intensive (10+ hrs/week)' },
            ]}
          />
          <Switch
            checked={notifDaily}
            onChange={setNotifDaily}
            label="Daily Priority Briefing"
            description="Surface one high-leverage action each morning"
          />
          <Switch
            checked={notifAssess}
            onChange={setNotifAssess}
            label="Skill Gap Reminders"
            description="Notify when an inferred skill needs assessment"
          />
          <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 text-xs">
            <div>
              <div className="font-semibold text-[var(--text-primary)]">Active Workspace Session</div>
              <div className="text-[var(--text-muted)]">
                {authSession
                  ? `Signed in (${authSession.email}) · Persists 10 min across browser restarts`
                  : 'Session active'}
              </div>
            </div>
            <Button
              size="sm"
              variant="danger"
              leftIcon={<LogOut className="w-3.5 h-3.5" />}
              onClick={signOut}
            >
              Sign Out
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};
