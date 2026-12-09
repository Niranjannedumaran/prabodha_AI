import React, { useState } from 'react';
import { Copy, Plus } from 'lucide-react';
import { useAdminAuth } from '../context/AdminAuthContext';
import { hasPermission } from '../permissions/rbac';
import { mockApi } from '../../services/mockApi';
import {
  AdminDataTable,
  AdminPageHeader,
  AdminPermissionGuard,
  AdminStatusBadge,
} from '../shared/AdminComponents';
import { Badge, Card } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { AdminResourceManager } from './AdminResourceManager';

export const AdminStreams: React.FC = () => {
  const { store, adminUser, actor, requestConfirmation, showAdminToast } = useAdminAuth();
  const canEdit = hasPermission(adminUser?.role, 'streams', 'edit');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [taglineDraft, setTaglineDraft] = useState('');

  return (
    <AdminPermissionGuard resource="streams" action="view">
      <div className="space-y-6">
        <AdminPageHeader
          badge="Academics · Stream Configuration"
          title="Streams & Programs"
          subtitle="Edit stream metadata and publish state. Confirmed changes reflect immediately in the Student Stream Selector."
        />

        {editingId && (
          <Card padding="md" className="border-[#8B2CF5] flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold">Edit Tagline ({editingId.toUpperCase()}):</span>
            <input value={taglineDraft} onChange={(e) => setTaglineDraft(e.target.value)} className="flex-1 min-w-[220px] h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
            <Button
              size="sm"
              variant="primary"
              onClick={() => {
                const target = store.streams.find((s) => s.id === editingId);
                if (!target) return;
                requestConfirmation({
                  title: `Update Stream "${target.name}"?`,
                  description: 'Updates stream tagline across Student Portal.',
                  currentValue: target.tagline,
                  proposedValue: taglineDraft,
                  affectedScope: 'Student StreamSelectorGrid & Context Bar',
                  reversible: true,
                  consequences: 'Students viewing this stream will see the updated tagline.',
                  onConfirm: async (reason) => {
                    await mockApi.academics.updateStream(actor, target.id, { tagline: taglineDraft }, reason);
                    setEditingId(null);
                    showAdminToast(`Updated ${target.shortName} stream.`);
                  },
                });
              }}
            >
              Preview &amp; Save
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setEditingId(null)}>Cancel</Button>
          </Card>
        )}

        <AdminDataTable
          rows={store.streams}
          searchPlaceholder="Search streams..."
          searchMatch={(r, q) => r.name.toLowerCase().includes(q) || r.tagline.toLowerCase().includes(q)}
          columns={[
            { key: 'name', header: 'Stream', sortValue: (r) => r.name, render: (r) => <span className="font-semibold">{r.name}</span> },
            { key: 'shortName', header: 'Code', render: (r) => <Badge tone="violet">{r.shortName}</Badge> },
            { key: 'tagline', header: 'Tagline', render: (r) => <span className="text-[var(--text-secondary)]">{r.tagline}</span> },
            { key: 'status', header: 'Status', render: (r) => <AdminStatusBadge status={r.status} /> },
            {
              key: 'actions',
              header: 'Actions',
              render: (r) =>
                canEdit ? (
                  <div className="flex gap-1.5">
                    <Button size="sm" variant="outline" onClick={() => { setEditingId(r.id); setTaglineDraft(r.tagline); }}>
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        const next = r.status === 'Published' ? 'Draft' : 'Published';
                        requestConfirmation({
                          title: `${next === 'Published' ? 'Publish' : 'Unpublish'} Stream "${r.name}"?`,
                          description: 'Controls visibility in Student stream selector.',
                          currentValue: r.status,
                          proposedValue: next,
                          affectedScope: 'Student Stream Selector',
                          reversible: true,
                          consequences: 'Unpublished streams are hidden from new student selections.',
                          onConfirm: async (reason) => {
                            await mockApi.academics.updateStream(actor, r.id, { status: next }, reason);
                            showAdminToast(`Stream ${r.shortName} set to ${next}.`);
                          },
                        });
                      }}
                    >
                      {r.status === 'Published' ? 'Unpublish' : 'Publish'}
                    </Button>
                  </div>
                ) : null,
            },
          ]}
        />
      </div>
    </AdminPermissionGuard>
  );
};

export const AdminCurriculum: React.FC = () => {
  const { store, adminUser, actor, requestConfirmation, showAdminToast } = useAdminAuth();
  const canPublish = hasPermission(adminUser?.role, 'curriculum', 'publish');

  const [title, setTitle] = useState('');
  const [streamId, setStreamId] = useState('cs');
  const [category, setCategory] = useState('Core Module');
  const [summary, setSummary] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');

  const coursesPanel = (
    <div className="space-y-6">

        {canPublish && (
          <Card padding="md" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Course / Lesson Title" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
            <select value={streamId} onChange={(e) => setStreamId(e.target.value)} className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs">
              {store.streams.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
            <input value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="Short summary..." className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
            <Button
              size="sm"
              variant="primary"
              leftIcon={<Plus className="w-3.5 h-3.5" />}
              onClick={() => {
                if (!title.trim()) return;
                requestConfirmation({
                  title: `Create Curriculum Draft "${title}"?`,
                  description: 'Creates a new module in Draft stage ready for review & publish.',
                  currentValue: `${store.curriculum.length} modules`,
                  proposedValue: `${title} (${streamId.toUpperCase()} · Draft)`,
                  affectedScope: 'Curriculum Catalog',
                  reversible: true,
                  consequences: 'Appears in Student Learn once moved to Published.',
                  onConfirm: async (reason) => {
                    await mockApi.academics.createCurriculum(
                      actor,
                      { title: title.trim(), streamId, category, readMinutes: 10, summary: summary || 'Curriculum learning module.' },
                      reason
                    );
                    setTitle('');
                    setSummary('');
                    showAdminToast(`Created curriculum draft "${title}".`);
                  },
                });
              }}
            >
              Add Draft
            </Button>
          </Card>
        )}

        {editingId && (
          <Card padding="md" className="border-[#8B2CF5] flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold">Edit Module Title:</span>
            <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} className="flex-1 min-w-[220px] h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
            <Button
              size="sm"
              variant="primary"
              onClick={() => {
                const target = store.curriculum.find((c) => c.id === editingId);
                if (!target) return;
                requestConfirmation({
                  title: `Update Module "${target.title}"?`,
                  description: 'Saves updated title and increments module version.',
                  currentValue: target.title,
                  proposedValue: editTitle,
                  affectedScope: 'Student Learn Hub',
                  reversible: true,
                  consequences: 'Students see the updated module title.',
                  onConfirm: async (reason) => {
                    await mockApi.academics.updateCurriculum(actor, target.id, { title: editTitle }, reason);
                    setEditingId(null);
                    showAdminToast(`Updated "${editTitle}".`);
                  },
                });
              }}
            >
              Save Edit
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setEditingId(null)}>Cancel</Button>
          </Card>
        )}

        <AdminDataTable
          rows={store.curriculum}
          searchPlaceholder="Search curriculum..."
          searchMatch={(r, q) => r.title.toLowerCase().includes(q) || r.category.toLowerCase().includes(q)}
          columns={[
            { key: 'title', header: 'Title', sortValue: (r) => r.title, render: (r) => <div><div className="font-semibold">{r.title}</div><div className="text-[11px] text-[var(--text-muted)]">v{r.version}</div></div> },
            { key: 'stream', header: 'Stream', render: (r) => <Badge tone="violet">{r.streamId.toUpperCase()}</Badge> },
            { key: 'category', header: 'Category', render: (r) => r.category },
            { key: 'stage', header: 'Stage', sortValue: (r) => r.published, render: (r) => <AdminStatusBadge status={r.published} /> },
            {
              key: 'actions',
              header: 'Workflow',
              render: (r) =>
                canPublish ? (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Button size="sm" variant="outline" onClick={() => { setEditingId(r.id); setEditTitle(r.title); }}>
                      Edit
                    </Button>
                    {r.published !== 'Published' ? (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() =>
                          requestConfirmation({
                            title: `Publish "${r.title}"?`,
                            description: 'Makes this learning module visible in the Student Learn Hub.',
                            currentValue: r.published,
                            proposedValue: 'Published',
                            affectedScope: `Students in ${r.streamId.toUpperCase()}`,
                            reversible: true,
                            consequences: 'Students immediately see this module in Learn.',
                            onConfirm: async (reason) => {
                              await mockApi.academics.updateCurriculum(actor, r.id, { published: 'Published' }, reason);
                              showAdminToast(`Published "${r.title}" to Student Learn.`);
                            },
                          })
                        }
                      >
                        Publish
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() =>
                          requestConfirmation({
                            title: `Unpublish "${r.title}"?`,
                            description: 'Moves module back to Draft without deleting progress.',
                            currentValue: 'Published',
                            proposedValue: 'Draft',
                            affectedScope: 'Student Learn Hub',
                            reversible: true,
                            consequences: 'Hidden from active student catalog until republished.',
                            onConfirm: async (reason) => {
                              await mockApi.academics.updateCurriculum(actor, r.id, { published: 'Draft' }, reason);
                              showAdminToast(`Unpublished "${r.title}".`);
                            },
                          })
                        }
                      >
                        Unpublish
                      </Button>
                    )}
                    {r.published !== 'Archived' && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() =>
                          requestConfirmation({
                            title: `Archive "${r.title}"?`,
                            description: 'Hides module from Student Learn while preserving completed student progress.',
                            currentValue: r.published,
                            proposedValue: 'Archived',
                            affectedScope: 'Student Learn Hub',
                            reversible: true,
                            highRisk: true,
                            consequences: 'Module removed from active catalog.',
                            onConfirm: async (reason) => {
                              await mockApi.academics.updateCurriculum(actor, r.id, { published: 'Archived' }, reason);
                              showAdminToast(`Archived "${r.title}".`);
                            },
                          })
                        }
                      >
                        Archive
                      </Button>
                    )}
                  </div>
                ) : null,
            },
          ]}
        />
    </div>
  );

  return (
    <AdminPermissionGuard resource="curriculum" action="view">
      <AdminResourceManager coursesSlot={coursesPanel} />
    </AdminPermissionGuard>
  );
};

export const AdminAssessments: React.FC = () => {
  const { store, adminUser, actor, requestConfirmation, showAdminToast } = useAdminAuth();
  const canEdit = hasPermission(adminUser?.role, 'assessments', 'edit');
  const [title, setTitle] = useState('');
  const [streamId, setStreamId] = useState('cs');
  const [selectedAssId, setSelectedAssId] = useState<string | null>(null);
  const [qPrompt, setQPrompt] = useState('');
  const [qOptA, setQOptA] = useState('');
  const [qOptB, setQOptB] = useState('');

  const selectedAss = store.assessments.find((a) => a.id === selectedAssId) ?? null;

  return (
    <AdminPermissionGuard resource="assessments" action="view">
      <div className="space-y-6">
        <AdminPageHeader
          badge="Academics · Assessments & Question Bank"
          title="Assessments & Question Bank Operations"
          subtitle="Create, duplicate, edit questions, publish, or archive assessments. Existing student attempt scores remain immutable."
        />

        {canEdit && (
          <Card padding="md" className="flex flex-wrap gap-2">
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="New Diagnostic Assessment Title..." className="flex-1 min-w-[220px] h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
            <select value={streamId} onChange={(e) => setStreamId(e.target.value)} className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs">
              {store.streams.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            <Button
              size="sm"
              variant="primary"
              onClick={() => {
                if (!title.trim()) return;
                requestConfirmation({
                  title: `Publish Assessment "${title}"?`,
                  description: 'Delivers new diagnostic to Student Assessment Center.',
                  currentValue: `${store.assessments.length} assessments`,
                  proposedValue: `${title} (${streamId.toUpperCase()} · Published)`,
                  affectedScope: 'Student Assessment Center',
                  reversible: true,
                  consequences: 'Students can take this diagnostic immediately.',
                  onConfirm: async (reason) => {
                    await mockApi.academics.createAssessment(
                      actor,
                      { title: title.trim(), streamId, skillName: 'Core', durationMin: 15, passingPercent: 70 },
                      reason
                    );
                    setTitle('');
                    showAdminToast(`Published assessment "${title}".`);
                  },
                });
              }}
            >
              Publish Assessment
            </Button>
          </Card>
        )}

        <AdminDataTable
          rows={store.assessments}
          searchPlaceholder="Search assessments..."
          searchMatch={(r, q) => r.title.toLowerCase().includes(q) || r.skillName.toLowerCase().includes(q)}
          columns={[
            { key: 'title', header: 'Assessment', sortValue: (r) => r.title, render: (r) => <span className="font-semibold">{r.title}</span> },
            { key: 'stream', header: 'Stream', render: (r) => <Badge tone="violet">{r.streamId.toUpperCase()}</Badge> },
            { key: 'qcount', header: 'Questions', render: (r) => <span className="font-mono">{r.questions.length} Qs · {r.passingPercent}% pass</span> },
            { key: 'version', header: 'Ver', render: (r) => <span className="font-mono">v{r.version}</span> },
            { key: 'status', header: 'Status', render: (r) => <AdminStatusBadge status={r.status} /> },
            {
              key: 'toggle',
              header: 'Controls',
              render: (r) =>
                canEdit ? (
                  <div className="flex flex-wrap gap-1.5">
                    <Button size="sm" variant="outline" onClick={() => setSelectedAssId(r.id)}>
                      Questions
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      leftIcon={<Copy className="w-3 h-3" />}
                      onClick={() =>
                        requestConfirmation({
                          title: `Duplicate "${r.title}"?`,
                          description: 'Creates a Draft copy with all existing questions.',
                          currentValue: r.title,
                          proposedValue: `${r.title} (Copy)`,
                          affectedScope: 'Question Bank',
                          reversible: true,
                          consequences: 'New Draft assessment added.',
                          onConfirm: async (reason) => {
                            await mockApi.academics.duplicateAssessment(actor, r.id, reason);
                            showAdminToast(`Duplicated "${r.title}".`);
                          },
                        })
                      }
                    >
                      Duplicate
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        const nextStatus = r.status === 'Published' ? 'Archived' : 'Published';
                        requestConfirmation({
                          title: `${nextStatus} "${r.title}"?`,
                          description: 'Updates assessment availability without altering historical attempts.',
                          currentValue: r.status,
                          proposedValue: nextStatus,
                          affectedScope: 'Student Assessment Center',
                          reversible: true,
                          consequences: 'Updates student diagnostic list.',
                          onConfirm: async (reason) => {
                            await mockApi.academics.updateAssessment(actor, r.id, { status: nextStatus }, reason);
                            showAdminToast(`Updated assessment "${r.title}".`);
                          },
                        });
                      }}
                    >
                      {r.status === 'Published' ? 'Archive' : 'Publish'}
                    </Button>
                  </div>
                ) : null,
            },
          ]}
        />

        {selectedAss && (
          <Card padding="lg" className="space-y-4 border-[#8B2CF5]/40">
            <div className="flex items-center justify-between">
              <div>
                <Badge tone="violet">Question Bank · {selectedAss.questions.length} Questions</Badge>
                <h3 className="type-section-title mt-1">{selectedAss.title}</h3>
              </div>
              <Button size="sm" variant="ghost" onClick={() => setSelectedAssId(null)}>Close</Button>
            </div>
            <div className="space-y-2">
              {selectedAss.questions.map((q, idx) => (
                <div key={q.id} className="p-3 rounded-[10px] bg-[var(--bg-subtle)] text-xs space-y-1">
                  <div className="font-semibold">Q{idx + 1}. {q.prompt}</div>
                  <div className="text-[11px] text-[var(--text-muted)]">Options: {q.options.join(' · ')} ({q.marks} marks)</div>
                </div>
              ))}
            </div>
            {canEdit && (
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 pt-2 border-t border-[var(--border-subtle)]">
                <input value={qPrompt} onChange={(e) => setQPrompt(e.target.value)} placeholder="Question prompt..." className="sm:col-span-2 h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
                <input value={qOptA} onChange={(e) => setQOptA(e.target.value)} placeholder="Correct Option A" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
                <div className="flex gap-2">
                  <input value={qOptB} onChange={(e) => setQOptB(e.target.value)} placeholder="Option B" className="flex-1 min-w-0 h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => {
                      if (!qPrompt.trim() || !qOptA.trim() || !qOptB.trim()) return;
                      requestConfirmation({
                        title: `Add Question to "${selectedAss.title}"?`,
                        description: 'Increments assessment version and updates question bank.',
                        currentValue: `${selectedAss.questions.length} questions`,
                        proposedValue: `${selectedAss.questions.length + 1} questions`,
                        affectedScope: selectedAss.title,
                        reversible: true,
                        consequences: 'New attempts include this question.',
                        onConfirm: async (reason) => {
                          await mockApi.academics.addAssessmentQuestion(
                            actor,
                            selectedAss.id,
                            {
                              prompt: qPrompt.trim(),
                              options: [qOptA.trim(), qOptB.trim()],
                              correctIndex: 0,
                              explanation: 'Verified by Admin Question Bank.',
                              marks: 10,
                            },
                            reason
                          );
                          setQPrompt('');
                          setQOptA('');
                          setQOptB('');
                          showAdminToast('Added question to assessment.');
                        },
                      });
                    }}
                  >
                    Add Q
                  </Button>
                </div>
              </div>
            )}
          </Card>
        )}
      </div>
    </AdminPermissionGuard>
  );
};

export const AdminSkills: React.FC = () => {
  const { store, adminUser, actor, requestConfirmation, showAdminToast } = useAdminAuth();
  const canEdit = hasPermission(adminUser?.role, 'skills', 'edit');
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Technical');
  const [targetLevel, setTargetLevel] = useState('80');

  return (
    <AdminPermissionGuard resource="skills" action="view">
      <div className="space-y-6">
        <AdminPageHeader
          badge="Academics · Taxonomy"
          title="Skills & Competency Operations"
          subtitle="Create, configure target benchmarks, or retire skills in the Personal Growth Graph taxonomy."
        />

        {canEdit && (
          <Card padding="md" className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Skill Name" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
            <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
            <input type="number" value={targetLevel} onChange={(e) => setTargetLevel(e.target.value)} placeholder="Target %" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
            <Button
              size="sm"
              variant="primary"
              leftIcon={<Plus className="w-3.5 h-3.5" />}
              onClick={() => {
                if (!name.trim()) return;
                requestConfirmation({
                  title: `Add Skill "${name}"?`,
                  description: 'Adds skill to platform taxonomy.',
                  currentValue: `${store.skills.length} skills`,
                  proposedValue: `${name} (${category} · ${targetLevel}%)`,
                  affectedScope: 'Skills Taxonomy',
                  reversible: true,
                  consequences: 'Skill becomes available for career & assessment mapping.',
                  onConfirm: async (reason) => {
                    await mockApi.academics.createSkill(
                      actor,
                      {
                        name: name.trim(),
                        category,
                        targetLevel: Math.min(100, Math.max(10, Number(targetLevel) || 80)),
                        state: 'Assessment supported',
                        verificationMethod: 'Diagnostic + Evidence',
                      },
                      reason
                    );
                    setName('');
                    showAdminToast(`Added skill "${name}".`);
                  },
                });
              }}
            >
              Add Skill
            </Button>
          </Card>
        )}

        <AdminDataTable
          rows={store.skills}
          searchPlaceholder="Search skills or categories..."
          searchMatch={(r, q) => r.name.toLowerCase().includes(q) || r.category.toLowerCase().includes(q)}
          columns={[
            { key: 'name', header: 'Skill', sortValue: (r) => r.name, render: (r) => <span className={`font-semibold ${r.retired ? 'line-through opacity-60' : ''}`}>{r.name}</span> },
            { key: 'category', header: 'Category', sortValue: (r) => r.category, render: (r) => <Badge tone="neutral">{r.category}</Badge> },
            { key: 'target', header: 'Target Level', sortValue: (r) => r.targetLevel, render: (r) => <span className="font-mono">{r.targetLevel}%</span> },
            { key: 'state', header: 'Status', render: (r) => <AdminStatusBadge status={r.retired ? 'Archived' : 'Active'} /> },
            {
              key: 'actions',
              header: 'Control',
              render: (r) =>
                canEdit ? (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      requestConfirmation({
                        title: `${r.retired ? 'Restore' : 'Retire'} Skill "${r.name}"?`,
                        description: 'Updates skill availability in taxonomy.',
                        currentValue: r.retired ? 'Retired' : 'Active',
                        proposedValue: r.retired ? 'Active' : 'Retired',
                        affectedScope: 'Skills Taxonomy',
                        reversible: true,
                        consequences: 'Retired skills are excluded from new role mappings.',
                        onConfirm: async (reason) => {
                          await mockApi.academics.updateSkill(actor, r.id, { retired: !r.retired }, reason);
                          showAdminToast(`${r.retired ? 'Restored' : 'Retired'} "${r.name}".`);
                        },
                      })
                    }
                  >
                    {r.retired ? 'Restore' : 'Retire'}
                  </Button>
                ) : null,
            },
          ]}
        />
      </div>
    </AdminPermissionGuard>
  );
};
