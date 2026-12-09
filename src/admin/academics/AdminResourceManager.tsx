import React, { useMemo, useState } from 'react';
import {
  Archive,
  BookOpen,
  CheckCircle2,
  Eye,
  FileText,
  FolderPlus,
  History,
  Layers,
  Plus,
  RefreshCw,
  Trash2,
  Upload,
} from 'lucide-react';
import { useAdminAuth } from '../context/AdminAuthContext';
import { hasPermission } from '../permissions/rbac';
import { LearningResourceRecord, LearningResourceType } from '../../store/AppDataStore';
import { resourceService } from '../../services/resourceService';
import {
  AdminDataTable,
  AdminDetailPanel,
  AdminKpiCard,
  AdminPageHeader,
  AdminStatusBadge,
} from '../shared/AdminComponents';
import { Badge, Card, Tabs } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { InAppResourceViewer } from '../../app/components/InAppResourceViewer';

const RESOURCE_TYPES: { id: LearningResourceType; label: string }[] = [
  { id: 'pyq', label: 'Previous Year Paper (PYQ)' },
  { id: 'notes', label: 'Exam / Chapter Notes' },
  { id: 'study_material', label: 'Study Material / Formula Sheet' },
  { id: 'answer_key', label: 'Answer Key' },
  { id: 'solution', label: 'Detailed Solution' },
  { id: 'syllabus', label: 'Syllabus Document' },
  { id: 'question_bank', label: 'Question Bank' },
  { id: 'practice_set', label: 'Practice Set / Mock Paper' },
  { id: 'reference', label: 'Reference Book / Guide' },
  { id: 'video', label: 'Video / External Resource' },
];

export const AdminResourceManager: React.FC<{ coursesSlot?: React.ReactNode }> = ({ coursesSlot }) => {
  const { store, adminUser, actor, requestConfirmation, showAdminToast } = useAdminAuth();
  const canPublish = hasPermission(adminUser?.role, 'curriculum', 'publish');

  const [tab, setTab] = useState<'overview' | 'pyq' | 'notes' | 'syllabus' | 'collections' | 'courses' | 'archive'>('pyq');
  const [streamFilter, setStreamFilter] = useState('all');
  const [wizardOpen, setWizardOpen] = useState(false);
  const [wizardStep, setWizardStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Wizard Draft State
  const [resourceType, setResourceType] = useState<LearningResourceType>('pyq');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [textContent, setTextContent] = useState('<h3>Key Notes</h3><p>Enter structured study notes here...</p>');
  const [externalUrl, setExternalUrl] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [streamId, setStreamId] = useState('cs');
  const [exam, setExam] = useState('CS Executive');
  const [subject, setSubject] = useState('Corporate & Economic Laws');
  const [chapter, setChapter] = useState('');
  const [paperCode, setPaperCode] = useState('');
  const [year, setYear] = useState('2025');
  const [session, setSession] = useState('June Session');
  const [language, setLanguage] = useState('English');
  const [tagsInput, setTagsInput] = useState('PYQ, 2025');
  const [linkedPaperId, setLinkedPaperId] = useState('');
  const [accessType, setAccessType] = useState<'free' | 'subscription'>('free');
  const [allowOffline, setAllowOffline] = useState(true);
  const [wizardError, setWizardError] = useState<string | null>(null);

  // Detail / Version / Preview State
  const [detailResId, setDetailResId] = useState<string | null>(null);
  const [previewResource, setPreviewResource] = useState<LearningResourceRecord | null>(null);

  // Collection Create State
  const [colTitle, setColTitle] = useState('');
  const [colStream, setColStream] = useState('cs');
  const [colExam, setColExam] = useState('CS Executive');
  const [colSelectedIds, setColSelectedIds] = useState<string[]>([]);

  const detailRes = store.resources.find((r) => r.id === detailResId) ?? null;

  const filteredResources = useMemo(() => {
    return store.resources.filter((r) => {
      if (streamFilter !== 'all' && r.streamId !== streamFilter) return false;
      if (tab === 'pyq') return ['pyq', 'answer_key', 'solution'].includes(r.resourceType) && r.stage !== 'Archived';
      if (tab === 'notes') return ['notes', 'study_material', 'reference', 'video'].includes(r.resourceType) && r.stage !== 'Archived';
      if (tab === 'syllabus') return ['syllabus', 'question_bank', 'practice_set', 'mock_test'].includes(r.resourceType) && r.stage !== 'Archived';
      if (tab === 'archive') return r.stage === 'Archived';
      return r.stage !== 'Archived';
    });
  }, [store.resources, tab, streamFilter]);

  const applyFormat = (tag: 'b' | 'i' | 'h3' | 'ul') => {
    if (tag === 'b') setTextContent((t) => `${t} <strong>Bold Text</strong>`);
    if (tag === 'i') setTextContent((t) => `${t} <em>Italic Text</em>`);
    if (tag === 'h3') setTextContent((t) => `${t}\n<h3>Section Heading</h3>`);
    if (tag === 'ul') setTextContent((t) => `${t}\n<ul><li>Key Point</li></ul>`);
  };

  const resetWizard = () => {
    setWizardStep(1);
    setTitle('');
    setDescription('');
    setFile(null);
    setExternalUrl('');
    setWizardError(null);
    setWizardOpen(false);
  };

  const handleWizardSubmit = (stage: 'Draft' | 'Review' | 'Published') => {
    if (!title.trim()) {
      setWizardError('Title is required before saving.');
      return;
    }
    const isPyqLike = ['pyq', 'answer_key', 'solution'].includes(resourceType);
    requestConfirmation({
      title: `${stage === 'Published' ? 'Publish' : 'Save'} ${resourceType.toUpperCase()} "${title}"?`,
      description:
        stage === 'Published'
          ? 'Resource will immediately appear in the Student Resource Library under its stream and access policy.'
          : 'Resource will be saved internally without exposing it to students.',
      currentValue: `${store.resources.length} total resources`,
      proposedValue: `${title} (${streamId.toUpperCase()} · ${accessType} · Offline: ${allowOffline ? 'Allowed' : 'Disabled'})`,
      affectedScope: stage === 'Published' ? `Students in ${streamId.toUpperCase()}` : 'Admin Drafts',
      reversible: true,
      consequences:
        stage === 'Published'
          ? 'Eligible students can view this resource inside the Prabodha reader.'
          : 'Hidden from students until published.',
      onConfirm: async (reason) => {
        await resourceService.createResource(
          actor,
          {
            title: title.trim(),
            description: description.trim() || `${exam} ${subject} resource`,
            resourceType,
            streamId,
            exam,
            subject,
            chapter: chapter.trim() || undefined,
            paperCode: isPyqLike ? paperCode.trim() || undefined : undefined,
            year: isPyqLike ? Number(year) || 2025 : undefined,
            session: isPyqLike ? session : undefined,
            language,
            tags: tagsInput.split(',').map((s) => s.trim()).filter(Boolean),
            author: adminUser?.name ?? 'Prabodha Admin',
            textContent: textContent.trim() || undefined,
            externalUrl: externalUrl.trim() || undefined,
            linkedPaperId: linkedPaperId || undefined,
            accessType,
            allowedPlans: accessType === 'free' ? ['free', 'student', 'pro'] : ['student', 'pro'],
            allowOffline,
            stage,
          },
          file,
          reason
        );
        resetWizard();
        showAdminToast(`${stage === 'Published' ? 'Published' : 'Saved'} "${title}".`);
      },
    });
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        badge="Academics · Learning Resource Management"
        title="Curriculum, PYQs, Notes & Study Materials"
        subtitle="Upload PDFs, author structured notes, manage PYQ collections, and control online/offline subscription access."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={streamFilter}
              onChange={(e) => setStreamFilter(e.target.value)}
              aria-label="Filter resources by stream"
              className="h-9 px-3 rounded-[9px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs"
            >
              <option value="all">All Streams</option>
              {store.streams.map((s) => (
                <option key={s.id} value={s.id}>{s.shortName}</option>
              ))}
            </select>
            {canPublish && (
              <Button
                size="sm"
                variant="primary"
                leftIcon={<Plus className="w-3.5 h-3.5" />}
                onClick={() => setWizardOpen((v) => !v)}
              >
                {wizardOpen ? 'Close Upload Wizard' : 'Upload Resource'}
              </Button>
            )}
          </div>
        }
      />

      <Tabs
        activeId={tab}
        onChange={(id) => setTab(id as typeof tab)}
        items={[
          { id: 'pyq', label: 'Previous Year Papers', icon: <FileText className="w-3.5 h-3.5" /> },
          { id: 'notes', label: 'Notes & Study Materials', icon: <BookOpen className="w-3.5 h-3.5" /> },
          { id: 'syllabus', label: 'Syllabus & Practice', icon: <Layers className="w-3.5 h-3.5" /> },
          { id: 'collections', label: 'Collections', icon: <FolderPlus className="w-3.5 h-3.5" /> },
          { id: 'courses', label: 'Courses & Lessons' },
          { id: 'overview', label: 'Overview' },
          { id: 'archive', label: 'Archive', icon: <Archive className="w-3.5 h-3.5" /> },
        ]}
      />

      {/* Multi-Step Resource Creation Wizard */}
      {wizardOpen && canPublish && (
        <Card padding="lg" className="border-[#8B2CF5]/45 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
            <div>
              <Badge tone="violet">Step {wizardStep} of 5</Badge>
              <h3 className="type-section-title mt-1">Upload &amp; Configure Learning Resource</h3>
            </div>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setWizardStep(s as 1 | 2 | 3 | 4 | 5)}
                  className={`w-7 h-7 rounded-full text-xs font-bold ${
                    wizardStep === s
                      ? 'bg-[#8B2CF5] text-white'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-muted)]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {wizardError && (
            <div className="p-3 rounded-[10px] bg-[var(--status-error-bg)] text-xs text-[var(--status-error)]">
              {wizardError}
            </div>
          )}

          {wizardStep === 1 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {RESOURCE_TYPES.map((rt) => (
                <button
                  key={rt.id}
                  type="button"
                  onClick={() => {
                    setResourceType(rt.id);
                    setWizardStep(2);
                  }}
                  className={`p-3 rounded-[12px] border text-left text-xs font-semibold transition-all ${
                    resourceType === rt.id
                      ? 'border-[#8B2CF5] bg-[#8B2CF5]/12 text-[#8B2CF5] dark:text-[#C98AFF]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)]/50 hover:border-[#8B2CF5]/40'
                  }`}
                >
                  {rt.label}
                </button>
              ))}
            </div>
          )}

          {wizardStep === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Resource Title (e.g. CS Executive 2025 June Paper)" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
                <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Brief description..." className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
              </div>

              <label
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const dropped = e.dataTransfer.files?.[0];
                  if (dropped) setFile(dropped);
                }}
                className="flex flex-col items-center justify-center p-5 rounded-[14px] border-2 border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)]/40 cursor-pointer hover:border-[#8B2CF5]"
              >
                <Upload className="w-6 h-6 text-[#8B2CF5] mb-1.5" />
                <span className="text-xs font-semibold">
                  {file ? `Selected: ${file.name} (${Math.round(file.size / 1024)} KB)` : 'Drag & drop PDF, DOCX, PPTX, or Image (max 15 MB)'}
                </span>
                <input
                  type="file"
                  accept=".pdf,.docx,.pptx,.png,.jpg,.jpeg,.webp,.txt,.md"
                  className="hidden"
                  onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                />
              </label>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                    Text-Based Note Editor (HTML / Structured Notes)
                  </span>
                  <div className="flex gap-1">
                    <Button size="sm" variant="outline" onClick={() => applyFormat('h3')}>Heading</Button>
                    <Button size="sm" variant="outline" onClick={() => applyFormat('b')}>Bold</Button>
                    <Button size="sm" variant="outline" onClick={() => applyFormat('i')}>Italic</Button>
                    <Button size="sm" variant="outline" onClick={() => applyFormat('ul')}>List</Button>
                  </div>
                </div>
                <textarea
                  rows={4}
                  value={textContent}
                  onChange={(e) => setTextContent(e.target.value)}
                  className="w-full p-3 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs font-mono"
                />
              </div>

              <input value={externalUrl} onChange={(e) => setExternalUrl(e.target.value)} placeholder="Optional external video/reference URL" className="w-full h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
            </div>
          )}

          {wizardStep === 3 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select value={streamId} onChange={(e) => setStreamId(e.target.value)} className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs">
                {store.streams.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
              <input value={exam} onChange={(e) => setExam(e.target.value)} placeholder="Examination (e.g. CS Executive / GATE)" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
              <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
              {['pyq', 'answer_key', 'solution'].includes(resourceType) ? (
                <>
                  <input value={paperCode} onChange={(e) => setPaperCode(e.target.value)} placeholder="Paper Code (e.g. CS-422)" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
                  <input type="number" value={year} onChange={(e) => setYear(e.target.value)} placeholder="Year (e.g. 2025)" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
                  <input value={session} onChange={(e) => setSession(e.target.value)} placeholder="Session (e.g. June Session)" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
                  {['answer_key', 'solution'].includes(resourceType) && (
                    <select value={linkedPaperId} onChange={(e) => setLinkedPaperId(e.target.value)} className="sm:col-span-3 h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs">
                      <option value="">Link to Question Paper (Optional)</option>
                      {store.resources.filter((r) => r.resourceType === 'pyq').map((p) => (
                        <option key={p.id} value={p.id}>{p.title}</option>
                      ))}
                    </select>
                  )}
                </>
              ) : (
                <input value={chapter} onChange={(e) => setChapter(e.target.value)} placeholder="Chapter / Topic" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
              )}
              <input value={language} onChange={(e) => setLanguage(e.target.value)} placeholder="Language" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
              <input value={tagsInput} onChange={(e) => setTagsInput(e.target.value)} placeholder="Tags (comma-separated)" className="sm:col-span-2 h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
            </div>
          )}

          {wizardStep === 4 && (
            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className={`p-3.5 rounded-[12px] border cursor-pointer ${accessType === 'free' ? 'border-[#8B2CF5] bg-[#8B2CF5]/10' : 'border-[var(--border-subtle)]'}`}>
                  <input type="radio" name="accessType" checked={accessType === 'free'} onChange={() => setAccessType('free')} className="mr-2" />
                  <strong>Free Online Access</strong> — Available to all eligible stream learners online.
                </label>
                <label className={`p-3.5 rounded-[12px] border cursor-pointer ${accessType === 'subscription' ? 'border-[#8B2CF5] bg-[#8B2CF5]/10' : 'border-[var(--border-subtle)]'}`}>
                  <input type="radio" name="accessType" checked={accessType === 'subscription'} onChange={() => setAccessType('subscription')} className="mr-2" />
                  <strong>Subscription Required</strong> — Requires Student Pro or Prabodha Pro plan.
                </label>
              </div>
              <label className="flex items-center gap-2 p-3 rounded-[10px] bg-[var(--bg-subtle)] cursor-pointer">
                <input type="checkbox" checked={allowOffline} onChange={(e) => setAllowOffline(e.target.checked)} />
                <span><strong>Save for Offline Permitted</strong> for eligible paid subscribers (External device downloads remain disabled).</span>
              </label>
            </div>
          )}

          {wizardStep === 5 && (
            <div className="p-4 rounded-[12px] bg-[var(--bg-subtle)] space-y-2 text-xs">
              <div className="font-bold text-sm">{title || '(Untitled Resource)'}</div>
              <div className="text-[var(--text-muted)]">
                Type: {resourceType} · Stream: {streamId.toUpperCase()} · Exam: {exam} · Subject: {subject}
              </div>
              <div className="flex flex-wrap gap-1.5">
                <Badge tone="violet">{accessType === 'free' ? 'Free Access' : 'Subscription Required'}</Badge>
                <Badge tone={allowOffline ? 'success' : 'neutral'}>
                  {allowOffline ? 'Offline Save Enabled' : 'Online Only'}
                </Badge>
                <Badge tone="neutral">External Download: Disabled</Badge>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)]">
            <Button size="sm" variant="ghost" disabled={wizardStep === 1} onClick={() => setWizardStep((s) => Math.max(1, s - 1) as 1 | 2 | 3 | 4 | 5)}>
              Previous
            </Button>
            <div className="flex flex-wrap gap-2">
              {wizardStep < 5 ? (
                <Button size="sm" variant="primary" onClick={() => setWizardStep((s) => Math.min(5, s + 1) as 1 | 2 | 3 | 4 | 5)}>
                  Next Step
                </Button>
              ) : (
                <>
                  <Button size="sm" variant="outline" onClick={() => handleWizardSubmit('Draft')}>Save Draft</Button>
                  <Button size="sm" variant="secondary" onClick={() => handleWizardSubmit('Review')}>Submit for Review</Button>
                  <Button size="sm" variant="primary" leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />} onClick={() => handleWizardSubmit('Published')}>
                    Publish Now
                  </Button>
                </>
              )}
            </div>
          </div>
        </Card>
      )}

      {tab === 'overview' && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <AdminKpiCard label="Total Resources" value={store.resources.length} sublabel={`${store.resources.filter((r) => r.stage === 'Published').length} published`} definition="All managed learning resources" source="Catalog" tone="violet" />
          <AdminKpiCard label="PYQs & Keys" value={store.resources.filter((r) => ['pyq', 'answer_key', 'solution'].includes(r.resourceType)).length} sublabel="Grouped by stream & year" definition="Question papers, keys & solutions" source="PYQs" tone="info" />
          <AdminKpiCard label="Offline Eligible" value={store.resources.filter((r) => r.allowOffline).length} sublabel="In-app offline saving enabled" definition="Resources eligible for paid offline library" source="Policy" tone="success" />
          <AdminKpiCard label="Collections" value={store.resourceCollections.length} sublabel="Bundled exam packs" definition="Grouped resource collections" source="Collections" tone="warning" />
        </div>
      )}

      {tab === 'courses' && coursesSlot}

      {tab === 'collections' && (
        <div className="space-y-4">
          {canPublish && (
            <Card padding="md" className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                Create Resource Collection
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <input value={colTitle} onChange={(e) => setColTitle(e.target.value)} placeholder="Collection Title (e.g. CS Executive PYQ Pack)" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
                <select value={colStream} onChange={(e) => setColStream(e.target.value)} className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs">
                  {store.streams.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
                <input value={colExam} onChange={(e) => setColExam(e.target.value)} placeholder="Exam" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                {store.resources.filter((r) => r.stage === 'Published').map((r) => (
                  <label key={r.id} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--bg-subtle)] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={colSelectedIds.includes(r.id)}
                      onChange={() =>
                        setColSelectedIds((prev) =>
                          prev.includes(r.id) ? prev.filter((x) => x !== r.id) : [...prev, r.id]
                        )
                      }
                    />
                    <span>{r.title}</span>
                  </label>
                ))}
              </div>
              <Button
                size="sm"
                variant="primary"
                onClick={() => {
                  if (!colTitle.trim() || colSelectedIds.length === 0) return;
                  requestConfirmation({
                    title: `Publish Collection "${colTitle}"?`,
                    description: `Bundles ${colSelectedIds.length} resources for students.`,
                    currentValue: `${store.resourceCollections.length} collections`,
                    proposedValue: `${colTitle} (${colSelectedIds.length} items)`,
                    affectedScope: `Students in ${colStream.toUpperCase()}`,
                    reversible: true,
                    consequences: 'Students can browse this collection in Learn.',
                    onConfirm: async (reason) => {
                      await resourceService.createCollection(
                        actor,
                        {
                          title: colTitle.trim(),
                          description: `${colExam} curated preparation collection.`,
                          streamId: colStream,
                          exam: colExam,
                          resourceIds: colSelectedIds,
                          stage: 'Published',
                        },
                        reason
                      );
                      setColTitle('');
                      setColSelectedIds([]);
                      showAdminToast(`Published collection "${colTitle}".`);
                    },
                  });
                }}
              >
                Publish Collection
              </Button>
            </Card>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {store.resourceCollections.map((c) => (
              <Card key={c.id} padding="md" className="space-y-2">
                <div className="flex items-center justify-between">
                  <Badge tone="violet">{c.streamId.toUpperCase()} · {c.exam}</Badge>
                  <AdminStatusBadge status={c.stage} />
                </div>
                <div className="font-semibold text-sm">{c.title}</div>
                <div className="text-xs text-[var(--text-muted)]">{c.resourceIds.length} included resources</div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {['pyq', 'notes', 'syllabus', 'archive'].includes(tab) && (
        <AdminDataTable
          rows={filteredResources}
          searchPlaceholder="Search papers, notes, subjects, years, or tags..."
          searchMatch={(r, q) =>
            r.title.toLowerCase().includes(q) ||
            r.subject.toLowerCase().includes(q) ||
            r.exam.toLowerCase().includes(q) ||
            String(r.year ?? '').includes(q)
          }
          columns={[
            {
              key: 'title',
              header: 'Resource',
              sortValue: (r) => r.title,
              render: (r) => (
                <div>
                  <div className="font-semibold">{r.title}</div>
                  <div className="text-[11px] text-[var(--text-muted)]">
                    {r.exam} · {r.subject} {r.year ? `· ${r.year} ${r.session ?? ''}` : ''} · v{r.version}
                  </div>
                </div>
              ),
            },
            { key: 'type', header: 'Type', render: (r) => <Badge tone="neutral">{r.resourceType}</Badge> },
            { key: 'access', header: 'Access', render: (r) => <Badge tone={r.accessType === 'free' ? 'success' : 'violet'}>{r.accessType}</Badge> },
            { key: 'offline', header: 'Offline', render: (r) => <Badge tone={r.allowOffline ? 'lime' : 'neutral'}>{r.allowOffline ? 'Allowed' : 'Online Only'}</Badge> },
            { key: 'stage', header: 'Status', render: (r) => <AdminStatusBadge status={r.stage} /> },
            {
              key: 'actions',
              header: 'Actions',
              render: (r) => (
                <div className="flex flex-wrap gap-1">
                  <Button size="sm" variant="outline" leftIcon={<Eye className="w-3 h-3" />} onClick={() => setPreviewResource(r)}>
                    Preview
                  </Button>
                  <Button size="sm" variant="ghost" leftIcon={<History className="w-3 h-3" />} onClick={() => setDetailResId(r.id)}>
                    Manage
                  </Button>
                </div>
              ),
            },
          ]}
        />
      )}

      {/* Detail & Version Replacement Drawer */}
      <AdminDetailPanel
        open={Boolean(detailRes)}
        title={detailRes?.title ?? ''}
        subtitle={detailRes ? `${detailRes.exam} · ${detailRes.subject} · v${detailRes.version}` : ''}
        onClose={() => setDetailResId(null)}
      >
        {detailRes && (
          <div className="space-y-5 text-xs">
            <div className="flex flex-wrap gap-2">
              <AdminStatusBadge status={detailRes.stage} />
              <Badge tone="violet">{detailRes.accessType}</Badge>
              <Badge tone={detailRes.allowOffline ? 'success' : 'neutral'}>
                {detailRes.allowOffline ? 'Offline Allowed' : 'Offline Disabled'}
              </Badge>
            </div>

            {canPublish && (
              <div className="flex flex-wrap gap-2">
                {detailRes.stage !== 'Published' && (
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() =>
                      requestConfirmation({
                        title: `Publish "${detailRes.title}"?`,
                        description: 'Makes resource visible in Student Resource Library.',
                        currentValue: detailRes.stage,
                        proposedValue: 'Published',
                        affectedScope: `Students in ${detailRes.streamId.toUpperCase()}`,
                        reversible: true,
                        consequences: 'Students can view this resource immediately.',
                        onConfirm: async (reason) => {
                          await resourceService.publishResource(actor, detailRes.id, reason);
                          showAdminToast(`Published "${detailRes.title}".`);
                        },
                      })
                    }
                  >
                    Publish
                  </Button>
                )}
                {detailRes.stage === 'Published' && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      requestConfirmation({
                        title: `Unpublish "${detailRes.title}"?`,
                        description: 'Moves resource back to Draft.',
                        currentValue: 'Published',
                        proposedValue: 'Draft',
                        affectedScope: 'Student Resource Library',
                        reversible: true,
                        consequences: 'Removed from student discovery and offline sync.',
                        onConfirm: async (reason) => {
                          await resourceService.unpublishResource(actor, detailRes.id, reason);
                          showAdminToast(`Unpublished "${detailRes.title}".`);
                        },
                      })
                    }
                  >
                    Unpublish
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() =>
                    requestConfirmation({
                      title: `${detailRes.allowOffline ? 'Disable' : 'Enable'} Offline Access?`,
                      description: 'Updates offline eligibility for paid subscribers.',
                      currentValue: detailRes.allowOffline ? 'Offline Allowed' : 'Online Only',
                      proposedValue: !detailRes.allowOffline ? 'Offline Allowed' : 'Online Only',
                      affectedScope: 'Student Offline Library',
                      reversible: true,
                      consequences: 'New saves and online syncs enforce this policy.',
                      onConfirm: async (reason) => {
                        await resourceService.updateResource(actor, detailRes.id, { allowOffline: !detailRes.allowOffline }, reason);
                        showAdminToast('Updated offline access policy.');
                      },
                    })
                  }
                >
                  Toggle Offline Policy
                </Button>
                {detailRes.stage !== 'Archived' ? (
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() =>
                      requestConfirmation({
                        title: `Archive "${detailRes.title}"?`,
                        description: 'Hides resource from students while keeping version history.',
                        currentValue: detailRes.stage,
                        proposedValue: 'Archived',
                        affectedScope: 'Student Resource Library',
                        reversible: true,
                        highRisk: true,
                        consequences: 'Resource is no longer visible to students.',
                        onConfirm: async (reason) => {
                          await resourceService.archiveResource(actor, detailRes.id, reason);
                          showAdminToast(`Archived "${detailRes.title}".`);
                        },
                      })
                    }
                  >
                    Archive
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() =>
                      requestConfirmation({
                        title: `Restore "${detailRes.title}"?`,
                        description: 'Restores archived resource to Draft.',
                        currentValue: 'Archived',
                        proposedValue: 'Draft',
                        affectedScope: 'Admin Drafts',
                        reversible: true,
                        consequences: 'Available for editing and republishing.',
                        onConfirm: async (reason) => {
                          await resourceService.restoreResource(actor, detailRes.id, reason);
                          showAdminToast(`Restored "${detailRes.title}".`);
                        },
                      })
                    }
                  >
                    Restore
                  </Button>
                )}
                {detailRes.stage === 'Draft' && (
                  <Button
                    size="sm"
                    variant="danger"
                    leftIcon={<Trash2 className="w-3 h-3" />}
                    onClick={() =>
                      requestConfirmation({
                        title: `Delete Draft "${detailRes.title}"?`,
                        description: 'Permanently removes this unpublished draft.',
                        currentValue: 'Draft',
                        proposedValue: 'Deleted',
                        affectedScope: 'Admin Drafts',
                        reversible: false,
                        highRisk: true,
                        consequences: 'Draft cannot be recovered.',
                        onConfirm: async (reason) => {
                          await resourceService.deleteDraft(actor, detailRes.id, reason);
                          setDetailResId(null);
                          showAdminToast('Deleted draft.');
                        },
                      })
                    }
                  >
                    Delete Draft
                  </Button>
                )}
              </div>
            )}

            {/* Replace File (Version Control) */}
            {canPublish && (
              <div className="p-3.5 rounded-[12px] bg-[var(--bg-subtle)] space-y-2">
                <div className="font-semibold flex items-center gap-1.5">
                  <RefreshCw className="w-3.5 h-3.5 text-[#8B2CF5]" />
                  Replace File (Creates v{detailRes.version + 1}, Preserves v{detailRes.version})
                </div>
                <input
                  type="file"
                  accept=".pdf,.docx,.pptx,.png,.jpg,.jpeg,.webp,.txt,.md"
                  onChange={(e) => {
                    const nextFile = e.target.files?.[0];
                    if (!nextFile) return;
                    requestConfirmation({
                      title: `Publish New Version v${detailRes.version + 1}?`,
                      description: 'Preserves previous version in history and updates the published copy.',
                      currentValue: `v${detailRes.version} (${detailRes.fileName ?? 'Text'})`,
                      proposedValue: `v${detailRes.version + 1} (${nextFile.name})`,
                      affectedScope: 'Students & Saved Bookmarks',
                      reversible: true,
                      consequences: 'Saved offline copies will be notified of the new version.',
                      onConfirm: async (reason) => {
                        await resourceService.replaceFile(actor, detailRes.id, nextFile, `Updated to ${nextFile.name}`, reason);
                        showAdminToast(`Uploaded v${detailRes.version + 1} for "${detailRes.title}".`);
                      },
                    });
                  }}
                  className="text-xs"
                />
              </div>
            )}

            {/* Version History */}
            <div className="space-y-2">
              <div className="font-semibold">Version History</div>
              <div className="divide-y divide-[var(--border-subtle)]">
                {detailRes.versions.map((v) => (
                  <div key={v.version} className="py-2 flex items-center justify-between">
                    <div>
                      <span className="font-mono font-bold">v{v.version}</span> · {v.note}
                      {v.fileName && <span className="text-[var(--text-muted)]"> ({v.fileName})</span>}
                    </div>
                    <span className="text-[var(--text-muted)]">{v.updatedAt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </AdminDetailPanel>

      {previewResource && (
        <InAppResourceViewer
          resource={previewResource}
          isAdminPreview
          onClose={() => setPreviewResource(null)}
        />
      )}
    </div>
  );
};
