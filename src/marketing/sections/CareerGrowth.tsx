import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Compass,
  TrendingUp,
  CheckCircle2,
  Sparkles,
  Layers,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../../components/ui/Button';
import { Badge, Card } from '../../components/ui/DisplayPrimitives';
import { AppScreen } from '../../context/WorkspaceContext';

gsap.registerPlugin(ScrollTrigger);

const STAIRCASE_STEPS = [
  {
    step: '01',
    label: 'Current Role',
    sublabel: 'Baseline mapped',
    x: 90,
    y: 225,
  },
  {
    step: '02',
    label: 'Skill Up',
    sublabel: 'Targeted gaps',
    x: 290,
    y: 170,
  },
  {
    step: '03',
    label: 'Apply',
    sublabel: 'Verified proof',
    x: 490,
    y: 115,
  },
  {
    step: '04',
    label: 'Target Role',
    sublabel: 'Ready to step up',
    x: 690,
    y: 60,
  },
];

const SKILL_DIFFS = [
  {
    skill: 'System Architecture',
    current: 'Component-level UI',
    target: 'End-to-end data flow & caching',
    delta: '+2 levels',
  },
  {
    skill: 'Product Execution',
    current: 'Ticket implementation',
    target: 'Scope tradeoffs & metrics ownership',
    delta: '+2 levels',
  },
  {
    skill: 'Reliability & Testing',
    current: 'Basic unit tests',
    target: 'Integration specs & observability',
    delta: '+1 level',
  },
  {
    skill: 'Technical Communication',
    current: 'PR descriptions',
    target: 'RFCs & cross-team alignment',
    delta: '+1 level',
  },
];

export const CareerGrowth: React.FC<{
  onLaunchWorkspace: (screen?: AppScreen) => void;
}> = ({ onLaunchWorkspace }) => {
  const { isDark, reducedMotion } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const markerRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.cg-fade', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      if (markerRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '.cg-staircase-wrap',
            start: 'top 78%',
            end: 'bottom 45%',
            scrub: 0.8,
          },
        });

        tl.to(markerRef.current, { x: 200, y: -55, duration: 1, ease: 'power1.inOut' })
          .to(markerRef.current, { x: 400, y: -110, duration: 1, ease: 'power1.inOut' })
          .to(markerRef.current, { x: 600, y: -165, duration: 1, ease: 'power1.inOut' });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="career"
      ref={sectionRef}
      className="relative py-20 sm:py-28 overflow-hidden"
      style={{
        background: isDark
          ? 'linear-gradient(180deg, #090511 0%, #140D20 50%, #090511 100%)'
          : 'linear-gradient(180deg, #FAF8FF 0%, #F2EAFF 50%, #FAF8FF 100%)',
      }}
    >
      <div className="relative max-w-[1280px] mx-auto px-5 sm:px-6">
        {/* Header */}
        <div className="cg-fade max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-4">
            <Badge tone="violet" dot>
              <span className="font-mono uppercase tracking-wider text-[11px]">
                Section 12 · Career Intelligence
              </span>
            </Badge>
          </div>
          <h2
            className={`font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.12] mb-4 ${
              isDark ? 'text-[#FAF8FF]' : 'text-[#090511]'
            }`}
          >
            Career Intelligence &amp; Growth Roadmap
          </h2>
          <p
            className={`text-base sm:text-lg leading-relaxed max-w-2xl mx-auto ${
              isDark ? 'text-[#E8D5FF]/75' : 'text-[#4B3F63]'
            }`}
          >
            See the exact skill bridge between where you stand today and the role you are aiming
            for—with realistic milestones instead of vague career advice.
          </p>
        </div>

        {/* Staircase SVG Card */}
        <Card
          variant={isDark ? 'dark' : 'elevated'}
          padding="lg"
          className="cg-fade cg-staircase-wrap mb-8 overflow-hidden"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2.5">
              <Compass className="w-5 h-5 text-[#8B2CF5] dark:text-[#C98AFF]" />
              <span className="font-display font-semibold text-base sm:text-lg">
                Your Upward Progression Path
              </span>
            </div>
            <Badge tone="lime">
              <span className="font-mono text-[11px]">Scroll-synced trajectory</span>
            </Badge>
          </div>

          <div className="w-full overflow-x-auto pb-2">
            <svg
              viewBox="0 0 800 280"
              className="w-full min-w-[600px] h-auto"
              role="img"
              aria-label="Career staircase progression from Current Role to Skill Up, Apply, and Target Role"
            >
              <defs>
                <linearGradient id="stairGradient" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8B2CF5" />
                  <stop offset="65%" stopColor="#A855F7" />
                  <stop offset="100%" stopColor="#D7FF00" />
                </linearGradient>
                <filter id="markerGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Subtle grid lines */}
              {[60, 115, 170, 225].map((yPos) => (
                <line
                  key={yPos}
                  x1="40"
                  y1={yPos}
                  x2="760"
                  y2={yPos}
                  stroke={isDark ? 'rgba(201,138,255,0.1)' : 'rgba(139,44,245,0.1)'}
                  strokeDasharray="4 6"
                  strokeWidth="1"
                />
              ))}

              {/* Staircase stepped path */}
              <path
                d="M 40 225 L 180 225 L 180 170 L 380 170 L 380 115 L 580 115 L 580 60 L 750 60"
                fill="none"
                stroke={isDark ? 'rgba(201,138,255,0.22)' : 'rgba(139,44,245,0.2)'}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Smooth trajectory arc */}
              <path
                d="M 90 225 L 290 170 L 490 115 L 690 60"
                fill="none"
                stroke="url(#stairGradient)"
                strokeWidth="4"
                strokeLinecap="round"
              />

              {/* Step nodes & labels */}
              {STAIRCASE_STEPS.map((node) => (
                <g key={node.step}>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="10"
                    fill={isDark ? '#140D20' : '#FAF8FF'}
                    stroke="#8B2CF5"
                    strokeWidth="3"
                  />
                  <text
                    x={node.x}
                    y={node.y - 22}
                    textAnchor="middle"
                    className="font-display"
                    fill={isDark ? '#FAF8FF' : '#090511'}
                    fontSize="14"
                    fontWeight="700"
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x}
                    y={node.y + 28}
                    textAnchor="middle"
                    className="font-mono"
                    fill={isDark ? '#C98AFF' : '#5B19C9'}
                    fontSize="11"
                  >
                    {node.step} · {node.sublabel}
                  </text>
                </g>
              ))}

              {/* Animated traveling marker */}
              <g
                ref={markerRef}
                transform={reducedMotion ? 'translate(600, -165)' : 'translate(0, 0)'}
                filter="url(#markerGlow)"
              >
                <circle cx="90" cy="225" r="14" fill="#8B2CF5" opacity="0.35" />
                <circle
                  cx="90"
                  cy="225"
                  r="8"
                  fill="#D7FF00"
                  stroke="#090511"
                  strokeWidth="2.5"
                />
              </g>
            </svg>
          </div>
        </Card>

        {/* Role Comparison Preview Card */}
        <Card
          variant={isDark ? 'dark' : 'elevated'}
          padding="lg"
          className="cg-fade"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-6 border-b border-current/10">
            <div className="flex flex-wrap items-center gap-3">
              <div className="px-3.5 py-2 rounded-xl border border-[#8B2CF5]/25 bg-[#8B2CF5]/10">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#8B2CF5] dark:text-[#C98AFF] block">
                  Starting Point
                </span>
                <span className="font-display font-bold text-sm sm:text-base">
                  Current: Junior Frontend Dev
                </span>
              </div>

              <ArrowRight className="w-5 h-5 text-[#8B2CF5] dark:text-[#D7FF00] shrink-0" />

              <div className="px-3.5 py-2 rounded-xl border border-[#D7FF00]/60 bg-[#D7FF00]/15">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#5B19C9] dark:text-[#D7FF00] block">
                  Goal Direction
                </span>
                <span className="font-display font-bold text-sm sm:text-base">
                  Target: Senior Product Engineer
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs text-emerald-600 dark:text-emerald-400">
              <TrendingUp className="w-4 h-4" />
              <span>4 core skill gaps identified</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {SKILL_DIFFS.map((item) => (
              <div
                key={item.skill}
                className={`rounded-xl p-4 border ${
                  isDark
                    ? 'bg-[#090511]/75 border-[#C98AFF]/15'
                    : 'bg-[#FAF8FF] border-[#8B2CF5]/15'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#8B2CF5] dark:text-[#C98AFF]" />
                    <h3 className="font-display font-semibold text-sm">{item.skill}</h3>
                  </div>
                  <Badge tone="violet">
                    <span className="font-mono text-[10px]">{item.delta}</span>
                  </Badge>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div
                    className={`p-2.5 rounded-lg ${
                      isDark ? 'bg-[#140D20] text-[#E8D5FF]/70' : 'bg-white text-[#52466B]'
                    }`}
                  >
                    <span className="font-mono text-[10px] uppercase tracking-wider opacity-70 block mb-0.5">
                      Current
                    </span>
                    {item.current}
                  </div>
                  <div
                    className={`p-2.5 rounded-lg border ${
                      isDark
                        ? 'bg-[#8B2CF5]/15 border-[#8B2CF5]/30 text-[#FAF8FF]'
                        : 'bg-[#E8D5FF]/40 border-[#8B2CF5]/25 text-[#090511]'
                    }`}
                  >
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#5B19C9] dark:text-[#D7FF00] block mb-0.5">
                      Target
                    </span>
                    {item.target}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-current/10">
            <p
              className={`text-xs flex items-center gap-2 ${
                isDark ? 'text-[#E8D5FF]/70' : 'text-[#52466B]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 text-[#8B2CF5] dark:text-[#D7FF00] shrink-0" />
              Roadmaps calibrate to your pace and verified work—building real readiness over time.
            </p>
            <Button
              variant="primary"
              size="lg"
              leftIcon={<Sparkles className="w-4 h-4" />}
              rightIcon={<ArrowRight className="w-4 h-4" />}
              onClick={() => onLaunchWorkspace('career')}
            >
              Explore Careers
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
};
