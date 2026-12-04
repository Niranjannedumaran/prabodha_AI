import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MessageSquare } from 'lucide-react';
import { CAREER_ROLES } from '../../data/prabodhaData';
import { ACADEMIC_STREAMS } from '../../data/streamsData';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Card, Badge, ProgressBar, Tabs } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { Checkbox, Select } from '../../components/ui/FormControls';
import { RoadmapRouteSVG } from '../../components/svg/PrabodhaMotionSVGs';
import { StreamContextBar } from '../components/StreamSelectorGrid';

type RoadmapView = 'timeline' | 'list' | 'grouped' | 'skills' | 'schedule';

export const RoadmapScreen: React.FC = () => {
  const { roadmap, toggleRoadmapTask, profile, setTargetCareer, askMentorAbout, academicStream } = useWorkspace();
  const streamMeta = ACADEMIC_STREAMS.find((s) => s.id === academicStream) ?? ACADEMIC_STREAMS[0];
  const [view, setView] = useState<RoadmapView>('timeline');
  const [expandedIds, setExpandedIds] = useState<string[]>(['ms-2']);

  const targetRole = CAREER_ROLES.find((r) => r.id === profile.targetCareerId) ?? CAREER_ROLES[0];
  const allTasks = roadmap.flatMap((m) => m.tasks);
  const doneCount = allTasks.filter((t) => t.done).length;
  const pct = allTasks.length ? Math.round((doneCount / allTasks.length) * 100) : 0;

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-6">
      <StreamContextBar />

      {/* Overview Header */}
      <Card padding="lg" className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <Badge tone="violet">Target Outcome</Badge>
            <h2 className="type-section-title text-[var(--text-primary)] mt-2">{targetRole.title}</h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              {doneCount} of {allTasks.length} milestone tasks completed · Check tasks below to update progress
            </p>
          </div>
          <div className="w-full md:w-72">
            <Select
              label="Switch Goal"
              value={profile.targetCareerId}
              onChange={(e) => setTargetCareer(e.target.value)}
              options={CAREER_ROLES.map((r) => ({ value: r.id, label: r.title }))}
            />
          </div>
        </div>

        <RoadmapRouteSVG progressPercent={pct} />
        <ProgressBar value={pct} showLabel />
      </Card>

      {/* View Switcher */}
      <Tabs
        activeId={view}
        onChange={(id) => setView(id as RoadmapView)}
        items={[
          { id: 'timeline', label: 'Timeline' },
          { id: 'list', label: 'Milestone List' },
          { id: 'grouped', label: 'Grouped Tasks' },
          { id: 'skills', label: 'Skill-Based View' },
          { id: 'schedule', label: 'Study Schedule & Revision' },
        ]}
      />

      {(view === 'timeline' || view === 'list') && (
        <div className="space-y-4">
          {roadmap.map((ms) => {
            const expanded = expandedIds.includes(ms.id);
            const msDone = ms.tasks.filter((t) => t.done).length;
            return (
              <Card key={ms.id} padding="md" className="space-y-4">
                <button
                  type="button"
                  onClick={() => toggleExpand(ms.id)}
                  className="w-full flex items-start justify-between gap-4 text-left"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="type-data text-xs font-semibold text-[#8B2CF5]">{ms.phase}</span>
                      <Badge tone={ms.status === 'completed' ? 'success' : ms.status === 'current' ? 'lime' : 'neutral'}>
                        {ms.status}
                      </Badge>
                      <span className="text-xs text-[var(--text-muted)]">{ms.estimatedEffort}</span>
                    </div>
                    <h3 className="type-section-title text-[var(--text-primary)] mt-1">{ms.title}</h3>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5">{ms.objective}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="type-data text-xs font-semibold">
                      {msDone}/{ms.tasks.length}
                    </span>
                    {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {expanded && (
                  <div className="pt-4 border-t border-[var(--border-subtle)] space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div className="p-3 rounded-[10px] bg-[var(--bg-subtle)]">
                        <div className="font-semibold text-[var(--text-primary)]">Evidence Requirement</div>
                        <div className="text-[var(--text-muted)] mt-0.5">{ms.evidenceRequirement}</div>
                      </div>
                      <div className="p-3 rounded-[10px] bg-[var(--bg-subtle)]">
                        <div className="font-semibold text-[var(--text-primary)]">Completion Criteria</div>
                        <div className="text-[var(--text-muted)] mt-0.5">{ms.completionCriteria}</div>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      {ms.tasks.map((task) => (
                        <div
                          key={task.id}
                          className="flex items-center justify-between gap-3 p-2.5 rounded-[10px] border border-[var(--border-subtle)]"
                        >
                          <Checkbox
                            checked={task.done}
                            onChange={() => toggleRoadmapTask(ms.id, task.id)}
                            label={task.title}
                          />
                          <Badge tone="neutral">{task.kind}</Badge>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-end">
                      <Button
                        size="sm"
                        variant="outline"
                        leftIcon={<MessageSquare className="w-3.5 h-3.5" />}
                        onClick={() =>
                          askMentorAbout({
                            title: `Roadmap: ${ms.phase}`,
                            relatedSkill: targetRole.title,
                            question: `Sequence the remaining tasks for ${ms.phase} (${ms.title}) so I satisfy "${ms.evidenceRequirement}" efficiently.`,
                            mode: 'Plan',
                          })
                        }
                      >
                        Ask AI to Plan {ms.phase}
                      </Button>
                    </div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}

      {view === 'grouped' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(['Learn', 'Practice', 'Project', 'Assessment'] as const).map((kind) => {
            const items = roadmap.flatMap((ms) =>
              ms.tasks.filter((t) => t.kind === kind).map((t) => ({ ...t, milestoneId: ms.id, phase: ms.phase }))
            );
            return (
              <Card key={kind} padding="md" className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="type-card-title text-[var(--text-primary)]">{kind} Tasks</h3>
                  <Badge tone="violet">{items.length}</Badge>
                </div>
                <div className="space-y-2">
                  {items.map((t) => (
                    <div key={t.id} className="p-2.5 rounded-[10px] border border-[var(--border-subtle)]">
                      <Checkbox
                        checked={t.done}
                        onChange={() => toggleRoadmapTask(t.milestoneId, t.id)}
                        label={t.title}
                        description={t.phase}
                      />
                    </div>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {view === 'skills' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {roadmap.map((ms) => (
            <Card key={ms.id} padding="md" className="space-y-3">
              <div className="type-data text-xs text-[#8B2CF5]">{ms.phase}</div>
              <h3 className="type-card-title text-[var(--text-primary)]">{ms.title}</h3>
              <div className="flex flex-wrap gap-1.5">
                {ms.requiredSkills.map((s) => (
                  <Badge key={s} tone="violet">{s}</Badge>
                ))}
              </div>
              {ms.dependencies.length > 0 && (
                <div className="text-xs text-[var(--text-muted)]">
                  Depends on: {ms.dependencies.join(', ')}
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      {view === 'schedule' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card padding="lg" className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="type-card-title text-[var(--text-primary)]">
                Weekly Study Schedule ({streamMeta.shortName})
              </h3>
              <Badge tone="lime">{streamMeta.name}</Badge>
            </div>
            <div className="space-y-2.5">
              {streamMeta.studyBlocks.map((blk) => (
                <div
                  key={blk.day}
                  className="p-3 rounded-[10px] bg-[var(--bg-subtle)]/70 border border-[var(--border-subtle)] flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-semibold text-[var(--text-primary)]">{blk.focus}</div>
                    <div className="text-[var(--text-muted)]">{blk.day}</div>
                  </div>
                  <Badge tone="violet">{blk.minutes}m / session</Badge>
                </div>
              ))}
            </div>
          </Card>

          <Card padding="lg" className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="type-card-title text-[var(--text-primary)]">Spaced Revision Planner</h3>
              <Badge tone="info">Active Recall</Badge>
            </div>
            <div className="space-y-2.5">
              {streamMeta.recommendedTopics.map((topic, idx) => (
                <div
                  key={topic.title}
                  className="p-3 rounded-[10px] border border-[var(--border-subtle)] flex items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <div className="font-semibold text-[var(--text-primary)]">{topic.title}</div>
                    <div className="text-[var(--text-muted)]">
                      Cycle {idx + 1}: Day 1 · Day 3 · Day 7 · {topic.tag}
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-[#8B2CF5] shrink-0">{topic.duration}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};
