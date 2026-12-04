import React, { useState, useEffect } from 'react';
import { AlertTriangle, ArrowRight, MessageSquare, ShieldCheck } from 'lucide-react';
import { SkillCategory, SkillItem } from '../../data/prabodhaData';
import { STREAM_SKILLS } from '../../data/streamsData';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Card, Badge, ProgressBar } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { SkillGapVisualizationSVG } from '../../components/svg/PrabodhaMotionSVGs';
import { StreamModulePanel } from '../components/StreamModulePanel';

const CATEGORIES: ('All' | SkillCategory)[] = [
  'All',
  'Technical',
  'Professional',
  'Communication',
  'Problem solving',
  'Domain-specific',
  'Creative',
];

export const SkillsScreen: React.FC = () => {
  const { selectedContextId, navigateTo, askMentorAbout, academicStream } = useWorkspace();
  const streamSkills = STREAM_SKILLS[academicStream] ?? STREAM_SKILLS.cs;
  const [category, setCategory] = useState<'All' | SkillCategory>('All');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(streamSkills[0]);

  useEffect(() => {
    setSelectedSkill(streamSkills[0]);
  }, [academicStream, streamSkills]);

  useEffect(() => {
    if (selectedContextId) {
      const match = streamSkills.find((s) => s.id === selectedContextId);
      if (match) setSelectedSkill(match);
    }
  }, [selectedContextId, streamSkills]);

  const filtered = streamSkills.filter((s) => category === 'All' || s.category === category);

  const stateTone = (state: SkillItem['state']) => {
    if (state === 'Independently verified' || state === 'Evidence supported') return 'success';
    if (state === 'Assessment supported') return 'violet';
    if (state === 'AI inferred') return 'warning';
    return 'neutral';
  };

  return (
    <div className="space-y-6">
      <StreamModulePanel view="subjects" />

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
              category === cat
                ? 'bg-[#8B2CF5] text-white border-[#8B2CF5]'
                : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Skill List */}
        <div className="lg:col-span-5 space-y-3">
          {filtered.length === 0 ? (
            <Card className="text-center py-10 text-sm text-[var(--text-muted)]">
              No skills mapped in {category} yet.
            </Card>
          ) : (
            filtered.map((skill) => {
              const gap = skill.targetLevel - skill.currentLevel;
              const active = selectedSkill.id === skill.id;
              return (
                <Card
                  key={skill.id}
                  interactive
                  onClick={() => setSelectedSkill(skill)}
                  className={active ? 'border-[#8B2CF5] ring-1 ring-[#8B2CF5]' : ''}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-medium text-[var(--text-muted)]">{skill.category}</span>
                      <h3 className="type-card-title text-[var(--text-primary)]">{skill.name}</h3>
                    </div>
                    <Badge tone={stateTone(skill.state)}>{skill.state}</Badge>
                  </div>
                  <div className="mt-3">
                    <ProgressBar value={skill.currentLevel} showLabel size="sm" />
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs text-[var(--text-muted)]">
                    <span>Target: {skill.targetLevel}%</span>
                    <span className={gap > 20 ? 'text-[var(--status-warning)] font-medium' : ''}>
                      Gap: {gap > 0 ? `+${gap}%` : 'Met'}
                    </span>
                  </div>
                </Card>
              );
            })
          )}
        </div>

        {/* Skill Detail & Gap View */}
        <Card padding="lg" className="lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
            <div>
              <div className="flex items-center gap-2">
                <Badge tone="neutral">{selectedSkill.category}</Badge>
                <Badge tone={stateTone(selectedSkill.state)}>{selectedSkill.state}</Badge>
              </div>
              <h2 className="type-page-title text-[var(--text-primary)] mt-2">{selectedSkill.name}</h2>
              <p className="text-sm text-[var(--text-secondary)] mt-1">{selectedSkill.description}</p>
            </div>
            <div className="text-right">
              <div className="type-label text-[var(--text-muted)]">Confidence</div>
              <div className="type-data text-xl font-bold text-[#8B2CF5]">{selectedSkill.confidence}%</div>
            </div>
          </div>

          {selectedSkill.state === 'User declared' && (
            <div className="flex items-start gap-2.5 p-3 rounded-[10px] bg-[var(--status-warning-bg)] text-[var(--status-warning)] text-xs">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                Self-declared skills are not treated as verified. Complete an assessment or submit project evidence to upgrade this status.
              </span>
            </div>
          )}

          {/* Visual Skill Gap Comparison */}
          <div className="p-4 rounded-[12px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
            <SkillGapVisualizationSVG
              current={selectedSkill.currentLevel}
              target={selectedSkill.targetLevel}
              label="Current Capability vs. Target Requirement"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <h3 className="type-label text-[var(--text-muted)] mb-2">Missing Subskills</h3>
              <ul className="space-y-1.5 text-sm text-[var(--text-secondary)] list-disc pl-4">
                {selectedSkill.missingSubskills.map((sub) => (
                  <li key={sub}>{sub}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="type-label text-[var(--text-muted)] mb-2">Dependencies & Why It Matters</h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-2">{selectedSkill.whyItMatters}</p>
              <div className="flex flex-wrap gap-1.5">
                {selectedSkill.dependencies.map((d) => (
                  <Badge key={d} tone="neutral">{d}</Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Assessment History */}
          {selectedSkill.assessmentHistory.length > 0 && (
            <div className="pt-4 border-t border-[var(--border-subtle)]">
              <h3 className="type-label text-[var(--text-muted)] mb-2">Assessment History</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {selectedSkill.assessmentHistory.map((h, i) => (
                  <div key={i} className="p-3 rounded-[10px] border border-[var(--border-subtle)]">
                    <div className="type-data text-xs text-[var(--text-muted)]">{h.date}</div>
                    <div className="text-sm font-semibold text-[var(--text-primary)] mt-0.5">{h.label}</div>
                    <div className="type-data text-sm font-bold text-[#8B2CF5] mt-1">{h.score}%</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recommended Next Action */}
          <div className="p-4 rounded-[12px] bg-[#E8D5FF]/40 dark:bg-[#8B2CF5]/15 border border-[#8B2CF5]/25 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#8B2CF5] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-[var(--text-primary)]">Recommended Next Action</div>
                <div className="text-xs text-[var(--text-secondary)] mt-0.5">{selectedSkill.recommendedAction}</div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="outline"
                leftIcon={<MessageSquare className="w-3.5 h-3.5" />}
                onClick={() =>
                  askMentorAbout({
                    title: `Skill: ${selectedSkill.name}`,
                    relatedSkill: selectedSkill.name,
                    question: `How do I raise "${selectedSkill.name}" from ${selectedSkill.currentLevel}% to ${selectedSkill.targetLevel}% and close: ${selectedSkill.missingSubskills.join(', ')}?`,
                    mode: 'Learn',
                  })
                }
              >
                Ask AI
              </Button>
              <Button size="sm" variant="secondary" onClick={() => navigateTo('practice')}>
                Practice
              </Button>
              <Button size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />} onClick={() => navigateTo('learn')}>
                Start Learning
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
