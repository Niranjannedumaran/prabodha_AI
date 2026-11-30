import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  Layers,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { AppScreen } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/DisplayPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface QuizOption {
  id: 'a' | 'b' | 'c' | 'd';
  label: string;
  isCorrect: boolean;
  feedback: string;
}

const QUIZ_OPTIONS: QuizOption[] = [
  {
    id: 'a',
    label: 'A. Increase database connection pool size indefinitely',
    isCorrect: false,
    feedback:
      'Unbounded pools exhaust database memory and worsen lock contention under spike traffic.',
  },
  {
    id: 'b',
    label: 'B. Add request coalescing + jittered TTL on the cache layer',
    isCorrect: true,
    feedback:
      'Correct! Coalescing collapses duplicate origin fetches while jittered TTLs prevent synchronized cache expirations.',
  },
  {
    id: 'c',
    label: 'C. Disable caching during peak hours to force fresh reads',
    isCorrect: false,
    feedback:
      'Bypassing the cache sends 100% of read load directly to the primary database during peak traffic.',
  },
  {
    id: 'd',
    label: 'D. Retry failed origin queries immediately in a tight loop',
    isCorrect: false,
    feedback:
      'Tight retry loops amplify traffic spikes and trigger cascading timeouts across upstream services.',
  },
];

const PRACTICE_FEATURES = [
  {
    title: 'Coding drills',
    description: 'Focused implementation challenges targeting real API, state, and concurrency edge cases.',
    icon: <Code2 className="w-4 h-4 text-[#D7FF00]" />,
  },
  {
    title: 'Scenario analysis',
    description: 'Architecture trade-off prompts modeled on production incidents and design reviews.',
    icon: <Layers className="w-4 h-4 text-[#C98AFF]" />,
  },
  {
    title: 'Reflective exercises',
    description: 'Structured post-mortem prompts that turn debugging friction into durable mental models.',
    icon: <Compass className="w-4 h-4 text-[#C98AFF]" />,
  },
  {
    title: 'Timed diagnostics',
    description: 'Calibrated checkpoints that upgrade skill provenance to Assessment Supported.',
    icon: <Clock className="w-4 h-4 text-[#D7FF00]" />,
  },
];

export const PracticeShowcase: React.FC<{ onLaunchWorkspace: (screen?: AppScreen) => void }> = ({
  onLaunchWorkspace,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useTheme();
  const [selectedOption, setSelectedOption] = useState<'a' | 'b' | 'c' | 'd'>('b');

  const activeOption =
    QUIZ_OPTIONS.find((opt) => opt.id === selectedOption) ?? QUIZ_OPTIONS[1];

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.practice-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="practice"
      className="relative py-20 lg:py-28 bg-[#090511] text-[#FAF8FF] overflow-hidden"
    >
      {/* Ambient violet glow */}
      <div
        aria-hidden="true"
        className="absolute -bottom-24 left-1/4 w-[560px] h-[360px] rounded-full bg-[#8B2CF5]/20 blur-[140px] pointer-events-none"
      />

      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Side: Interactive Exercise Mockup */}
          <div className="lg:col-span-7 practice-stagger">
            <div className="rounded-2xl bg-[#140D20] border border-[#C98AFF]/20 shadow-elevated overflow-hidden">
              {/* Diagnostic Top Bar */}
              <div className="px-5 py-3.5 border-b border-white/10 bg-[#090511]/70 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Badge tone="violet">Scenario Analysis</Badge>
                  <span className="font-mono text-xs text-[#C9BFE0]">
                    System Design • Q3 of 8
                  </span>
                </div>
                <div className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-full bg-[#D7FF00]/15 text-[#D7FF00] border border-[#D7FF00]/30">
                  <Clock className="w-3.5 h-3.5" />
                  <span>04:18</span>
                </div>
              </div>

              {/* Question Body */}
              <div className="p-5 sm:p-6 space-y-5">
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-[#FAF8FF] leading-snug">
                    A high-traffic endpoint experiences a sudden thundering herd when a popular
                    cache key expires. What is the most resilient fix?
                  </h3>
                  <p className="text-xs text-[#A598C4]">
                    Click an option below to preview instant diagnostic feedback.
                  </p>
                </div>

                {/* Multiple-Choice Options */}
                <div className="space-y-2.5" role="radiogroup" aria-label="Practice question options">
                  {QUIZ_OPTIONS.map((option) => {
                    const isSelected = option.id === selectedOption;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setSelectedOption(option.id)}
                        className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all duration-150 flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7FF00] ${
                          isSelected
                            ? option.isCorrect
                              ? 'bg-emerald-500/15 border-emerald-400/50 text-[#FAF8FF]'
                              : 'bg-rose-500/15 border-rose-400/50 text-[#FAF8FF]'
                            : 'bg-white/[0.03] border-white/10 text-[#C9BFE0] hover:border-[#C98AFF]/40 hover:bg-white/[0.06]'
                        }`}
                      >
                        <span className="leading-snug">{option.label}</span>
                        {isSelected &&
                          (option.isCorrect ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          ) : (
                            <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                          ))}
                      </button>
                    );
                  })}
                </div>

                {/* Instant Feedback Box */}
                <div
                  className={`p-4 rounded-xl border text-xs sm:text-sm leading-relaxed flex items-start gap-3 ${
                    activeOption.isCorrect
                      ? 'bg-emerald-500/10 border-emerald-400/30 text-emerald-200'
                      : 'bg-rose-500/10 border-rose-400/30 text-rose-200'
                  }`}
                >
                  <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-[#D7FF00]" />
                  <div className="space-y-1">
                    <p>{activeOption.feedback}</p>
                    <div className="font-mono text-[11px] text-[#C98AFF]">
                      Provenance Impact: System Design → Assessment Supported
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Feature List & CTA */}
          <div className="lg:col-span-5 space-y-6">
            <div className="practice-stagger flex items-center gap-2.5">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#C98AFF] font-semibold">
                10 / Practice & Assessment Engine
              </span>
            </div>

            <h2 className="practice-stagger font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.1] tracking-tight text-[#FAF8FF]">
              Prove what you know{' '}
              <span className="text-[#D7FF00]">under real constraints</span>
            </h2>

            <p className="practice-stagger text-base sm:text-lg leading-relaxed text-[#C9BFE0]">
              Move beyond passive reading. Every drill and diagnostic feeds directly into your
              Growth Graph with transparent scoring and actionable feedback.
            </p>

            {/* Feature List */}
            <div className="space-y-3.5 pt-1">
              {PRACTICE_FEATURES.map((feature) => (
                <div
                  key={feature.title}
                  className="practice-stagger flex items-start gap-3.5 p-3.5 rounded-xl bg-[#140D20]/90 border border-white/10"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#8B2CF5]/20 border border-[#C98AFF]/25 flex items-center justify-center shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm text-[#FAF8FF]">
                      {feature.title}
                    </div>
                    <p className="text-xs leading-relaxed text-[#A598C4] mt-0.5">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="practice-stagger pt-2">
              <Button
                variant="lime"
                size="lg"
                rightIcon={<ArrowRight className="w-4 h-4" />}
                onClick={() => onLaunchWorkspace('practice')}
              >
                Start Practicing
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
