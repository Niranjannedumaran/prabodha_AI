import React, { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpDown,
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
  Download,
  Search,
  SlidersHorizontal,
  Crown,
  Trophy,
  GraduationCap,
} from 'lucide-react';
import { AppScreen, useWorkspace } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { CAREER_ROLES, SkillItem } from '../../data/prabodhaData';
import { ACADEMIC_STREAMS, getStreamActivityFeed } from '../../data/streamsData';
import { exportReadinessCSV } from '../../utils/exportReport';
import { Card, Badge, ProgressBar } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { Checkbox } from '../../components/ui/FormControls';
import { ActivityItem } from '../../components/ui/DataDisplay';
import { ScoreboardCard } from '../components/ScoreboardCard';
import { StreamModulePanel } from '../components/StreamModulePanel';

type GraphPreviewNodeId = 'center' | 'skills' | 'gap' | 'career' | 'evidence';
type SortKey = 'gap' | 'current' | 'confidence';

const GRAPH_PREVIEW_NODES: Record<
  GraphPreviewNodeId,
  { label: string; detail: string; route: AppScreen; cta: string }
> = {
  center: {
    label: 'Identity Core',
    detail: 'Unified graph connecting skills, benchmarks, and verifiable deliverables.',
    route: 'growth',
    cta: 'Open Graph',
  },
  skills: {
    label: 'Capability Nodes',
    detail: 'Track TypeScript (81%), React Architecture (72%), and Web Performance (54%).',
    route: 'skills',
    cta: 'Open Matrix',
  },
  gap: {
    label: 'SLA Priority Gap',
    detail: 'Web Performance is AI-inferred at 54% (-26% vs target). Verify baseline now.',
    route: 'assessment',
    cta: 'Run Diagnostic',
  },
  career: {
    label: 'Role Benchmark',
    detail: 'Live competency calibration against target role benchmarks.',
    route: 'career',
    cta: 'Compare Roles',
  },
  evidence: {
    label: 'Audit & Evidence',
    detail: 'Curated, verifiable deliverables backing your technical claims.',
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

const MiniSparkline: React.FC<{ points: number[]; color?: string }> = ({
  points,
  color = '#8B2CF5',
}) => {
  const min = Math.min(...points) - 4;
  const max = Math.max(...points) + 4;
  const coords = points
    .map((v, i) => {
      const x = (i / Math.max(1, points.length - 1)) * 72;
      const y = 24 - ((v - min) / Math.max(1, max - min)) * 20;
      return `${x},${y}`;
    })
    .join(' ');
  return (
    <svg width="74" height="26" viewBox="0 0 74 26" className="shrink-0" aria-hidden="true">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={coords}
      />
    </svg>
  );
};

export const OverviewScreen: React.FC = () => {
  const {
    profile,
    setTargetCareer,
    academicStream,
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
    planTier,
    isProAccess,
    freePromptsRemaining,
    xp,
    level,
    levelTitle,
    xpIntoLevel,
    xpPerLevel,
    xpMultiplier,
    earnedBadges,
    dailyQuests,
    dailyBonusClaimed,
    claimDailyBonus,
    openCheckout,
  } = useWorkspace();
  const isPro = isProAccess;
  const { reducedMotion: themeReduced } = useTheme();
  const shouldReduce = themeReduced || Boolean(useReducedMotion());

  const targetRole = CAREER_ROLES.find((r) => r.id === profile.targetCareerId) ?? CAREER_ROLES[0];
  const currentMilestone = roadmap.find((m) => m.status === 'current') ?? roadmap[0];
  const streamMeta = ACADEMIC_STREAMS.find((s) => s.id === academicStream) ?? ACADEMIC_STREAMS[0];
  const focusTopic = streamMeta.recommendedTopics[0];
  const currentMilestoneIdx = roadmap.indexOf(currentMilestone);
  const nextPhase = roadmap[currentMilestoneIdx + 1]?.phase ?? currentMilestone.phase;
  const aiInferredSkill = skills.find((s) => s.state === 'AI inferred');
  const activityFeed = getStreamActivityFeed(academicStream);
  const biggestGapSkill = [...skills].sort(
    (a, b) => b.targetLevel - b.currentLevel - (a.targetLevel - a.currentLevel)
  )[0];

  const allTasks = roadmap.flatMap((m) => m.tasks);
  const completedTasks = allTasks.filter((t) => t.done).length;
  const roadmapProgress = allTasks.length ? Math.round((completedTasks / allTasks.length) * 100) : 0;

  const avgReadiness = Math.round(
    skills.reduce((acc, s) => acc + s.currentLevel, 0) / Math.max(1, skills.length)
  );
  const avgConfidence = Math.round(
    skills.reduce((acc, s) => acc + s.confidence, 0) / Math.max(1, skills.length)
  );
  const verifiedSkillsCount = skills.filter(
    (s) => s.state === 'Independently verified' || s.state === 'Evidence supported'
  ).length;
  const criticalGapsCount = skills.filter((s) => s.targetLevel - s.currentLevel >= 18).length;

  const firstName = profile.name.split(' ')[0];
  const greeting = getTimeGreeting();

  // Period selector for executive view
  const [period, setPeriod] = useState<'7D' | '30D' | 'Q4'>('30D');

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

  // Enterprise Capability Matrix state (search, filter, sort)
  const [matrixQuery, setMatrixQuery] = useState('');
  const [matrixFilter, setMatrixFilter] = useState<'all' | 'critical' | 'verified'>('all');
  const [sortKey, setSortKey] = useState<SortKey>('gap');
  const [sortAsc, setSortAsc] = useState(false);

  const matrixSkills = useMemo(() => {
    const q = matrixQuery.trim().toLowerCase();
    const list = skills.filter((s) => {
      const matchesQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.state.toLowerCase().includes(q);
      if (!matchesQuery) return false;
      if (matrixFilter === 'critical') return s.targetLevel - s.currentLevel >= 15;
      if (matrixFilter === 'verified') {
        return s.state === 'Independently verified' || s.state === 'Evidence supported';
      }
      return true;
    });

    return [...list].sort((a, b) => {
      const valA =
        sortKey === 'gap'
          ? a.targetLevel - a.currentLevel
          : sortKey === 'current'
          ? a.currentLevel
          : a.confidence;
      const valB =
        sortKey === 'gap'
          ? b.targetLevel - b.currentLevel
          : sortKey === 'current'
          ? b.currentLevel
          : b.confidence;
      return sortAsc ? valA - valB : valB - valA;
    });
  }, [skills, matrixQuery, matrixFilter, sortKey, sortAsc]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortAsc((prev) => !prev);
    else {
      setSortKey(key);
      setSortAsc(false);
    }
  };

  // Inline Mentor Quick-Ask
  const [mentorPrompt, setMentorPrompt] = useState('');
  const handleQuickMentorSubmit = (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed) return;
    const convId = createConversation(
      trimmed.slice(0, 36),
      skills[0]?.name ?? streamMeta.subjects[0]
    );
    sendMentorMessage(convId, trimmed, 'Plan');
    setMentorPrompt('');
    navigateTo('mentor');
  };

  const graphNodeDetail = (id: GraphPreviewNodeId): string => {
    if (id === 'skills') {
      const top = skills
        .slice(0, 3)
        .map((s) => `${s.name} (${s.currentLevel}%)`)
        .join(', ');
      return `Track ${top || `${streamMeta.subjects[0]} readiness`}.`;
    }
    if (id === 'gap') {
      if (!biggestGapSkill) return 'Run a diagnostic to surface priority gaps.';
      const delta = biggestGapSkill.targetLevel - biggestGapSkill.currentLevel;
      return `${biggestGapSkill.name} is ${biggestGapSkill.state === 'AI inferred' ? 'AI-inferred' : 'verified'} at ${biggestGapSkill.currentLevel}% (-${delta}% vs target). Verify baseline now.`;
    }
    return GRAPH_PREVIEW_NODES[id].detail;
  };

  const stateTone = (state: SkillItem['state']) => {
    if (state === 'Independently verified' || state === 'Evidence supported') return 'success';
    if (state === 'Assessment supported') return 'violet';
    if (state === 'AI inferred') return 'warning';
    return 'neutral';
  };

  const activityIcons = [
    <Award className="w-4 h-4" />,
    <ClipboardCheck className="w-4 h-4" />,
    <BookOpen className="w-4 h-4" />,
    <FolderKanban className="w-4 h-4" />,
  ];

  const radialRadius = 21;
  const radialCirc = 2 * Math.PI * radialRadius;
  const radialOffset = radialCirc - (avgReadiness / 100) * radialCirc;

  const completedQuestsCount = dailyQuests.filter((q) => q.done).length;
  const allQuestsDone = completedQuestsCount === dailyQuests.length;

  const gamifiedQuestsHub = (
    <Card padding="lg" className="rounded-[20px] border-[var(--border-subtle)] bg-[var(--bg-elevated)] space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#8B2CF5]/15 text-[#8B2CF5] dark:text-[#E8D5FF] text-[11px] font-semibold">
              <Trophy className="w-3.5 h-3.5" /> Level {level} · {levelTitle}
            </span>
            <Badge tone="lime">{xp} XP</Badge>
            {xpMultiplier > 1 && (
              <Badge tone="violet">
                <Flame className="w-3 h-3 mr-1 inline" /> {xpMultiplier}x Streak Boost
              </Badge>
            )}
          </div>
          <h3 className="type-card-title text-[var(--text-primary)]">
            Daily Learning Quests & Achievements
          </h3>
          <p className="text-xs text-[var(--text-muted)]">
            Complete all 3 learning quests today to unlock your{' '}
            <strong className="text-[#8B2CF5] dark:text-[#D7FF00]">+75 XP Daily Learning Chest</strong>.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
          <div className="w-full sm:w-48 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
              <span>Lv {level} Progress</span>
              <span>{xpIntoLevel}/{xpPerLevel} XP</span>
            </div>
            <ProgressBar
              value={Math.round((xpIntoLevel / xpPerLevel) * 100)}
              tone="violet"
              size="sm"
            />
          </div>
          <Button
            size="sm"
            variant={dailyBonusClaimed ? 'secondary' : allQuestsDone ? 'lime' : 'outline'}
            disabled={dailyBonusClaimed}
            onClick={claimDailyBonus}
            leftIcon={<Sparkles className="w-3.5 h-3.5" />}
          >
            {dailyBonusClaimed
              ? 'Chest Claimed ✓'
              : allQuestsDone
              ? 'Claim +75 XP Chest'
              : `Quests ${completedQuestsCount}/${dailyQuests.length}`}
          </Button>
        </div>
      </div>

      {/* 3 Interactive Daily Learning Quests */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {dailyQuests.map((q) => (
          <div
            key={q.id}
            className={`p-3.5 rounded-[14px] border flex flex-col justify-between gap-3 transition-colors ${
              q.done
                ? 'bg-[#10B981]/[0.06] border-[#10B981]/30'
                : 'bg-[var(--bg-subtle)]/70 border-[var(--border-subtle)]'
            }`}
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${
                      q.done ? 'text-[#10B981]' : 'text-[var(--text-muted)]'
                    }`}
                  />
                  {q.title}
                </span>
                <Badge tone={q.done ? 'success' : 'lime'}>
                  {q.done ? 'Done' : `+${q.xpReward} XP`}
                </Badge>
              </div>
              <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">{q.description}</p>
            </div>
            {!q.done && (
              <Button
                size="sm"
                variant="secondary"
                className="w-full"
                rightIcon={<ArrowRight className="w-3 h-3" />}
                onClick={() => {
                  if (q.id === 'q-focus') {
                    logFocusMinutes(15);
                  } else {
                    navigateTo(q.route);
                  }
                }}
              >
                {q.ctaLabel}
              </Button>
            )}
          </div>
        ))}
      </div>

      {/* Achievement Badges Grid */}
      <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[var(--text-primary)]">Learning Badges</span>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            {earnedBadges.filter((b) => b.earned).length}/{earnedBadges.length} Unlocked
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {earnedBadges.map((b) => (
            <div
              key={b.id}
              title={b.hint}
              className={`p-2.5 rounded-[12px] border text-left transition-colors ${
                b.earned
                  ? 'bg-[#E8D5FF]/55 dark:bg-[#8B2CF5]/20 border-[#8B2CF5]/30'
                  : 'bg-[var(--bg-subtle)]/50 border-[var(--border-subtle)] opacity-75'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-xs font-semibold text-[var(--text-primary)] truncate">
                  {b.earned ? '★ ' : '○ '}
                  {b.title}
                </span>
                <span className="font-mono text-[10px] text-[#8B2CF5] dark:text-[#D7FF00] shrink-0">
                  +{b.xpBonus}
                </span>
              </div>
              <div className="text-[10px] text-[var(--text-muted)] mt-0.5 truncate">{b.hint}</div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );

  if (!isPro) {
    const focusPct = Math.min(100, Math.round((focusMinutesToday / 15) * 100));
    const freeRadius = 28;
    const freeCirc = 2 * Math.PI * freeRadius;
    const freeOffset = freeCirc - (focusPct / 100) * freeCirc;

    return (
      <div className="space-y-6 tabular-nums">
        <StreamModulePanel view="topics" />

        {/* 1. Calm Apple-Inspired Hero Focus Banner */}
        <section className="relative overflow-hidden rounded-[22px] border border-[var(--border-subtle)] bg-gradient-to-br from-[var(--bg-elevated)] via-[var(--bg-elevated)] to-[#8B2CF5]/[0.08] p-5 sm:p-7 shadow-card">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#8B2CF5]/15 blur-3xl"
          />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[11px] font-medium text-[var(--text-secondary)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                <span>Focused Starter · Free Edition</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[var(--text-primary)]">
                {greeting}, {firstName}.
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Stay consistent for 15 minutes a day toward{' '}
                <strong className="text-[var(--text-primary)]">{targetRole.title}</strong>.
              </p>

              {/* Interactive Weekly Streak Strip */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                {weeklyFocus.map((d) => {
                  const hit = d.minutes >= 15;
                  return (
                    <div
                      key={d.day}
                      title={`${d.day}: ${d.minutes}m`}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${
                        hit
                          ? 'bg-[#8B2CF5]/15 border-[#8B2CF5]/30 text-[#8B2CF5] dark:text-[#E8D5FF]'
                          : 'bg-[var(--bg-subtle)] border-transparent text-[var(--text-muted)]'
                      }`}
                    >
                      {d.day}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Interactive Daily Goal Ring */}
            <div className="flex items-center gap-4 p-4 rounded-[18px] bg-[var(--bg-base)]/80 backdrop-blur-md border border-[var(--border-subtle)] self-start lg:self-auto">
              <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                <svg width="64" height="64" viewBox="0 0 64 64" className="-rotate-90">
                  <circle
                    cx="32"
                    cy="32"
                    r={freeRadius}
                    fill="none"
                    stroke="var(--border-strong)"
                    strokeWidth="5"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r={freeRadius}
                    fill="none"
                    stroke="#8B2CF5"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={freeCirc}
                    strokeDashoffset={freeOffset}
                    className="transition-all duration-500"
                  />
                </svg>
                <span className="absolute font-mono text-xs font-bold text-[var(--text-primary)]">
                  {focusPct}%
                </span>
              </div>

              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-[#8B2CF5]" />
                  <span>{streakDays}d Streak</span>
                </div>
                <div className="font-display font-bold text-lg text-[var(--text-primary)]">
                  {focusMinutesToday} / 15 min
                </div>
                <button
                  type="button"
                  onClick={() => logFocusMinutes(5)}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#8B2CF5] hover:bg-[#9D4BFF] text-white text-[11px] font-semibold transition-colors"
                >
                  <Plus className="w-3 h-3" /> Log +5 min
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 2. 3 Clean Interactive Core Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card
            interactive
            padding="md"
            onClick={() => navigateTo('career')}
            className="flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[var(--text-muted)]">Goal Alignment</span>
              <Target className="w-4 h-4 text-[#8B2CF5]" />
            </div>
            <div>
              <div className="font-display font-bold text-2xl text-[var(--text-primary)]">
                {avgReadiness}%
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-0.5 truncate">{targetRole.title}</div>
            </div>
            <ProgressBar value={avgReadiness} tone="violet" size="sm" />
          </Card>

          <Card
            interactive
            padding="md"
            onClick={() => navigateTo('roadmap')}
            className="flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[var(--text-muted)]">Active Milestone</span>
              <Badge tone="violet">{currentMilestone.phase}</Badge>
            </div>
            <div>
              <div className="font-display font-bold text-2xl text-[var(--text-primary)]">
                {completedTasks}/{allTasks.length} tasks
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-0.5 truncate">{currentMilestone.title}</div>
            </div>
            <ProgressBar value={roadmapProgress} tone="violet" size="sm" />
          </Card>

          <Card
            interactive
            padding="md"
            onClick={() => navigateTo('mentor')}
            className="flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[var(--text-muted)]">Daily AI Mentor</span>
              <Sparkles className="w-4 h-4 text-[#8B2CF5]" />
            </div>
            <div>
              <div className="font-display font-bold text-2xl text-[var(--text-primary)]">
                {freePromptsRemaining} <span className="text-sm font-normal text-[var(--text-muted)]">/ 5 left</span>
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-0.5">Plan, Learn & Practice modes</div>
            </div>
            <div className="grid grid-cols-5 gap-1.5 pt-1">
              {[0, 1, 2, 3, 4].map((slot) => (
                <span
                  key={slot}
                  className={`h-1.5 rounded-full transition-colors ${
                    slot < freePromptsRemaining ? 'bg-[#8B2CF5]' : 'bg-[var(--bg-subtle)]'
                  }`}
                />
              ))}
            </div>
          </Card>
        </div>

        {/* 3. Two-Column Daily Studio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Today's Next Step + Quick Ask */}
          <Card variant="dark" padding="lg" className="lg:col-span-6 flex flex-col justify-between space-y-6 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -top-14 w-56 h-56 rounded-full bg-[#8B2CF5]/25 blur-3xl"
            />
            <div className="relative z-10 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <Badge tone="lime">Next Best Step</Badge>
                <span className="font-mono text-xs text-[#C98AFF] flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> ~15 min
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-[#FAF8FF] leading-snug">
                Strengthen your {streamMeta.subjects[0]} foundation.
              </h3>
              <p className="text-sm text-[#C8BEDE] leading-relaxed">
                Complete “{focusTopic.title}” to advance {currentMilestone.phase} and keep your streak alive.
              </p>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <Button variant="lime" rightIcon={<ArrowRight className="w-4 h-4" />} onClick={() => navigateTo('learn')}>
                  Start Focus Block
                </Button>
                <Button
                  variant="ghost"
                  className="!text-[#E8D5FF] hover:!bg-white/10"
                  onClick={() => navigateTo('practice')}
                >
                  Practice Drill
                </Button>
              </div>
            </div>

            {/* Quick AI Question directly inside Free Card */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleQuickMentorSubmit(mentorPrompt);
              }}
              className="relative z-10 pt-4 border-t border-white/10 flex items-center gap-2"
            >
              <input
                type="text"
                value={mentorPrompt}
                onChange={(e) => setMentorPrompt(e.target.value)}
                placeholder={`Ask Free Mentor (${freePromptsRemaining} left)...`}
                className="flex-1 h-10 px-3.5 rounded-full bg-white/10 border border-white/15 focus:border-[#D7FF00] outline-none text-xs text-white placeholder:text-white/50"
              />
              <button
                type="submit"
                aria-label="Send to Free Mentor"
                className="h-10 w-10 rounded-full bg-[#D7FF00] text-[#090511] inline-flex items-center justify-center shrink-0 hover:scale-105 transition-transform"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </Card>

          {/* Interactive Phase Checklist + Skill Pulse */}
          <Card padding="lg" className="lg:col-span-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="type-card-title text-[var(--text-primary)]">Today’s Checklist</h3>
                <p className="text-xs text-[var(--text-muted)]">{currentMilestone.phase} · {currentMilestone.title}</p>
              </div>
              <button
                type="button"
                onClick={() => navigateTo('roadmap')}
                className="text-xs font-medium text-[#8B2CF5] hover:underline"
              >
                Full Roadmap
              </button>
            </div>

            <div className="space-y-2.5 p-3.5 rounded-[12px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
              {currentMilestone.tasks.map((task) => (
                <Checkbox
                  key={task.id}
                  checked={task.done}
                  onChange={() => {
                    toggleRoadmapTask(currentMilestone.id, task.id);
                    showToast(task.done ? `Unchecked "${task.title}"` : `Completed "${task.title}"!`);
                  }}
                  label={task.title}
                />
              ))}
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
                  Skill Pulse
                </span>
                <button
                  type="button"
                  onClick={() => navigateTo('skills')}
                  className="text-xs font-medium text-[#8B2CF5] hover:underline"
                >
                  All {skills.length} Skills
                </button>
              </div>
              <div className="space-y-2.5">
                {skills.slice(0, 4).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => navigateTo('skills', s.id)}
                    className="w-full text-left space-y-1 p-2 -mx-2 rounded-[10px] hover:bg-[var(--bg-subtle)] transition-colors"
                  >
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-[var(--text-primary)]">{s.name}</span>
                      <span className="font-mono text-[var(--text-muted)]">
                        {s.currentLevel}% / {s.targetLevel}%
                      </span>
                    </div>
                    <ProgressBar value={s.currentLevel} size="sm" />
                  </button>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* 4. Gamified Daily Quests & Badges + Local/Global Scoreboard + Student / Pro Upgrade Strip */}
        {gamifiedQuestsHub}
        <ScoreboardCard />

        <Card padding="md" className="rounded-[18px] border-[#8B2CF5]/25 bg-gradient-to-r from-[#8B2CF5]/[0.06] via-transparent to-[#D7FF00]/[0.05] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B2CF5]">
              <Crown className="w-3.5 h-3.5" />
              <span>Upgrade to Student (30% Off) or Pro</span>
            </div>
            <div className="text-sm font-semibold text-[var(--text-primary)]">
              Unlock Governance Matrix · 15m Sprint Timer · 85% Benchmark Charts · Resume PDF · Siri Voice Copilot
            </div>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <Button
              variant="primary"
              size="sm"
              leftIcon={<GraduationCap className="w-3.5 h-3.5 text-[#D7FF00]" />}
              onClick={() => openCheckout('student')}
            >
              Student ₹349/mo (-30%)
            </Button>
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<Crown className="w-3.5 h-3.5 text-[#8B2CF5]" />}
              onClick={() => openCheckout('pro')}
            >
              Pro ₹499/mo
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <StreamModulePanel view="topics" />

      {/* 1. Executive Control Bar */}
      <section className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 p-4 sm:p-5 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-card">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#8B2CF5] font-semibold">
              Executive Briefing
            </span>
            <Badge tone="neutral">{period} Window</Badge>
            {criticalGapsCount > 0 && (
              <Badge tone="warning">{criticalGapsCount} Priority Gaps</Badge>
            )}
          </div>
          <h2 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-[var(--text-primary)]">
            {greeting}, {firstName}. Readiness is at{' '}
            <span className="text-[#8B2CF5] tabular-nums">{avgReadiness}%</span> ({avgConfidence}% confidence).
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Target Role Calibrator */}
          <div className="flex items-center gap-2 px-3 h-9 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#8B2CF5] shrink-0" />
            <select
              aria-label="Target benchmark role"
              value={profile.targetCareerId}
              onChange={(e) => setTargetCareer(e.target.value)}
              className="bg-transparent text-xs font-medium text-[var(--text-primary)] outline-none cursor-pointer pr-1"
            >
              {CAREER_ROLES.map((role) => (
                <option key={role.id} value={role.id} className="bg-[var(--bg-elevated)] text-[var(--text-primary)]">
                  Benchmark: {role.title}
                </option>
              ))}
            </select>
          </div>

          {/* Period Switcher */}
          <div className="inline-flex rounded-[10px] bg-[var(--bg-subtle)] p-0.5 border border-[var(--border-subtle)]">
            {(['7D', '30D', 'Q4'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPeriod(p)}
                className={`px-2.5 py-1 rounded-[8px] font-mono text-[11px] font-medium transition-colors ${
                  period === p
                    ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-subtle'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <Button
            size="sm"
            variant="secondary"
            leftIcon={<Download className="w-3.5 h-3.5" />}
            onClick={() => {
              exportReadinessCSV(profile.name, targetRole.title, skills, roadmap);
              showToast('Exported readiness report (.csv).');
            }}
          >
            Export
          </Button>

          <Button
            size="sm"
            variant="primary"
            rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            onClick={() => navigateTo('roadmap')}
          >
            Roadmap
          </Button>
        </div>
      </section>

      {/* 2. Enterprise Telemetry KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 tabular-nums">
        {/* KPI 1: Readiness Index */}
        <Card
          interactive
          padding="md"
          onClick={() => navigateTo('analytics')}
          className="flex items-center justify-between gap-3"
        >
          <div className="min-w-0">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Readiness Index
            </div>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="font-display font-bold text-2xl text-[var(--text-primary)]">
                {avgReadiness}%
              </span>
              <span className="text-[11px] font-semibold text-[var(--status-success)]">+6.2%</span>
            </div>
            <div className="mt-1.5">
              <MiniSparkline points={[58, 61, 64, 67, 69, avgReadiness]} />
            </div>
          </div>
          <svg width="52" height="52" viewBox="0 0 52 52" className="shrink-0 -rotate-90">
            <circle cx="26" cy="26" r={radialRadius} fill="none" stroke="var(--border-strong)" strokeWidth="4.5" />
            <circle
              cx="26"
              cy="26"
              r={radialRadius}
              fill="none"
              stroke="#8B2CF5"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeDasharray={radialCirc}
              strokeDashoffset={radialOffset}
              className="transition-all duration-500"
            />
          </svg>
        </Card>

        {/* KPI 2: Roadmap SLA */}
        <Card
          interactive
          padding="md"
          onClick={() => navigateTo('roadmap')}
          className="flex flex-col justify-between gap-2"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Milestone Velocity
            </span>
            <Badge tone="violet">{currentMilestone.phase}</Badge>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="font-display font-bold text-2xl text-[var(--text-primary)]">
              {completedTasks}/{allTasks.length}
            </span>
            <span className="font-mono text-xs font-semibold text-[#8B2CF5]">{roadmapProgress}%</span>
          </div>
          <ProgressBar value={roadmapProgress} tone="violet" size="sm" />
        </Card>

        {/* KPI 3: Verification Confidence */}
        <Card
          interactive
          padding="md"
          onClick={() => navigateTo('portfolio')}
          className="flex flex-col justify-between gap-2"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Verification Ratio
            </span>
            <ShieldCheck className="w-4 h-4 text-[var(--status-success)]" />
          </div>
          <div className="flex items-baseline justify-between">
            <span className="font-display font-bold text-2xl text-[var(--text-primary)]">
              {verifiedSkillsCount}/{skills.length}
            </span>
            <span className="font-mono text-xs text-[var(--text-muted)]">{avgConfidence}% avg conf</span>
          </div>
          <div className="text-[11px] text-[var(--text-muted)] truncate">
            {evidence.length} auditable evidence records
          </div>
        </Card>

        {/* KPI 4: Daily Focus & Streak */}
        <Card padding="md" className="flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-[#8B2CF5]" /> Daily Cadence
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
            <span className="font-mono text-xs font-medium text-[var(--text-muted)]">{streakDays}d streak</span>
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

      {/* 2b. Daily Learning Quests & Local/Global Scoreboard */}
      {gamifiedQuestsHub}
      <ScoreboardCard />

      {/* 3. Enterprise Capability & Gap Matrix Table */}
      <Card padding="none" className="overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-[var(--border-subtle)] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="type-card-title text-[var(--text-primary)]">
                Capability & Gap Governance Matrix
              </h3>
              <Badge tone="neutral">{matrixSkills.length} Capabilities</Badge>
            </div>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Compare verified proficiency vs. {targetRole.title} benchmarks. Sort, filter, or log practice directly.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:flex-none">
              <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={matrixQuery}
                onChange={(e) => setMatrixQuery(e.target.value)}
                placeholder="Filter capability or state..."
                className="h-8 w-full sm:w-52 pl-8 pr-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] focus:border-[#8B2CF5] outline-none text-xs text-[var(--text-primary)]"
              />
            </div>

            {(
              [
                { id: 'all', label: 'All' },
                { id: 'critical', label: 'Priority Gaps' },
                { id: 'verified', label: 'Verified' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMatrixFilter(tab.id)}
                className={`h-8 px-3 rounded-[9px] text-xs font-medium border transition-colors ${
                  matrixFilter === tab.id
                    ? 'bg-[#8B2CF5] text-white border-[#8B2CF5]'
                    : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-transparent hover:border-[var(--border-strong)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Enterprise Data Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse tabular-nums">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/60 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                <th className="py-2.5 px-5 font-semibold">Capability</th>
                <th className="py-2.5 px-4 font-semibold">Verification</th>
                <th className="py-2.5 px-4 font-semibold">
                  <button
                    type="button"
                    onClick={() => handleSort('current')}
                    className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
                  >
                    <span>Level / Target</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-2.5 px-4 font-semibold">
                  <button
                    type="button"
                    onClick={() => handleSort('gap')}
                    className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
                  >
                    <span>Gap SLA</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-2.5 px-4 font-semibold">
                  <button
                    type="button"
                    onClick={() => handleSort('confidence')}
                    className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
                  >
                    <span>Confidence</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-2.5 px-5 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)] text-xs">
              {matrixSkills.map((skill) => {
                const gap = Math.max(0, skill.targetLevel - skill.currentLevel);
                return (
                  <tr
                    key={skill.id}
                    className="hover:bg-[var(--bg-subtle)]/45 transition-colors group"
                  >
                    <td className="py-3 px-5">
                      <button
                        type="button"
                        onClick={() => navigateTo('skills', skill.id)}
                        className="text-left"
                      >
                        <div className="font-semibold text-[var(--text-primary)] group-hover:text-[#8B2CF5] transition-colors">
                          {skill.name}
                        </div>
                        <div className="text-[11px] text-[var(--text-muted)]">
                          {skill.category} · Assessed {skill.lastAssessed}
                        </div>
                      </button>
                    </td>
                    <td className="py-3 px-4">
                      <Badge tone={stateTone(skill.state)}>{skill.state}</Badge>
                    </td>
                    <td className="py-3 px-4 min-w-[180px]">
                      <div className="flex items-center justify-between font-mono text-[11px] mb-1">
                        <span className="font-semibold text-[var(--text-primary)]">
                          {skill.currentLevel}%
                        </span>
                        <span className="text-[var(--text-muted)]">Target {skill.targetLevel}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-[var(--bg-subtle)] relative overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#8B2CF5] transition-all duration-300"
                          style={{ width: `${skill.currentLevel}%` }}
                        />
                        <div
                          className="absolute top-0 bottom-0 w-0.5 bg-[#D7FF00]"
                          style={{ left: `${skill.targetLevel}%` }}
                        />
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono">
                      {gap >= 20 ? (
                        <Badge tone="warning">Critical (-{gap}%)</Badge>
                      ) : gap > 0 ? (
                        <span className="text-[#8B2CF5] font-semibold">-{gap}% gap</span>
                      ) : (
                        <Badge tone="success">Target Met</Badge>
                      )}
                    </td>
                    <td className="py-3 px-4 font-mono text-[var(--text-secondary)]">
                      {skill.confidence}%
                    </td>
                    <td className="py-3 px-5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            updateSkillLevel(skill.id, skill.currentLevel + 2);
                            showToast(`${skill.name} practiced (+2%).`);
                          }}
                          className="h-7 px-2.5 rounded-full bg-[var(--bg-subtle)] hover:bg-[#8B2CF5] hover:text-white text-[11px] font-semibold transition-colors"
                        >
                          +2%
                        </button>
                        <button
                          type="button"
                          onClick={() => navigateTo('skills', skill.id)}
                          aria-label={`Inspect ${skill.name}`}
                          className="h-7 w-7 rounded-full border border-[var(--border-subtle)] hover:border-[#8B2CF5] inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[#8B2CF5] transition-colors"
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Responsive Cards for Matrix */}
        <div className="md:hidden divide-y divide-[var(--border-subtle)]">
          {matrixSkills.map((skill) => {
            const gap = Math.max(0, skill.targetLevel - skill.currentLevel);
            return (
              <div key={skill.id} className="p-4 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => navigateTo('skills', skill.id)}
                    className="text-left"
                  >
                    <div className="text-sm font-semibold text-[var(--text-primary)]">{skill.name}</div>
                    <div className="text-[11px] text-[var(--text-muted)]">
                      {skill.category} · {skill.confidence}% conf.
                    </div>
                  </button>
                  <Badge tone={stateTone(skill.state)}>{skill.state}</Badge>
                </div>
                <ProgressBar value={skill.currentLevel} showLabel size="sm" />
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[var(--text-muted)]">
                    Target {skill.targetLevel}% {gap > 0 ? `(-${gap}%)` : '· Met'}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      updateSkillLevel(skill.id, skill.currentLevel + 2);
                      showToast(`${skill.name} practiced (+2%).`);
                    }}
                    className="px-2.5 py-1 rounded-full bg-[var(--bg-subtle)] text-[11px] font-semibold text-[#8B2CF5]"
                  >
                    +2% Practice
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* 4. Execution Sprint & Milestone Compliance */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Today's Priority + Focus Sprint Timer */}
        <Card variant="dark" padding="lg" className="lg:col-span-7 flex flex-col justify-between relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#8B2CF5]/25 blur-3xl pointer-events-none"
          />
          <div className="relative z-10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Badge tone="lime">Active Execution Sprint</Badge>
              <div className="flex items-center gap-2">
                <span className="type-data text-xs text-[#C98AFF] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> ~15 min effort
                </span>
                <button
                  type="button"
                  onClick={() => setTimerOpen((o) => !o)}
                  className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-medium text-[#D7FF00] transition-colors"
                >
                  {timerOpen ? 'Hide Timer' : 'Launch Timer'}
                </button>
              </div>
            </div>

            <h3 className="text-2xl sm:text-[26px] font-display font-bold text-[#FAF8FF] leading-snug">
              Strengthen your {streamMeta.subjects[0]} foundation.
            </h3>

            <p className="text-sm text-[#C8BEDE] leading-relaxed max-w-xl">
              <strong className="text-[#FAF8FF] font-semibold">Impact:</strong>{' '}
              Completing {focusTopic.title} unlocks {nextPhase} evidence and raises alignment with {targetRole.title}.
            </p>

            {timerOpen && (
              <motion.div
                initial={shouldReduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-[14px] bg-white/[0.07] border border-[#D7FF00]/30 p-3.5 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-2xl font-bold text-[#D7FF00] tracking-tight tabular-nums">
                    {formatTimer(secondsLeft)}
                  </span>
                  <span className="text-xs text-[#C8BEDE]">
                    {timerRunning ? 'Deep work telemetry active' : '15-minute sprint timer'}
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
                <div className="text-[11px] text-[#C98AFF] uppercase tracking-wider font-semibold">Linked Skill</div>
                <div className="text-sm font-medium text-[#FAF8FF] mt-0.5">
                  {skills[0]?.name ?? streamMeta.subjects[0]} ({skills[0]?.currentLevel ?? 0}%)
                </div>
              </div>
              <div className="rounded-[10px] bg-white/5 border border-white/10 px-3.5 py-2.5">
                <div className="text-[11px] text-[#C98AFF] uppercase tracking-wider font-semibold">Milestone Gate</div>
                <div className="text-sm font-medium text-[#FAF8FF] mt-0.5">{nextPhase} Evidence Unlock</div>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3 mt-6 pt-5 border-t border-white/10">
            <Button variant="lime" rightIcon={<ArrowRight className="w-4 h-4" />} onClick={() => navigateTo('learn')}>
              Start Focus Block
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

        {/* Milestone Compliance Checklist */}
        <Card padding="lg" className="lg:col-span-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="type-label text-[var(--text-muted)] flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-[#8B2CF5]" /> Milestone Compliance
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
                    {currentMilestone.phase} · Active Gate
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

              <div className="pt-2 border-t border-[var(--border-subtle)] space-y-2">
                {currentMilestone.tasks.map((task) => (
                  <div key={task.id} className="flex items-center justify-between gap-2">
                    <Checkbox
                      checked={task.done}
                      onChange={() => {
                        toggleRoadmapTask(currentMilestone.id, task.id);
                        showToast(
                          task.done ? `Unchecked "${task.title}"` : `Completed "${task.title}"!`
                        );
                      }}
                      label={task.title}
                    />
                    <span className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                      {task.kind}
                    </span>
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
              Compare Benchmarks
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

      {/* 5. Bottom Operational Trio: Growth Topology + Audit Feed + AI Mentor Copilot */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Growth Graph Preview */}
        <Card className="lg:col-span-4 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-2 mb-3">
            <div>
              <h3 className="type-card-title text-[var(--text-primary)] flex items-center gap-2">
                <Network className="w-4 h-4 text-[#8B2CF5]" /> Graph Topology
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                Inspect node dependencies
              </p>
            </div>
            <Badge tone="violet">Interactive</Badge>
          </div>

          <div className="rounded-[12px] bg-[#090511] p-3.5 border border-[#8B2CF5]/25">
            <svg viewBox="0 0 340 165" className="w-full h-auto select-none" aria-label="Interactive growth graph preview">
              <line x1="170" y1="82" x2="72" y2="42" stroke="#8B2CF5" strokeWidth={activeGraphNode === 'skills' ? 2.6 : 1.5} strokeOpacity={activeGraphNode === 'skills' ? 1 : 0.5} />
              <line x1="170" y1="82" x2="65" y2="125" stroke="#D7FF00" strokeDasharray="4 3" strokeWidth={activeGraphNode === 'gap' ? 2.4 : 1.4} strokeOpacity={activeGraphNode === 'gap' ? 1 : 0.6} />
              <line x1="170" y1="82" x2="270" y2="42" stroke="#8B2CF5" strokeWidth={activeGraphNode === 'career' ? 2.6 : 1.5} strokeOpacity={activeGraphNode === 'career' ? 1 : 0.5} />
              <line x1="170" y1="82" x2="270" y2="125" stroke="#C98AFF" strokeWidth={activeGraphNode === 'evidence' ? 2.6 : 1.5} strokeOpacity={activeGraphNode === 'evidence' ? 1 : 0.5} />

              <g className="cursor-pointer" onMouseEnter={() => setActiveGraphNode('center')} onClick={() => setActiveGraphNode('center')}>
                <circle cx="170" cy="82" r="23" fill="#5B19C9" stroke={activeGraphNode === 'center' ? '#D7FF00' : '#C98AFF'} strokeWidth="2" />
                <text x="170" y="86" textAnchor="middle" fill="#FAF8FF" fontSize="9" fontWeight="700">
                  {firstName.toUpperCase().slice(0, 7)}
                </text>
              </g>
              <g className="cursor-pointer" onMouseEnter={() => setActiveGraphNode('skills')} onClick={() => setActiveGraphNode('skills')}>
                <rect x="24" y="25" width="88" height="30" rx="8" fill="#140D20" stroke={activeGraphNode === 'skills' ? '#D7FF00' : '#8B2CF5'} strokeWidth={activeGraphNode === 'skills' ? 2 : 1.5} />
                <text x="68" y="44" textAnchor="middle" fill="#FAF8FF" fontSize="9.5" fontWeight="600">Skills ({skills.length})</text>
              </g>
              <g className="cursor-pointer" onMouseEnter={() => setActiveGraphNode('gap')} onClick={() => setActiveGraphNode('gap')}>
                <rect x="20" y="110" width="92" height="30" rx="8" fill="#140D20" stroke="#D7FF00" strokeWidth={activeGraphNode === 'gap' ? 2.2 : 1.4} />
                <text x="66" y="129" textAnchor="middle" fill="#D7FF00" fontSize="9.5" fontWeight="600">SLA Gap</text>
              </g>
              <g className="cursor-pointer" onMouseEnter={() => setActiveGraphNode('career')} onClick={() => setActiveGraphNode('career')}>
                <rect x="224" y="25" width="92" height="30" rx="8" fill="#140D20" stroke={activeGraphNode === 'career' ? '#D7FF00' : '#8B2CF5'} strokeWidth={activeGraphNode === 'career' ? 2 : 1.5} />
                <text x="270" y="44" textAnchor="middle" fill="#FAF8FF" fontSize="9.5" fontWeight="600">Target Role</text>
              </g>
              <g className="cursor-pointer" onMouseEnter={() => setActiveGraphNode('evidence')} onClick={() => setActiveGraphNode('evidence')}>
                <rect x="224" y="110" width="92" height="30" rx="8" fill="#140D20" stroke={activeGraphNode === 'evidence' ? '#D7FF00' : '#C98AFF'} strokeWidth={activeGraphNode === 'evidence' ? 2 : 1.5} />
                <text x="270" y="129" textAnchor="middle" fill="#E8D5FF" fontSize="9.5" fontWeight="600">Evidence ({evidence.length})</text>
              </g>
            </svg>
          </div>

          <div className="mt-3 p-3 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[var(--text-primary)]">
                {GRAPH_PREVIEW_NODES[activeGraphNode].label}
              </div>
              <div className="text-[11px] text-[var(--text-muted)] truncate">
                {graphNodeDetail(activeGraphNode)}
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

        {/* Structured Audit & Activity Feed */}
        <Card className="lg:col-span-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="type-card-title text-[var(--text-primary)]">Audit & Activity Log</h3>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">Last 7d</span>
          </div>
          <div>
            {activityFeed.map((act, idx) => (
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

        {/* AI Mentor Executive Copilot */}
        <Card variant="subtle" className="lg:col-span-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#8B2CF5]">
                <Sparkles className="w-4 h-4" />
                <span className="type-label">AI Mentor Copilot</span>
              </div>
              <Badge tone="violet">Graph-Grounded</Badge>
            </div>
            <h3 className="type-card-title text-[var(--text-primary)]">Convert inferred gaps into verified proof</h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              {aiInferredSkill
                ? `${aiInferredSkill.name} (${aiInferredSkill.currentLevel}%) is currently AI-inferred. Run a diagnostic or ask the copilot to sequence your sprint.`
                : `Your ${streamMeta.shortName} skill map is live. Ask the copilot to sequence your next sprint.`}
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                `Prioritize ${streamMeta.shortName} gaps`,
                `Close ${aiInferredSkill?.name ?? biggestGapSkill?.name ?? streamMeta.subjects[0]} gap`,
              ].map((chip) => (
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
                placeholder="Ask copilot about readiness..."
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
              Launch 6-Min Baseline Diagnostic
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};
