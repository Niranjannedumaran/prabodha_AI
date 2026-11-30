import React, { useState } from 'react';
import { CheckCircle2, Code2, Clock, RotateCcw, ArrowRight } from 'lucide-react';
import { PRACTICE_EXERCISES, PracticeExercise } from '../../data/prabodhaData';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Card, Badge } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { Textarea } from '../../components/ui/FormControls';

export const PracticeScreen: React.FC = () => {
  const { navigateTo } = useWorkspace();
  const [selectedEx, setSelectedEx] = useState<PracticeExercise>(PRACTICE_EXERCISES[0]);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [textResponse, setTextResponse] = useState('');
  const [submitted, setSubmitted] = useState(false);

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

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Recommended & Skill Practice List */}
      <div className="lg:col-span-4 space-y-3">
        <div className="type-label text-[var(--text-muted)]">Recommended Exercises</div>
        {PRACTICE_EXERCISES.map((ex) => {
          const active = selectedEx.id === ex.id;
          return (
            <Card
              key={ex.id}
              interactive
              onClick={() => selectExercise(ex)}
              className={active ? 'border-[#8B2CF5] ring-1 ring-[#8B2CF5]' : ''}
            >
              <div className="flex items-center justify-between gap-2">
                <Badge tone="violet">{ex.type}</Badge>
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
          <Button variant="ghost" size="sm" leftIcon={<RotateCcw className="w-3.5 h-3.5" />} onClick={() => selectExercise(selectedEx)}>
            Reset
          </Button>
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
              <Code2 className="w-4 h-4" /> TypeScript Sandbox (Mockup)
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
            <Button disabled={!canSubmit} onClick={() => setSubmitted(true)}>
              Submit Response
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
                      ? 'Strong Architectural Choice'
                      : 'Review Recommended Pattern'
                    : 'Practice Response Recorded'}
                </span>
              </div>
              <Badge tone="lime">Evaluated</Badge>
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{selectedEx.explanation}</p>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--border-subtle)]">
              <span className="text-xs text-[var(--text-muted)]">Skill evaluated: {selectedEx.skillName}</span>
              <Button size="sm" variant="secondary" rightIcon={<ArrowRight className="w-3.5 h-3.5" />} onClick={() => navigateTo('assessment')}>
                Take Full Diagnostic
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};
