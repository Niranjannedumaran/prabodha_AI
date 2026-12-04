import React from 'react';
import { BookOpen, CalendarDays, Briefcase, Layers, Rocket, GraduationCap } from 'lucide-react';
import { ACADEMIC_STREAMS, STREAM_FLASHCARDS } from '../../data/streamsData';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Card, Badge } from '../../components/ui/DisplayPrimitives';

export type StreamPanelView = 'topics' | 'schedule' | 'careers' | 'subjects' | 'projects' | 'drills';

const VIEW_META: Record<StreamPanelView, { title: string; icon: React.ReactNode }> = {
  topics: { title: 'Recommended Topics', icon: <BookOpen className="w-4 h-4" /> },
  schedule: { title: 'Weekly Study Blocks', icon: <CalendarDays className="w-4 h-4" /> },
  careers: { title: 'Career Directions', icon: <Briefcase className="w-4 h-4" /> },
  subjects: { title: 'Stream Subjects', icon: <Layers className="w-4 h-4" /> },
  projects: { title: 'Sample Projects', icon: <Rocket className="w-4 h-4" /> },
  drills: { title: 'Stream Drills', icon: <GraduationCap className="w-4 h-4" /> },
};

export const StreamModulePanel: React.FC<{ view: StreamPanelView; className?: string }> = ({
  view,
  className,
}) => {
  const { academicStream } = useWorkspace();
  const stream = ACADEMIC_STREAMS.find((s) => s.id === academicStream) ?? ACADEMIC_STREAMS[0];
  const meta = VIEW_META[view];
  const drills = STREAM_FLASHCARDS.filter((c) => c.stream === stream.id);
  const drillTopics = Array.from(new Set(drills.map((d) => d.topic)));

  return (
    <Card padding="md" className={className}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="w-7 h-7 rounded-lg flex items-center justify-center text-white shrink-0"
            style={{ backgroundColor: stream.accentHex }}
          >
            {meta.icon}
          </span>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-[var(--text-primary)]">
              {stream.shortName} Stream · {meta.title}
            </div>
            <div className="text-[11px] text-[var(--text-muted)] truncate">{stream.tagline}</div>
          </div>
        </div>
        <Badge tone={stream.badgeTone}>{stream.shortName}</Badge>
      </div>

      {view === 'topics' && (
        <ul className="space-y-2">
          {stream.recommendedTopics.map((t) => (
            <li key={t.title} className="flex items-start justify-between gap-3 text-sm">
              <span className="text-[var(--text-primary)] leading-snug">{t.title}</span>
              <span className="font-mono text-[10px] text-[var(--text-muted)] shrink-0 pt-0.5">
                {t.duration} · {t.tag}
              </span>
            </li>
          ))}
        </ul>
      )}

      {view === 'schedule' && (
        <ul className="space-y-2">
          {stream.studyBlocks.map((b) => (
            <li key={b.day} className="flex items-center justify-between gap-3 text-sm">
              <span className="text-[var(--text-primary)]">
                <span className="font-mono text-[10px] text-[var(--text-muted)] mr-2">{b.day}</span>
                {b.focus}
              </span>
              <span className="font-mono text-[10px] text-[var(--text-muted)] shrink-0">{b.minutes}m</span>
            </li>
          ))}
        </ul>
      )}

      {view === 'careers' && (
        <ul className="space-y-2">
          {stream.careerDirections.map((c) => (
            <li key={c} className="flex items-start gap-2 text-sm text-[var(--text-primary)]">
              <Briefcase className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: stream.accentHex }} />
              <span className="leading-snug">{c}</span>
            </li>
          ))}
        </ul>
      )}

      {view === 'subjects' && (
        <div className="space-y-2.5">
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{stream.description}</p>
          <div className="flex flex-wrap gap-1.5">
            {stream.subjects.map((s) => (
              <span
                key={s}
                className="px-2 py-0.5 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[10px] font-medium text-[var(--text-secondary)]"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      )}

      {view === 'projects' && (
        <ul className="space-y-2.5">
          {stream.sampleProjects.map((p) => (
            <li key={p.title} className="rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] p-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium text-[var(--text-primary)]">{p.title}</span>
                <Badge tone="neutral">{p.level}</Badge>
              </div>
              <div className="text-[11px] text-[var(--text-muted)] mt-0.5">{p.outcome}</div>
            </li>
          ))}
        </ul>
      )}

      {view === 'drills' && (
        <div className="space-y-2.5">
          <p className="text-xs text-[var(--text-secondary)]">
            {drills.length} {stream.shortName} flashcard drills across {drillTopics.length} topics.
          </p>
          <div className="flex flex-wrap gap-1.5">
            {drillTopics.map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[10px] font-medium text-[var(--text-secondary)]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};
