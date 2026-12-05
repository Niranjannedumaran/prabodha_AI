import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  CheckCircle2,
  Compass,
  Edit3,
  Flame,
  FileText,
  Globe,
  GraduationCap,
  Landmark,
  Link2,
  Mail,
  MapPin,
  MessageSquare,
  Plus,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Code2,
  Calculator,
  Trophy,
  X,
} from 'lucide-react';
import { CAREER_ROLES, CareerDomain } from '../../data/prabodhaData';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Avatar, Badge, Card, ProgressBar, Tabs } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { Input, Textarea, Checkbox } from '../../components/ui/FormControls';
import { StreamSelectorGrid } from '../components/StreamSelectorGrid';

const DOMAIN_OPTIONS: {
  id: 'All' | CareerDomain;
  label: string;
  subtitle: string;
  icon: React.ReactNode;
}[] = [
  { id: 'All', label: 'All Tracks', subtitle: 'Every career & exam', icon: <Compass className="w-3.5 h-3.5" /> },
  { id: 'CS & Governance', label: 'CS & Governance', subtitle: 'Company Secretary & Compliance', icon: <Landmark className="w-3.5 h-3.5" /> },
  { id: 'CA & Finance', label: 'CA & Finance', subtitle: 'ICAI CA, Audit, Tax', icon: <Calculator className="w-3.5 h-3.5" /> },
  { id: 'Medical', label: 'Medical', subtitle: 'MBBS, NEET PG / UG', icon: <Stethoscope className="w-3.5 h-3.5" /> },
  {
    id: 'Govt & Exams',
    label: 'Govt & Competitive',
    subtitle: 'Bank, GATE, JEE, UPSC',
    icon: <Landmark className="w-3.5 h-3.5" />,
  },
];

type ProfileTab = 'overview' | 'career' | 'experience' | 'documents';

export const ProfileScreen: React.FC = () => {
  const {
    profile,
    updateProfile,
    setTargetCareer,
    skills,
    evidence,
    streakDays,
    xp,
    level,
    levelTitle,
    earnedBadges,
    planTier,
    navigateTo,
    askMentorAbout,
    showToast,
    goals,
    addGoal,
    toggleGoal,
    workExperiences,
    addWorkExperience,
    certifications,
    addCertification,
    uploadedDocs,
    addUploadedDoc,
  } = useWorkspace();

  const targetRole = CAREER_ROLES.find((r) => r.id === profile.targetCareerId) ?? CAREER_ROLES[0];
  const [domainFilter, setDomainFilter] = useState<'All' | CareerDomain>('All');
  const [editing, setEditing] = useState(false);
  const [tab, setTab] = useState<ProfileTab>('overview');
  const [newTag, setNewTag] = useState('');
  const [nameErr, setNameErr] = useState('');
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalHorizon, setNewGoalHorizon] = useState<'Short-Term' | 'Long-Term'>('Short-Term');
  const [newExpRole, setNewExpRole] = useState('');
  const [newExpOrg, setNewExpOrg] = useState('');
  const [newCertTitle, setNewCertTitle] = useState('');

  const [draft, setDraft] = useState({
    name: profile.name,
    roleTitle: profile.roleTitle,
    location: profile.location ?? '',
    email: profile.email ?? '',
    education: profile.education,
    experience: profile.experience,
    intro: profile.intro,
    targetDate: profile.targetDate,
    linkedinUrl: profile.linkedinUrl ?? '',
    githubUrl: profile.githubUrl ?? '',
    portfolioUrl: profile.portfolioUrl ?? '',
    interests: profile.interests,
  });

  const avgReadiness = Math.round(
    skills.reduce((sum, s) => sum + s.currentLevel, 0) / Math.max(1, skills.length)
  );
  const verifiedSkillsCount = skills.filter(
    (s) => s.state === 'Independently verified' || s.state === 'Evidence supported'
  ).length;
  const unlockedBadgesCount = earnedBadges.filter((b) => b.earned).length;

  const visibleRoles =
    domainFilter === 'All'
      ? CAREER_ROLES
      : CAREER_ROLES.filter((r) => r.domain === domainFilter);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (draft.name.trim().length < 2) {
      setNameErr('Full name must be at least 2 characters.');
      return;
    }
    setNameErr('');
    updateProfile({
      name: draft.name.trim(),
      roleTitle: draft.roleTitle.trim(),
      location: draft.location.trim(),
      email: draft.email.trim(),
      education: draft.education.trim(),
      experience: draft.experience.trim(),
      intro: draft.intro.trim(),
      targetDate: draft.targetDate.trim(),
      linkedinUrl: draft.linkedinUrl.trim(),
      githubUrl: draft.githubUrl.trim(),
      portfolioUrl: draft.portfolioUrl.trim(),
      interests: draft.interests,
    });
    setEditing(false);
  };

  const addInterest = () => {
    const cleaned = newTag.trim();
    if (!cleaned || draft.interests.includes(cleaned)) return;
    setDraft((prev) => ({ ...prev, interests: [...prev.interests, cleaned] }));
    setNewTag('');
  };

  return (
    <div className="space-y-6">
      {/* 1. Executive Profile Banner */}
      <Card padding="lg" className="relative overflow-hidden border-[var(--border-strong)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#8B2CF5]/15 blur-3xl"
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <Avatar name={profile.name} size="xl" className="shrink-0 ring-4 ring-[#8B2CF5]/20" />
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="violet">{targetRole.domain}</Badge>
                <Badge tone="lime">
                  Lv {level} · {levelTitle}
                </Badge>
                <Badge tone="neutral">
                  {planTier === 'student'
                    ? 'Student (-30%)'
                    : planTier === 'pro'
                    ? 'Pro Edition'
                    : 'Starter Free'}
                </Badge>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[var(--text-primary)]">
                {profile.name}
              </h2>
              <p className="text-sm font-medium text-[#8B2CF5] dark:text-[#C98AFF]">
                {profile.roleTitle}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-muted)]">
                {profile.location && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {profile.location}
                  </span>
                )}
                {profile.email && (
                  <span className="inline-flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5" /> {profile.email}
                  </span>
                )}
                <span className="inline-flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5 text-[#8B2CF5]" /> Target: {targetRole.title}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              size="sm"
              variant={editing ? 'secondary' : 'outline'}
              leftIcon={<Edit3 className="w-3.5 h-3.5" />}
              onClick={() => setEditing((v) => !v)}
            >
              {editing ? 'Cancel Edit' : 'Edit Profile'}
            </Button>
            <Button
              size="sm"
              variant="secondary"
              leftIcon={<MessageSquare className="w-3.5 h-3.5" />}
              onClick={() =>
                askMentorAbout({
                  title: `Profile: ${targetRole.title}`,
                  relatedSkill: targetRole.title,
                  question: `Review my profile (${profile.education}; ${profile.experience}) and build a transition roadmap toward "${targetRole.title}" (${targetRole.domain}).`,
                  mode: 'Plan',
                })
              }
            >
              AI Profile Review
            </Button>
            <Button
              size="sm"
              variant="primary"
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
              onClick={() => navigateTo('career')}
            >
              Career Studio
            </Button>
          </div>
        </div>
      </Card>

      {/* 2. Key Snapshot Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
        <Card padding="md" className="space-y-1">
          <div className="type-label text-[var(--text-muted)]">Readiness Index</div>
          <div className="font-display font-bold text-2xl text-[#8B2CF5]">{avgReadiness}%</div>
          <div className="text-[11px] text-[var(--text-muted)]">
            {verifiedSkillsCount} verified capabilities
          </div>
        </Card>
        <Card padding="md" className="space-y-1">
          <div className="type-label text-[var(--text-muted)]">Total XP & Level</div>
          <div className="font-display font-bold text-2xl text-[var(--text-primary)]">
            {xp.toLocaleString()} XP
          </div>
          <div className="text-[11px] text-[var(--text-muted)] inline-flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-[#8B2CF5]" /> {streakDays}d focus streak
          </div>
        </Card>
        <Card padding="md" className="space-y-1">
          <div className="type-label text-[var(--text-muted)]">Evidence Artifacts</div>
          <div className="font-display font-bold text-2xl text-[var(--text-primary)]">
            {evidence.length}
          </div>
          <div className="text-[11px] text-[var(--text-muted)]">
            {evidence.filter((e) => e.isPublic).length} public in portfolio
          </div>
        </Card>
        <Card padding="md" className="space-y-1">
          <div className="type-label text-[var(--text-muted)]">Learning Badges</div>
          <div className="font-display font-bold text-2xl text-[var(--text-primary)]">
            {unlockedBadgesCount}/{earnedBadges.length}
          </div>
          <div className="text-[11px] text-[var(--text-muted)]">Achievements unlocked</div>
        </Card>
      </div>

      <Tabs
        activeId={tab}
        onChange={(id) => setTab(id as ProfileTab)}
        items={[
          { id: 'overview', label: 'Overview', icon: <Award className="w-3.5 h-3.5" /> },
          { id: 'career', label: 'Career & Stream', icon: <Compass className="w-3.5 h-3.5" /> },
          { id: 'experience', label: 'Experience & Goals', icon: <Briefcase className="w-3.5 h-3.5" /> },
          { id: 'documents', label: 'Documents', icon: <FileText className="w-3.5 h-3.5" /> },
        ]}
      />

      {tab === 'career' && (
        <div className="space-y-6">
      {/* 2b. Academic Stream Selector (4 Primary Streams) */}
      <Card padding="lg" className="space-y-4">
        <div>
          <Badge tone="violet">Academic Stream Personalization</Badge>
          <h3 className="type-section-title text-[var(--text-primary)] mt-1.5">
            Primary Academic Stream (CS · CA · Engineering · Medical)
          </h3>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            Changing your stream updates dashboard focus, learning topics, and diagnostics while preserving all existing skills, XP, and achievements.
          </p>
        </div>
        <StreamSelectorGrid />
      </Card>

      {/* 3. Career & Competitive Exam Track Switcher (CS -> CA -> Medical -> Govt Exams) */}
      <Card padding="lg" className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
          <div>
            <div className="flex items-center gap-2">
              <Badge tone="lime">Multi-Track Switch</Badge>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                Active: {targetRole.domain} · {targetRole.title}
              </span>
            </div>
            <h3 className="type-section-title text-[var(--text-primary)] mt-1.5">
              Switch Career or Competitive Exam Direction
            </h3>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Pivot seamlessly between CS & Governance (Company Secretary), CA & Finance, Medical (MBBS / NEET), and Government & Competitive Exams (GATE, Bank, UPSC, JEE).
            </p>
          </div>
          <Button
            size="sm"
            variant="outline"
            leftIcon={<Sparkles className="w-3.5 h-3.5 text-[#8B2CF5]" />}
            onClick={() =>
              askMentorAbout({
                title: `Track Pivot: ${targetRole.title}`,
                relatedSkill: targetRole.title,
                question: `I switched my target direction to "${targetRole.title}" (${targetRole.domain}). Create a 30-day transition plan covering ${targetRole.requiredCapabilities.join(', ')}.`,
                mode: 'Plan',
              })
            }
          >
            Generate Transition Plan
          </Button>
        </div>

        {/* Domain Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {DOMAIN_OPTIONS.map((dom) => {
            const active = domainFilter === dom.id;
            return (
              <button
                key={dom.id}
                type="button"
                onClick={() => setDomainFilter(dom.id)}
                className={`px-3.5 py-2 rounded-[12px] border text-left transition-all inline-flex items-center gap-2 ${
                  active
                    ? 'bg-[#8B2CF5] text-white border-[#8B2CF5] shadow-sm'
                    : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[#8B2CF5]/40'
                }`}
              >
                {dom.icon}
                <div>
                  <div className="text-xs font-semibold leading-tight">{dom.label}</div>
                  <div className={`text-[10px] ${active ? 'text-white/80' : 'text-[var(--text-muted)]'}`}>
                    {dom.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selectable Career / Exam Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {visibleRoles.map((role) => {
            const isActive = role.id === profile.targetCareerId;
            return (
              <Card
                key={role.id}
                interactive
                padding="md"
                onClick={() => {
                  setTargetCareer(role.id);
                  showToast(`Switched target track to ${role.title} (${role.domain}).`, 'success');
                }}
                className={`flex flex-col justify-between space-y-3 ${
                  isActive ? 'border-[#8B2CF5] ring-2 ring-[#8B2CF5]/40 bg-[#E8D5FF]/15 dark:bg-[#8B2CF5]/10' : ''
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone={isActive ? 'lime' : 'violet'}>{role.domain}</Badge>
                    {isActive && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#10B981]">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Active
                      </span>
                    )}
                  </div>
                  <h4 className="type-card-title text-[var(--text-primary)]">{role.title}</h4>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                    {role.summary}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
                  <div className="flex flex-wrap gap-1">
                    {role.technicalSkills.slice(0, 2).map((sk) => (
                      <span
                        key={sk.name}
                        className="px-2 py-0.5 rounded bg-[var(--bg-subtle)] text-[10px] font-medium text-[var(--text-secondary)]"
                      >
                        {sk.name}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-[var(--text-muted)]">{role.category}</span>
                    <span className="font-semibold text-[#8B2CF5]">
                      {isActive ? 'Selected ✓' : 'Switch Track →'}
                    </span>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </Card>

        </div>
      )}

      {tab === 'overview' && (
        <>
      {/* 4. Editable Professional Details OR Read-Only Executive Resume View */}
      {editing ? (
        <Card padding="lg" className="space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
            <h3 className="type-section-title text-[var(--text-primary)]">Edit Professional Profile</h3>
            <Badge tone="info">Local Session Sync</Badge>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                value={draft.name}
                error={nameErr}
                onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
              />
              <Input
                label="Professional Headline"
                value={draft.roleTitle}
                onChange={(e) => setDraft((d) => ({ ...d, roleTitle: e.target.value }))}
              />
              <Input
                label="Location"
                value={draft.location}
                onChange={(e) => setDraft((d) => ({ ...d, location: e.target.value }))}
              />
              <Input
                label="Contact Email"
                type="email"
                value={draft.email}
                onChange={(e) => setDraft((d) => ({ ...d, email: e.target.value }))}
              />
              <Input
                label="Education / Qualification"
                value={draft.education}
                onChange={(e) => setDraft((d) => ({ ...d, education: e.target.value }))}
              />
              <Input
                label="Experience / Preparation Background"
                value={draft.experience}
                onChange={(e) => setDraft((d) => ({ ...d, experience: e.target.value }))}
              />
              <Input
                label="Target Timeline"
                value={draft.targetDate}
                onChange={(e) => setDraft((d) => ({ ...d, targetDate: e.target.value }))}
              />
              <Input
                label="Portfolio / Website URL"
                value={draft.portfolioUrl}
                onChange={(e) => setDraft((d) => ({ ...d, portfolioUrl: e.target.value }))}
              />
              <Input
                label="LinkedIn URL"
                value={draft.linkedinUrl}
                onChange={(e) => setDraft((d) => ({ ...d, linkedinUrl: e.target.value }))}
              />
              <Input
                label="GitHub / Credential Link"
                value={draft.githubUrl}
                onChange={(e) => setDraft((d) => ({ ...d, githubUrl: e.target.value }))}
              />
            </div>

            <Textarea
              label="Executive Summary / Bio"
              value={draft.intro}
              onChange={(e) => setDraft((d) => ({ ...d, intro: e.target.value }))}
              rows={3}
            />

            {/* Focus Interests / Domains Tags */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-[var(--text-primary)]">
                Focus Areas & Interests
              </label>
              <div className="flex flex-wrap gap-1.5">
                {draft.interests.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E8D5FF]/60 dark:bg-[#8B2CF5]/25 text-xs font-medium text-[#5B19C9] dark:text-[#E8D5FF]"
                  >
                    {tag}
                    <button
                      type="button"
                      aria-label={`Remove ${tag}`}
                      onClick={() =>
                        setDraft((d) => ({
                          ...d,
                          interests: d.interests.filter((x) => x !== tag),
                        }))
                      }
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2 max-w-sm">
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addInterest();
                    }
                  }}
                  placeholder="Add focus area (e.g. Taxation, GATE, Clinical)..."
                  className="flex-1 h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] outline-none focus:border-[#8B2CF5]"
                />
                <Button type="button" size="sm" variant="secondary" leftIcon={<Plus className="w-3.5 h-3.5" />} onClick={addInterest}>
                  Add
                </Button>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-[var(--border-subtle)]">
              <Button type="button" variant="outline" onClick={() => setEditing(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" leftIcon={<Check className="w-4 h-4" />}>
                Save Profile
              </Button>
            </div>
          </form>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Bio, Education, Experience & Links */}
          <Card padding="lg" className="lg:col-span-6 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="type-section-title text-[var(--text-primary)]">About & Background</h3>
              <Button size="sm" variant="ghost" onClick={() => setEditing(true)}>
                Edit
              </Button>
            </div>

            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{profile.intro}</p>

            <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)] text-xs">
              <div className="flex items-start gap-2.5">
                <GraduationCap className="w-4 h-4 text-[#8B2CF5] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[var(--text-primary)]">Education</div>
                  <div className="text-[var(--text-secondary)] mt-0.5">{profile.education}</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Briefcase className="w-4 h-4 text-[#8B2CF5] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[var(--text-primary)]">Experience</div>
                  <div className="text-[var(--text-secondary)] mt-0.5">{profile.experience}</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <BookOpen className="w-4 h-4 text-[#8B2CF5] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[var(--text-primary)]">Focus Interests</div>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {profile.interests.map((tag) => (
                      <Badge key={tag} tone="violet">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2">
              <div className="type-label text-[var(--text-muted)]">Verified Links</div>
              <div className="flex flex-wrap gap-2 text-xs">
                {profile.portfolioUrl && (
                  <a
                    href={profile.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-subtle)] hover:border-[#8B2CF5] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                  >
                    <Globe className="w-3.5 h-3.5 text-[#8B2CF5]" /> Portfolio
                  </a>
                )}
                {profile.linkedinUrl && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-subtle)] hover:border-[#8B2CF5] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                  >
                    <Link2 className="w-3.5 h-3.5 text-[#8B2CF5]" /> LinkedIn
                  </a>
                )}
                {profile.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-subtle)] hover:border-[#8B2CF5] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                  >
                    <Code2 className="w-3.5 h-3.5 text-[#8B2CF5]" /> GitHub
                  </a>
                )}
              </div>
            </div>
          </Card>

          {/* Right: Top Capabilities + Badges */}
          <Card padding="lg" className="lg:col-span-6 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="type-section-title text-[var(--text-primary)] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                Verified Capabilities & Badges
              </h3>
              <Button size="sm" variant="secondary" onClick={() => navigateTo('skills')}>
                Full Matrix
              </Button>
            </div>

            <div className="space-y-3">
              {skills.slice(0, 4).map((sk) => (
                <div key={sk.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[var(--text-primary)]">{sk.name}</span>
                    <span className="font-mono text-[var(--text-muted)]">
                      {sk.currentLevel}% · {sk.state}
                    </span>
                  </div>
                  <ProgressBar value={sk.currentLevel} size="sm" />
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5 text-[#8B2CF5]" /> Earned Achievements
                </span>
                <span className="font-mono text-[var(--text-muted)]">
                  {unlockedBadgesCount} unlocked
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {earnedBadges.map((b) => (
                  <Badge key={b.id} tone={b.earned ? 'lime' : 'neutral'}>
                    <Award className="w-3 h-3 mr-1 inline" />
                    {b.title}
                  </Badge>
                ))}
              </div>
            </div>
          </Card>
        </div>
      )}

      </>
      )}

      {tab === 'experience' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Short-Term & Long-Term Goals */}
        <Card padding="lg" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="type-card-title text-[var(--text-primary)]">Short & Long-Term Goals</h3>
            <Badge tone="violet">{goals.filter((g) => g.done).length}/{goals.length} Done</Badge>
          </div>
          <div className="space-y-2">
            {goals.map((g) => (
              <div key={g.id} className="p-3 rounded-[10px] border border-[var(--border-subtle)] flex items-center justify-between gap-2">
                <Checkbox checked={g.done} onChange={() => toggleGoal(g.id)} label={g.title} />
                <div className="flex items-center gap-1.5 shrink-0">
                  <Badge tone={g.horizon === 'Short-Term' ? 'lime' : 'neutral'}>{g.horizon}</Badge>
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">{g.deadline}</span>
                </div>
              </div>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newGoalTitle.trim()) return;
              addGoal(newGoalTitle.trim(), newGoalHorizon, newGoalHorizon === 'Short-Term' ? '30 Days' : '6 Months');
              setNewGoalTitle('');
            }}
            className="flex flex-wrap sm:flex-nowrap gap-2 pt-2 border-t border-[var(--border-subtle)]"
          >
            <input
              type="text"
              value={newGoalTitle}
              onChange={(e) => setNewGoalTitle(e.target.value)}
              placeholder="Add a learning or career goal..."
              className="flex-1 h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs outline-none focus:border-[#8B2CF5]"
            />
            <select
              value={newGoalHorizon}
              onChange={(e) => setNewGoalHorizon(e.target.value as 'Short-Term' | 'Long-Term')}
              aria-label="Goal horizon"
              className="h-9 px-2.5 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs"
            >
              <option value="Short-Term">Short-Term</option>
              <option value="Long-Term">Long-Term</option>
            </select>
            <Button type="submit" size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />}>
              Add Goal
            </Button>
          </form>
        </Card>

        {/* Work Experience & Internship Timeline */}
        <Card padding="lg" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="type-card-title text-[var(--text-primary)]">Experience & Internships Timeline</h3>
            <Badge tone="neutral">{workExperiences.length} Entries</Badge>
          </div>
          <div className="space-y-2.5">
            {workExperiences.map((wx) => (
              <div key={wx.id} className="p-3 rounded-[10px] bg-[var(--bg-subtle)]/70 border border-[var(--border-subtle)] space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--text-primary)]">{wx.role} · {wx.org}</span>
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">{wx.period}</span>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">{wx.summary}</p>
              </div>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newExpRole.trim() || !newExpOrg.trim()) return;
              addWorkExperience({
                role: newExpRole.trim(),
                org: newExpOrg.trim(),
                period: '2026',
                summary: 'Added via Personal Intelligence Profile.',
              });
              setNewExpRole('');
              setNewExpOrg('');
            }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-[var(--border-subtle)]"
          >
            <input
              type="text"
              value={newExpRole}
              onChange={(e) => setNewExpRole(e.target.value)}
              placeholder="Role / Internship"
              className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs outline-none focus:border-[#8B2CF5]"
            />
            <input
              type="text"
              value={newExpOrg}
              onChange={(e) => setNewExpOrg(e.target.value)}
              placeholder="Organization"
              className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs outline-none focus:border-[#8B2CF5]"
            />
            <Button type="submit" size="sm" variant="secondary" leftIcon={<Plus className="w-3.5 h-3.5" />}>
              Add Entry
            </Button>
          </form>
        </Card>

        {/* Certifications & Credentials */}
        <Card padding="lg" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="type-card-title text-[var(--text-primary)]">Certifications & Credentials</h3>
            <Badge tone="success">{certifications.length} Saved</Badge>
          </div>
          <div className="space-y-2">
            {certifications.map((c) => (
              <div key={c.id} className="p-3 rounded-[10px] border border-[var(--border-subtle)] flex items-center justify-between text-xs">
                <div>
                  <div className="font-semibold text-[var(--text-primary)]">{c.title}</div>
                  <div className="text-[var(--text-muted)]">{c.issuer}</div>
                </div>
                <Badge tone="neutral">{c.year}</Badge>
              </div>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newCertTitle.trim()) return;
              addCertification({ title: newCertTitle.trim(), issuer: 'Self / Verified Upload', year: '2026' });
              setNewCertTitle('');
            }}
            className="flex gap-2 pt-2 border-t border-[var(--border-subtle)]"
          >
            <input
              type="text"
              value={newCertTitle}
              onChange={(e) => setNewCertTitle(e.target.value)}
              placeholder="Add certification title..."
              className="flex-1 h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs outline-none focus:border-[#8B2CF5]"
            />
            <Button type="submit" size="sm" variant="secondary" leftIcon={<Plus className="w-3.5 h-3.5" />}>
              Add Cert
            </Button>
          </form>
        </Card>

      </div>
      )}

      {tab === 'documents' && (
        <Card padding="lg" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="type-card-title text-[var(--text-primary)]">Resume & Document Uploads</h3>
            <Badge tone="info">{uploadedDocs.length} Files</Badge>
          </div>
          <div className="space-y-2">
            {uploadedDocs.map((d) => (
              <div key={d.id} className="p-3 rounded-[10px] bg-[var(--bg-subtle)]/70 border border-[var(--border-subtle)] flex items-center justify-between text-xs">
                <span className="font-medium text-[var(--text-primary)] truncate">{d.name}</span>
                <span className="font-mono text-[10px] text-[var(--text-muted)] shrink-0">
                  {d.size} · {d.uploadedAt}
                </span>
              </div>
            ))}
          </div>
          <label className="block">
            <span className="sr-only">Upload PDF or document</span>
            <input
              type="file"
              accept=".pdf,.doc,.docx,.txt"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const kb = `${Math.max(1, Math.round(file.size / 1024))} KB`;
                addUploadedDoc(file.name, kb);
                e.target.value = '';
              }}
              className="block w-full text-xs text-[var(--text-muted)] file:mr-3 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#8B2CF5]/15 file:text-[#8B2CF5] hover:file:bg-[#8B2CF5]/25 cursor-pointer"
            />
          </label>
        </Card>
      )}
    </div>
  );
};
