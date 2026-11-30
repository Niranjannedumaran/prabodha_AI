import React, { useState } from 'react';
import { ArrowRight, Layers, Compass, Map, Award } from 'lucide-react';
import { AppScreen } from '../../context/WorkspaceContext';
import { SectionGuides } from './SectionGuides';
import { SkillGapVisualizationSVG, OutcomeIntelligenceLoopSVG } from '../../components/svg/PrabodhaMotionSVGs';

const STORIES = [
  {
    id: 'clarity',
    title: 'Know where you stand',
    desc: 'Separate self-declared confidence from assessment-supported and evidence-backed capability before you commit hours to the wrong topic.',
    icon: Layers,
    screen: 'skills' as AppScreen,
    cta: 'Open Skill Intelligence',
    badge: '01 · Baseline Clarity',
  },
  {
    id: 'direction',
    title: 'Compare real paths',
    desc: 'Inspect responsibilities, skill benchmarks, and transferable strengths across roles before locking in your next target.',
    icon: Compass,
    screen: 'career' as AppScreen,
    cta: 'Explore Career Paths',
    badge: '02 · Career Direction',
  },
  {
    id: 'action',
    title: 'Turn gaps into action',
    desc: 'Every missing subskill links directly to focused lessons, applied practice drills, and sequenced Project Studio milestones.',
    icon: Map,
    screen: 'roadmap' as AppScreen,
    cta: 'View Growth Roadmap',
    badge: '03 · Sequenced Execution',
  },
  {
    id: 'proof',
    title: 'Prove with evidence',
    desc: 'Ship reviewable deliverables and curate a private-by-default Evidence Portfolio that demonstrates real capability.',
    icon: Award,
    screen: 'portfolio' as AppScreen,
    cta: 'Inspect Portfolio',
    badge: '04 · Demonstrable Proof',
  },
];

export const PreparationSection: React.FC<{ onLaunchWorkspace: (screen?: AppScreen) => void }> = ({
  onLaunchWorkspace,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STORIES[activeIdx];

  return (
    <section
      id="preparation"
      className="section-guided section-guided--light relative bg-[var(--bg-base)] text-[var(--text-primary)] px-[var(--section-guide-inset)] py-12 sm:py-16"
    >
      <SectionGuides />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
        {/* Centered Header (matches iAurora "Preparation changes everything.") */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="font-display font-medium tracking-[-0.04em] text-[2rem] sm:text-[3rem] lg:text-[3.75rem] leading-[1.08] text-[var(--text-primary)]">
            Clarity changes everything.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] max-w-xl mx-auto leading-relaxed">
            The moments before you start learning are your best chance to align effort with the capabilities that actually matter.
          </p>
        </div>

        {/* 4-Story Interactive Stage (matches iAurora 4 animated cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[24px] bg-[#F6F2FF] dark:bg-[#140D20] border border-[rgba(91,25,201,0.12)] dark:border-[#C98AFF]/15 p-5 sm:p-8 lg:p-10">
          {/* Left: Interactive Visual Frame */}
          <div className="lg:col-span-6 min-w-0 rounded-[18px] bg-[#090511] text-[#FAF8FF] p-6 sm:p-8 min-h-[320px] sm:min-h-[380px] flex flex-col justify-between border border-[#C98AFF]/20 shadow-elevated">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#D7FF00]">
                {current.badge}
              </span>
              <span className="text-xs text-[#C8BEDE]">{activeIdx + 1} / {STORIES.length}</span>
            </div>

            <div className="my-6">
              {activeIdx === 0 && (
                <div className="space-y-4">
                  <SkillGapVisualizationSVG current={72} target={90} label="React Architecture" />
                  <SkillGapVisualizationSVG current={54} target={80} label="System Design" />
                  <SkillGapVisualizationSVG current={81} target={90} label="TypeScript Systems" />
                </div>
              )}
              {activeIdx === 1 && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-[12px] bg-white/5 border border-white/10 p-4">
                    <div className="font-mono text-[10px] text-[#C98AFF]">CURRENT</div>
                    <div className="font-display font-bold text-sm mt-1">Frontend Engineer</div>
                    <div className="text-xs text-[#8E82AA] mt-2">72% Match</div>
                  </div>
                  <div className="rounded-[12px] bg-[#8B2CF5]/20 border border-[#D7FF00]/40 p-4">
                    <div className="font-mono text-[10px] text-[#D7FF00]">TARGET ROLE</div>
                    <div className="font-display font-bold text-sm mt-1">Senior Systems Dev</div>
                    <div className="text-xs text-[#E8D5FF] mt-2">3 Gaps Mapped</div>
                  </div>
                </div>
              )}
              {activeIdx === 2 && <OutcomeIntelligenceLoopSVG className="max-h-[240px]" />}
              {activeIdx === 3 && (
                <div className="flex items-center gap-4">
                  <img
                    src="/assets/mascots/student-stand-thumb.png"
                    alt="Prabodha learner with verified evidence"
                    className="w-28 h-28 object-contain shrink-0"
                  />
                  <div className="space-y-2 flex-1">
                    <div className="rounded-[10px] bg-white/10 px-3 py-2 text-xs flex justify-between">
                      <span>Design System Tokens</span>
                      <span className="text-[#D7FF00] font-mono">Verified</span>
                    </div>
                    <div className="rounded-[10px] bg-white/10 px-3 py-2 text-xs flex justify-between">
                      <span>Perf Audit Case Study</span>
                      <span className="text-[#C98AFF] font-mono">Public</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => onLaunchWorkspace(current.screen)}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#D7FF00] hover:underline w-fit"
            >
              <span>{current.cta}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Right: 4 Selectable Story Rows */}
          <div className="lg:col-span-6 min-w-0 space-y-3">
            {STORIES.map((story, idx) => {
              const Icon = story.icon;
              const isActive = idx === activeIdx;
              return (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full text-left rounded-[14px] p-4 sm:p-5 transition-all border ${
                    isActive
                      ? 'bg-white dark:bg-[#1B122B] border-[#8B2CF5]/45 shadow-card'
                      : 'bg-transparent border-transparent hover:bg-white/60 dark:hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`w-9 h-9 rounded-[10px] flex items-center justify-center shrink-0 ${
                        isActive
                          ? 'bg-[#8B2CF5] text-white'
                          : 'bg-[#E8D5FF]/70 dark:bg-[#8B2CF5]/20 text-[#5B19C9] dark:text-[#C98AFF]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display font-semibold text-base sm:text-lg text-[var(--text-primary)]">
                        {story.title}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
                        {story.desc}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
