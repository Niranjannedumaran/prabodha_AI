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

export interface GrowthReportSnapshot {
  period: 'Weekly' | 'Monthly';
  generatedAt: string;
  profileName: string;
  stream: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
  nextSteps: string[];
}

export function exportGrowthReportCSV(report: GrowthReportSnapshot): void {
  const rows: (string | number)[][] = [
    ['Prabodha AI Growth Report', report.period],
    ['Generated At', report.generatedAt],
    ['Learner', report.profileName],
    ['Academic Stream', report.stream],
    [],
    ['Metric', 'Value'],
    ...report.metrics.map((m) => [m.label, m.value]),
    [],
    ['Highlights'],
    ...report.highlights.map((h) => [h]),
    [],
    ['Recommended Next Steps'],
    ...report.nextSteps.map((s) => [s]),
  ];

  const csvContent = rows
    .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `prabodha-${report.period.toLowerCase()}-growth-report-${new Date()
    .toISOString()
    .slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function downloadTextFile(filename: string, content: string, mime: string): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportWorkspaceDataJSON(profileName: string): void {
  const payload = {
    exportedAt: new Date().toISOString(),
    learner: profileName,
    workspace: JSON.parse(localStorage.getItem('prabodha_v2_workspace_state') ?? 'null'),
    session: JSON.parse(localStorage.getItem('prabodha_v2_auth_session') ?? 'null'),
    preferences: {
      theme: localStorage.getItem('prabodha-v2-theme'),
      reducedMotion: localStorage.getItem('prabodha-v2-reduced-motion'),
      display: JSON.parse(localStorage.getItem('prabodha_display_prefs') ?? 'null'),
      privacy: JSON.parse(localStorage.getItem('prabodha_privacy_prefs') ?? 'null'),
    },
  };
  downloadTextFile(
    `prabodha-workspace-export-${new Date().toISOString().slice(0, 10)}.json`,
    JSON.stringify(payload, null, 2),
    'application/json;charset=utf-8;'
  );
}

export function clearPrabodhaLocalData(): void {
  [
    'prabodha_v2_workspace_state',
    'prabodha_v2_auth_session',
    'prabodha-v2-theme',
    'prabodha-v2-reduced-motion',
    'prabodha_display_prefs',
    'prabodha_privacy_prefs',
  ].forEach((key) => localStorage.removeItem(key));
}

export function exportFocusReminderICS(profileName: string, minutes = 25): void {
  const start = new Date();
  start.setDate(start.getDate() + 1);
  start.setHours(15, 0, 0, 0);
  const end = new Date(start.getTime() + minutes * 60000);
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Prabodha AI//EN',
    'BEGIN:VEVENT',
    `UID:prabodha-focus-${Date.now()}@prabodha.local`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${start.toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    `DTEND:${end.toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    `SUMMARY:Prabodha focus session for ${profileName}`,
    'DESCRIPTION:Protected focus block generated from Prabodha AI settings.',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  downloadTextFile(`prabodha-focus-reminder-${new Date().toISOString().slice(0, 10)}.ics`, ics, 'text/calendar;charset=utf-8;');
}
