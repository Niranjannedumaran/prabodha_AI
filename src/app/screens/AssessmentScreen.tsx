import React, { useState } from 'react';
import { ClipboardCheck, Flag, CheckCircle2, AlertCircle, ArrowRight, MessageSquare } from 'lucide-react';
import { ASSESSMENTS, AssessmentItem } from '../../data/prabodhaData';
import { ACADEMIC_STREAMS, STREAM_ASSESSMENTS } from '../../data/streamsData';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Card, Badge, ProgressBar } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { ProFeatureTeaser } from '../components/ProFeatureTeaser';

type Phase = 'home' | 'instructions' | 'active' | 'results';

export const AssessmentScreen: React.FC = () => {
  const {
    updateSkillLevel,
    navigateTo,
    askMentorAbout,
    isProAccess,
    academicStream,
    skills,
    assessmentHistory,
    recordAssessmentResult,
  } = useWorkspace();
  const [phase, setPhase] = useState<Phase>('home');
  const [selectedAssessment, setSelectedAssessment] = useState<AssessmentItem>(ASSESSMENTS[0]);
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [markedReview, setMarkedReview] = useState<string[]>([]);

  const streamMeta = ACADEMIC_STREAMS.find((s) => s.id === academicStream) ?? ACADEMIC_STREAMS[0];
  const streamAssessment = STREAM_ASSESSMENTS[academicStream];
  const allAssessments =
    academicStream === 'cs' ? [streamAssessment, ...ASSESSMENTS] : [streamAssessment];

  const startInstructions = (item: AssessmentItem) => {
    setSelectedAssessment(item);
    setQIndex(0);
    setAnswers({});
    setMarkedReview([]);
    setPhase('instructions');
  };

  const toggleMarkReview = (qId: string) => {
    setMarkedReview((prev) => (prev.includes(qId) ? prev.filter((x) => x !== qId) : [...prev, qId]));
  };

  const submitAssessment = () => {
    const correctCount = selectedAssessment.questions.filter(
      (q) => answers[q.id] === q.correctIndex
    ).length;
    const score = Math.round((correctCount / selectedAssessment.questions.length) * 100);
    if (academicStream === 'cs') {
      if (selectedAssessment.id === 'assess-perf-diag') {
        updateSkillLevel('web-perf', Math.max(54, score), 'Assessment supported');
      } else {
        updateSkillLevel('react-arch', Math.max(72, score), 'Assessment supported');
      }
    } else {
      const assessedName = selectedAssessment.questions[0]?.skill;
      const target = skills.find((s) => s.name === assessedName) ?? skills[0];
      if (target) {
        updateSkillLevel(target.id, Math.max(target.currentLevel, score), 'Assessment supported');
      }
    }
    recordAssessmentResult(selectedAssessment.title, score);
    setPhase('results');
  };

  if (phase === 'instructions') {
    return (
      <Card padding="lg" className="max-w-2xl mx-auto space-y-6">
        <div>
          <Badge tone="violet">Assessment Instructions</Badge>
          <h2 className="type-page-title text-[var(--text-primary)] mt-2">{selectedAssessment.title}</h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1">{selectedAssessment.objective}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 p-4 rounded-[12px] bg-[var(--bg-subtle)]">
          <div>
            <div className="type-label text-[var(--text-muted)]">Questions</div>
            <div className="type-data text-lg font-bold text-[var(--text-primary)]">{selectedAssessment.questionCount}</div>
          </div>
          <div>
            <div className="type-label text-[var(--text-muted)]">Illustrative Duration</div>
            <div className="type-data text-lg font-bold text-[var(--text-primary)]">{selectedAssessment.illustrativeDuration}</div>
          </div>
        </div>

        <div>
          <h3 className="type-label text-[var(--text-muted)] mb-2">Rules & Scope</h3>
          <ul className="space-y-1.5 text-sm text-[var(--text-secondary)] list-disc pl-4">
            {selectedAssessment.rules.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-[var(--border-subtle)]">
          <Button variant="ghost" onClick={() => setPhase('home')}>
            Back
          </Button>
          <Button onClick={() => setPhase('active')}>Begin Diagnostic</Button>
        </div>
      </Card>
    );
  }

  if (phase === 'active') {
    const q = selectedAssessment.questions[qIndex];
    const answeredCount = Object.keys(answers).length;
    const isMarked = markedReview.includes(q.id);

    return (
      <div className="max-w-3xl mx-auto space-y-5">
        <div className="flex items-center justify-between gap-4">
          <span className="text-xs font-semibold text-[var(--text-muted)]">
            Question {qIndex + 1} of {selectedAssessment.questions.length} · {q.skill}
          </span>
          <div className="w-48">
            <ProgressBar value={answeredCount} max={selectedAssessment.questions.length} size="sm" showLabel />
          </div>
        </div>

        <Card padding="lg" className="space-y-5">
          <div className="flex items-center justify-between gap-2">
            <Badge tone="neutral">{q.topic}</Badge>
            <Button
              size="sm"
              variant={isMarked ? 'secondary' : 'ghost'}
              leftIcon={<Flag className="w-3.5 h-3.5" />}
              onClick={() => toggleMarkReview(q.id)}
            >
              {isMarked ? 'Marked for Review' : 'Mark for Review'}
            </Button>
          </div>

          <h2 className="type-section-title text-[var(--text-primary)]">{q.question}</h2>

          <div className="space-y-2.5">
            {q.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                className={`w-full text-left p-4 rounded-[12px] border text-sm transition-all ${
                  answers[q.id] === idx
                    ? 'border-[#8B2CF5] bg-[#E8D5FF]/40 dark:bg-[#8B2CF5]/20 font-medium'
                    : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
            <div className="flex gap-1.5">
              {selectedAssessment.questions.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setQIndex(idx)}
                  className={`w-8 h-8 rounded-[8px] type-data text-xs font-semibold border ${
                    idx === qIndex
                      ? 'bg-[#8B2CF5] text-white border-[#8B2CF5]'
                      : answers[item.id] !== undefined
                      ? 'bg-[var(--bg-subtle)] border-[var(--border-strong)] text-[var(--text-primary)]'
                      : 'border-[var(--border-subtle)] text-[var(--text-muted)]'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              {qIndex < selectedAssessment.questions.length - 1 ? (
                <Button onClick={() => setQIndex((i) => i + 1)}>Next Question</Button>
              ) : (
                <Button variant="lime" onClick={submitAssessment}>
                  Submit Assessment
                </Button>
              )}
            </div>
          </div>
        </Card>
      </div>
    );
  }

  if (phase === 'results') {
    const correctCount = selectedAssessment.questions.filter(
      (q) => answers[q.id] === q.correctIndex
    ).length;
    const score = Math.round((correctCount / selectedAssessment.questions.length) * 100);

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <Card variant="dark" padding="lg" className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <Badge tone="lime">Diagnostic Complete</Badge>
            <h2 className="text-2xl font-display font-bold text-[#FAF8FF] mt-2">{selectedAssessment.title}</h2>
            <p className="text-xs text-[#C8BEDE] mt-1">
              Illustrative local score—designed to guide your next learning step, not serve as a formal credential.
            </p>
          </div>
          <div className="text-right">
            <div className="type-data text-4xl font-bold text-[#D7FF00]">{score}%</div>
            <div className="text-xs text-[#C8BEDE]">
              {correctCount} of {selectedAssessment.questions.length} correct
            </div>
          </div>
        </Card>

        <Card padding="lg" className="space-y-4">
          <h3 className="type-section-title text-[var(--text-primary)]">Question & Topic Breakdown</h3>
          {selectedAssessment.questions.map((q) => {
            const ok = answers[q.id] === q.correctIndex;
            return (
              <div key={q.id} className="p-4 rounded-[12px] border border-[var(--border-subtle)] space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#8B2CF5]">{q.skill} · {q.topic}</span>
                  {ok ? (
                    <span className="inline-flex items-center gap-1 text-xs text-[var(--status-success)] font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs text-[var(--status-warning)] font-medium">
                      <AlertCircle className="w-3.5 h-3.5" /> Needs Review
                    </span>
                  )}
                </div>
                <p className="text-sm font-medium text-[var(--text-primary)]">{q.question}</p>
                <p className="text-xs text-[var(--text-secondary)]">{q.explanation}</p>
              </div>
            );
          })}

          <div className="flex flex-wrap justify-between gap-2 pt-2">
            <Button variant="outline" onClick={() => setPhase('home')}>
              Back to Assessments
            </Button>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                leftIcon={<MessageSquare className="w-4 h-4" />}
                onClick={() =>
                  askMentorAbout({
                    title: `Diagnostic: ${selectedAssessment.title}`,
                    relatedSkill: selectedAssessment.questions[0]?.skill ?? streamMeta.subjects[0],
                    question: `I scored ${score}% (${correctCount}/${selectedAssessment.questions.length}) on "${selectedAssessment.title}". Build me a targeted study plan for the missed topics.`,
                    mode: 'Evaluate',
                  })
                }
              >
                Review with AI Mentor
              </Button>
              <Button rightIcon={<ArrowRight className="w-4 h-4" />} onClick={() => navigateTo('skills')}>
                View Updated Skills
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  const homeGrid = (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {allAssessments.map((item) => (
          <Card key={item.id} padding="lg" className="flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge tone={item.status === 'recommended' ? 'lime' : 'violet'}>
                  {item.id === streamAssessment.id
                    ? `${streamMeta.shortName} Stream Diagnostic`
                    : item.status === 'recommended'
                    ? 'Recommended Diagnostic'
                    : 'Available'}
                </Badge>
                <span className="type-data text-xs text-[var(--text-muted)]">{item.illustrativeDuration}</span>
              </div>
              <h2 className="type-section-title text-[var(--text-primary)]">{item.title}</h2>
              <p className="text-sm text-[var(--text-secondary)]">{item.objective}</p>
              <div className="flex flex-wrap gap-1.5">
                {item.skillCoverage.map((s) => (
                  <Badge key={s} tone="neutral">{s}</Badge>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
              <span className="text-xs text-[var(--text-muted)]">
                {item.lastScore ? `Last: ${item.lastScore}% (${item.lastDate})` : 'Not taken yet'}
              </span>
              <Button leftIcon={<ClipboardCheck className="w-4 h-4" />} onClick={() => startInstructions(item)}>
                Start Assessment
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Assessment History */}
      <Card padding="md" className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="type-card-title text-[var(--text-primary)]">Assessment History & Analytics</h3>
          <Badge tone="neutral">{assessmentHistory.length} Recorded</Badge>
        </div>
        <div className="space-y-2">
          {assessmentHistory.map((h) => (
            <div
              key={h.id}
              className="p-3 rounded-[10px] border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs"
            >
              <div>
                <span className="font-semibold text-[var(--text-primary)]">{h.title}</span>
                <span className="text-[var(--text-muted)] ml-2 uppercase font-mono text-[10px]">{h.stream}</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge tone={h.score >= 70 ? 'success' : 'warning'}>{h.score}%</Badge>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">{h.date}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  if (!isProAccess) {
    return (
      <ProFeatureTeaser
        title="Calibrated Skill Diagnostics & Verification"
        badge="Student / Pro · Assessment Engine"
        description={`See how your AI-inferred skills upgrade into verified capabilities through timed ${streamMeta.shortName} diagnostics.`}
        highlights={[
          '6-minute targeted diagnostics calibrated to Senior benchmarks',
          'Replaces AI-inferred estimates with measured verification scores',
          'Awards +50 XP and updates your Growth Graph immediately',
        ]}
      >
        {homeGrid}
      </ProFeatureTeaser>
    );
  }

  return homeGrid;
};
