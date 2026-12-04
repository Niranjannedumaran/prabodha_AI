import React, { useMemo, useState } from 'react';
import { CalendarDays, Crown, Download, FileText, Flame, GraduationCap, Lock, Plus, ShieldCheck, TrendingUp } from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { CAREER_ROLES, SkillCategory, SkillVerificationState } from '../../data/prabodhaData';
import { ACADEMIC_STREAMS } from '../../data/streamsData';
import { StreamModulePanel } from '../components/StreamModulePanel';
import { exportGrowthReportCSV, exportReadinessCSV } from '../../utils/exportReport';
import { Card, Tabs, Badge } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { ChartContainer, StatDisplay } from '../../components/ui/DataDisplay';

const TREND_DATA: Record<'30D' | '90D' | 'All', { label: string; score: number }[]> = {
  '30D': [
    { label: 'Wk 1', score: 64 },
    { label: 'Wk 2', score: 67 },
    { label: 'Wk 3', score: 69 },
    { label: 'Now', score: 71 },
  ],
  '90D': [
    { label: 'Sep', score: 54 },
    { label: 'Oct 1', score: 58 },
    { label: 'Oct 15', score: 63 },
    { label: 'Nov 1', score: 66 },
    { label: 'Nov 15', score: 69 },
    { label: 'Now', score: 71 },
  ],
  All: [
    { label: 'Q1', score: 45 },
    { label: 'Q2', score: 50 },
    { label: 'Q3', score: 54 },
    { label: 'Sep', score: 60 },
    { label: 'Oct', score: 66 },
    { label: 'Now', score: 71 },
  ],
};

const VERIFICATION_META: {
  state: SkillVerificationState;
  short: string;
  color: string;
}[] = [
  { state: 'Independently verified', short: 'Verified', color: '#10B981' },
  { state: 'Evidence supported', short: 'Evidence', color: '#8B2CF5' },
  { state: 'Assessment supported', short: 'Assessed', color: '#3B82F6' },
  { state: 'AI inferred', short: 'AI Inferred', color: '#F59E0B' },
  { state: 'User declared', short: 'Declared', color: '#71717A' },
];

export const AnalyticsScreen: React.FC = () => {
  const {
    profile,
    skills,
    evidence,
    roadmap,
    projects,
    weeklyFocus,
    focusMinutesToday,
    streakDays,
    logFocusMinutes,
    navigateTo,
    showToast,
    isProAccess,
    openCheckout,
    assessmentHistory,
    interviewHistory,
    academicStream,
  } = useWorkspace();
  const isPro = isProAccess;

  const [range, setRange] = useState<'30D' | '90D' | 'All'>('90D');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);
  const [skillCat, setSkillCat] = useState<'All' | SkillCategory>('All');

  const targetRole = CAREER_ROLES.find((r) => r.id === profile.targetCareerId) ?? CAREER_ROLES[0];
  const avgSkill = Math.round(
    skills.reduce((acc, s) => acc + s.currentLevel, 0) / Math.max(1, skills.length)
  );
  const avgConfidence = Math.round(
    skills.reduce((acc, s) => acc + s.confidence, 0) / Math.max(1, skills.length)
  );
  const completedProjects = projects.filter((p) => p.status === 'completed').length;
  const completedMilestones = roadmap.filter((m) => m.status === 'completed').length;
  const totalWeeklyMins = weeklyFocus.reduce((acc, d) => acc + d.minutes, 0);
  const streamName = ACADEMIC_STREAMS.find((s) => s.id === academicStream)?.name ?? academicStream.toUpperCase();
  const topGap = [...skills].sort((a, b) => b.targetLevel - b.currentLevel - (a.targetLevel - a.currentLevel))[0];
  const avgAssessment = assessmentHistory.length
    ? Math.round(assessmentHistory.reduce((acc, item) => acc + item.score, 0) / assessmentHistory.length)
    : 0;
  const roadmapPct = roadmap.length
    ? Math.round((roadmap.filter((m) => m.status === 'completed').length / roadmap.length) * 100)
    : 0;
  const projectPct = projects.length
    ? Math.round((projects.filter((p) => p.status === 'completed').length / projects.length) * 100)
    : 0;

  const buildReport = (period: 'Weekly' | 'Monthly') => ({
    period,
    generatedAt: new Date().toLocaleString(),
    profileName: profile.name,
    stream: streamName,
    metrics: [
      { label: 'Weekly Focus Minutes', value: `${totalWeeklyMins}m` },
      { label: 'Current Streak', value: `${streakDays}d` },
      { label: 'Avg Capability', value: `${avgSkill}%` },
      { label: 'Avg Assessment Score', value: `${avgAssessment}%` },
      { label: 'Roadmap Completion', value: `${roadmapPct}%` },
      { label: 'Project Completion', value: `${projectPct}%` },
      { label: 'Interview Attempts', value: `${interviewHistory.length}` },
      { label: 'Evidence Items', value: `${evidence.length}` },
    ],
    highlights: [
      `${streakDays}-day focus streak with ${totalWeeklyMins} weekly minutes logged.`,
      `${assessmentHistory.length} assessment${assessmentHistory.length === 1 ? '' : 's'} recorded for ${streamName}.`,
      `${evidence.length} evidence artifact${evidence.length === 1 ? '' : 's'} ready for portfolio proof.`,
    ],
    nextSteps: topGap
      ? [
          `Close the ${topGap.name} gap (${topGap.currentLevel}% → ${topGap.targetLevel}%) with a diagnostic.`,
          'Convert the next roadmap milestone into verified evidence.',
          'Rehearse one interview answer using your strongest recent assessment.',
        ]
      : ['Run a stream diagnostic to calibrate your next growth sprint.'],
  });

  const benchmarkTarget = 85;
  const benchmarkY = 142 - ((benchmarkTarget - 35) / 65) * 120;

  const trendPoints = useMemo(() => {
    const base = TREND_DATA[range];
    return base.map((pt, i) => (i === base.length - 1 ? { ...pt, score: avgSkill } : pt));
  }, [range, avgSkill]);

  const activePointIdx =
    hoveredIdx !== null && trendPoints[hoveredIdx] ? hoveredIdx : trendPoints.length - 1;
  const activePoint = trendPoints[activePointIdx];
  const benchmarkDelta = activePoint.score - benchmarkTarget;

  const chartCoords = useMemo(() => {
    const left = 42;
    const right = 396;
    const top = 22;
    const bottom = 142;
    const step = (right - left) / Math.max(1, trendPoints.length - 1);
    return trendPoints.map((pt, i) => {
      const x = left + i * step;
      const y = bottom - ((pt.score - 35) / 65) * (bottom - top);
      return { ...pt, x, y };
    });
  }, [trendPoints]);

  const linePointsStr = chartCoords.map((c) => `${c.x},${c.y}`).join(' ');
  const areaPathStr = chartCoords.length
    ? `M ${chartCoords[0].x},142 L ${chartCoords.map((c) => `${c.x},${c.y}`).join(' L ')} L ${
        chartCoords[chartCoords.length - 1].x
      },142 Z`
    : '';

  const maxFocusMin = Math.max(30, ...weeklyFocus.map((d) => d.minutes));

  const filteredSkills = useMemo(() => {
    if (skillCat === 'All') return skills;
    return skills.filter((s) => s.category === skillCat);
  }, [skills, skillCat]);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(skills.map((s) => s.category)))] as ('All' | SkillCategory)[],
    [skills]
  );

  if (!isPro) {
    return (
      <div className="space-y-6 tabular-nums">
        <Card padding="md">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <StatDisplay label="Avg. Capability" value={`${avgSkill}%`} delta="+6.2%" accent="violet" />
            <StatDisplay label="Milestones Done" value={`${completedMilestones}/${roadmap.length}`} hint="Core roadmap" />
            <StatDisplay label="Weekly Focus" value={`${totalWeeklyMins}m`} hint={`${streakDays}d streak · ${focusMinutesToday}m today`} />
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Free Tier Clean Weekly Focus Bars */}
          <ChartContainer
            className="lg:col-span-6"
            title="Weekly Focus Habit"
            question="Minutes practiced toward your 15-minute daily target"
          >
            <div className="h-40 flex items-end justify-between gap-2 pt-4 pb-2 px-2">
              {weeklyFocus.map((entry, idx) => {
                const isToday = idx === weeklyFocus.length - 1;
                const barHeight = Math.max(10, Math.round((entry.minutes / maxFocusMin) * 105));
                return (
                  <div key={entry.day} className="flex-1 flex flex-col items-center justify-end gap-1.5">
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">{entry.minutes}m</span>
                    <div
                      className={`w-full max-w-[28px] rounded-t-[8px] transition-all duration-300 ${
                        isToday ? 'bg-[#8B2CF5]' : 'bg-[#8B2CF5]/40'
                      }`}
                      style={{ height: `${barHeight}px` }}
                    />
                    <span className={`text-[11px] ${isToday ? 'font-bold text-[#8B2CF5]' : 'text-[var(--text-muted)]'}`}>
                      {entry.day}
                    </span>
                  </div>
                );
              })}
            </div>
          </ChartContainer>

          {/* Free Tier Skill Summary + Student/Pro Unlock */}
          <Card padding="lg" className="lg:col-span-6 flex flex-col justify-between space-y-5 border-[#8B2CF5]/30 bg-gradient-to-br from-[var(--bg-elevated)] to-[#8B2CF5]/[0.07]">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge tone="violet">Student / Pro Analytics</Badge>
                <Lock className="w-4 h-4 text-[#8B2CF5]" />
              </div>
              <h2 className="type-section-title text-[var(--text-primary)]">
                Unlock Benchmark Crosshair & Verification Confidence
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                Free Edition includes your weekly habit tracker and summary metrics. Upgrade to Student / Pro for 85% senior benchmark progression charts, signal confidence governance, domain filters, and CSV exports.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              <Button
                variant="primary"
                size="sm"
                leftIcon={<GraduationCap className="w-3.5 h-3.5 text-[#D7FF00]" />}
                onClick={() => openCheckout('student')}
              >
                Student ₹349/mo (30% Off)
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
      </div>
    );
  }

  return (
    <div className="space-y-6 tabular-nums">
      <StreamModulePanel view="subjects" />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Tabs
          activeId={range}
          onChange={(id) => {
            setRange(id as '30D' | '90D' | 'All');
            setHoveredIdx(null);
          }}
          items={[
            { id: '30D', label: 'Last 30 Days' },
            { id: '90D', label: 'Last 90 Days' },
            { id: 'All', label: 'All History' },
          ]}
        />
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline text-xs text-[var(--text-muted)]">
            Benchmark: {targetRole.title}
          </span>
          <Button
            size="sm"
            variant="secondary"
            leftIcon={<Download className="w-3.5 h-3.5" />}
            onClick={() => {
              exportReadinessCSV(profile.name, targetRole.title, skills, roadmap);
              showToast('Exported readiness analytics (.csv).');
            }}
          >
            Export CSV
          </Button>
        </div>
      </div>

      {/* Live Summary Strip */}
      <Card padding="md">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <StatDisplay
            label="Avg. Capability"
            value={`${avgSkill}%`}
            delta="+6.2%"
            accent="violet"
          />
          <StatDisplay
            label="Signal Confidence"
            value={`${avgConfidence}%`}
            hint={`${skills.length} mapped capabilities`}
          />
          <StatDisplay
            label="Weekly Focus"
            value={`${totalWeeklyMins}m`}
            hint={`${streakDays}d streak · ${focusMinutesToday}m today`}
          />
          <StatDisplay
            label="Milestones & Proof"
            value={`${completedMilestones}/${roadmap.length}`}
            hint={`${evidence.length} evidence · ${completedProjects} projects`}
          />
        </div>
      </Card>

      {/* Weekly & Monthly Growth Reports (Module 11) */}
      <ChartContainer
        title="Weekly & Monthly Growth Reports"
        question="Exportable local snapshots of focus, readiness, proof, and next actions"
        action={
          <div className="flex items-center gap-2">
            <Badge tone="violet">{streamName}</Badge>
            <Button
              size="sm"
              variant="outline"
              leftIcon={<FileText className="w-3.5 h-3.5" />}
              onClick={() => {
                exportGrowthReportCSV(buildReport('Weekly'));
                showToast('Exported weekly growth report (.csv).');
              }}
            >
              Weekly CSV
            </Button>
            <Button
              size="sm"
              variant="secondary"
              leftIcon={<CalendarDays className="w-3.5 h-3.5" />}
              onClick={() => {
                exportGrowthReportCSV(buildReport('Monthly'));
                showToast('Exported monthly growth report (.csv).');
              }}
            >
              Monthly CSV
            </Button>
          </div>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(['Weekly', 'Monthly'] as const).map((period) => {
            const report = buildReport(period);
            return (
              <div key={period} className="rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/50 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="type-card-title text-[var(--text-primary)]">{period} Snapshot</div>
                  <Badge tone={period === 'Weekly' ? 'lime' : 'violet'}>{report.generatedAt}</Badge>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {report.metrics.slice(0, 4).map((m) => (
                    <div key={m.label} className="rounded-[10px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-2.5">
                      <div className="text-[var(--text-muted)]">{m.label}</div>
                      <div className="font-mono font-semibold text-[var(--text-primary)] mt-0.5">{m.value}</div>
                    </div>
                  ))}
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">
                  Next: {report.nextSteps[0]}
                </div>
              </div>
            );
          })}
        </div>
      </ChartContainer>

      {/* Verification Confidence Distribution */}
      <Card padding="md" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#8B2CF5]" />
            <h3 className="type-card-title text-[var(--text-primary)]">
              Verification Confidence Governance
            </h3>
          </div>
          <span className="font-mono text-xs text-[var(--text-muted)]">
            {skills.length} Total Capabilities
          </span>
        </div>

        <div className="h-3 rounded-full overflow-hidden flex bg-[var(--bg-subtle)]">
          {VERIFICATION_META.map((item) => {
            const count = skills.filter((s) => s.state === item.state).length;
            if (!count) return null;
            const pct = (count / Math.max(1, skills.length)) * 100;
            return (
              <div
                key={item.state}
                style={{ width: `${pct}%`, backgroundColor: item.color }}
                title={`${item.state}: ${count} (${Math.round(pct)}%)`}
                className="h-full transition-all duration-500"
              />
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
          {VERIFICATION_META.map((item) => {
            const count = skills.filter((s) => s.state === item.state).length;
            return (
              <div key={item.state} className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: item.color }} />
                <span>{item.short}:</span>
                <span className="font-mono font-semibold text-[var(--text-primary)]">{count}</span>
              </div>
            );
          })}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Area + Benchmark Chart */}
        <ChartContainer
          className="lg:col-span-7"
          title="Readiness Progression vs. Benchmark"
          question="How is verified capability trending against the 85% senior benchmark?"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-1">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
                <TrendingUp className="w-3.5 h-3.5 text-[#8B2CF5]" />
                {activePoint.label}:{' '}
                <span className="text-[#8B2CF5] font-mono">{activePoint.score}%</span>
              </span>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                ({benchmarkDelta >= 0 ? `+${benchmarkDelta}%` : `${benchmarkDelta}%`} vs benchmark)
              </span>
            </div>
            <Badge tone="lime">Target Benchmark: {benchmarkTarget}%</Badge>
          </div>

          <svg viewBox="0 0 420 175" className="w-full h-auto select-none">
            <defs>
              <linearGradient id="analytics-area-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8B2CF5" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#8B2CF5" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {/* Horizontal Gridlines & Y Labels */}
            {[40, 60, 80, 100].map((val) => {
              const y = 142 - ((val - 35) / 65) * 120;
              return (
                <g key={val}>
                  <line
                    x1="38"
                    y1={y}
                    x2="402"
                    y2={y}
                    stroke="var(--border-subtle)"
                    strokeDasharray="3 3"
                  />
                  <text
                    x="32"
                    y={y + 3}
                    textAnchor="end"
                    fill="var(--text-muted)"
                    fontSize="9"
                    fontFamily="JetBrains Mono"
                  >
                    {val}%
                  </text>
                </g>
              );
            })}

            {/* 85% Benchmark Line */}
            <line
              x1="38"
              y1={benchmarkY}
              x2="402"
              y2={benchmarkY}
              stroke="#D7FF00"
              strokeWidth="1.2"
              strokeDasharray="5 4"
              strokeOpacity="0.85"
            />

            {/* Area Fill & Curve */}
            {areaPathStr && <path d={areaPathStr} fill="url(#analytics-area-grad)" />}
            <polyline
              fill="none"
              stroke="#8B2CF5"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={linePointsStr}
            />

            {/* Vertical Crosshair Guide */}
            {chartCoords[activePointIdx] && (
              <line
                x1={chartCoords[activePointIdx].x}
                y1="20"
                x2={chartCoords[activePointIdx].x}
                y2="142"
                stroke="#C98AFF"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
            )}

            {/* Data Points */}
            {chartCoords.map((pt, i) => {
              const isSelected = i === activePointIdx;
              return (
                <g
                  key={pt.label}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIdx(i)}
                  onClick={() => setHoveredIdx(i)}
                >
                  <rect x={pt.x - 20} y="16" width="40" height="145" fill="transparent" />
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isSelected ? 6.5 : 4.5}
                    fill={isSelected ? '#D7FF00' : '#8B2CF5'}
                    stroke="#090511"
                    strokeWidth="2"
                  />
                  <text
                    x={pt.x}
                    y={pt.y - 11}
                    textAnchor="middle"
                    fill={isSelected ? 'var(--text-primary)' : 'var(--text-muted)'}
                    fontSize={isSelected ? '10.5' : '9'}
                    fontWeight={isSelected ? '700' : '500'}
                    fontFamily="JetBrains Mono"
                  >
                    {pt.score}%
                  </text>
                  <text
                    x={pt.x}
                    y="162"
                    textAnchor="middle"
                    fill="var(--text-muted)"
                    fontSize="9"
                    fontFamily="Inter"
                  >
                    {pt.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </ChartContainer>

        {/* Interactive Weekly Focus Bar Chart */}
        <ChartContainer
          className="lg:col-span-5"
          title="Daily Execution Cadence"
          question="Am I sustaining my 15-minute daily growth SLA?"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <Flame className="w-3.5 h-3.5 text-[#8B2CF5]" />
              <span>
                {hoveredDay
                  ? `${hoveredDay}: ${weeklyFocus.find((d) => d.day === hoveredDay)?.minutes ?? 0} mins`
                  : `Today: ${focusMinutesToday} mins (15m SLA)`}
              </span>
            </div>
            <button
              type="button"
              onClick={() => logFocusMinutes(15)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#8B2CF5] hover:bg-[#9D4BFF] text-white text-[11px] font-semibold transition-colors"
            >
              <Plus className="w-3 h-3" /> Log +15m
            </button>
          </div>

          <div className="relative h-44 flex items-end justify-between gap-2 pt-6 pb-6 px-2 border-b border-[var(--border-subtle)]">
            <div
              className="pointer-events-none absolute inset-x-0 border-t border-dashed border-[#D7FF00]/80 flex justify-end"
              style={{ bottom: `${24 + (15 / maxFocusMin) * 120}px` }}
            >
              <span className="text-[9px] font-mono text-[#8B2CF5] dark:text-[#D7FF00] -mt-4 bg-[var(--bg-elevated)] px-1 rounded">
                15m SLA
              </span>
            </div>

            {weeklyFocus.map((entry, idx) => {
              const isToday = idx === weeklyFocus.length - 1;
              const hitGoal = entry.minutes >= 15;
              const barHeight = Math.max(10, Math.round((entry.minutes / maxFocusMin) * 120));
              const isHovered = hoveredDay === entry.day;

              return (
                <button
                  key={entry.day}
                  type="button"
                  onMouseEnter={() => setHoveredDay(entry.day)}
                  onMouseLeave={() => setHoveredDay(null)}
                  onClick={() => setHoveredDay(entry.day)}
                  className="flex-1 flex flex-col items-center justify-end gap-1.5 group focus:outline-none"
                >
                  <span className="font-mono text-[10px] text-[var(--text-muted)] group-hover:text-[var(--text-primary)]">
                    {entry.minutes}m
                  </span>
                  <div
                    className={`w-full max-w-[30px] rounded-t-[8px] transition-all duration-300 ${
                      isToday
                        ? 'bg-gradient-to-t from-[#8B2CF5] to-[#D7FF00]'
                        : hitGoal
                        ? 'bg-[#8B2CF5] group-hover:bg-[#9D4BFF]'
                        : 'bg-[#8B2CF5]/35 group-hover:bg-[#8B2CF5]/60'
                    } ${isHovered ? 'ring-2 ring-[#D7FF00] scale-[1.04]' : ''}`}
                    style={{ height: `${barHeight}px` }}
                  />
                  <span
                    className={`text-[11px] font-medium ${
                      isToday ? 'text-[#8B2CF5] font-bold' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {entry.day}
                  </span>
                </button>
              );
            })}
          </div>
        </ChartContainer>
      </div>

      {/* Capability vs. Target Matrix */}
      <ChartContainer
        title="Capability vs. Target by Domain"
        question="Which capabilities are closest to target and where are the gaps?"
      >
        <div className="flex flex-wrap items-center gap-1.5 mb-5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSkillCat(cat)}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                skillCat === cat
                  ? 'bg-[#8B2CF5] text-white border-[#8B2CF5]'
                  : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-transparent hover:border-[var(--border-strong)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
          {filteredSkills.map((s) => {
            const gap = Math.max(0, s.targetLevel - s.currentLevel);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => navigateTo('skills', s.id)}
                className="text-left space-y-1.5 p-2 -m-2 rounded-[10px] hover:bg-[var(--bg-subtle)]/70 transition-colors"
              >
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-[var(--text-primary)]">{s.name}</span>
                  <span className="type-data text-[var(--text-muted)]">
                    {s.currentLevel}% / {s.targetLevel}%
                    {gap > 0 && <span className="text-[#8B2CF5] ml-1.5">(-{gap}%)</span>}
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-[var(--bg-subtle)] relative overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#5B19C9] to-[#8B2CF5] transition-all duration-500"
                    style={{ width: `${s.currentLevel}%` }}
                  />
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-[#D7FF00]"
                    style={{ left: `${s.targetLevel}%` }}
                    title={`Target: ${s.targetLevel}%`}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </ChartContainer>

      {/* Assessment Performance & Achievement Timeline (Module 11) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartContainer
          title="Assessment Performance Summary"
          question="Recent stream-aware assessments and readiness scores"
        >
          <div className="space-y-2.5">
            {assessmentHistory.map((item) => (
              <div key={item.id} className="p-3 rounded-[10px] bg-[var(--bg-subtle)] flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[var(--text-primary)] truncate">{item.title}</div>
                  <div className="text-[11px] text-[var(--text-muted)] uppercase">{item.stream} · {item.date}</div>
                </div>
                <Badge tone={item.score >= 80 ? 'success' : 'violet'}>{item.score}%</Badge>
              </div>
            ))}
          </div>
        </ChartContainer>

        <ChartContainer
          title="Chronological Achievement Timeline"
          question={`Verified growth milestones across ${academicStream.toUpperCase()} & career track`}
        >
          <div className="space-y-3">
            {evidence.slice(0, 4).map((ev) => (
              <div key={ev.id} className="flex items-start gap-3 pb-2.5 border-b border-[var(--border-subtle)] last:border-0">
                <span className="w-2 h-2 rounded-full bg-[#8B2CF5] mt-1.5 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--text-primary)] truncate">{ev.title}</span>
                    <span className="text-[10px] font-mono text-[var(--text-muted)] shrink-0">{ev.date}</span>
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)]">{ev.type} · {ev.relatedSkill}</div>
                </div>
              </div>
            ))}
          </div>
        </ChartContainer>
      </div>
    </div>
  );
};
