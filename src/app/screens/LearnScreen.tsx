import React, { useState } from 'react';
import { BookOpen, CheckCircle2, FileText, Sparkles, Upload, ArrowLeft, ArrowRight, Bookmark } from 'lucide-react';
import { DOCUMENT_MOCKS, DocumentMock, LearningLesson, LearningPath } from '../../data/prabodhaData';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Card, Badge, ProgressBar, Tabs } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { Textarea } from '../../components/ui/FormControls';
import { LearningConceptConnectionsSVG } from '../../components/svg/PrabodhaMotionSVGs';

export const LearnScreen: React.FC = () => {
  const { learningPaths, toggleLessonComplete, showToast } = useWorkspace();
  const [tab, setTab] = useState<'paths' | 'lesson' | 'documents'>('paths');
  const [activePath, setActivePath] = useState<LearningPath>(learningPaths[0]);
  const [activeLesson, setActiveLesson] = useState<LearningLesson>(learningPaths[0].modules[0].lessons[1]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [checkedAnswer, setCheckedAnswer] = useState(false);
  const [notes, setNotes] = useState('Keep ephemeral form drafts local; lift only shared milestone state.');
  const [savedIds, setSavedIds] = useState<string[]>(['les-1']);

  const [selectedDoc, setSelectedDoc] = useState<DocumentMock>(DOCUMENT_MOCKS[0]);
  const [docAnswer, setDocAnswer] = useState<string | null>(null);

  const currentPathState = learningPaths.find((p) => p.id === activePath.id) ?? learningPaths[0];
  const allLessonsInPath = currentPathState.modules.flatMap((m) => m.lessons);
  const currentLessonIdx = allLessonsInPath.findIndex((l) => l.id === activeLesson.id);
  const currentLessonState = allLessonsInPath[currentLessonIdx] ?? allLessonsInPath[0];

  const openLesson = (path: LearningPath, lesson: LearningLesson) => {
    setActivePath(path);
    setActiveLesson(lesson);
    setSelectedAnswer(null);
    setCheckedAnswer(false);
    setTab('lesson');
  };

  const toggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    showToast('Saved content updated.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Tabs
          activeId={tab}
          onChange={(id) => setTab(id as 'paths' | 'lesson' | 'documents')}
          items={[
            { id: 'paths', label: 'Learning Home & Paths', icon: <BookOpen className="w-3.5 h-3.5" /> },
            { id: 'lesson', label: 'Lesson Reader', icon: <Sparkles className="w-3.5 h-3.5" /> },
            { id: 'documents', label: 'Document Learning', icon: <FileText className="w-3.5 h-3.5" /> },
          ]}
        />
      </div>

      {tab === 'paths' && (
        <div className="space-y-6">
          {/* Continue Learning Banner */}
          <Card variant="dark" padding="lg" className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <Badge tone="lime">Continue Learning</Badge>
              <h2 className="text-xl font-display font-bold text-[#FAF8FF]">
                {currentPathState.modules[0].lessons[1]?.title ?? currentPathState.title}
              </h2>
              <p className="text-sm text-[#C8BEDE]">{currentPathState.objective}</p>
            </div>
            <Button
              variant="lime"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              onClick={() => openLesson(currentPathState, currentPathState.modules[0].lessons[1] ?? currentPathState.modules[0].lessons[0])}
            >
              Resume Lesson
            </Button>
          </Card>

          {/* Learning Paths Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {learningPaths.map((path) => (
              <Card key={path.id} padding="lg" className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Badge tone="violet">{path.level}</Badge>
                    <h3 className="type-section-title text-[var(--text-primary)] mt-2">{path.title}</h3>
                    <p className="text-xs text-[var(--text-muted)] mt-1">{path.objective}</p>
                  </div>
                </div>
                <ProgressBar value={path.progress} showLabel />
                <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
                  {path.modules.flatMap((m) =>
                    m.lessons.map((les) => (
                      <div
                        key={les.id}
                        className="flex items-center justify-between gap-3 p-2.5 rounded-[10px] bg-[var(--bg-subtle)]/60 hover:bg-[var(--bg-subtle)] transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() => openLesson(path, les)}
                          className="flex items-center gap-2.5 text-left min-w-0 flex-1"
                        >
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 ${
                              les.completed ? 'text-[var(--status-success)]' : 'text-[var(--text-muted)]'
                            }`}
                          />
                          <span className="text-sm font-medium text-[var(--text-primary)] truncate">{les.title}</span>
                        </button>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="type-data text-[11px] text-[var(--text-muted)]">{les.duration}</span>
                          <button
                            type="button"
                            aria-label="Save lesson"
                            onClick={() => toggleSave(les.id)}
                            className={`p-1 rounded ${
                              savedIds.includes(les.id) ? 'text-[#8B2CF5]' : 'text-[var(--text-muted)]'
                            }`}
                          >
                            <Bookmark className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {tab === 'lesson' && currentLessonState && (
        /* 3-Column Clean Lesson Experience */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Topic Navigation */}
          <Card padding="sm" className="lg:col-span-3 space-y-2">
            <div className="px-2 py-1 type-label text-[var(--text-muted)]">Module Topics</div>
            {allLessonsInPath.map((les, idx) => {
              const active = les.id === currentLessonState.id;
              return (
                <button
                  key={les.id}
                  type="button"
                  onClick={() => openLesson(currentPathState, les)}
                  className={`w-full text-left px-3 py-2.5 rounded-[8px] text-xs font-medium flex items-center gap-2 transition-colors ${
                    active
                      ? 'bg-[#E8D5FF]/70 text-[#5B19C9] dark:bg-[#8B2CF5]/25 dark:text-white'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  <span className="type-data text-[10px] opacity-70">0{idx + 1}</span>
                  <span className="flex-1 truncate">{les.title}</span>
                  {les.completed && <CheckCircle2 className="w-3.5 h-3.5 text-[var(--status-success)] shrink-0" />}
                </button>
              );
            })}
          </Card>

          {/* Center: Clean Lesson Reading */}
          <Card padding="lg" className="lg:col-span-6 space-y-6">
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--border-subtle)]">
              <div>
                <span className="type-label text-[#8B2CF5]">{currentPathState.title}</span>
                <h2 className="type-page-title text-[var(--text-primary)] mt-1">{currentLessonState.title}</h2>
              </div>
              <Button
                size="sm"
                variant={currentLessonState.completed ? 'secondary' : 'primary'}
                onClick={() => toggleLessonComplete(currentPathState.id, currentLessonState.id)}
              >
                {currentLessonState.completed ? 'Completed ✓' : 'Mark Complete'}
              </Button>
            </div>

            <div>
              <h3 className="type-label text-[var(--text-muted)] mb-2">Learning Objectives</h3>
              <ul className="space-y-1 text-sm text-[var(--text-secondary)] list-disc pl-4">
                {currentLessonState.objectives.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 text-[15px] leading-relaxed text-[var(--text-primary)]">
              {currentLessonState.explanation.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {currentLessonState.codeSnippet && (
              <div className="rounded-[12px] bg-[#090511] text-[#FAF8FF] p-4 border border-[#8B2CF5]/30 overflow-x-auto">
                <div className="text-[11px] font-mono text-[#C98AFF] mb-2">{currentLessonState.codeSnippet.caption}</div>
                <pre className="text-xs font-mono leading-relaxed">{currentLessonState.codeSnippet.code}</pre>
              </div>
            )}

            <div className="p-4 rounded-[12px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
              <div className="type-label text-[var(--text-muted)] mb-2">Concept Connection</div>
              <LearningConceptConnectionsSVG />
            </div>

            <div>
              <h3 className="type-label text-[var(--text-muted)] mb-2">Key Takeaways</h3>
              <ul className="space-y-1.5 text-sm text-[var(--text-secondary)] list-disc pl-4">
                {currentLessonState.takeaways.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>

            {/* Knowledge Check */}
            <div className="p-5 rounded-[14px] border border-[#8B2CF5]/30 bg-[#E8D5FF]/20 dark:bg-[#8B2CF5]/10 space-y-3">
              <div className="type-label text-[#8B2CF5]">Knowledge Check</div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                {currentLessonState.knowledgeCheck.question}
              </p>
              <div className="space-y-2">
                {currentLessonState.knowledgeCheck.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setSelectedAnswer(idx);
                      setCheckedAnswer(false);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 rounded-[10px] text-xs border transition-colors ${
                      selectedAnswer === idx
                        ? 'border-[#8B2CF5] bg-[#8B2CF5]/15 font-semibold'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              <div className="flex items-center justify-between pt-1">
                <Button size="sm" disabled={selectedAnswer === null} onClick={() => setCheckedAnswer(true)}>
                  Check Answer
                </Button>
                {checkedAnswer && (
                  <span
                    className={`text-xs font-semibold ${
                      selectedAnswer === currentLessonState.knowledgeCheck.correctIndex
                        ? 'text-[var(--status-success)]'
                        : 'text-[var(--status-warning)]'
                    }`}
                  >
                    {selectedAnswer === currentLessonState.knowledgeCheck.correctIndex ? 'Correct!' : 'Review explanation'}
                  </span>
                )}
              </div>
              {checkedAnswer && (
                <p className="text-xs text-[var(--text-secondary)] pt-1">
                  {currentLessonState.knowledgeCheck.explanation}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[var(--border-subtle)]">
              <Button
                variant="outline"
                size="sm"
                disabled={currentLessonIdx <= 0}
                leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
                onClick={() => openLesson(currentPathState, allLessonsInPath[currentLessonIdx - 1])}
              >
                Previous
              </Button>
              <Button
                variant="primary"
                size="sm"
                disabled={currentLessonIdx >= allLessonsInPath.length - 1}
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                onClick={() => openLesson(currentPathState, allLessonsInPath[currentLessonIdx + 1])}
              >
                Next Lesson
              </Button>
            </div>
          </Card>

          {/* Right: Contextual AI Assistance & Notes */}
          <Card padding="md" className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-2 text-[#8B2CF5]">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-semibold">Contextual Notes & Help</span>
            </div>
            <Textarea
              label="Lesson Notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              hint="Saved locally in your session."
            />
            <div className="p-3 rounded-[10px] bg-[var(--bg-subtle)] text-xs space-y-1.5">
              <div className="font-semibold text-[var(--text-primary)]">Quick Prompt</div>
              <p className="text-[var(--text-muted)]">
                “Give me a concrete React refactor example for compound slots.”
              </p>
              <Button
                size="sm"
                variant="secondary"
                className="w-full mt-2"
                onClick={() => showToast('Sent lesson context to AI Mentor.')}
              >
                Ask Mentor About This
              </Button>
            </div>
          </Card>
        </div>
      )}

      {tab === 'documents' && (
        /* Document Learning Mock Upload */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-3">
            <Card variant="subtle" className="border-dashed border-2 text-center py-6 space-y-2">
              <Upload className="w-6 h-6 text-[#8B2CF5] mx-auto" />
              <div className="text-sm font-semibold text-[var(--text-primary)]">Select Study Document</div>
              <p className="text-xs text-[var(--text-muted)]">Mock document study workspace (local demo only)</p>
            </Card>
            {DOCUMENT_MOCKS.map((doc) => (
              <Card
                key={doc.id}
                interactive
                onClick={() => {
                  setSelectedDoc(doc);
                  setDocAnswer(null);
                }}
                className={selectedDoc.id === doc.id ? 'border-[#8B2CF5] ring-1 ring-[#8B2CF5]' : ''}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[var(--text-primary)] truncate">{doc.title}</span>
                  <Badge tone="neutral">{doc.fileType}</Badge>
                </div>
                <div className="text-xs text-[var(--text-muted)] mt-1">{doc.pages} pages</div>
              </Card>
            ))}
          </div>

          <Card padding="lg" className="lg:col-span-8 space-y-5">
            <div>
              <Badge tone="violet">Document Overview</Badge>
              <h2 className="type-section-title text-[var(--text-primary)] mt-2">{selectedDoc.title}</h2>
              <p className="text-sm text-[var(--text-secondary)] mt-1">{selectedDoc.overview}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="type-label text-[var(--text-muted)] mb-2">Key Concepts</div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedDoc.keyConcepts.map((c) => (
                    <Badge key={c} tone="neutral">{c}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <div className="type-label text-[var(--text-muted)] mb-2">Related Skills</div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedDoc.relatedSkills.map((s) => (
                    <Badge key={s} tone="violet">{s}</Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
              <div className="type-label text-[var(--text-muted)]">Suggested Questions</div>
              <div className="flex flex-wrap gap-2">
                {selectedDoc.suggestedQuestions.map((q) => (
                  <Button key={q} size="sm" variant="outline" onClick={() => setDocAnswer(selectedDoc.sampleAnswer)}>
                    {q}
                  </Button>
                ))}
              </div>
              {docAnswer && (
                <div className="p-4 rounded-[12px] bg-[#E8D5FF]/35 dark:bg-[#8B2CF5]/15 border border-[#8B2CF5]/25 text-sm text-[var(--text-primary)]">
                  <div className="type-label text-[#8B2CF5] mb-1">Simulated Explanation</div>
                  {docAnswer}
                </div>
              )}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};
