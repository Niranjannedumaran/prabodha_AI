import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  FileText,
  Sparkles,
  Upload,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Newspaper,
  PlayCircle,
  Compass,
  Clock,
  Check,
  Flame,
  Trophy,
} from 'lucide-react';
import { DOCUMENT_MOCKS, DocumentMock, LearningLesson, LearningPath } from '../../data/prabodhaData';
import {
  KNOWLEDGE_ARTICLES,
  KNOWLEDGE_GUIDES,
  KNOWLEDGE_VIDEOS,
  KnowledgeArticle,
} from '../../data/careerStudioData';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Card, Badge, ProgressBar, Tabs } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { Checkbox, Textarea } from '../../components/ui/FormControls';
import { LearningConceptConnectionsSVG } from '../../components/svg/PrabodhaMotionSVGs';

type LearnTab =
  | 'articles'
  | 'courses'
  | 'videos'
  | 'guides'
  | 'saved'
  | 'lesson'
  | 'documents';

export const LearnScreen: React.FC = () => {
  const {
    learningPaths,
    toggleLessonComplete,
    skills,
    savedResourceIds,
    toggleSaveResource,
    readArticleIds,
    markArticleRead,
    logFocusMinutes,
    xp,
    level,
    levelTitle,
    xpIntoLevel,
    xpPerLevel,
    streakDays,
    dailyQuests,
    awardXp,
    showToast,
  } = useWorkspace();

  const [tab, setTab] = useState<LearnTab>('articles');
  const [articleCat, setArticleCat] = useState<string>('All');
  const [activeArticle, setActiveArticle] = useState<KnowledgeArticle | null>(null);
  const [expandedAiId, setExpandedAiId] = useState<string | null>('art-1');

  const [guideChecks, setGuideChecks] = useState<Record<string, boolean>>({
    'guide-1-0': true,
    'guide-1-1': true,
  });

  const [activePath, setActivePath] = useState<LearningPath>(learningPaths[0]);
  const [activeLesson, setActiveLesson] = useState<LearningLesson>(learningPaths[0].modules[0].lessons[1]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [checkedAnswer, setCheckedAnswer] = useState(false);
  const [notes, setNotes] = useState('Keep ephemeral form drafts local; lift only shared milestone state.');

  const [selectedDoc, setSelectedDoc] = useState<DocumentMock>(DOCUMENT_MOCKS[0]);
  const [docAnswer, setDocAnswer] = useState<string | null>(null);
  const [quizAwardedIds, setQuizAwardedIds] = useState<string[]>([]);

  const biggestGap = useMemo(
    () =>
      [...skills].sort(
        (a, b) => b.targetLevel - b.currentLevel - (a.targetLevel - a.currentLevel)
      )[0],
    [skills]
  );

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

  const filteredArticles = useMemo(() => {
    if (articleCat === 'All') return KNOWLEDGE_ARTICLES;
    return KNOWLEDGE_ARTICLES.filter((a) => a.category === articleCat);
  }, [articleCat]);

  const savedArticles = KNOWLEDGE_ARTICLES.filter((a) => savedResourceIds.includes(a.id));
  const savedVideos = KNOWLEDGE_VIDEOS.filter((v) => savedResourceIds.includes(v.id));
  const savedGuides = KNOWLEDGE_GUIDES.filter((g) => savedResourceIds.includes(g.id));
  const savedLessons = learningPaths.flatMap((p) =>
    p.modules.flatMap((m) =>
      m.lessons
        .filter((l) => savedResourceIds.includes(l.id))
        .map((l) => ({ path: p, lesson: l }))
    )
  );
  const totalSaved = savedArticles.length + savedVideos.length + savedGuides.length + savedLessons.length;

  return (
    <div className="space-y-6">
      {/* Personalized Recommendation Banner */}
      <Card variant="dark" padding="md" className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Badge tone="lime">Personalized for Gap</Badge>
            <span className="font-mono text-[11px] text-[#C98AFF]">
              {biggestGap.name}: {biggestGap.currentLevel}% / {biggestGap.targetLevel}%
            </span>
          </div>
          <h2 className="text-base sm:text-lg font-display font-bold text-[#FAF8FF]">
            Knowledge Hub — Curated Articles, Courses, Videos & Playbooks
          </h2>
        </div>
        <Button
          size="sm"
          variant="lime"
          rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
          onClick={() => {
            const match =
              KNOWLEDGE_ARTICLES.find((a) => a.relatedSkill === biggestGap.name) ??
              KNOWLEDGE_ARTICLES[1];
            setActiveArticle(match);
            setTab('articles');
          }}
        >
          Read Top Gap Article
        </Button>
      </Card>

      {/* Gamified Learning Momentum Bar */}
      <Card padding="md" className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#8B2CF5]/15 text-[#8B2CF5] flex items-center justify-center shrink-0">
              <Trophy className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-[var(--text-primary)]">
                Lv {level} · {levelTitle}
              </div>
              <div className="text-[11px] font-mono text-[var(--text-muted)]">
                {xpIntoLevel}/{xpPerLevel} XP ({xp} total)
              </div>
            </div>
          </div>
          <div className="hidden sm:block h-7 w-px bg-[var(--border-subtle)]" />
          <div className="flex items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1 font-medium text-[var(--text-secondary)]">
              <Flame className="w-3.5 h-3.5 text-[#8B2CF5]" />
              {streakDays}d Streak
            </span>
            <Badge tone="violet">{readArticleIds.length} Articles Read</Badge>
            <Badge tone="lime">
              Quests {dailyQuests.filter((q) => q.done).length}/{dailyQuests.length}
            </Badge>
          </div>
        </div>
        <div className="w-full lg:w-64 space-y-1">
          <div className="flex items-center justify-between text-[10px] font-mono text-[var(--text-muted)]">
            <span>+20 XP Article · +40 XP Lesson</span>
            <span>{xpPerLevel - xpIntoLevel} XP to Lv {level + 1}</span>
          </div>
          <ProgressBar value={Math.round((xpIntoLevel / xpPerLevel) * 100)} tone="violet" size="sm" />
        </div>
      </Card>

      {/* Knowledge Hub Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Tabs
          activeId={tab}
          onChange={(id) => {
            setTab(id as LearnTab);
            if (id !== 'articles') setActiveArticle(null);
          }}
          items={[
            { id: 'articles', label: 'Articles', icon: <Newspaper className="w-3.5 h-3.5" /> },
            { id: 'courses', label: 'Courses', icon: <BookOpen className="w-3.5 h-3.5" /> },
            { id: 'videos', label: 'Videos', icon: <PlayCircle className="w-3.5 h-3.5" /> },
            { id: 'guides', label: 'Guides', icon: <Compass className="w-3.5 h-3.5" /> },
            { id: 'saved', label: `Saved (${totalSaved})`, icon: <Bookmark className="w-3.5 h-3.5" /> },
            { id: 'lesson', label: 'Lesson Reader', icon: <Sparkles className="w-3.5 h-3.5" /> },
            { id: 'documents', label: 'Document Study', icon: <FileText className="w-3.5 h-3.5" /> },
          ]}
        />
      </div>

      {/* 1. ARTICLES TAB */}
      {tab === 'articles' &&
        (activeArticle ? (
          <Card padding="lg" className="max-w-3xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
              <Button
                size="sm"
                variant="ghost"
                leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
                onClick={() => setActiveArticle(null)}
              >
                All Articles
              </Button>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  leftIcon={<Bookmark className="w-3.5 h-3.5" />}
                  onClick={() => toggleSaveResource(activeArticle.id)}
                >
                  {savedResourceIds.includes(activeArticle.id) ? 'Saved' : 'Save'}
                </Button>
                <Button
                  size="sm"
                  variant={readArticleIds.includes(activeArticle.id) ? 'secondary' : 'primary'}
                  leftIcon={<Check className="w-3.5 h-3.5" />}
                  onClick={() => {
                    markArticleRead(activeArticle.id);
                    logFocusMinutes(activeArticle.readMinutes);
                  }}
                >
                  {readArticleIds.includes(activeArticle.id) ? 'Read ✓' : `Mark Read (+${activeArticle.readMinutes}m)`}
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="violet">{activeArticle.category}</Badge>
                <Badge tone="neutral">{activeArticle.relatedSkill}</Badge>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {activeArticle.readMinutes} min read · {activeArticle.published}
                </span>
              </div>
              <h1 className="type-page-title text-[var(--text-primary)]">{activeArticle.title}</h1>
              <p className="text-xs text-[var(--text-muted)]">By {activeArticle.author}</p>
            </div>

            {/* AI-Generated Key Takeaways */}
            <div className="p-4 rounded-[14px] bg-[#E8D5FF]/30 dark:bg-[#8B2CF5]/15 border border-[#8B2CF5]/25 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#8B2CF5]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI-Generated Summary</span>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-primary)] list-disc pl-4">
                {activeArticle.aiSummary.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 text-[15px] leading-[1.75] text-[var(--text-secondary)]">
              {activeArticle.body.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </Card>
        ) : (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              {['All', 'Architecture', 'Performance', 'TypeScript', 'System Design'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setArticleCat(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    articleCat === cat
                      ? 'bg-[#8B2CF5] text-white border-[#8B2CF5]'
                      : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredArticles.map((art) => {
                const isRead = readArticleIds.includes(art.id);
                const isSaved = savedResourceIds.includes(art.id);
                const showAi = expandedAiId === art.id;
                const progressVal = isRead ? 100 : art.progress;

                return (
                  <Card key={art.id} padding="lg" className="flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Badge tone="violet">{art.category}</Badge>
                          {isRead ? <Badge tone="success">Read ✓</Badge> : <Badge tone="lime">+20 XP</Badge>}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                          <span className="inline-flex items-center gap-1 font-mono">
                            <Clock className="w-3 h-3" /> {art.readMinutes}m
                          </span>
                          <button
                            type="button"
                            aria-label="Bookmark article"
                            onClick={() => toggleSaveResource(art.id)}
                            className={`p-1 rounded transition-colors ${
                              isSaved ? 'text-[#8B2CF5]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                            }`}
                          >
                            <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
                          </button>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveArticle(art)}
                        className="text-left group"
                      >
                        <h3 className="type-card-title text-[var(--text-primary)] group-hover:text-[#8B2CF5] transition-colors">
                          {art.title}
                        </h3>
                      </button>

                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                        {art.excerpt}
                      </p>

                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px] text-[var(--text-muted)]">
                          <span>Skill: {art.relatedSkill}</span>
                          <span className="font-mono">{progressVal}% read</span>
                        </div>
                        <ProgressBar value={progressVal} size="sm" />
                      </div>

                      {showAi && (
                        <div className="p-3 rounded-[10px] bg-[var(--bg-subtle)] border border-[#8B2CF5]/20 space-y-1.5">
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#8B2CF5]">
                            <Sparkles className="w-3 h-3" />
                            <span>AI Summary</span>
                          </div>
                          <ul className="space-y-1 text-xs text-[var(--text-secondary)] list-disc pl-4">
                            {art.aiSummary.map((pt) => (
                              <li key={pt}>{pt}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)]">
                      <button
                        type="button"
                        onClick={() => setExpandedAiId(showAi ? null : art.id)}
                        className="text-xs font-medium text-[#8B2CF5] hover:underline inline-flex items-center gap-1"
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>{showAi ? 'Hide AI Summary' : 'AI Summary'}</span>
                      </button>

                      <Button
                        size="sm"
                        variant="secondary"
                        rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                        onClick={() => setActiveArticle(art)}
                      >
                        Read Article
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        ))}

      {/* 2. COURSES TAB (existing Learning Paths) */}
      {tab === 'courses' && (
        <div className="space-y-6">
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
                          {les.completed ? (
                            <Badge tone="success">Done ✓</Badge>
                          ) : (
                            <Badge tone="lime">+40 XP</Badge>
                          )}
                          <span className="type-data text-[11px] text-[var(--text-muted)]">{les.duration}</span>
                          <button
                            type="button"
                            aria-label="Save lesson"
                            onClick={() => toggleSaveResource(les.id)}
                            className={`p-1 rounded ${
                              savedResourceIds.includes(les.id) ? 'text-[#8B2CF5]' : 'text-[var(--text-muted)]'
                            }`}
                          >
                            <Bookmark
                              className="w-3.5 h-3.5"
                              fill={savedResourceIds.includes(les.id) ? 'currentColor' : 'none'}
                            />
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

      {/* 3. VIDEOS TAB */}
      {tab === 'videos' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {KNOWLEDGE_VIDEOS.map((vid) => {
            const isSaved = savedResourceIds.includes(vid.id);
            return (
              <Card key={vid.id} padding="md" className="flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="h-32 rounded-[12px] bg-[#090511] border border-[#8B2CF5]/30 flex flex-col items-center justify-center relative overflow-hidden">
                    <PlayCircle className="w-10 h-10 text-[#D7FF00]" />
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/70 font-mono text-[10px] text-white">
                      {vid.duration}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone="violet">{vid.relatedSkill}</Badge>
                    <button
                      type="button"
                      onClick={() => toggleSaveResource(vid.id)}
                      className={isSaved ? 'text-[#8B2CF5]' : 'text-[var(--text-muted)]'}
                      aria-label="Save video"
                    >
                      <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  <h3 className="type-card-title text-[var(--text-primary)]">{vid.title}</h3>
                  <p className="text-xs text-[var(--text-muted)]">{vid.instructor}</p>
                  <ul className="space-y-1 text-xs text-[var(--text-secondary)] list-disc pl-4">
                    {vid.takeaways.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
                  <ProgressBar value={vid.watchedPercent} showLabel size="sm" />
                  <Button
                    size="sm"
                    variant="secondary"
                    className="w-full"
                    onClick={() => {
                      logFocusMinutes(10);
                      showToast(`Playing "${vid.title}" (+10m focus logged).`);
                    }}
                  >
                    Watch Walkthrough
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* 4. GUIDES TAB */}
      {tab === 'guides' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {KNOWLEDGE_GUIDES.map((guide) => {
            const isSaved = savedResourceIds.includes(guide.id);
            const doneCount = guide.checklist.filter((_, idx) => guideChecks[`${guide.id}-${idx}`]).length;
            const pct = Math.round((doneCount / guide.checklist.length) * 100);
            return (
              <Card key={guide.id} padding="lg" className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Badge tone="violet">{guide.relatedSkill}</Badge>
                    <h3 className="type-section-title text-[var(--text-primary)] mt-2">{guide.title}</h3>
                    <p className="text-xs text-[var(--text-secondary)] mt-1">{guide.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleSaveResource(guide.id)}
                    className={isSaved ? 'text-[#8B2CF5]' : 'text-[var(--text-muted)]'}
                    aria-label="Save guide"
                  >
                    <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
                  </button>
                </div>

                <ProgressBar value={pct} showLabel size="sm" />

                <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
                  {guide.checklist.map((item, idx) => {
                    const key = `${guide.id}-${idx}`;
                    return (
                      <Checkbox
                        key={key}
                        checked={Boolean(guideChecks[key])}
                        onChange={() =>
                          setGuideChecks((prev) => ({ ...prev, [key]: !prev[key] }))
                        }
                        label={item}
                      />
                    );
                  })}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* 5. SAVED RESOURCES TAB */}
      {tab === 'saved' && (
        <div className="space-y-4">
          {totalSaved === 0 ? (
            <Card padding="lg" className="text-center py-12 text-sm text-[var(--text-muted)]">
              No saved resources yet. Bookmark articles, courses, videos, or guides to build your study queue.
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedArticles.map((art) => (
                <Card key={art.id} padding="md" className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <Badge tone="violet">Article · {art.readMinutes}m</Badge>
                    <h4 className="text-sm font-semibold text-[var(--text-primary)] mt-1 truncate">{art.title}</h4>
                  </div>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      setActiveArticle(art);
                      setTab('articles');
                    }}
                  >
                    Open
                  </Button>
                </Card>
              ))}
              {savedLessons.map(({ path, lesson }) => (
                <Card key={lesson.id} padding="md" className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <Badge tone="neutral">Course Lesson · {lesson.duration}</Badge>
                    <h4 className="text-sm font-semibold text-[var(--text-primary)] mt-1 truncate">{lesson.title}</h4>
                  </div>
                  <Button size="sm" variant="secondary" onClick={() => openLesson(path, lesson)}>
                    Open
                  </Button>
                </Card>
              ))}
              {savedVideos.map((vid) => (
                <Card key={vid.id} padding="md" className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <Badge tone="lime">Video · {vid.duration}</Badge>
                    <h4 className="text-sm font-semibold text-[var(--text-primary)] mt-1 truncate">{vid.title}</h4>
                  </div>
                  <Button size="sm" variant="secondary" onClick={() => setTab('videos')}>
                    Watch
                  </Button>
                </Card>
              ))}
              {savedGuides.map((g) => (
                <Card key={g.id} padding="md" className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <Badge tone="info">Guide · {g.stepsCount} steps</Badge>
                    <h4 className="text-sm font-semibold text-[var(--text-primary)] mt-1 truncate">{g.title}</h4>
                  </div>
                  <Button size="sm" variant="secondary" onClick={() => setTab('guides')}>
                    Open
                  </Button>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 6. LESSON READER TAB */}
      {tab === 'lesson' && currentLessonState && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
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
                <Button
                  size="sm"
                  disabled={selectedAnswer === null}
                  onClick={() => {
                    setCheckedAnswer(true);
                    if (
                      selectedAnswer === currentLessonState.knowledgeCheck.correctIndex &&
                      !quizAwardedIds.includes(currentLessonState.id)
                    ) {
                      setQuizAwardedIds((prev) => [...prev, currentLessonState.id]);
                      awardXp(15, 'Knowledge check aced');
                    }
                  }}
                >
                  Check Answer (+15 XP)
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

      {/* 7. DOCUMENT STUDY TAB */}
      {tab === 'documents' && (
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
                  <div className="type-label text-[#8B2CF5] mb-1">Contextual Explanation</div>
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
