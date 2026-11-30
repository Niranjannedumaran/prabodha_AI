import React, { useEffect, useRef, useState } from 'react';
import { AppScreen } from '../../context/WorkspaceContext';
import { SectionGuides } from './SectionGuides';

const STEPS = [
  {
    num: '01',
    title: 'Map your current state',
    desc: 'Log your existing skills, projects, and learning history in seconds. Prabodha separates self-declared confidence from assessment-supported proof.',
    screen: 'growth' as AppScreen,
    tag: 'Growth Graph · Baseline',
    previewTitle: '8-Category Capability Graph',
    previewItems: ['Identity & Goals', '6 Tracked Skills', '4 Evidence Artifacts'],
  },
  {
    num: '02',
    title: 'Connect your target direction',
    desc: 'Compare career roles side-by-side and lock in a target. Your roadmap automatically sequences the highest-leverage gaps first.',
    screen: 'career' as AppScreen,
    tag: 'Roadmap · Sequenced',
    previewTitle: 'Target: Senior Frontend Systems',
    previewItems: ['Phase 01: Core Architecture', 'Phase 02: Web Performance', 'Phase 03: System Proof'],
  },
  {
    num: '03',
    title: 'Execute & build real proof',
    desc: 'Complete focused 15-minute lessons, run diagnostics, and ship Project Studio deliverables that feed directly into your Evidence Portfolio.',
    screen: 'portfolio' as AppScreen,
    tag: 'Evidence · Verified',
    previewTitle: 'Private-by-Default Portfolio',
    previewItems: ['Interactive Diagnostics', 'Project Milestones', 'Shareable Proof'],
  },
];

export const HowStepsSticky: React.FC<{ onLaunchWorkspace: (screen?: AppScreen) => void }> = ({
  onLaunchWorkspace,
}) => {
  const scrollWrapRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [stepProgress, setStepProgress] = useState(0.35);

  useEffect(() => {
    const onScroll = () => {
      if (!scrollWrapRef.current || window.innerWidth < 1024) return;
      const rect = scrollWrapRef.current.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;
      const progress = Math.max(0, Math.min(1, -rect.top / totalScrollable));
      setStepProgress(progress);
      if (progress < 0.34) setActiveStep(0);
      else if (progress < 0.68) setActiveStep(1);
      else setActiveStep(2);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const current = STEPS[activeStep];

  return (
    <section
      id="how-it-works"
      className="section-guided section-guided--light relative bg-[var(--bg-base)] text-[var(--text-primary)]"
    >
      <SectionGuides />

      {/* Centered Intro (matches iAurora .how-steps__intro) */}
      <div className="max-w-[1100px] mx-auto px-6 pt-12 pb-6 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#8B2CF5] font-semibold">
          How it works
        </span>
        <h2 className="font-display font-medium tracking-[-0.04em] text-[2rem] sm:text-[3rem] lg:text-[3.75rem] leading-[1.08] mt-3 text-[var(--text-primary)]">
          Built to guide quietly. Designed to act daily.
        </h2>
        <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
          It begins with a clear baseline before you study. Once your target is set, Prabodha keeps your daily priorities, practice, and evidence aligned.
        </p>
      </div>

      {/* Sticky 3-Step Container (matches iAurora .how-steps__scroll + .how-steps__sticky) */}
      <div ref={scrollWrapRef} className="relative lg:h-[185vh]">
        <div className="lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] lg:flex lg:items-center">
          <div className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Visual Stage */}
          <div className="lg:col-span-6 min-w-0">
            <div className="aspect-square max-h-[500px] w-full rounded-[22px] bg-[#F6F2FF] dark:bg-[#140D20] border border-[rgba(91,25,201,0.14)] dark:border-[#C98AFF]/15 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#8B2CF5] dark:text-[#D7FF00] font-semibold">
                  {current.tag}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">STEP {current.num}</span>
              </div>

              <div className="my-auto py-6 flex flex-col items-center text-center space-y-5">
                <img
                  src={
                    activeStep === 0
                      ? '/assets/mascots/robot-idea.png'
                      : activeStep === 1
                      ? '/assets/mascots/robot-compass.png'
                      : '/assets/mascots/robot-cheer.png'
                  }
                  alt={current.title}
                  className="w-40 sm:w-48 h-40 sm:h-48 object-contain drop-shadow-[0_18px_32px_rgba(139,44,245,0.22)] transition-all duration-300"
                />
                <div className="w-full max-w-sm rounded-[14px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4 text-left shadow-card">
                  <div className="font-display font-bold text-sm text-[var(--text-primary)]">
                    {current.previewTitle}
                  </div>
                  <div className="mt-2.5 space-y-1.5">
                    {current.previewItems.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#8B2CF5]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onLaunchWorkspace(current.screen)}
                className="text-xs font-semibold text-[#8B2CF5] dark:text-[#D7FF00] hover:underline text-left w-fit"
              >
                Try Step {current.num} in Workspace →
              </button>
            </div>
          </div>

          {/* Right 3-Step Track List (matches iAurora .how-steps__list + .how-steps__track/.fill) */}
          <div className="lg:col-span-6 min-w-0 space-y-8 sm:space-y-10">
            {STEPS.map((step, idx) => {
              const isActive = idx === activeStep;
              const fillScale =
                idx < activeStep ? 1 : idx === activeStep ? Math.max(0.25, (stepProgress * 3) % 1 || 0.65) : 0;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`relative pl-8 text-left block w-full transition-opacity ${
                    isActive ? 'opacity-100' : 'opacity-55 hover:opacity-85'
                  }`}
                >
                  {/* Vertical Track + Violet Fill */}
                  <span aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#E8E8E8] dark:bg-white/10" />
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 w-[2px] bg-[#8B2CF5] transition-all duration-300"
                    style={{ height: `${Math.round(fillScale * 100)}%` }}
                  />

                  <h3 className="font-display font-medium tracking-[-0.03em] text-xl sm:text-2xl lg:text-[28px] text-[var(--text-primary)] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {step.desc}
                  </p>
                </button>
              );
            })}
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};
