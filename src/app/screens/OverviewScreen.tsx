import React from 'react';
import {
  ArrowRight,
  Sparkles,
  Target,
  Network,
  CheckCircle2,
  Clock,
  TrendingUp,
  BookOpen,
  ClipboardCheck,
  Award,
  FolderKanban,
} from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { CAREER_ROLES, ACTIVITY_FEED } from '../../data/prabodhaData';
import { Card, Badge, ProgressBar } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { ActivityItem } from '../../components/ui/DataDisplay';

export const OverviewScreen: React.FC = () => {
  const { profile, skills, roadmap, navigateTo } = useWorkspace();

  const targetRole = CAREER_ROLES.find((r) => r.id === profile.targetCareerId) ?? CAREER_ROLES[0];
  const currentMilestone = roadmap.find((m) => m.status === 'current') ?? roadmap[0];

  const allTasks = roadmap.flatMap((m) => m.tasks);
  const completedTasks = allTasks.filter((t) => t.done).length;
  const roadmapProgress = allTasks.length ? Math.round((completedTasks / allTasks.length) * 100) : 0;

  const firstName = profile.name.split(' ')[0];
  const focusSkills = skills.slice(0, 4);

  const activityIcons = [
    <Award className="w-4 h-4" />,
    <ClipboardCheck className="w-4 h-4" />,
    <BookOpen className="w-4 h-4" />,
    <FolderKanban className="w-4 h-4" />,
  ];

  return (
    <div className="space-y-6">
      {/* Personalized Editorial Greeting */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2 border-b border-[var(--border-subtle)]">
        <div>
          <p className="type-label text-[#8B2CF5] mb-1">Daily Briefing</p>
          <h2 className="type-display-md text-[var(--text-primary)]">Good morning, {firstName}.</h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Your growth journey is moving forward. Here’s where to focus today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={() => navigateTo('mentor')}>
            Ask AI Mentor
          </Button>
          <Button variant="primary" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />} onClick={() => navigateTo('roadmap')}>
            View Roadmap
          </Button>
        </div>
      </section>

      {/* Top Composition: B. Today's Priority (Primary Hero Focus) + A. Current Growth Goal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* B. Today's Priority */}
        <Card variant="dark" padding="lg" className="lg:col-span-7 flex flex-col justify-between relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#8B2CF5]/25 blur-3xl pointer-events-none"
          />
          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <Badge tone="lime">Today’s Priority</Badge>
              <span className="type-data text-xs text-[#C98AFF] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> ~15 min effort
              </span>
            </div>

            <h3 className="text-2xl sm:text-[26px] font-display font-bold text-[#FAF8FF] leading-snug">
              Strengthen your React component architecture.
            </h3>

            <p className="text-sm text-[#C8BEDE] leading-relaxed max-w-xl">
              <strong className="text-[#FAF8FF] font-semibold">Why it matters:</strong>{' '}
              Completing Lesson 2 on predictable state boundaries unlocks your Phase 02 milestone and raises your readiness for {targetRole.title}.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="rounded-[10px] bg-white/5 border border-white/10 px-3.5 py-2.5">
                <div className="text-[11px] text-[#C98AFF] uppercase tracking-wider font-semibold">Related Skill</div>
                <div className="text-sm font-medium text-[#FAF8FF] mt-0.5">React Component Architecture (72%)</div>
              </div>
              <div className="rounded-[10px] bg-white/5 border border-white/10 px-3.5 py-2.5">
                <div className="text-[11px] text-[#C98AFF] uppercase tracking-wider font-semibold">Expected Result</div>
                <div className="text-sm font-medium text-[#FAF8FF] mt-0.5">Complete Phase 02 Learning Task</div>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3 mt-6 pt-5 border-t border-white/10">
            <Button variant="lime" rightIcon={<ArrowRight className="w-4 h-4" />} onClick={() => navigateTo('learn')}>
              Start Lesson 2
            </Button>
            <Button
              variant="ghost"
              className="!text-[#E8D5FF] hover:!bg-white/10"
              onClick={() => navigateTo('practice')}
            >
              Or Run Practice Lab
            </Button>
          </div>
        </Card>

        {/* A. Current Growth Goal */}
        <Card padding="lg" className="lg:col-span-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="type-label text-[var(--text-muted)] flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-[#8B2CF5]" /> Current Growth Goal
              </span>
              <span className="type-data text-xs text-[var(--text-muted)]">{profile.targetDate}</span>
            </div>

            <div>
              <h3 className="type-section-title text-[var(--text-primary)]">{targetRole.title}</h3>
              <p className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">{targetRole.summary}</p>
            </div>

            <div className="p-3.5 rounded-[12px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
              <div className="text-[11px] font-semibold text-[#5B19C9] dark:text-[#C98AFF] uppercase tracking-wider">
                Current Milestone
              </div>
              <div className="text-sm font-semibold text-[var(--text-primary)] mt-0.5">{currentMilestone.title}</div>
              <div className="mt-3">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[var(--text-muted)]">Roadmap Completion</span>
                  <span className="type-data font-semibold text-[var(--text-primary)]">{roadmapProgress}%</span>
                </div>
                <ProgressBar value={roadmapProgress} tone="violet" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 mt-5 pt-4 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => navigateTo('career')}
              className="text-xs font-medium text-[var(--text-muted)] hover:text-[#8B2CF5] transition-colors"
            >
              Compare Roles
            </button>
            <Button variant="secondary" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />} onClick={() => navigateTo('roadmap')}>
              Open Roadmap
            </Button>
          </div>
        </Card>
      </div>

      {/* Middle Composition: C. Growth Graph Preview + D. Skill Development */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* C. Growth Graph Preview */}
        <Card
          interactive
          onClick={() => navigateTo('growth')}
          className="lg:col-span-5 flex flex-col justify-between group"
        >
          <div className="flex items-start justify-between gap-2 mb-3">
            <div>
              <h3 className="type-card-title text-[var(--text-primary)] flex items-center gap-2">
                <Network className="w-4 h-4 text-[#8B2CF5]" /> Growth Graph Preview
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                Skills, goals, projects, and evidence connected
              </p>
            </div>
            <Badge tone="violet">Interactive</Badge>
          </div>

          <div className="rounded-[12px] bg-[#090511] p-4 border border-[#8B2CF5]/25 my-2">
            <svg viewBox="0 0 340 165" className="w-full h-auto" aria-hidden="true">
              <line x1="170" y1="82" x2="72" y2="42" stroke="#8B2CF5" strokeWidth="1.8" />
              <line x1="170" y1="82" x2="65" y2="125" stroke="#D7FF00" strokeDasharray="4 3" strokeWidth="1.5" />
              <line x1="170" y1="82" x2="270" y2="42" stroke="#8B2CF5" strokeWidth="1.8" />
              <line x1="170" y1="82" x2="270" y2="125" stroke="#C98AFF" strokeOpacity="0.6" strokeWidth="1.5" />

              <circle cx="170" cy="82" r="22" fill="#5B19C9" stroke="#C98AFF" strokeWidth="2" />
              <text x="170" y="86" textAnchor="middle" fill="#FAF8FF" fontSize="9" fontWeight="700">ALEX</text>

              <rect x="26" y="26" width="84" height="28" rx="8" fill="#140D20" stroke="#8B2CF5" />
              <text x="68" y="44" textAnchor="middle" fill="#FAF8FF" fontSize="9">Skills (6)</text>

              <rect x="20" y="110" width="90" height="28" rx="8" fill="#140D20" stroke="#D7FF00" />
              <text x="65" y="128" textAnchor="middle" fill="#D7FF00" fontSize="9">Perf Gap</text>

              <rect x="226" y="26" width="88" height="28" rx="8" fill="#140D20" stroke="#8B2CF5" />
              <text x="270" y="44" textAnchor="middle" fill="#FAF8FF" fontSize="9">Target Role</text>

              <rect x="226" y="110" width="88" height="28" rx="8" fill="#140D20" stroke="#C98AFF" />
              <text x="270" y="128" textAnchor="middle" fill="#E8D5FF" fontSize="9">Evidence (4)</text>
            </svg>
          </div>

          <div className="flex items-center justify-between pt-2 text-xs font-medium text-[#8B2CF5] group-hover:translate-x-0.5 transition-transform">
            <span>Open full Growth Graph canvas</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </Card>

        {/* D. Skill Development */}
        <Card className="lg:col-span-7">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="type-card-title text-[var(--text-primary)]">Skill Development</h3>
              <p className="text-xs text-[var(--text-muted)]">Current vs. target capability and verification status</p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => navigateTo('skills')}>
              All Skills
            </Button>
          </div>

          <div className="divide-y divide-[var(--border-subtle)]">
            {focusSkills.map((skill) => (
              <div
                key={skill.id}
                onClick={() => navigateTo('skills', skill.id)}
                className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer hover:bg-[var(--bg-subtle)]/40 -mx-2 px-2 rounded-[10px] transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-[var(--text-primary)]">{skill.name}</span>
                    <Badge
                      tone={
                        skill.state === 'Independently verified' || skill.state === 'Evidence supported'
                          ? 'success'
                          : skill.state === 'Assessment supported'
                          ? 'violet'
                          : 'warning'
                      }
                    >
                      {skill.state}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-xs text-[var(--text-muted)]">
                    <span className="flex items-center gap-1 text-[var(--status-success)]">
                      <TrendingUp className="w-3 h-3" /> {skill.trend}
                    </span>
                    <span>Target: {skill.targetLevel}%</span>
                  </div>
                </div>
                <div className="w-full sm:w-44">
                  <ProgressBar value={skill.currentLevel} showLabel size="sm" />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Bottom Composition: E. Roadmap + F. Recent Activity + G. Mentor Insight */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* E. Roadmap */}
        <Card className="lg:col-span-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="type-card-title text-[var(--text-primary)]">Roadmap Sequence</h3>
            <button
              type="button"
              onClick={() => navigateTo('roadmap')}
              className="text-xs font-medium text-[#8B2CF5] hover:underline"
            >
              Details
            </button>
          </div>
          <div className="space-y-3">
            {roadmap.map((m) => (
              <div
                key={m.id}
                className={`p-3 rounded-[10px] border ${
                  m.status === 'current'
                    ? 'border-[#8B2CF5]/40 bg-[#E8D5FF]/25 dark:bg-[#8B2CF5]/10'
                    : 'border-[var(--border-subtle)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="type-data text-[10px] font-semibold text-[var(--text-muted)]">{m.phase}</span>
                  <Badge tone={m.status === 'completed' ? 'success' : m.status === 'current' ? 'violet' : 'neutral'}>
                    {m.status}
                  </Badge>
                </div>
                <div className="text-sm font-semibold text-[var(--text-primary)] mt-1">{m.title}</div>
                <div className="text-xs text-[var(--text-muted)] mt-1 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#8B2CF5]" />
                  {m.tasks.filter((t) => t.done).length} of {m.tasks.length} tasks done
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* F. Recent Activity */}
        <Card className="lg:col-span-5">
          <div className="flex items-center justify-between mb-2">
            <h3 className="type-card-title text-[var(--text-primary)]">Recent Activity</h3>
            <span className="text-xs text-[var(--text-muted)]">Last 7 days</span>
          </div>
          <div>
            {ACTIVITY_FEED.map((act, idx) => (
              <ActivityItem
                key={act.id}
                icon={activityIcons[idx % activityIcons.length]}
                title={act.title}
                meta={act.meta}
                time={act.time}
                onClick={() => navigateTo(act.route)}
              />
            ))}
          </div>
        </Card>

        {/* G. Mentor Insight */}
        <Card variant="subtle" className="lg:col-span-3 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#8B2CF5]">
              <Sparkles className="w-4 h-4" />
              <span className="type-label">Mentor Insight</span>
            </div>
            <h3 className="type-card-title text-[var(--text-primary)]">Turn AI-inferred gaps into measured proof</h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Your Web Performance score (54%) is currently inferred rather than tested. Taking the 6-minute baseline diagnostic will sharpen your Phase 03 roadmap.
            </p>
          </div>
          <Button
            variant="secondary"
            size="sm"
            className="mt-5 w-full"
            onClick={() => navigateTo('assessment')}
          >
            Open Diagnostic
          </Button>
        </Card>
      </div>
    </div>
  );
};
