import { SkillItem, RoadmapMilestone } from '../data/prabodhaData';

export function exportReadinessCSV(
  profileName: string,
  targetRoleTitle: string,
  skills: SkillItem[],
  roadmap: RoadmapMilestone[]
): void {
  const avg = Math.round(
    skills.reduce((sum, s) => sum + s.currentLevel, 0) / Math.max(1, skills.length)
  );
  const allTasks = roadmap.flatMap((m) => m.tasks);
  const doneTasks = allTasks.filter((t) => t.done).length;

  const headers = [
    'Capability',
    'Category',
    'Verification State',
    'Current Level (%)',
    'Target Level (%)',
    'Gap (%)',
    'Confidence (%)',
    'Trend',
    'Last Assessed',
    'Recommended Action',
  ];

  const rows = skills.map((s) => [
    `"${s.name.replace(/"/g, '""')}"`,
    `"${s.category}"`,
    `"${s.state}"`,
    s.currentLevel,
    s.targetLevel,
    Math.max(0, s.targetLevel - s.currentLevel),
    s.confidence,
    `"${s.trend}"`,
    `"${s.lastAssessed}"`,
    `"${s.recommendedAction.replace(/"/g, '""')}"`,
  ]);

  const summary = [
    [],
    ['"Report Summary"', `"${profileName}"`],
    ['"Target Role"', `"${targetRoleTitle}"`],
    ['"Average Readiness (%)"', avg],
    ['"Roadmap Tasks Completed"', `"${doneTasks}/${allTasks.length}"`],
    ['"Generated At"', `"${new Date().toISOString()}"`],
  ];

  const csvContent = [
    headers.join(','),
    ...rows.map((r) => r.join(',')),
    ...summary.map((r) => r.join(',')),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `prabodha-readiness-report-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
