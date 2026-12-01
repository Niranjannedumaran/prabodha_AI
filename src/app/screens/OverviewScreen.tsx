import React, { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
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
  Play,
  Pause,
  RotateCcw,
  Plus,
  Flame,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { AppScreen, useWorkspace } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { CAREER_ROLES, ACTIVITY_FEED } from '../../data/prabodhaData';
import { Card, Badge, ProgressBar } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { Checkbox } from '../../components/ui/FormControls';
import { ActivityItem } from '../../components/ui/DataDisplay';

type GraphPreviewNodeId = 'center' | 'skills' | 'gap' | 'career' | 'evidence';

const GRAPH_PREVIEW_NODES: Record<
  GraphPreviewNodeId,
  { label: string; detail: string; route: AppScreen; cta: string }
> = {
  center: {
    label: 'Identity Core',
    detail: 'Your connected skills, goals, and verified proof live in one graph.',
    route: 'growth',
    cta: 'Inspect full graph',
  },
  skills: {
    label: 'Skills (6)',
    detail: 'Track TypeScript (81%), React Architecture (72%), and Web Performance (54%).',
    route: 'skills',
    cta: 'Open Skills',
  },
  gap: {
    label: 'Web Perf Gap',
    detail: 'AI-inferred at 54% — take the 6-min diagnostic to verify your baseline.',
    route: 'assessment',
    cta: 'Run Diagnostic',
  },
  career: {
    label: 'Target Role',
    detail: 'Benchmark readiness against Senior Frontend Systems Engineer expectations.',
    route: 'career',
    cta: 'Compare Roles',
  },
  evidence: {
    label: 'Evidence Portfolio',
    detail: 'Curate real deliverables and ship reviewable proof of capability.',
    route: 'portfolio',
    cta: 'View Portfolio',
  },
};

function getTimeGreeting(): string {
  const hr = new Date().getHours();
  if (hr < 12) return 'Good morning';
  if (hr < 17) return 'Good afternoon';
  return 'Good evening';
}

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const OverviewScreen: React.FC = () => {
  const {
    profile,
    skills,
    roadmap,
    evidence,
    weeklyFocus,
    focusMinutesToday,
    streakDays,
    logFocusMinutes,
    toggleRoadmapTask,
    updateSkillLevel,
    createConversation,
    sendMentorMessage,
    navigateTo,
    showToast,
  } = useWorkspace();
  const { reducedMotion: themeReduced } = useTheme();
  const shouldReduce = themeReduced || Boolean(useReducedMotion());

  const targetRole = CAREER_ROLES.find((r) => r.id === profile.targetCareerId) ?? CAREER_ROLES[0];
  const currentMilestone = roadmap.find((m) => m.status === 'current') ?? roadmap[0];

  const allTasks = roadmap.flatMap((m) => m.tasks);
  const completedTasks = allTasks.filter((t) => t.done).length;
  const roadmapProgress = allTasks.length ? Math.round((completedTasks / allTasks.length) * 100) : 0;

  const avgReadiness = Math.round(
    skills.reduce((acc, s) => acc + s.currentLevel, 0) / Math.max(1, skills.length)
  );
  const verifiedSkillsCount = skills.filter(
    (s) => s.state === 'Independently verified' || s.state === 'Evidence supported'
  ).length;

  const firstName = profile.name.split(' ')[0];
  const greeting = getTimeGreeting();

  // Interactive 15-minute Focus Timer state
  const [timerOpen, setTimerOpen] = useState(false);
  const [timerRunning, setTimerRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          logFocusMinutes(15);
          return 15 * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, logFocusMinutes]);

  // Interactive Graph Preview node selection
  const [activeGraphNode, setActiveGraphNode] = useState<GraphPreviewNodeId>('gap');

  // Skill list filter
  const [skillFilter, setSkillFilter] = useState<'all' | 'gaps' | 'verified'>('all');
  const displayedSkills = useMemo(() => {
    if (skillFilter === 'gaps') {
      return [...skills]
        .sort((a, b) => b.targetLevel - b.currentLevel - (a.targetLevel - a.currentLevel))
        .slice(0, 4);
    }
    if (skillFilter === 'verified') {
      return skills
        .filter((s) => s.state === 'Independently verified' || s.state === 'Evidence supported')
        .slice(0, 4);
    }
    return skills.slice(0, 4);
  }, [skills, skillFilter]);

  // Inline Mentor Quick-Ask
  const [mentorPrompt, setMentorPrompt] = useState('');
  const handleQuickMentorSubmit = (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed) return;
    const convId = createConversation(trimmed.slice(0, 36), 'React Component Architecture');
    sendMentorMessage(convId, trimmed, 'Plan');
    setMentorPrompt('');
    navigateTo('mentor');
  };

  const activityIcons = [
    <Award className="w-4 h-4" />,
    <ClipboardCheck className="w-4 h-4" />,
    <BookOpen className="w-4 h-4" />,
    <FolderKanban className="w-4 h-4" />,
  ];

  const radialRadius = 22;
  const radialCirc = 2 * Math.PI * radialRadius;
  const radialOffset = radialCirc - (avgReadiness / 100) * radialCirc;

  return (
    <div className="space-y-6">
      {/* 1. Personalized Editorial Greeting */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-3 border-b border-[var(--border-subtle)]">
        <div>
          <p className="type-label text-[#8B2CF5] mb-1">Daily Briefing · {targetRole.title}</p>
          <h2 className="type-display-md text-[var(--text-primary)]">
            {greeting}, {firstName}.
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            You’re <strong className="text-[var(--text-primary)]">{avgReadiness}%</strong> aligned with your target role — check off tasks or log focus time below.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" size="sm" onClick={() => navigateTo('mentor')}>
            Ask AI Mentor
          </Button>
          <Button
            variant="primary"
            size="sm"
            rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            onClick={() => navigateTo('roadmap')}
          >
            View Roadmap
          </Button>
        </div>
      </section>

      {/* 2. Live Interactive KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* KPI 1: Readiness Ring */}
        <Card
          interactive
          padding="md"
          onClick={() => navigateTo('analytics')}
          className="flex items-center justify-between gap-4"
        >
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Role Readiness
            </div>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="font-display font-bold text-2xl text-[var(--text-primary)]">
                {avgReadiness}%
              </span>
              <span className="text-xs font-medium text-[var(--status-success)]">+6% mo</span>
            </div>
            <div className="text-xs text-[var(--text-muted)] mt-1">View progression</div>
          </div>
          <svg width="56" height="56" viewBox="0 0 56 56" className="shrink-0 -rotate-90">
            <circle
              cx="28"
              cy="28"
              r={radialRadius}
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth="5"
            />
            <circle
              cx="28"
              cy="28"
              r={radialRadius}
              fill="none"
              stroke="#8B2CF5"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={radialCirc}
              strokeDashoffset={radialOffset}
              className="transition-all duration-500"
            />
          </svg>
        </Card>

        {/* KPI 2: Roadmap Tasks */}
        <Card
          interactive
          padding="md"
          onClick={() => navigateTo('roadmap')}
          className="flex flex-col justify-between gap-2"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Roadmap Tasks
            </span>
            <Badge tone="violet">{currentMilestone.phase}</Badge>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="font-display font-bold text-2xl text-[var(--text-primary)]">
              {completedTasks}/{allTasks.length}
            </span>
            <span className="type-data text-xs font-semibold text-[#8B2CF5]">{roadmapProgress}%</span>
          </div>
          <ProgressBar value={roadmapProgress} tone="violet" size="sm" />
        </Card>

        {/* KPI 3: Verified Proof */}
        <Card
          interactive
          padding="md"
          onClick={() => navigateTo('portfolio')}
          className="flex flex-col justify-between gap-2"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Verified Proof
            </span>
            <ShieldCheck className="w-4 h-4 text-[var(--status-success)]" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display font-bold text-2xl text-[var(--text-primary)]">
              {verifiedSkillsCount}/{skills.length}
            </span>
            <span className="text-xs text-[var(--text-muted)]">skills backed</span>
          </div>
          <div className="text-xs text-[var(--text-muted)]">
            {evidence.length} portfolio artifacts curated
          </div>
        </Card>

        {/* KPI 4: Daily Focus & Streak */}
        <Card padding="md" className="flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-[#8B2CF5]" /> Daily Focus
            </span>
            <button
              type="button"
              onClick={() => logFocusMinutes(5)}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E8D5FF]/70 dark:bg-[#8B2CF5]/25 text-[#5B19C9] dark:text-[#D7FF00] text-[11px] font-semibold hover:scale-105 transition-transform"
            >
              <Plus className="w-3 h-3" /> 5m
            </button>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="font-display font-bold text-2xl text-[var(--text-primary)]">
              {focusMinutesToday}m
              <span className="text-xs font-normal text-[var(--text-muted)]"> / 15m</span>
            </span>
            <span className="text-xs font-medium text-[var(--text-muted)]">{streakDays}d streak</span>
          </div>
          <div className="flex items-center justify-between gap-1 pt-0.5" aria-label="Weekly focus streak">
            {weeklyFocus.map((d) => {
              const hit = d.minutes >= 15;
              return (
                <div key={d.day} className="flex flex-col items-center gap-0.5" title={`${d.day}: ${d.minutes}m`}>
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold transition-colors ${
                      hit
                        ? 'bg-[#8B2CF5] text-white'
                        : 'bg-[var(--bg-subtle)] text-[var(--text-muted)]'
                    }`}
                  >
                    {d.day[0]}
                  </span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* 3. Top Composition: Today's Priority + Live Timer | Current Growth Goal + Quick Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Today's Priority */}
        <Card variant="dark" padding="lg" className="lg:col-span-7 flex flex-col justify-between relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#8B2CF5]/25 blur-3xl pointer-events-none"
          />
          <div className="relative z-10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Badge tone="lime">Today’s Priority</Badge>
              <div className="flex items-center gap-2">
                <span className="type-data text-xs text-[#C98AFF] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> ~15 min effort
                </span>
                <button
                  type="button"
                  onClick={() => setTimerOpen((o) => !o)}
                  className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-medium text-[#D7FF00] transition-colors"
                >
                  {timerOpen ? 'Hide Timer' : 'Focus Timer'}
                </button>
              </div>
            </div>

            <h3 className="text-2xl sm:text-[26px] font-display font-bold text-[#FAF8FF] leading-snug">
              Strengthen your React component architecture.
            </h3>

            <p className="text-sm text-[#C8BEDE] leading-relaxed max-w-xl">
              <strong className="text-[#FAF8FF] font-semibold">Why it matters:</strong>{' '}
              Completing Lesson 2 on predictable state boundaries unlocks your Phase 02 milestone and raises your readiness for {targetRole.title}.
            </p>

            {/* Built-in Interactive 15m Focus Timer */}
            {timerOpen && (
              <motion.div
                initial={shouldReduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-[14px] bg-white/[0.07] border border-[#D7FF00]/30 p-3.5 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-2xl font-bold text-[#D7FF00] tracking-tight">
                    {formatTimer(secondsLeft)}
                  </span>
                  <span className="text-xs text-[#C8BEDE]">
                    {timerRunning ? 'Deep focus active' : 'Ready to start 15m sprint'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTimerRunning((r) => !r)}
                    className="h-8 px-3 rounded-full bg-[#D7FF00] text-[#090511] text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{timerRunning ? 'Pause' : 'Start'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTimerRunning(false);
                      setSecondsLeft(15 * 60);
                    }}
                    aria-label="Reset timer"
                    className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTimerRunning(false);
                      setSecondsLeft(15 * 60);
                      logFocusMinutes(15);
                    }}
                    className="h-8 px-3 rounded-full bg-[#8B2CF5] hover:bg-[#9D4BFF] text-white text-xs font-semibold"
                  >
                    Complete +15m
                  </button>
                </div>
              </motion.div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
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

        {/* Current Growth Goal + Live Interactive Quick Checklist */}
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

            <div className="p-3.5 rounded-[12px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] font-semibold text-[#5B19C9] dark:text-[#C98AFF] uppercase tracking-wider">
                    {currentMilestone.phase} · Active Milestone
                  </div>
                  <div className="text-sm font-semibold text-[var(--text-primary)] mt-0.5">
                    {currentMilestone.title}
                  </div>
                </div>
                <span className="type-data text-xs font-semibold text-[var(--text-primary)]">
                  {roadmapProgress}%
                </span>
              </div>
              <ProgressBar value={roadmapProgress} tone="violet" />

              {/* Interactive Checklist right inside Overview */}
              <div className="pt-2 border-t border-[var(--border-subtle)] space-y-2">
                {currentMilestone.tasks.map((task) => (
                  <div key={task.id} className="flex items-center justify-between gap-2">
                    <Checkbox
                      checked={task.done}
                      onChange={() => {
                        toggleRoadmapTask(currentMilestone.id, task.id);
                        showToast(
                          task.done
                            ? `Unchecked "${task.title}"`
                            : `Completed "${task.title}"!`
                        );
                      }}
                      label={task.title}
                    />
                  </div>
                ))}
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
            <Button
              variant="secondary"
              size="sm"
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
              onClick={() => navigateTo('roadmap')}
            >
              Open Roadmap
            </Button>
          </div>
        </Card>
      </div>

      {/* 4. Middle Composition: Interactive Growth Graph Preview + Interactive Skill Development */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Growth Graph Preview */}
        <Card className="lg:col-span-5 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-2 mb-3">
            <div>
              <h3 className="type-card-title text-[var(--text-primary)] flex items-center gap-2">
                <Network className="w-4 h-4 text-[#8B2CF5]" /> Growth Graph Preview
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                Tap any node below to inspect or jump directly
              </p>
            </div>
            <Badge tone="violet">Interactive</Badge>
          </div>

          <div className="rounded-[12px] bg-[#090511] p-4 border border-[#8B2CF5]/25 my-1">
            <svg viewBox="0 0 340 165" className="w-full h-auto select-none" aria-label="Interactive growth graph preview">
              <line
                x1="170"
                y1="82"
                x2="72"
                y2="42"
                stroke="#8B2CF5"
                strokeWidth={activeGraphNode === 'skills' ? 2.6 : 1.5}
                strokeOpacity={activeGraphNode === 'skills' ? 1 : 0.5}
              />
              <line
                x1="170"
                y1="82"
                x2="65"
                y2="125"
                stroke="#D7FF00"
                strokeDasharray="4 3"
                strokeWidth={activeGraphNode === 'gap' ? 2.4 : 1.4}
                strokeOpacity={activeGraphNode === 'gap' ? 1 : 0.6}
              />
              <line
                x1="170"
                y1="82"
                x2="270"
                y2="42"
                stroke="#8B2CF5"
                strokeWidth={activeGraphNode === 'career' ? 2.6 : 1.5}
                strokeOpacity={activeGraphNode === 'career' ? 1 : 0.5}
              />
              <line
                x1="170"
                y1="82"
                x2="270"
                y2="125"
                stroke="#C98AFF"
                strokeWidth={activeGraphNode === 'evidence' ? 2.6 : 1.5}
                strokeOpacity={activeGraphNode === 'evidence' ? 1 : 0.5}
              />

              {/* Center Node */}
              <g
                className="cursor-pointer"
                onMouseEnter={() => setActiveGraphNode('center')}
                onClick={() => setActiveGraphNode('center')}
              >
                <circle
                  cx="170"
                  cy="82"
                  r="23"
                  fill="#5B19C9"
                  stroke={activeGraphNode === 'center' ? '#D7FF00' : '#C98AFF'}
                  strokeWidth="2"
                />
                <text x="170" y="86" textAnchor="middle" fill="#FAF8FF" fontSize="9" fontWeight="700">
                  {firstName.toUpperCase().slice(0, 7)}
                </text>
              </g>

              {/* Skills Node */}
              <g
                className="cursor-pointer"
                onMouseEnter={() => setActiveGraphNode('skills')}
                onClick={() => setActiveGraphNode('skills')}
              >
                <rect
                  x="24"
                  y="25"
                  width="88"
                  height="30"
                  rx="8"
                  fill="#140D20"
                  stroke={activeGraphNode === 'skills' ? '#D7FF00' : '#8B2CF5'}
                  strokeWidth={activeGraphNode === 'skills' ? 2 : 1.5}
                />
                <text x="68" y="44" textAnchor="middle" fill="#FAF8FF" fontSize="9.5" fontWeight="600">
                  Skills ({skills.length})
                </text>
              </g>

              {/* Gap Node */}
              <g
                className="cursor-pointer"
                onMouseEnter={() => setActiveGraphNode('gap')}
                onClick={() => setActiveGraphNode('gap')}
              >
                <rect
                  x="20"
                  y="110"
                  width="92"
                  height="30"
                  rx="8"
                  fill="#140D20"
                  stroke="#D7FF00"
                  strokeWidth={activeGraphNode === 'gap' ? 2.2 : 1.4}
                />
                <text x="66" y="129" textAnchor="middle" fill="#D7FF00" fontSize="9.5" fontWeight="600">
                  Perf Gap
                </text>
              </g>

              {/* Target Role Node */}
              <g
                className="cursor-pointer"
                onMouseEnter={() => setActiveGraphNode('career')}
                onClick={() => setActiveGraphNode('career')}
              >
                <rect
                  x="224"
                  y="25"
                  width="92"
                  height="30"
                  rx="8"
                  fill="#140D20"
                  stroke={activeGraphNode === 'career' ? '#D7FF00' : '#8B2CF5'}
                  strokeWidth={activeGraphNode === 'career' ? 2 : 1.5}
                />
                <text x="270" y="44" textAnchor="middle" fill="#FAF8FF" fontSize="9.5" fontWeight="600">
                  Target Role
                </text>
              </g>

              {/* Evidence Node */}
              <g
                className="cursor-pointer"
                onMouseEnter={() => setActiveGraphNode('evidence')}
                onClick={() => setActiveGraphNode('evidence')}
              >
                <rect
                  x="224"
                  y="110"
                  width="92"
                  height="30"
                  rx="8"
                  fill="#140D20"
                  stroke={activeGraphNode === 'evidence' ? '#D7FF00' : '#C98AFF'}
                  strokeWidth={activeGraphNode === 'evidence' ? 2 : 1.5}
                />
                <text x="270" y="129" textAnchor="middle" fill="#E8D5FF" fontSize="9.5" fontWeight="600">
                  Evidence ({evidence.length})
                </text>
              </g>
            </svg>
          </div>

          {/* Selected Node Detail Bar */}
          <div className="mt-3 p-3 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[var(--text-primary)]">
                {GRAPH_PREVIEW_NODES[activeGraphNode].label}
              </div>
              <div className="text-[11px] text-[var(--text-muted)] truncate">
                {GRAPH_PREVIEW_NODES[activeGraphNode].detail}
              </div>
            </div>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => navigateTo(GRAPH_PREVIEW_NODES[activeGraphNode].route)}
            >
              {GRAPH_PREVIEW_NODES[activeGraphNode].cta}
            </Button>
          </div>
        </Card>

        {/* Skill Development */}
        <Card className="lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="type-card-title text-[var(--text-primary)]">Skill Development</h3>
              <p className="text-xs text-[var(--text-muted)]">
                Filter capabilities or log quick practice progress
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'gaps', label: 'Top Gaps' },
                  { id: 'verified', label: 'Verified' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSkillFilter(tab.id)}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                    skillFilter === tab.id
                      ? 'bg-[#8B2CF5] text-white'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
              <Button variant="ghost" size="sm" onClick={() => navigateTo('skills')}>
                View All
              </Button>
            </div>
          </div>

          <div className="divide-y divide-[var(--border-subtle)]">
            {displayedSkills.map((skill) => {
              const gap = Math.max(0, skill.targetLevel - skill.currentLevel);
              return (
                <div
                  key={skill.id}
                  className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <button
                    type="button"
                    onClick={() => navigateTo('skills', skill.id)}
                    className="min-w-0 flex-1 text-left group"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[#8B2CF5] transition-colors">
                        {skill.name}
                      </span>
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
                      {gap > 0 && <span className="text-[#8B2CF5]">Gap: {gap}%</span>}
                    </div>
                  </button>

                  <div className="flex items-center gap-2.5 w-full sm:w-auto">
                    <div className="flex-1 sm:w-36">
                      <ProgressBar value={skill.currentLevel} showLabel size="sm" />
                    </div>
                    <button
                      type="button"
                      title="Log quick +2% practice boost"
                      onClick={() => {
                        updateSkillLevel(skill.id, skill.currentLevel + 2);
                        showToast(`${skill.name} practiced (+2%).`);
                      }}
                      className="shrink-0 h-7 px-2 rounded-full bg-[var(--bg-subtle)] hover:bg-[#8B2CF5] hover:text-white text-[11px] font-semibold text-[var(--text-secondary)] transition-colors"
                    >
                      +2%
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* 5. Bottom Composition: Roadmap Sequence + Recent Activity + Interactive AI Mentor Quick-Ask */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Roadmap Sequence */}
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
              <button
                key={m.id}
                type="button"
                onClick={() => navigateTo('roadmap')}
                className={`w-full text-left p-3 rounded-[10px] border transition-colors hover:border-[#8B2CF5]/60 ${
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
              </button>
            ))}
          </div>
        </Card>

        {/* Recent Activity */}
        <Card className="lg:col-span-4">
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

        {/* Interactive Mentor Quick-Ask */}
        <Card variant="subtle" className="lg:col-span-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#8B2CF5]">
                <Sparkles className="w-4 h-4" />
                <span className="type-label">Mentor Insight</span>
              </div>
              <Badge tone="violet">Live Thread</Badge>
            </div>
            <h3 className="type-card-title text-[var(--text-primary)]">Turn AI-inferred gaps into measured proof</h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Your Web Performance score (54%) is inferred rather than tested. Ask your AI Mentor below or run the 6-minute baseline diagnostic.
            </p>

            {/* Quick Prompt Chips */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {['Prioritize my week', 'Close Web Perf gap'].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleQuickMentorSubmit(chip)}
                  className="px-2.5 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[#8B2CF5] text-[11px] font-medium text-[var(--text-primary)] transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleQuickMentorSubmit(mentorPrompt);
            }}
            className="mt-4 space-y-2.5"
          >
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={mentorPrompt}
                onChange={(e) => setMentorPrompt(e.target.value)}
                placeholder="Ask AI Mentor anything..."
                className="flex-1 h-9 px-3 rounded-[10px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] focus:border-[#8B2CF5] outline-none text-xs text-[var(--text-primary)]"
              />
              <button
                type="submit"
                aria-label="Send to AI Mentor"
                className="h-9 w-9 rounded-[10px] bg-[#8B2CF5] hover:bg-[#9D4BFF] text-white inline-flex items-center justify-center shrink-0 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
            <Button
              variant="secondary"
              size="sm"
              className="w-full"
              onClick={() => navigateTo('assessment')}
            >
              Open 6-Min Baseline Diagnostic
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};
