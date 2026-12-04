import React, { useEffect, useState } from 'react';
import { CheckCircle2, Sparkles, ArrowRight, Mic, MessageSquare } from 'lucide-react';
import { useWorkspace } from '../../../context/WorkspaceContext';
import { InterviewQuestion } from '../../../data/careerStudioData';
import { STREAM_INTERVIEWS } from '../../../data/streamsData';
import { Card, Badge } from '../../../components/ui/DisplayPrimitives';
import { Button } from '../../../components/ui/Button';
import { Textarea } from '../../../components/ui/FormControls';

export const InterviewPrepPanel: React.FC = () => {
  const { navigateTo, logFocusMinutes, showToast, askMentorAbout, interviewHistory, recordInterviewAttempt, academicStream } = useWorkspace();
  const questions = STREAM_INTERVIEWS[academicStream];

  const [typeFilter, setTypeFilter] = useState<'All' | InterviewQuestion['type'] | 'HR' | 'Company Prep'>('All');
  const [activeQ, setActiveQ] = useState<InterviewQuestion>(questions[0]);
  const [answerDraft, setAnswerDraft] = useState('');
  const [feedbackShown, setFeedbackShown] = useState(false);

  useEffect(() => {
    setActiveQ(questions[0]);
    setAnswerDraft('');
    setFeedbackShown(false);
  }, [academicStream]); // eslint-disable-line react-hooks/exhaustive-deps

  const filtered = questions.filter((q) => {
    if (typeFilter === 'All') return true;
    if (typeFilter === 'HR') return q.type === 'Communication';
    if (typeFilter === 'Company Prep') return q.type === 'Role-Specific';
    return q.type === typeFilter;
  });

  const handleEvaluate = () => {
    if (!answerDraft.trim()) {
      showToast('Write a brief response outline first to receive rubric feedback.');
      return;
    }
    setFeedbackShown(true);
    logFocusMinutes(10);
    recordInterviewAttempt(
      activeQ.question,
      typeFilter === 'All' ? activeQ.type : typeFilter,
      answerDraft.trim().length > 60 ? 86 : 74
    );
    showToast('AI evaluation complete · +10m logged');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(['All', 'Role-Specific', 'Coding', 'Communication', 'HR', 'Company Prep'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                typeFilter === t
                  ? 'bg-[#8B2CF5] text-white border-[#8B2CF5]'
                  : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <Button
          size="sm"
          variant="secondary"
          rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
          onClick={() => navigateTo('practice')}
        >
          Open Coding Practice Lab
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Question List */}
        <div className="lg:col-span-5 space-y-3">
          {filtered.map((q) => {
            const active = activeQ.id === q.id;
            return (
              <Card
                key={q.id}
                interactive
                onClick={() => {
                  setActiveQ(q);
                  setAnswerDraft('');
                  setFeedbackShown(false);
                }}
                className={active ? 'border-[#8B2CF5] ring-1 ring-[#8B2CF5]' : ''}
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="violet">{q.type}</Badge>
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">{q.difficulty}</span>
                </div>
                <p className="text-sm font-semibold text-[var(--text-primary)] mt-2 leading-snug">
                  {q.question}
                </p>
                <div className="text-[11px] text-[var(--text-muted)] mt-2">
                  Linked Skill: {q.relatedSkill}
                </div>
              </Card>
            );
          })}
        </div>

        {/* AI Mock Interview Simulator */}
        <Card padding="lg" className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--border-subtle)]">
            <div>
              <div className="flex items-center gap-2">
                <Badge tone="lime">AI Mock Interview</Badge>
                <Badge tone="neutral">{activeQ.roleTrack}</Badge>
              </div>
              <h3 className="type-section-title text-[var(--text-primary)] mt-2">{activeQ.question}</h3>
            </div>
          </div>

          <Textarea
            label="Your Structured Response"
            value={answerDraft}
            onChange={(e) => setAnswerDraft(e.target.value)}
            placeholder="Outline your technical approach, trade-offs, and verification steps..."
            rows={5}
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button
              size="sm"
              variant="outline"
              leftIcon={<Mic className="w-3.5 h-3.5" />}
              onClick={() =>
                setAnswerDraft(
                  'Start by separating shared dialog open/focus state into a compound Root context, use a portal for stacking, and trap Tab cycling back to the trigger on Escape.'
                )
              }
            >
              Insert Sample Voice Draft
            </Button>

            <Button
              size="sm"
              variant="primary"
              leftIcon={<Sparkles className="w-3.5 h-3.5" />}
              onClick={handleEvaluate}
            >
              Evaluate with AI Rubric (+10m)
            </Button>
          </div>

          {feedbackShown && (
            <div className="p-4 rounded-[14px] bg-[#E8D5FF]/30 dark:bg-[#8B2CF5]/15 border border-[#8B2CF5]/25 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#8B2CF5] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> AI Rubric Feedback & Improvement Plan
                </span>
                <Badge tone="success">Strong Structure</Badge>
              </div>

              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Evaluation Checklist
                </div>
                {activeQ.rubric.map((r) => (
                  <div key={r} className="flex items-start gap-2 text-xs text-[var(--text-primary)]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--status-success)] shrink-0 mt-0.5" />
                    <span>{r}</span>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-[10px] bg-[var(--bg-elevated)] text-xs text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)]">Model Outline: </strong>
                {activeQ.sampleOutline}
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <Button size="sm" variant="secondary" onClick={() => navigateTo('learn')}>
                  Review in Knowledge Hub
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  leftIcon={<MessageSquare className="w-3.5 h-3.5" />}
                  onClick={() =>
                    askMentorAbout({
                      title: `Interview: ${activeQ.type}`,
                      relatedSkill: activeQ.relatedSkill,
                      question: `Mock interview drill (${activeQ.roleTrack}): "${activeQ.question}". Critique my structure and run follow-up questions.`,
                      mode: 'Evaluate',
                    })
                  }
                >
                  Drill with AI Mentor
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>

      {interviewHistory.length > 0 && (
        <Card className="space-y-3">
          <div className="type-card-title text-[var(--text-primary)]">Recent Mock Interview History</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {interviewHistory.slice(0, 4).map((item) => (
              <div key={item.id} className="p-3 rounded-[10px] bg-[var(--bg-subtle)] flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[var(--text-primary)] truncate">{item.question}</div>
                  <div className="text-[11px] text-[var(--text-muted)]">{item.type} · {item.date}</div>
                </div>
                <Badge tone="success">{item.score}%</Badge>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};
