import React, { useState } from 'react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Card, Tabs } from '../../components/ui/DisplayPrimitives';
import { ChartContainer, StatDisplay } from '../../components/ui/DataDisplay';

export const AnalyticsScreen: React.FC = () => {
  const { skills, evidence, roadmap, projects } = useWorkspace();
  const [range, setRange] = useState<'30D' | '90D' | 'All'>('90D');

  const avgSkill = Math.round(skills.reduce((acc, s) => acc + s.currentLevel, 0) / skills.length);
  const completedProjects = projects.filter((p) => p.status === 'completed').length;
  const completedMilestones = roadmap.filter((m) => m.status === 'completed').length;

  const trendPoints =
    range === '30D'
      ? [64, 67, 69, 71]
      : range === '90D'
      ? [54, 58, 63, 66, 69, 71]
      : [45, 50, 54, 60, 66, 71];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Tabs
          activeId={range}
          onChange={(id) => setRange(id as '30D' | '90D' | 'All')}
          items={[
            { id: '30D', label: 'Last 30 Days' },
            { id: '90D', label: 'Last 90 Days' },
            { id: 'All', label: 'All History' },
          ]}
        />
        <span className="text-xs text-[var(--text-muted)]">Illustrative personal progression metrics</span>
      </div>

      {/* Summary Strip */}
      <Card padding="md">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <StatDisplay label="Avg. Capability" value={`${avgSkill}%`} delta="+6%" accent="violet" />
          <StatDisplay label="Evidence Collected" value={evidence.length} hint="Projects & samples" />
          <StatDisplay label="Milestones Done" value={`${completedMilestones}/${roadmap.length}`} />
          <StatDisplay label="Projects Completed" value={completedProjects} hint={`${projects.length} active/planned`} />
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Skill Progression Line Chart */}
        <ChartContainer
          title="Skill Progression Over Time"
          question="Is my average capability steadily moving toward my target role?"
        >
          <svg viewBox="0 0 420 170" className="w-full h-auto">
            <line x1="32" y1="20" x2="32" y2="140" stroke="var(--border-strong)" />
            <line x1="32" y1="140" x2="400" y2="140" stroke="var(--border-strong)" />
            {(() => {
              const step = 340 / Math.max(1, trendPoints.length - 1);
              const pts = trendPoints.map((v, i) => `${45 + i * step},${140 - ((v - 35) / 65) * 110}`).join(' ');
              return (
                <>
                  <polyline fill="none" stroke="#8B2CF5" strokeWidth="3" strokeLinecap="round" points={pts} />
                  {trendPoints.map((v, i) => {
                    const cx = 45 + i * step;
                    const cy = 140 - ((v - 35) / 65) * 110;
                    return (
                      <g key={i}>
                        <circle cx={cx} cy={cy} r="4.5" fill="#D7FF00" stroke="#090511" strokeWidth="1.5" />
                        <text x={cx} y={cy - 10} textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="JetBrains Mono">
                          {v}%
                        </text>
                      </g>
                    );
                  })}
                </>
              );
            })()}
          </svg>
        </ChartContainer>

        {/* Skill Category Comparison */}
        <ChartContainer
          title="Capability vs. Target by Skill"
          question="Which capabilities are closest to target and where are the gaps?"
        >
          <div className="space-y-3">
            {skills.slice(0, 5).map((s) => (
              <div key={s.id} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-[var(--text-primary)]">{s.name}</span>
                  <span className="type-data text-[var(--text-muted)]">
                    {s.currentLevel}% / {s.targetLevel}%
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-[var(--bg-subtle)] relative overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#8B2CF5]"
                    style={{ width: `${s.currentLevel}%` }}
                  />
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-[#D7FF00]"
                    style={{ left: `${s.targetLevel}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </ChartContainer>
      </div>
    </div>
  );
};
