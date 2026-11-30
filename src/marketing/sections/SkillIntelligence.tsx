import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ShieldAlert, ShieldCheck, Target } from 'lucide-react';
import { AppScreen } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../../components/ui/Button';
import { Badge, BadgeTone, Card } from '../../components/ui/DisplayPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface ProvenanceItem {
  label: string;
  tone: BadgeTone;
  description: string;
}

const PROVENANCE_STATES: ProvenanceItem[] = [
  { label: 'User Declared', tone: 'neutral', description: 'Self-reported baseline' },
  { label: 'AI Inferred', tone: 'info', description: 'Extracted from project history' },
  { label: 'Assessment Supported', tone: 'violet', description: 'Passed timed diagnostic' },
  { label: 'Evidence Supported', tone: 'warning', description: 'Backed by shipped artifact' },
  { label: 'Verified', tone: 'success', description: 'Multi-signal confirmed' },
];

interface SkillBarData {
  name: string;
  current: number;
  target: number;
  provenance: string;
  tone: BadgeTone;
}

const SKILL_BARS: SkillBarData[] = [
  {
    name: 'React Architecture',
    current: 72,
    target: 90,
    provenance: 'Evidence Supported',
    tone: 'warning',
  },
  {
    name: 'System Design',
    current: 45,
    target: 80,
    provenance: 'AI Inferred',
    tone: 'info',
  },
  {
    name: 'TypeScript',
    current: 85,
    target: 95,
    provenance: 'Verified',
    tone: 'success',
  },
  {
    name: 'Node.js APIs',
    current: 60,
    target: 85,
    provenance: 'Assessment Supported',
    tone: 'violet',
  },
  {
    name: 'Testing',
    current: 38,
    target: 75,
    provenance: 'User Declared',
    tone: 'neutral',
  },
];

export const SkillIntelligence: React.FC<{ onLaunchWorkspace: (screen?: AppScreen) => void }> = ({
  onLaunchWorkspace,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useTheme();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-bar-fill',
        { width: '0%' },
        {
          width: (_index: number, target: HTMLElement) =>
            `${target.getAttribute('data-target-width') ?? '0'}%`,
          duration: 1.05,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.skill-comparison-card',
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative py-20 lg:py-28 bg-[#F5F0FF]/60 dark:bg-[#140D20]/65 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Narrative + Provenance States */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#8B2CF5] dark:text-[#C98AFF] font-semibold">
                09 / Skill Intelligence & Gap Analysis
              </span>
            </div>

            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.1] tracking-tight text-[#090511] dark:text-[#FAF8FF]">
              Measure real capability,{' '}
              <span className="text-[#8B2CF5] dark:text-[#C98AFF]">not guesswork</span>
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-[#4A3E63] dark:text-[#C9BFE0]">
              Every skill in Prabodha carries an explicit provenance state—so you always know what
              is self-reported versus backed by diagnostics and shipped work.
            </p>

            {/* Provenance State Badges */}
            <div className="space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#6E618C] dark:text-[#A598C4]">
                5 Provenance States
              </div>
              <div className="flex flex-wrap gap-2">
                {PROVENANCE_STATES.map((item) => (
                  <Badge key={item.label} tone={item.tone} dot>
                    {item.label}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Trust Callout */}
            <div className="p-4 rounded-xl bg-white/85 dark:bg-[#090511]/70 border border-[#8B2CF5]/20 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-[#8B2CF5] dark:text-[#D7FF00] shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm leading-relaxed text-[#4A3E63] dark:text-[#C9BFE0]">
                <strong className="text-[#090511] dark:text-[#FAF8FF]">
                  Strict provenance integrity:
                </strong>{' '}
                Self-declared skills are never presented as verified. Only assessments and
                inspected evidence elevate a skill to Verified.
              </p>
            </div>

            <div className="pt-1">
              <Button
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="w-4 h-4" />}
                onClick={() => onLaunchWorkspace('skills')}
              >
                Analyze Your Skills
              </Button>
            </div>
          </div>

          {/* Right Column: Visual Skill Comparison Card */}
          <div className="lg:col-span-7">
            <Card
              variant="elevated"
              padding="lg"
              className="skill-comparison-card bg-white dark:bg-[#090511] border-[#8B2CF5]/20 dark:border-[#C98AFF]/20 space-y-6"
            >
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#8B2CF5]/15 dark:border-white/10">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#6E618C] dark:text-[#A598C4]">
                    Benchmark Comparison
                  </div>
                  <div className="font-display font-bold text-lg text-[#090511] dark:text-[#FAF8FF] flex items-center gap-2 mt-0.5">
                    <Target className="w-4 h-4 text-[#8B2CF5] dark:text-[#C98AFF]" />
                    <span>Staff Full-Stack Engineer</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-[11px] font-mono text-[#6E618C] dark:text-[#A598C4]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-[#8B2CF5]" />
                    Current
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-0.5 h-3.5 bg-[#D7FF00] ring-1 ring-[#090511]/20 dark:ring-white/20" />
                    Target
                  </span>
                </div>
              </div>

              {/* 5 Skill Bars */}
              <div className="space-y-5">
                {SKILL_BARS.map((skill) => {
                  const gap = skill.target - skill.current;
                  return (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="font-display font-semibold text-sm text-[#090511] dark:text-[#FAF8FF]">
                            {skill.name}
                          </span>
                          <Badge tone={skill.tone} className="text-[10px] py-0 px-2">
                            {skill.provenance}
                          </Badge>
                        </div>

                        <div className="flex items-center gap-2 font-mono text-xs">
                          <span className="font-semibold text-[#090511] dark:text-[#FAF8FF]">
                            {skill.current}%
                          </span>
                          <span className="text-[#6E618C] dark:text-[#A598C4]">
                            / {skill.target}%
                          </span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#E8D5FF]/60 dark:bg-[#8B2CF5]/20 text-[#5B19C9] dark:text-[#C98AFF]">
                            -{gap}% gap
                          </span>
                        </div>
                      </div>

                      {/* Horizontal Bar Track + Target Marker */}
                      <div className="relative h-3 rounded-full bg-[#E8D5FF]/45 dark:bg-white/10 overflow-visible">
                        <div
                          data-target-width={skill.current}
                          style={reducedMotion ? { width: `${skill.current}%` } : undefined}
                          className="skill-bar-fill h-full rounded-full bg-gradient-to-r from-[#5B19C9] via-[#8B2CF5] to-[#A855F7]"
                        />
                        {/* Target Marker */}
                        <div
                          aria-label={`Target ${skill.target}%`}
                          style={{ left: `${skill.target}%` }}
                          className="absolute -top-1 -bottom-1 w-1 -translate-x-1/2 rounded-full bg-[#D7FF00] ring-2 ring-[#090511]/25 dark:ring-[#090511]"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Card Footer */}
              <div className="pt-3 border-t border-[#8B2CF5]/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E618C] dark:text-[#A598C4]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>Priority focus: System Design & Testing</span>
                </span>
                <span className="font-mono text-[11px]">Updated from Growth Graph</span>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
