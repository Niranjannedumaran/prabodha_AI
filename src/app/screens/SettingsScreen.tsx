import React, { useState } from 'react';
import { Check, Crown } from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { Card, Badge, Avatar } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { Input, Textarea, Switch, Select } from '../../components/ui/FormControls';

export const SettingsScreen: React.FC = () => {
  const { profile, updateProfile, showToast, planTier, setPlanTier } = useWorkspace();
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
              <h3 className="type-section-title text-[var(--text-primary)]">Workspace UI Edition</h3>
              <p className="text-xs text-[var(--text-muted)]">Switch live between Free Tier and Student / Pro UI</p>
            </div>
            <Badge tone={planTier === 'pro' ? 'violet' : 'neutral'}>
              {planTier === 'pro' ? 'Student / Pro' : 'Free Tier'}
            </Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setPlanTier('free')}
              className={`p-3.5 rounded-[12px] border text-left transition-all ${
                planTier === 'free'
                  ? 'border-[#8B2CF5] bg-[#E8D5FF]/35 dark:bg-[#8B2CF5]/20 ring-1 ring-[#8B2CF5]'
                  : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-[var(--text-primary)]">Free Tier</span>
                {planTier === 'free' && <Check className="w-4 h-4 text-[#8B2CF5]" />}
              </div>
              <ul className="mt-2 space-y-1 text-[11px] text-[var(--text-secondary)]">
                <li>• Starter Overview UI</li>
                <li>• 5 AI Mentor prompts / day</li>
                <li>• Core Learn & Roadmap</li>
              </ul>
            </button>

            <button
              type="button"
              onClick={() => setPlanTier('pro')}
              className={`p-3.5 rounded-[12px] border text-left transition-all ${
                planTier === 'pro'
                  ? 'border-[#8B2CF5] bg-[#8B2CF5]/15 ring-1 ring-[#8B2CF5]'
                  : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5">
                  <Crown className="w-3.5 h-3.5 text-[#8B2CF5] dark:text-[#D7FF00]" />
                  Student / Pro
                </span>
                {planTier === 'pro' && <Check className="w-4 h-4 text-[#8B2CF5]" />}
              </div>
              <ul className="mt-2 space-y-1 text-[11px] text-[var(--text-secondary)]">
                <li>• Capability Matrix & CSV Export</li>
                <li>• Unlimited AI Modes & Voice</li>
                <li>• Full Analytics & Focus Timer</li>
              </ul>
            </button>
          </div>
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
        </Card>
      </div>
    </div>
  );
};
