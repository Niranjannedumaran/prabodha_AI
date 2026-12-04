import React, { useEffect, useState } from 'react';
import { CheckCircle2, Code2, Clock, RotateCcw, ArrowRight, Flame, Sparkles, Trophy, MessageSquare } from 'lucide-react';
import { PracticeExercise } from '../../data/prabodhaData';
import { getStreamPracticeExercises } from '../../data/streamsData';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Card, Badge, ProgressBar } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { Textarea } from '../../components/ui/FormControls';
import { StreamModulePanel } from '../components/StreamModulePanel';

export const PracticeScreen: React.FC = () => {
  const {
    navigateTo,
    completedPracticeIds,
    completePracticeExercise,
    streakDays,
    xp,
    level,
    createConversation,
    sendMentorMessage,
    isProAccess,
    freePromptsRemaining,
    openCheckout,
    showToast,
    academicStream,
  } = useWorkspace();

  const exercises = getStreamPracticeExercises(academicStream);

  const askMentorOnExercise = (promptText: string) => {
    if (!isProAccess && freePromptsRemaining <= 0) {
      showToast('Free AI prompt limit reached. Upgrade to Student / Pro for unlimited Mentor access.');
      openCheckout('student');
      return;
    }
    const convId = createConversation(`Practice: ${selectedEx.title}`, selectedEx.skillName);
    sendMentorMessage(convId, promptText, 'Practice');
    navigateTo('mentor', convId);
  };
  const [selectedEx, setSelectedEx] = useState<PracticeExercise>(exercises[0]);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [textResponse, setTextResponse] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSelectedEx(exercises[0]);
    setSelectedOpt(null);
    setTextResponse(exercises[0]?.starterCode ?? '');
    setSubmitted(false);
  }, [academicStream]); // eslint-disable-line react-hooks/exhaustive-deps

  const selectExercise = (ex: PracticeExercise) => {
    setSelectedEx(ex);
    setSelectedOpt(null);
    setTextResponse(ex.starterCode ?? '');
    setSubmitted(false);
  };

  const canSubmit =
    selectedEx.type === 'multiple-choice' ? selectedOpt !== null : textResponse.trim().length > 8;

  const isCorrectMC =
    selectedEx.type === 'multiple-choice' && selectedOpt === selectedEx.correctIndex;

  const handleSubmit = () => {
    if (!canSubmit) return;
    setSubmitted(true);
    const earnsBonus = selectedEx.type !== 'multiple-choice' || isCorrectMC;
    completePracticeExercise(selectedEx.id, earnsBonus);
  };

  const solvedCount = exercises.filter((e) => completedPracticeIds.includes(e.id)).length;
  const totalCount = exercises.length;
  const pct = Math.round((solvedCount / Math.max(1, totalCount)) * 100);

  return (
    <div className="space-y-6">
      <StreamModulePanel view="drills" />

      {/* Gamified Practice Momentum Strip */}
      <Card variant="dark" padding="md" className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#8B2CF5]/30 border border-[#C98AFF]/30 flex items-center justify-center text-[#D7FF00] shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-sm text-[#FAF8FF]">
                Practice Arena · Lv {level}
              </span>
              <Badge tone="lime">{xp} XP</Badge>
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#C98AFF]">
                <Flame className="w-3.5 h-3.5 text-[#D7FF00]" /> {streakDays}d streak
              </span>
            </div>
            <p className="text-xs text-[#E8D5FF]/75 mt-0.5">
              Earn <strong className="text-[#D7FF00]">+35 XP</strong> per challenge and <strong className="text-[#D7FF00]">+15 XP</strong> accuracy bonus on correct architectural choices.
            </p>
          </div>
        </div>
        <div className="w-full md:w-56 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#E8D5FF]">
            <span>Challenges Solved</span>
            <span className="text-[#D7FF00] font-semibold">
              {solvedCount}/{totalCount}
            </span>
          </div>
          <ProgressBar value={pct} tone="lime" size="sm" />
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Recommended & Skill Practice List */}
      <div className="lg:col-span-4 space-y-3">
        <div className="type-label text-[var(--text-muted)]">Recommended Exercises</div>
        {exercises.map((ex) => {
          const active = selectedEx.id === ex.id;
          const solved = completedPracticeIds.includes(ex.id);
          return (
            <Card
              key={ex.id}
              interactive
              onClick={() => selectExercise(ex)}
              className={active ? 'border-[#8B2CF5] ring-1 ring-[#8B2CF5]' : ''}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <Badge tone="violet">{ex.type}</Badge>
                  {solved ? (
                    <Badge tone="success">Solved ✓</Badge>
                  ) : (
                    <Badge tone="lime">+35 XP</Badge>
                  )}
                </div>
                <span className="type-data text-[11px] text-[var(--text-muted)] flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {ex.estimatedMinutes}m
                </span>
              </div>
              <h3 className="type-card-title text-[var(--text-primary)] mt-2">{ex.title}</h3>
              <div className="text-xs text-[var(--text-muted)] mt-1">
                {ex.skillName} · {ex.difficulty}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Right: Question & Result Workspace */}
      <Card padding="lg" className="lg:col-span-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
          <div>
            <div className="flex items-center gap-2">
              <Badge tone="neutral">{selectedEx.skillName}</Badge>
              <Badge tone="violet">{selectedEx.difficulty}</Badge>
            </div>
            <h2 className="type-section-title text-[var(--text-primary)] mt-2">{selectedEx.title}</h2>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              leftIcon={<MessageSquare className="w-3.5 h-3.5" />}
              onClick={() =>
                askMentorOnExercise(
                  `Give me a guided hint (without spoiling the answer) for "${selectedEx.title}": ${selectedEx.prompt}`
                )
              }
            >
              Ask AI Hint
            </Button>
            <Button variant="ghost" size="sm" leftIcon={<RotateCcw className="w-3.5 h-3.5" />} onClick={() => selectExercise(selectedEx)}>
              Reset
            </Button>
          </div>
        </div>

        <p className="text-[15px] text-[var(--text-primary)] leading-relaxed">{selectedEx.prompt}</p>

        {selectedEx.type === 'multiple-choice' && selectedEx.options && (
          <div className="space-y-2.5">
            {selectedEx.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                disabled={submitted}
                onClick={() => setSelectedOpt(idx)}
                className={`w-full text-left p-4 rounded-[12px] border text-sm transition-all ${
                  selectedOpt === idx
                    ? 'border-[#8B2CF5] bg-[#E8D5FF]/40 dark:bg-[#8B2CF5]/20 font-medium'
                    : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        {selectedEx.type === 'coding' && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-[#8B2CF5]">
              <Code2 className="w-4 h-4" /> Code Sandbox (Mockup)
            </div>
            <textarea
              value={textResponse}
              onChange={(e) => setTextResponse(e.target.value)}
              disabled={submitted}
              rows={7}
              className="w-full rounded-[12px] bg-[#090511] text-[#FAF8FF] font-mono text-xs p-4 border border-[#8B2CF5]/30 focus:outline-none focus:ring-2 focus:ring-[#8B2CF5]"
            />
          </div>
        )}

        {(selectedEx.type === 'scenario' || selectedEx.type === 'reflection' || selectedEx.type === 'short-answer') && (
          <Textarea
            label="Your Response"
            value={textResponse}
            onChange={(e) => setTextResponse(e.target.value)}
            disabled={submitted}
            placeholder="Write your architectural reasoning or reflection..."
            rows={5}
          />
        )}

        {!submitted ? (
          <div className="flex items-center justify-between pt-2">
            <div className="text-xs text-[var(--text-muted)]">
              Hints: {selectedEx.rubricHints.join(' · ')}
            </div>
            <Button disabled={!canSubmit} onClick={handleSubmit}>
              Submit & Claim XP
            </Button>
          </div>
        ) : (
          /* Result Screen */
          <div className="p-5 rounded-[14px] bg-[var(--bg-subtle)] border border-[#8B2CF5]/30 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2
                  className={`w-5 h-5 ${
                    selectedEx.type === 'multiple-choice'
                      ? isCorrectMC
                        ? 'text-[var(--status-success)]'
                        : 'text-[var(--status-warning)]'
                      : 'text-[var(--status-success)]'
                  }`}
                />
                <span className="font-display font-bold text-sm text-[var(--text-primary)]">
                  {selectedEx.type === 'multiple-choice'
                    ? isCorrectMC
                      ? 'Strong Architectural Choice (+50 XP)'
                      : 'Review Recommended Pattern (+35 XP)'
                    : 'Practice Response Recorded (+50 XP)'}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Badge tone="violet" className="inline-flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> XP Awarded
                </Badge>
                <Badge tone="lime">Evaluated</Badge>
              </div>
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{selectedEx.explanation}</p>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--border-subtle)]">
              <span className="text-xs text-[var(--text-muted)]">Skill evaluated: {selectedEx.skillName}</span>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  leftIcon={<MessageSquare className="w-3.5 h-3.5" />}
                  onClick={() =>
                    askMentorOnExercise(
                      `Discuss the solution and edge cases for "${selectedEx.title}" (${selectedEx.skillName}).`
                    )
                  }
                >
                  Discuss with AI Mentor
                </Button>
                <Button size="sm" variant="secondary" rightIcon={<ArrowRight className="w-3.5 h-3.5" />} onClick={() => navigateTo('assessment')}>
                  Take Full Diagnostic
                </Button>
              </div>
            </div>
          </div>
        )}
      </Card>
      </div>
    </div>
  );
};
