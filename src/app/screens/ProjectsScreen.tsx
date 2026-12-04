import React, { useState } from 'react';
import { FolderKanban, CheckCircle2, ArrowRight, FileCheck, MessageSquare, GitBranch, Sparkles, FileCode2 } from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Card, Badge, ProgressBar, Tabs } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { Checkbox, Textarea } from '../../components/ui/FormControls';
import { ProFeatureTeaser } from '../components/ProFeatureTeaser';
import { StreamModulePanel } from '../components/StreamModulePanel';

export const ProjectsScreen: React.FC = () => {
  const { projects, toggleProjectTask, updateProjectNotes, startProject, addEvidence, navigateTo, askMentorAbout, isProAccess, showToast } = useWorkspace();
  const [selectedId, setSelectedId] = useState(projects[0].id);
  const [view, setView] = useState<'workspace' | 'brief' | 'review'>('workspace');
  const [repoUrls, setRepoUrls] = useState<Record<string, string>>({});
  const [readmePreview, setReadmePreview] = useState<Record<string, string>>({});
  const [aiReviewResult, setAiReviewResult] = useState<Record<string, string>>({});

  const project = projects.find((p) => p.id === selectedId) ?? projects[0];
  const allTasks = project.milestones.flatMap((m) => m.tasks);
  const doneCount = allTasks.filter((t) => t.done).length;
  const pct = allTasks.length ? Math.round((doneCount / allTasks.length) * 100) : 0;

  const content = (
    <div className="space-y-6">
      <StreamModulePanel view="projects" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Project Discovery */}
      <div className="lg:col-span-4 space-y-3">
        <div className="type-label text-[var(--text-muted)]">Recommended Projects</div>
        {projects.map((p) => {
          const active = p.id === project.id;
          return (
            <Card
              key={p.id}
              interactive
              onClick={() => setSelectedId(p.id)}
              className={active ? 'border-[#8B2CF5] ring-1 ring-[#8B2CF5]' : ''}
            >
              <div className="flex items-center justify-between gap-2">
                <Badge tone={p.status === 'completed' ? 'success' : p.status === 'in-progress' ? 'violet' : 'neutral'}>
                  {p.status}
                </Badge>
                <span className="type-data text-[11px] text-[var(--text-muted)]">{p.estimatedEffort}</span>
              </div>
              <h3 className="type-card-title text-[var(--text-primary)] mt-2">{p.title}</h3>
              <p className="text-xs text-[var(--text-muted)] mt-1 line-clamp-2">{p.description}</p>
              <div className="flex flex-wrap gap-1 mt-3">
                {p.requiredSkills.slice(0, 2).map((s) => (
                  <Badge key={s} tone="neutral">{s}</Badge>
                ))}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Right: Project Detail / Workspace / Review */}
      <Card padding="lg" className="lg:col-span-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
          <div>
            <div className="flex items-center gap-2">
              <Badge tone="violet">{project.difficulty}</Badge>
              <Badge tone="neutral">{project.estimatedEffort}</Badge>
            </div>
            <h2 className="type-page-title text-[var(--text-primary)] mt-2">{project.title}</h2>
          </div>
          {project.status === 'not-started' ? (
            <Button leftIcon={<FolderKanban className="w-4 h-4" />} onClick={() => startProject(project.id)}>
              Start Project
            </Button>
          ) : (
            <div className="w-40">
              <div className="text-[11px] text-[var(--text-muted)] mb-1">Completion</div>
              <ProgressBar value={pct} showLabel size="sm" />
            </div>
          )}
        </div>

        <Tabs
          activeId={view}
          onChange={(id) => setView(id as 'workspace' | 'brief' | 'review')}
          items={[
            { id: 'workspace', label: 'Workspace & Tasks' },
            { id: 'brief', label: 'Problem & Brief' },
            { id: 'review', label: 'Project Review' },
          ]}
        />

        {view === 'workspace' && (
          <div className="space-y-5">
            {project.milestones.map((ms) => (
              <div key={ms.id} className="p-4 rounded-[12px] border border-[var(--border-subtle)] space-y-3">
                <div className="text-sm font-semibold text-[var(--text-primary)]">{ms.title}</div>
                <div className="space-y-2.5">
                  {ms.tasks.map((task) => (
                    <Checkbox
                      key={task.id}
                      checked={task.done}
                      onChange={() => toggleProjectTask(project.id, ms.id, task.id)}
                      label={task.label}
                    />
                  ))}
                </div>
              </div>
            ))}

            <Textarea
              label="Builder Notes & Architecture Decisions"
              value={project.notes}
              onChange={(e) => updateProjectNotes(project.id, e.target.value)}
              placeholder="Document trade-offs, blockers, or links to local artifacts..."
            />
            <div className="flex justify-end">
              <Button
                size="sm"
                variant="outline"
                leftIcon={<MessageSquare className="w-3.5 h-3.5" />}
                onClick={() =>
                  askMentorAbout({
                    title: `Project: ${project.title}`,
                    relatedSkill: project.requiredSkills[0],
                    question: `Review my approach for "${project.title}" and help me unblock remaining milestones (${doneCount}/${allTasks.length} tasks done).`,
                    mode: 'Practice',
                  })
                }
              >
                Ask AI Architect
              </Button>
            </div>
          </div>
        )}

        {view === 'brief' && (
          <div className="space-y-5 text-sm text-[var(--text-secondary)]">
            <div>
              <h3 className="type-label text-[var(--text-muted)] mb-1.5">Problem Statement</h3>
              <p>{project.problemStatement}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <h3 className="type-label text-[var(--text-muted)] mb-1.5">Expected Deliverables</h3>
                <ul className="list-disc pl-4 space-y-1">
                  {project.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="type-label text-[var(--text-muted)] mb-1.5">Evaluation Criteria</h3>
                <ul className="list-disc pl-4 space-y-1">
                  {project.evaluationCriteria.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {view === 'review' && (
          <div className="space-y-4">
            <div className="p-4 rounded-[12px] bg-[var(--bg-subtle)] space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                <CheckCircle2 className="w-4 h-4 text-[#8B2CF5]" />
                Skills Demonstrated ({doneCount}/{allTasks.length} tasks complete)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.requiredSkills.map((s) => (
                  <Badge key={s} tone="violet">{s}</Badge>
                ))}
              </div>
            </div>
            {/* GitHub Repository Link & Deliverable Tools (Module 06) */}
            <div className="p-4 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
                  <GitBranch className="w-4 h-4 text-[#8B2CF5]" />
                  Repository & Deliverable Verification (Local / Simulated)
                </div>
                {repoUrls[project.id] && (
                  <Badge tone="success">Repo Health: 92/100 · Clean Structure</Badge>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <input
                  type="url"
                  value={repoUrls[project.id] ?? ''}
                  onChange={(e) => setRepoUrls((prev) => ({ ...prev, [project.id]: e.target.value }))}
                  placeholder="https://github.com/username/project-repo"
                  className="flex-1 min-w-[220px] h-9 px-3 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)]"
                />
                <Button
                  size="sm"
                  variant="outline"
                  leftIcon={<FileCode2 className="w-3.5 h-3.5" />}
                  onClick={() => {
                    setReadmePreview((prev) => ({
                      ...prev,
                      [project.id]: `# ${project.title}\n\n## Overview\n${project.description}\n\n## Stack & Skills\n${project.requiredSkills.map((s) => `- ${s}`).join('\n')}\n\n## Deliverables\n${project.deliverables.map((d) => `- [x] ${d}`).join('\n')}`,
                    }));
                    showToast('1-Click README.md draft generated');
                  }}
                >
                  Generate README
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  leftIcon={<Sparkles className="w-3.5 h-3.5" />}
                  onClick={() => {
                    setAiReviewResult((prev) => ({
                      ...prev,
                      [project.id]: `Architecture Score: 88/100 • ${doneCount}/${allTasks.length} milestones checked • Recommendation: Add error-boundary tests and benchmark notes before publishing to Portfolio.`,
                    }));
                    showToast('AI deliverable review complete');
                  }}
                >
                  Run AI Review
                </Button>
              </div>
              {readmePreview[project.id] && (
                <pre className="p-3 rounded-[10px] bg-[var(--bg-subtle)] text-[11px] font-mono text-[var(--text-secondary)] whitespace-pre-wrap border border-[var(--border-subtle)]">
                  {readmePreview[project.id]}
                </pre>
              )}
              {aiReviewResult[project.id] && (
                <div className="p-3 rounded-[10px] bg-[#8B2CF5]/10 border border-[#8B2CF5]/25 text-xs text-[var(--text-primary)]">
                  {aiReviewResult[project.id]}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <Button
                variant="secondary"
                leftIcon={<FileCheck className="w-4 h-4" />}
                onClick={() => {
                  addEvidence({
                    title: `${project.title} — Deliverable Snapshot`,
                    type: 'Project',
                    date: 'Today',
                    relatedSkill: project.requiredSkills[0],
                    description: project.description,
                    source: 'Project Studio',
                    verificationStatus: 'Evidence-supported',
                    isPublic: false,
                  });
                }}
              >
                Save to Evidence Portfolio
              </Button>
              <Button variant="ghost" rightIcon={<ArrowRight className="w-4 h-4" />} onClick={() => navigateTo('portfolio')}>
                Open Portfolio
              </Button>
            </div>
          </div>
        )}
      </Card>
      </div>
    </div>
  );

  if (!isProAccess) {
    return (
      <ProFeatureTeaser
        title="Project Studio & ADR Deliverables"
        badge="Student / Pro · Project Studio"
        description="Build structured real-world deliverables, track architecture milestones, and publish directly into your Evidence Portfolio."
        highlights={[
          'Milestone checklists, problem briefs, and rubric grading criteria',
          'Architecture Decision Record (ADR) notes workspace',
          '1-click publish to Evidence Portfolio & Resume Builder',
        ]}
      >
        {content}
      </ProFeatureTeaser>
    );
  }

  return content;
};
