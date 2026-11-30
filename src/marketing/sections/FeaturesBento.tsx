import React from 'react';
import { Network, Sparkles, Layers, Dumbbell, Award, ArrowUpRight } from 'lucide-react';
import { AppScreen } from '../../context/WorkspaceContext';
import { SectionGuides } from './SectionGuides';

const FEATURE_CARDS = [
  {
    id: 'growth',
    title: 'Personal Growth Graph',
    desc: 'See how your skills, projects, assessments, and target role connect in one interactive network.',
    icon: Network,
    screen: 'growth' as AppScreen,
    span: 'lg:col-span-3',
    tag: '8 Categories',
  },
  {
    id: 'mentor',
    title: 'Contextual AI Mentor',
    desc: 'Guidance anchored to your live roadmap and skill gaps—switch between Learn, Practice, Evaluate, Plan, and Reflect.',
    icon: Sparkles,
    screen: 'mentor' as AppScreen,
    span: 'lg:col-span-3',
    tag: '5 Mentor Modes',
  },
  {
    id: 'skills',
    title: 'Skill Intelligence',
    desc: 'Honest provenance states from self-declared to verified, with clear subskill gap diagnostics.',
    icon: Layers,
    screen: 'skills' as AppScreen,
    span: 'lg:col-span-2',
    tag: 'Provenance-Aware',
  },
  {
    id: 'practice',
    title: 'Practice & Diagnostics',
    desc: 'Coding drills, architectural scenarios, and timed assessments that update your skill graph.',
    icon: Dumbbell,
    screen: 'practice' as AppScreen,
    span: 'lg:col-span-2',
    tag: 'Active Recall',
  },
  {
    id: 'portfolio',
    title: 'Evidence Portfolio',
    desc: 'Turn Project Studio milestones into reviewable, private-by-default proof of capability.',
    icon: Award,
    screen: 'portfolio' as AppScreen,
    span: 'lg:col-span-2',
    tag: 'Private by Default',
  },
];

export const FeaturesBento: React.FC<{ onLaunchWorkspace: (screen?: AppScreen) => void }> = ({
  onLaunchWorkspace,
}) => {
  return (
    <section
      id="features"
      className="section-guided section-guided--light relative bg-[var(--bg-base)] text-[var(--text-primary)]"
    >
      <SectionGuides />

      <div className="mx-[var(--section-guide-inset)] bg-[#F5F0FF] dark:bg-[#140D20] px-5 sm:px-10 lg:px-14 py-14 sm:py-20">
        {/* Centered Header (matches iAurora #features header) */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#8B2CF5] font-semibold">
            Features
          </span>
          <h2 className="font-display font-medium tracking-[-0.04em] text-[2rem] sm:text-[3rem] lg:text-[3.5rem] leading-[1.08] mt-3 text-[var(--text-primary)]">
            Intelligently designed for more than courses.
          </h2>
        </div>

        {/* 5-Card Bento Grid */}
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {FEATURE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onLaunchWorkspace(card.screen)}
                className={`${card.span} group text-left rounded-[18px] bg-white dark:bg-[#1B122B] border border-[rgba(91,25,201,0.12)] dark:border-[#C98AFF]/15 p-6 sm:p-7 flex flex-col justify-between min-h-[220px] hover:-translate-y-1 hover:border-[#8B2CF5]/50 hover:shadow-elevated transition-all`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="w-10 h-10 rounded-[10px] bg-[#F3EEFF] dark:bg-[#8B2CF5]/20 text-[#8B2CF5] dark:text-[#C98AFF] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F6F2FF] dark:bg-white/5 text-[#5B19C9] dark:text-[#D7FF00]">
                    {card.tag}
                  </span>
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-semibold text-lg sm:text-xl text-[var(--text-primary)]">
                      {card.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[#8B2CF5] transition-colors shrink-0" />
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
