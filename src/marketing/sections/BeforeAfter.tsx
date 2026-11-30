import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { XCircle, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { Badge, Card } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { AppScreen } from '../../context/WorkspaceContext';

gsap.registerPlugin(ScrollTrigger);

const WITHOUT_PRABODHA = [
  {
    title: 'Scattered tutorials with no clear order',
    detail: 'Jumping between random courses without knowing what actually closes your skill gaps.',
  },
  {
    title: 'Passive watching instead of building',
    detail: 'Hours of video completed, yet blank-page paralysis when starting a real project.',
  },
  {
    title: 'Invisible progress and stalled momentum',
    detail: 'No unified baseline to measure what you mastered last month versus today.',
  },
  {
    title: 'Generic resumes without concrete proof',
    detail: 'Listing buzzwords without artifacts, verified assessments, or shipped milestones.',
  },
  {
    title: 'Isolated decisions on what to learn next',
    detail: 'Guessing which skills matter for your target role without structured feedback.',
  },
];

const WITH_PRABODHA = [
  {
    title: 'One adaptive roadmap anchored to your goal',
    detail: 'Sequenced milestones calibrated to your current baseline and target role.',
  },
  {
    title: 'Project Studio milestones that ship real work',
    detail: 'Structured tasks and acceptance criteria that turn practice into deliverables.',
  },
  {
    title: 'Live skill telemetry and clear readiness signals',
    detail: 'Track growth across every domain with transparent progress you can verify.',
  },
  {
    title: 'Evidence Portfolio built from completed work',
    detail: 'Projects, assessments, and reflections linked together—private until you share.',
  },
  {
    title: 'Contextual AI Mentor aligned to your workspace',
    detail: 'Guidance grounded in your actual roadmap, current project, and skill profile.',
  },
];

export const BeforeAfter: React.FC<{
  onLaunchWorkspace: (screen?: AppScreen) => void;
}> = ({ onLaunchWorkspace }) => {
  const { isDark, reducedMotion } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.ba-header', {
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

      gsap.from('.ba-left', {
        x: -36,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.ba-split',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.ba-right', {
        x: 36,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.ba-split',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="before-after"
      ref={sectionRef}
      className={`relative py-20 sm:py-28 overflow-hidden ${
        isDark ? 'bg-[#140D20] text-[#FAF8FF]' : 'bg-[#F5F0FF] text-[#090511]'
      }`}
    >
      <div className="relative max-w-[1280px] mx-auto px-5 sm:px-6">
        {/* Header */}
        <div className="ba-header max-w-3xl mx-auto text-center mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Badge tone="violet" dot>
              <span className="font-mono uppercase tracking-wider text-[11px]">
                Section 14 · The Shift
              </span>
            </Badge>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.12] mb-4">
            Before &amp; After Prabodha
          </h2>
          <p
            className={`text-base sm:text-lg leading-relaxed max-w-2xl mx-auto ${
              isDark ? 'text-[#E8D5FF]/75' : 'text-[#4B3F63]'
            }`}
          >
            Replace fragmented learning habits with a cohesive system built around clarity,
            execution, and verifiable proof.
          </p>
        </div>

        {/* Split-screen comparison */}
        <div className="ba-split grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Left: Without Prabodha */}
          <Card
            variant="subtle"
            padding="lg"
            className={`ba-left rounded-[16px] border ${
              isDark
                ? 'bg-[#1B101B]/90 border-red-500/20 text-[#FAF8FF]'
                : 'bg-[#FFF5F5] border-red-200 text-[#090511]'
            }`}
          >
            <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-red-500/15">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-red-500 dark:text-red-400 block mb-1">
                  Fragmented Approach
                </span>
                <h3 className="font-display text-2xl font-bold tracking-tight">
                  Without Prabodha
                </h3>
              </div>
              <Badge tone="error">
                <span className="font-mono text-[11px]">5 Friction Points</span>
              </Badge>
            </div>

            <ul className="space-y-4">
              {WITHOUT_PRABODHA.map((item) => (
                <li
                  key={item.title}
                  className={`flex items-start gap-3.5 p-3.5 rounded-xl border ${
                    isDark
                      ? 'bg-[#090511]/55 border-red-500/15'
                      : 'bg-white/80 border-red-200/80'
                  }`}
                >
                  <XCircle className="w-5 h-5 text-red-500 dark:text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-semibold text-sm sm:text-base mb-0.5">
                      {item.title}
                    </h4>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        isDark ? 'text-[#E8D5FF]/65' : 'text-[#5C4E63]'
                      }`}
                    >
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Card>

          {/* Right: With Prabodha */}
          <Card
            variant="elevated"
            padding="lg"
            className={`ba-right rounded-[16px] border relative overflow-hidden ${
              isDark
                ? 'bg-[#1A0F2E] border-[#8B2CF5]/45 text-[#FAF8FF] shadow-[0_0_40px_rgba(139,44,245,0.2)]'
                : 'bg-white border-[#8B2CF5]/30 text-[#090511] shadow-[0_12px_36px_rgba(139,44,245,0.12)]'
            }`}
          >
            {/* Subtle lime/violet corner glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full blur-3xl opacity-25"
              style={{
                background: 'radial-gradient(circle, #D7FF00 0%, #8B2CF5 65%, transparent 100%)',
              }}
            />

            <div className="relative flex items-center justify-between gap-3 mb-6 pb-4 border-b border-[#8B2CF5]/20">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#8B2CF5] dark:text-[#D7FF00] block mb-1">
                  Structured Growth OS
                </span>
                <h3 className="font-display text-2xl font-bold tracking-tight">
                  With Prabodha
                </h3>
              </div>
              <Badge tone="lime">
                <span className="font-mono text-[11px]">5 Compounding Gains</span>
              </Badge>
            </div>

            <ul className="relative space-y-4 mb-6">
              {WITH_PRABODHA.map((item) => (
                <li
                  key={item.title}
                  className={`flex items-start gap-3.5 p-3.5 rounded-xl border ${
                    isDark
                      ? 'bg-[#090511]/65 border-[#8B2CF5]/30'
                      : 'bg-[#FAF8FF] border-[#8B2CF5]/20'
                  }`}
                >
                  <CheckCircle2 className="w-5 h-5 text-[#8B2CF5] dark:text-[#D7FF00] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-semibold text-sm sm:text-base mb-0.5">
                      {item.title}
                    </h4>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        isDark ? 'text-[#E8D5FF]/75' : 'text-[#4B3F63]'
                      }`}
                    >
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="relative pt-2 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs text-[#8B2CF5] dark:text-[#C98AFF] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Ready in one unified workspace
              </span>
              <Button
                variant="lime"
                size="md"
                rightIcon={<ArrowRight className="w-4 h-4" />}
                onClick={() => onLaunchWorkspace('overview')}
              >
                Launch Workspace
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
