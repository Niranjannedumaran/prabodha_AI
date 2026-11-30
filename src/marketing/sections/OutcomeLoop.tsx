import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, RotateCw } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { AppScreen } from '../../context/WorkspaceContext';
import { Badge } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';

gsap.registerPlugin(ScrollTrigger);

interface OutcomeLoopProps {
  onLaunchWorkspace: (screen?: AppScreen) => void;
}

interface LoopStep {
  code: string;
  question: string;
  shortLabel: string;
  answer: string;
  angleDeg: number;
}

const LOOP_STEPS: LoopStep[] = [
  {
    code: '01',
    question: 'Where am I?',
    shortLabel: 'Baseline',
    answer: 'Diagnostic assessments calibrate your true starting proficiency across every skill.',
    angleDeg: -90,
  },
  {
    code: '02',
    question: 'What do I want?',
    shortLabel: 'Target',
    answer: 'Select a target role, exam, or mastery milestone with live benchmark criteria.',
    angleDeg: -18,
  },
  {
    code: '03',
    question: 'What do I need?',
    shortLabel: 'Gaps',
    answer: 'Prabodha isolates the exact missing concepts, depth, and prerequisite bridges.',
    angleDeg: 54,
  },
  {
    code: '04',
    question: 'What should I do?',
    shortLabel: 'Execute',
    answer: 'Follow a sequenced sprint roadmap of lessons, labs, and guided mentor practice.',
    angleDeg: 126,
  },
  {
    code: '05',
    question: 'How do I prove it?',
    shortLabel: 'Evidence',
    answer: 'Ship real projects and pass verification checks that feed back into your Growth Graph.',
    angleDeg: 198,
  },
];

const CIRCLE_RADIUS = 148;
const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * CIRCLE_RADIUS;

export const OutcomeLoop: React.FC<OutcomeLoopProps> = ({ onLaunchWorkspace }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useTheme();
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });

      tl.fromTo(
        '.loop-ring-progress',
        { strokeDashoffset: CIRCLE_CIRCUMFERENCE },
        {
          strokeDashoffset: 0,
          duration: 1.5,
          ease: 'power2.inOut',
        }
      );

      tl.from(
        '.loop-node-group',
        {
          scale: 0.6,
          opacity: 0,
          duration: 0.55,
          stagger: 0.16,
          transformOrigin: 'center center',
          ease: 'back.out(1.6)',
        },
        '-=1.15'
      );

      tl.from(
        '.loop-step-row',
        {
          x: 24,
          opacity: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power3.out',
        },
        '-=1.0'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="relative py-24 sm:py-32 bg-[#090511] text-[#FAF8FF] overflow-hidden"
    >
      {/* Ambient Violet Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/4 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#8B2CF5]/18 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[360px] h-[360px] rounded-full bg-[#5B19C9]/20 blur-[120px]"
      />

      <div className="relative max-w-[1280px] mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Circular SVG Diagram */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative w-full max-w-[460px] aspect-square flex items-center justify-center">
              <svg
                viewBox="0 0 420 420"
                className="w-full h-full overflow-visible"
                role="img"
                aria-label="The Outcome Intelligence Loop diagram with 5 connected stages"
              >
                <defs>
                  <linearGradient id="outcomeLoopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8B2CF5" />
                    <stop offset="55%" stopColor="#C98AFF" />
                    <stop offset="100%" stopColor="#D7FF00" />
                  </linearGradient>
                  <filter id="loopGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Subtle Outer Orbit */}
                <circle
                  cx="210"
                  cy="210"
                  r="180"
                  fill="none"
                  stroke="rgba(201,138,255,0.10)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />

                {/* Base Track Circle */}
                <circle
                  cx="210"
                  cy="210"
                  r={CIRCLE_RADIUS}
                  fill="none"
                  stroke="rgba(201,138,255,0.16)"
                  strokeWidth="3"
                />

                {/* Animated Progress Path */}
                <circle
                  cx="210"
                  cy="210"
                  r={CIRCLE_RADIUS}
                  fill="none"
                  stroke="url(#outcomeLoopGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray={CIRCLE_CIRCUMFERENCE}
                  strokeDashoffset={reducedMotion ? 0 : undefined}
                  transform="rotate(-90 210 210)"
                  className="loop-ring-progress"
                  filter="url(#loopGlow)"
                />

                {/* Center Core */}
                <circle
                  cx="210"
                  cy="210"
                  r="72"
                  fill="#140D20"
                  stroke="rgba(201,138,255,0.28)"
                  strokeWidth="1.5"
                />
                <text
                  x="210"
                  y="202"
                  textAnchor="middle"
                  className="fill-[#C98AFF] font-mono text-[10px] tracking-[0.2em]"
                >
                  CLOSED LOOP
                </text>
                <text
                  x="210"
                  y="222"
                  textAnchor="middle"
                  className="fill-[#FAF8FF] font-display text-[15px] font-bold tracking-wider"
                >
                  GROWTH ENGINE
                </text>

                {/* 5 Nodes */}
                {LOOP_STEPS.map((step, index) => {
                  const rad = (step.angleDeg * Math.PI) / 180;
                  const nx = 210 + CIRCLE_RADIUS * Math.cos(rad);
                  const ny = 210 + CIRCLE_RADIUS * Math.sin(rad);
                  const isActive = activeIndex === index;

                  // Label offset outward from center
                  const labelRadius = CIRCLE_RADIUS + 42;
                  const lx = 210 + labelRadius * Math.cos(rad);
                  const ly = 210 + labelRadius * Math.sin(rad);

                  return (
                    <g
                      key={step.code}
                      className="loop-node-group cursor-pointer"
                      onClick={() => setActiveIndex(index)}
                      onMouseEnter={() => setActiveIndex(index)}
                    >
                      {/* Outer Pulse Ring when Active */}
                      {isActive && (
                        <circle
                          cx={nx}
                          cy={ny}
                          r="27"
                          fill="rgba(215, 255, 0, 0.14)"
                          stroke="#D7FF00"
                          strokeWidth="1.2"
                        />
                      )}

                      {/* Node Circle */}
                      <circle
                        cx={nx}
                        cy={ny}
                        r="20"
                        fill={isActive ? '#D7FF00' : '#140D20'}
                        stroke={isActive ? '#D7FF00' : '#A855F7'}
                        strokeWidth="2"
                      />

                      <text
                        x={nx}
                        y={ny + 4}
                        textAnchor="middle"
                        className={`font-mono text-[12px] font-bold select-none ${
                          isActive ? 'fill-[#090511]' : 'fill-[#FAF8FF]'
                        }`}
                      >
                        {step.code}
                      </text>

                      {/* Question Pill Label */}
                      <text
                        x={lx}
                        y={ly + 4}
                        textAnchor="middle"
                        className={`font-display text-[11px] font-semibold select-none ${
                          isActive ? 'fill-[#D7FF00]' : 'fill-[#E8D5FF]'
                        }`}
                      >
                        {step.question}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Right: Editorial Narrative + 5-Question Breakdown */}
          <div className="lg:col-span-6">
            <div className="mb-4">
              <Badge tone="lime" dot>
                <span className="font-mono uppercase tracking-wider text-[10px]">
                  05 · The Outcome Intelligence Loop
                </span>
              </Badge>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.12] text-[#FAF8FF]">
              Five Questions.{' '}
              <span className="text-[#C98AFF]">One Continuous Engine.</span>
            </h2>

            <p className="mt-4 text-base sm:text-lg text-[#E8D5FF]/80 leading-relaxed">
              Most platforms stop at content delivery. Prabodha runs a closed intelligence loop
              where every completed project, practice session, and verification updates your
              baseline—automatically sharpening what comes next.
            </p>

            {/* 5-Question Interactive Breakdown */}
            <div className="mt-8 space-y-2.5">
              {LOOP_STEPS.map((step, index) => {
                const isActive = activeIndex === index;
                return (
                  <button
                    key={step.code}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`loop-step-row w-full text-left rounded-xl px-4 py-3.5 border transition-all duration-200 ${
                      isActive
                        ? 'bg-[#140D20] border-[#D7FF00]/60 shadow-[0_0_24px_rgba(139,44,245,0.25)]'
                        : 'bg-[#140D20]/45 border-[#C98AFF]/15 hover:border-[#C98AFF]/35'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono text-xs font-bold px-2 py-0.5 rounded-md ${
                            isActive
                              ? 'bg-[#D7FF00] text-[#090511]'
                              : 'bg-[#8B2CF5]/25 text-[#C98AFF]'
                          }`}
                        >
                          {step.code}
                        </span>
                        <span className="font-display font-semibold text-sm sm:text-base text-[#FAF8FF]">
                          {step.question}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#C98AFF]/80">
                        {step.shortLabel}
                      </span>
                    </div>
                    {isActive && (
                      <p className="mt-2 pl-10 text-sm text-[#E8D5FF]/85 leading-relaxed">
                        {step.answer}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                variant="lime"
                size="lg"
                rightIcon={<ArrowRight className="w-4 h-4" />}
                onClick={() => onLaunchWorkspace('overview')}
              >
                Launch Growth Engine
              </Button>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#C98AFF]">
                <RotateCw className="w-3.5 h-3.5" />
                Live closed-loop telemetry
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
