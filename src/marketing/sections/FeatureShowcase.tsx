import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Bot,
  Compass,
  FolderCheck,
  Network,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { Badge, Card } from '../../components/ui/DisplayPrimitives';
import { AppScreen } from '../../context/WorkspaceContext';

gsap.registerPlugin(ScrollTrigger);

interface FeatureShowcaseProps {
  onLaunchWorkspace: (screen?: AppScreen) => void;
}

interface SmallFeature {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  metric: string;
  screen: AppScreen;
  icon: React.ReactNode;
  accent: string;
}

const SMALL_FEATURES: SmallFeature[] = [
  {
    id: 'skill-intelligence',
    title: 'Skill Intelligence',
    eyebrow: 'CAPABILITY GRAPH',
    description:
      'Separates self-declared comfort from verified execution, surfacing exact proficiency gaps before interviews or exams.',
    metric: 'Verified vs. Declared',
    screen: 'skills',
    icon: <Target className="w-5 h-5" />,
    accent: 'text-[#8B2CF5] bg-[#E8D5FF]/60 dark:bg-[#8B2CF5]/20 dark:text-[#C98AFF]',
  },
  {
    id: 'personalized-learning',
    title: 'Personalized Learning',
    eyebrow: 'ADAPTIVE PATHS',
    description:
      'Sequences modules around what you already know, skipping redundant basics and focusing hours on high-leverage concepts.',
    metric: 'Dynamic Sequencing',
    screen: 'learn',
    icon: <Compass className="w-5 h-5" />,
    accent: 'text-[#5B19C9] bg-[#E8D5FF]/60 dark:bg-[#8B2CF5]/20 dark:text-[#E8D5FF]',
  },
  {
    id: 'practice-engine',
    title: 'Practice Engine',
    eyebrow: 'ACTIVE RECALL',
    description:
      'Delivers scenario drills, timed checkpoints, and spaced reinforcement that feed directly back into your skill confidence.',
    metric: 'Adaptive Drills',
    screen: 'practice',
    icon: <Zap className="w-5 h-5" />,
    accent: 'text-[#8B2CF5] bg-[#E8D5FF]/60 dark:bg-[#8B2CF5]/20 dark:text-[#C98AFF]',
  },
  {
    id: 'evidence-portfolio',
    title: 'Evidence Portfolio',
    eyebrow: 'PROOF OF WORK',
    description:
      'Compiles completed projects, artifacts, and assessment logs into a clean, shareable record you control end-to-end.',
    metric: 'Shareable Artifacts',
    screen: 'portfolio',
    icon: <FolderCheck className="w-5 h-5" />,
    accent: 'text-[#5B19C9] bg-[#E8D5FF]/60 dark:bg-[#8B2CF5]/20 dark:text-[#E8D5FF]',
  },
];

export const FeatureShowcase: React.FC<FeatureShowcaseProps> = ({ onLaunchWorkspace }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useTheme();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.feature-bento-card',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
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
      id="features"
      className="relative py-24 sm:py-32 bg-[var(--bg-base)] text-[var(--text-primary)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <Badge tone="violet" dot className="mb-4 font-mono uppercase tracking-wider">
              Platform Architecture
            </Badge>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1]">
              Everything You Need to Grow
            </h2>
          </div>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-md leading-relaxed">
            Six interconnected engines working as one system—turning scattered study into measurable,
            documented progress.
          </p>
        </div>

        {/* Magazine-style Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Large Feature 1: Growth Graph (spans 2 columns) */}
          <Card
            variant="dark"
            padding="none"
            interactive
            onClick={() => onLaunchWorkspace('growth')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onLaunchWorkspace('growth');
              }
            }}
            className="feature-bento-card lg:col-span-2 group relative overflow-hidden p-7 sm:p-8 flex flex-col justify-between min-h-[340px] border border-[#C98AFF]/20"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#8B2CF5]/25 blur-3xl"
            />
            <div className="relative z-10 flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#C98AFF] mb-3">
                  <Network className="w-3.5 h-3.5 text-[#D7FF00]" />
                  <span>Core System · 01</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#FAF8FF] mb-2.5">
                  Growth Graph
                </h3>
                <p className="text-sm sm:text-base text-[#FAF8FF]/75 max-w-md leading-relaxed">
                  A living map linking your target roles, underlying skills, active projects, and
                  verified evidence in real time.
                </p>
              </div>
              <span className="shrink-0 w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-[#FAF8FF] group-hover:bg-[#D7FF00] group-hover:text-[#090511] transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>

            {/* Decorative Inline SVG Network */}
            <div className="relative z-10 mt-6 rounded-xl bg-[#090511]/70 border border-white/10 p-4">
              <svg
                viewBox="0 0 460 120"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-28"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="gg-line" x1="20" y1="60" x2="440" y2="60" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#5B19C9" />
                    <stop offset="55%" stopColor="#A855F7" />
                    <stop offset="100%" stopColor="#D7FF00" />
                  </linearGradient>
                </defs>
                {/* Connecting edges */}
                <path d="M52 60 L155 28 L275 45 L408 32" stroke="url(#gg-line)" strokeWidth="2" strokeOpacity="0.85" />
                <path d="M52 60 L155 92 L275 82 L408 32" stroke="#C98AFF" strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.5" />
                <path d="M155 28 L275 82" stroke="#8B2CF5" strokeWidth="1.25" strokeOpacity="0.45" />
                <path d="M155 92 L275 45" stroke="#8B2CF5" strokeWidth="1.25" strokeOpacity="0.45" />

                {/* Nodes */}
                <circle cx="52" cy="60" r="8" fill="#5B19C9" stroke="#E8D5FF" strokeWidth="2" />
                <circle cx="155" cy="28" r="7" fill="#8B2CF5" stroke="#E8D5FF" strokeWidth="2" />
                <circle cx="155" cy="92" r="7" fill="#8B2CF5" stroke="#C98AFF" strokeWidth="2" />
                <circle cx="275" cy="45" r="8" fill="#A855F7" stroke="#FAF8FF" strokeWidth="2" />
                <circle cx="275" cy="82" r="6" fill="#140D20" stroke="#C98AFF" strokeWidth="2" />
                <circle cx="408" cy="32" r="10" fill="#D7FF00" />

                {/* Labels */}
                <text x="52" y="88" textAnchor="middle" fill="#E8D5FF" fontSize="10" fontFamily="monospace">
                  Goal
                </text>
                <text x="155" y="14" textAnchor="middle" fill="#C98AFF" fontSize="10" fontFamily="monospace">
                  Systems
                </text>
                <text x="155" y="112" textAnchor="middle" fill="#C98AFF" fontSize="10" fontFamily="monospace">
                  APIs
                </text>
                <text x="275" y="28" textAnchor="middle" fill="#FAF8FF" fontSize="10" fontFamily="monospace">
                  Evidence
                </text>
                <text x="408" y="60" textAnchor="middle" fill="#D7FF00" fontSize="10" fontFamily="monospace">
                  Ready
                </text>
              </svg>
              <div className="mt-2 flex items-center justify-between text-xs font-mono text-[#C98AFF]">
                <span>4 connected domains · Live readiness score</span>
                <span className="text-[#D7FF00] inline-flex items-center gap-1">
                  Open in workspace <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </Card>

          {/* Large Feature 2: AI Mentor (spans 2 columns, violet-tinted) */}
          <Card
            variant="default"
            padding="none"
            interactive
            onClick={() => onLaunchWorkspace('mentor')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onLaunchWorkspace('mentor');
              }
            }}
            className="feature-bento-card lg:col-span-2 group relative overflow-hidden p-7 sm:p-8 flex flex-col justify-between min-h-[340px] bg-gradient-to-br from-[#F3EEFF] via-[#FAF8FF] to-[#E8D5FF]/70 dark:from-[#1D1230] dark:via-[#140D20] dark:to-[#24133D] border border-[#8B2CF5]/25"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#5B19C9] dark:text-[#C98AFF] mb-3">
                  <Bot className="w-3.5 h-3.5 text-[#8B2CF5] dark:text-[#D7FF00]" />
                  <span>Core System · 02</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-2.5">
                  AI Mentor
                </h3>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md leading-relaxed">
                  Context-aware guidance that reads your Growth Graph—challenging assumptions,
                  explaining trade-offs, and suggesting your next concrete step.
                </p>
              </div>
              <span className="shrink-0 w-9 h-9 rounded-full bg-[#8B2CF5]/10 border border-[#8B2CF5]/25 flex items-center justify-center text-[#5B19C9] dark:text-[#E8D5FF] group-hover:bg-[#8B2CF5] group-hover:text-white transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>

            {/* Decorative Prompt / Response Preview */}
            <div className="mt-6 space-y-2.5 rounded-xl bg-white/85 dark:bg-[#090511]/75 border border-[#8B2CF5]/20 p-4 shadow-sm">
              <div className="flex items-start gap-2.5">
                <span className="shrink-0 px-2 py-0.5 rounded bg-[#E8D5FF] dark:bg-[#8B2CF5]/25 text-[#5B19C9] dark:text-[#E8D5FF] font-mono text-[10px] uppercase">
                  You
                </span>
                <p className="text-xs sm:text-sm text-[var(--text-primary)] font-medium">
                  I keep stalling on system design trade-offs. What should I practice next?
                </p>
              </div>
              <div className="h-px bg-[#8B2CF5]/15" />
              <div className="flex items-start gap-2.5">
                <span className="shrink-0 px-2 py-0.5 rounded bg-[#090511] dark:bg-[#D7FF00] text-[#D7FF00] dark:text-[#090511] font-mono text-[10px] uppercase inline-flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5" /> Mentor
                </span>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  Your <span className="font-semibold text-[#5B19C9] dark:text-[#C98AFF]">Caching &amp; Consistency</span>{' '}
                  node is still self-declared. Let&apos;s run a 12-minute read-heavy feed drill and log
                  your decision notes to your portfolio.
                </p>
              </div>
              <div className="pt-1 flex items-center justify-between text-xs font-mono text-[#5B19C9] dark:text-[#C98AFF]">
                <span>Socratic · Coach · Reviewer modes</span>
                <span className="inline-flex items-center gap-1 font-semibold">
                  Open in workspace <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </Card>

          {/* 4 Smaller Feature Cards */}
          {SMALL_FEATURES.map((item) => (
            <Card
              key={item.id}
              variant="default"
              padding="md"
              interactive
              onClick={() => onLaunchWorkspace(item.screen)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onLaunchWorkspace(item.screen);
                }
              }}
              className="feature-bento-card group flex flex-col justify-between min-h-[250px]"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className={`w-10 h-10 rounded-[10px] flex items-center justify-center ${item.accent}`}>
                    {item.icon}
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {item.eyebrow}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
                <span className="font-mono text-[var(--text-muted)]">{item.metric}</span>
                <span className="inline-flex items-center gap-1 font-medium text-[#8B2CF5] dark:text-[#C98AFF] group-hover:translate-x-0.5 transition-transform">
                  Open in workspace <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
