import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  MapPin,
  Compass,
  Route,
  Hammer,
  BadgeCheck,
  ArrowRight,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { Badge, Card } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { AppScreen } from '../../context/WorkspaceContext';

gsap.registerPlugin(ScrollTrigger);

interface StepItem {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  highlighted?: boolean;
  targetScreen: AppScreen;
}

const STEPS: StepItem[] = [
  {
    number: '01',
    title: 'Map Your Current State',
    description: 'Baseline your existing skills, projects, and real-world experience.',
    icon: <MapPin className="w-5 h-5" />,
    targetScreen: 'skills',
  },
  {
    number: '02',
    title: 'Choose Your Direction',
    description: 'Pick a target role or craft a custom growth path that fits your goals.',
    icon: <Compass className="w-5 h-5" />,
    targetScreen: 'career',
  },
  {
    number: '03',
    title: 'Follow Your Roadmap',
    description: 'Stay focused with adaptive milestones sequenced around your skill gaps.',
    icon: <Route className="w-5 h-5" />,
    highlighted: true,
    targetScreen: 'roadmap',
  },
  {
    number: '04',
    title: 'Practice & Build',
    description: 'Apply concepts in guided drills and real Project Studio deliverables.',
    icon: <Hammer className="w-5 h-5" />,
    targetScreen: 'projects',
  },
  {
    number: '05',
    title: 'Prove With Evidence',
    description: 'Turn shipped work and assessments into a private-first proof portfolio.',
    icon: <BadgeCheck className="w-5 h-5" />,
    targetScreen: 'portfolio',
  },
];

export const HowItWorks: React.FC<{
  onLaunchWorkspace: (screen?: AppScreen) => void;
}> = ({ onLaunchWorkspace }) => {
  const { isDark, reducedMotion } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hiw-header', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.hiw-step-card', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.hiw-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="how-prabodha-works"
      ref={sectionRef}
      className={`relative py-20 sm:py-28 overflow-hidden ${
        isDark ? 'bg-[#090511] text-[#FAF8FF]' : 'bg-[#FAF8FF] text-[#090511]'
      }`}
    >
      <div className="relative max-w-[1280px] mx-auto px-5 sm:px-6">
        {/* Header */}
        <div className="hiw-header max-w-3xl mx-auto text-center mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Badge tone="violet" dot>
              <span className="font-mono uppercase tracking-wider text-[11px]">
                Section 13 · The Loop
              </span>
            </Badge>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.12] mb-4">
            How Prabodha Works — 5 Steps
          </h2>
          <p
            className={`text-base sm:text-lg leading-relaxed max-w-2xl mx-auto ${
              isDark ? 'text-[#E8D5FF]/75' : 'text-[#4B3F63]'
            }`}
          >
            A structured loop from self-assessment to verifiable proof, designed to keep momentum
            high without guesswork.
          </p>
        </div>

        {/* Timeline Stepper */}
        <div className="hiw-grid relative">
          {/* Desktop horizontal connecting line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[10%] right-[10%] h-[2px]"
            style={{
              background: isDark
                ? 'linear-gradient(90deg, rgba(139,44,245,0.25) 0%, #8B2CF5 50%, rgba(215,255,0,0.45) 100%)'
                : 'linear-gradient(90deg, rgba(139,44,245,0.2) 0%, #8B2CF5 50%, rgba(91,25,201,0.35) 100%)',
            }}
          />

          {/* Mobile vertical connecting line */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-8 bottom-8 left-7 w-[2px]"
            style={{
              background: isDark
                ? 'linear-gradient(180deg, rgba(139,44,245,0.25) 0%, #8B2CF5 50%, rgba(215,255,0,0.45) 100%)'
                : 'linear-gradient(180deg, rgba(139,44,245,0.2) 0%, #8B2CF5 50%, rgba(91,25,201,0.35) 100%)',
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 relative z-10">
            {STEPS.map((step) => {
              const isHighlighted = Boolean(step.highlighted);

              return (
                <div key={step.number} className="hiw-step-card flex lg:block gap-4 items-start">
                  {/* Step Icon / Node */}
                  <div className="shrink-0 lg:mb-5 lg:flex lg:justify-center">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center border transition-transform duration-200 ${
                        isHighlighted
                          ? 'bg-[#8B2CF5] text-white border-[#C98AFF] shadow-[0_0_28px_rgba(139,44,245,0.55)] scale-105'
                          : isDark
                          ? 'bg-[#140D20] text-[#C98AFF] border-[#C98AFF]/25'
                          : 'bg-white text-[#5B19C9] border-[#8B2CF5]/25 shadow-sm'
                      }`}
                    >
                      {step.icon}
                    </div>
                  </div>

                  {/* Step Card */}
                  <Card
                    variant={isDark ? 'dark' : 'elevated'}
                    padding="md"
                    interactive
                    onClick={() => onLaunchWorkspace(step.targetScreen)}
                    className={`flex-1 h-full flex flex-col justify-between ${
                      isHighlighted
                        ? isDark
                          ? 'border-[#8B2CF5] shadow-[0_0_32px_rgba(139,44,245,0.28)] ring-1 ring-[#8B2CF5]/50'
                          : 'border-[#8B2CF5] shadow-[0_12px_32px_rgba(139,44,245,0.16)] ring-1 ring-[#8B2CF5]/30'
                        : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <Badge tone={isHighlighted ? 'lime' : 'violet'}>
                          <span className="font-mono text-[11px] font-bold">
                            STEP {step.number}
                          </span>
                        </Badge>
                        {isHighlighted && (
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#8B2CF5] dark:text-[#D7FF00]">
                            Core Engine
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-base font-bold tracking-tight mb-2">
                        {step.title}
                      </h3>
                      <p
                        className={`text-xs sm:text-sm leading-relaxed ${
                          isDark ? 'text-[#E8D5FF]/75' : 'text-[#52466B]'
                        }`}
                      >
                        {step.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-current/10 flex items-center justify-between font-mono text-[11px] text-[#8B2CF5] dark:text-[#C98AFF]">
                      <span>Open step</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <Button
            variant="primary"
            size="lg"
            rightIcon={<ArrowRight className="w-4 h-4" />}
            onClick={() => onLaunchWorkspace('roadmap')}
          >
            Start Your Roadmap
          </Button>
        </div>
      </div>
    </section>
  );
};
