import React, { useMemo, useState } from 'react';
import { Flame, Plus, TrendingUp } from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { SkillCategory } from '../../data/prabodhaData';
import { Card, Tabs, Badge } from '../../components/ui/DisplayPrimitives';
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

export const AnalyticsScreen: React.FC = () => {
  const {
    skills,
    evidence,
    roadmap,
    projects,
    weeklyFocus,
    focusMinutesToday,
    streakDays,
    logFocusMinutes,
    navigateTo,
  } = useWorkspace();

  const [range, setRange] = useState<'30D' | '90D' | 'All'>('90D');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);
  const [skillCat, setSkillCat] = useState<'All' | SkillCategory>('All');

  const avgSkill = Math.round(
    skills.reduce((acc, s) => acc + s.currentLevel, 0) / Math.max(1, skills.length)
  );
  const completedProjects = projects.filter((p) => p.status === 'completed').length;
  const completedMilestones = roadmap.filter((m) => m.status === 'completed').length;
  const totalWeeklyMins = weeklyFocus.reduce((acc, d) => acc + d.minutes, 0);

  // Sync the last point dynamically with live avgSkill
  const trendPoints = useMemo(() => {
    const base = TREND_DATA[range];
    return base.map((pt, i) => (i === base.length - 1 ? { ...pt, score: avgSkill } : pt));
  }, [range, avgSkill]);

  const activePointIdx = hoveredIdx !== null && trendPoints[hoveredIdx] ? hoveredIdx : trendPoints.length - 1;
  const activePoint = trendPoints[activePointIdx];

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

  return (
    <div className="space-y-6">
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
        <span className="text-xs text-[var(--text-muted)]">
          Hover or tap chart points to inspect progression metrics
        </span>
      </div>

      {/* Live Summary Strip */}
      <Card padding="md">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <StatDisplay
            label="Avg. Capability"
            value={`${avgSkill}%`}
            delta="+6%"
            accent="violet"
          />
          <StatDisplay
            label="Weekly Focus"
            value={`${totalWeeklyMins}m`}
            hint={`${streakDays}d streak · ${focusMinutesToday}m today`}
          />
          <StatDisplay
            label="Milestones Done"
            value={`${completedMilestones}/${roadmap.length}`}
            hint="Sequential roadmap"
          />
          <StatDisplay
            label="Evidence Curated"
            value={evidence.length}
            hint={`${completedProjects} completed projects`}
          />
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Area + Line Chart */}
        <ChartContainer
          className="lg:col-span-7"
          title="Skill Progression Over Time"
          question="Is my average capability steadily moving toward my target role?"
        >
          <div className="flex items-center justify-between mb-3 px-1">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
                <TrendingUp className="w-3.5 h-3.5 text-[#8B2CF5]" />
                {activePoint.label}: <span className="text-[#8B2CF5] font-mono">{activePoint.score}%</span>
              </span>
            </div>
            <Badge tone="lime">Target Avg: 85%</Badge>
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

            {/* Vertical Guide Line on Hover */}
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

            {/* Data Points + Hit Targets */}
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
          title="Daily Focus Minutes"
          question="Am I sustaining my 15-minute daily growth cadence?"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <Flame className="w-3.5 h-3.5 text-[#8B2CF5]" />
              <span>
                {hoveredDay
                  ? `${hoveredDay}: ${weeklyFocus.find((d) => d.day === hoveredDay)?.minutes ?? 0} mins`
                  : `Today: ${focusMinutesToday} mins (15m goal)`}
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
            {/* 15-min goal reference line */}
            <div
              className="pointer-events-none absolute inset-x-0 border-t border-dashed border-[#D7FF00]/80 flex justify-end"
              style={{ bottom: `${24 + (15 / maxFocusMin) * 120}px` }}
            >
              <span className="text-[9px] font-mono text-[#8B2CF5] dark:text-[#D7FF00] -mt-4 bg-[var(--bg-elevated)] px-1 rounded">
                15m goal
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

      {/* Interactive Capability vs. Target Matrix */}
      <ChartContainer
        title="Capability vs. Target by Skill"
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
    </div>
  );
};
