import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Target,
  GraduationCap,
  Rocket,
  Briefcase,
  RefreshCw,
  Infinity as InfinityIcon,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { AppScreen } from '../../context/WorkspaceContext';
import { Badge, Card } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';

gsap.registerPlugin(ScrollTrigger);

interface AudienceShowcaseProps {
  onLaunchWorkspace: (screen?: AppScreen) => void;
}

interface AudiencePersona {
  id: string;
  title: string;
  description: string;
  outcome: string;
  screen: AppScreen;
  icon: React.FC<{ className?: string }>;
  metric: string;
}

const PERSONAS: AudiencePersona[] = [
  {
    id: 'exam-aspirants',
    title: 'Exam Aspirants',
    description:
      'Turn sprawling syllabi into a sequenced mastery map with diagnostic checkpoints and timed recall drills.',
    outcome: 'Predictable Rank Readiness',
    screen: 'assessment',
    icon: Target,
    metric: '94% topic coverage clarity',
  },
  {
    id: 'college-students',
    title: 'College Students',
    description:
      'Bridge classroom theory and industry expectations by building verified project proof before graduation.',
    outcome: 'Internship-Ready Portfolio',
    screen: 'projects',
    icon: GraduationCap,
    metric: '3x faster skill validation',
  },
  {
    id: 'fresh-graduates',
    title: 'Fresh Graduates',
    description:
      'Replace generic resumes with a live capability graph and role-calibrated execution roadmaps.',
    outcome: 'High-Signal First Offer',
    screen: 'portfolio',
    icon: Rocket,
    metric: 'Role-fit score in 4 mins',
  },
  {
    id: 'working-professionals',
    title: 'Working Professionals',
    description:
      'Benchmark your current stack against senior role requirements and close high-leverage skill gaps.',
    outcome: 'Accelerated Promotion Path',
    screen: 'career',
    icon: Briefcase,
    metric: 'Targeted 6-week sprints',
  },
  {
    id: 'career-switchers',
    title: 'Career Switchers',
    description:
      'Translate transferable experience into adjacent domains with clear bridge milestones and proof artifacts.',
    outcome: 'De-risked Role Transition',
    screen: 'roadmap',
    icon: RefreshCw,
    metric: 'Transferable skill mapping',
  },
  {
    id: 'lifelong-learners',
    title: 'Lifelong Learners',
    description:
      'Maintain a living personal growth graph that compounds every course, project, and assessment over time.',
    outcome: 'Compounding Capability',
    screen: 'growth',
    icon: InfinityIcon,
    metric: 'Continuous graph memory',
  },
];

export const AudienceShowcase: React.FC<AudienceShowcaseProps> = ({ onLaunchWorkspace }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useTheme();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.audience-header-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.audience-card-item', {
        y: 34,
        opacity: 0,
        scale: 0.97,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.audience-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="audiences"
      className="relative py-24 sm:py-32 overflow-hidden bg-[var(--bg-base)] text-[var(--text-primary)]"
    >
      {/* Soft violet radial backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% 42%, rgba(139, 44, 245, 0.14) 0%, rgba(201, 138, 255, 0.06) 45%, transparent 75%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] w-[420px] h-[420px] rounded-full bg-[#8B2CF5]/10 blur-[120px]"
      />

      <div className="relative max-w-[1280px] mx-auto px-5 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <div className="audience-header-reveal mb-4">
              <Badge tone="violet" dot>
                <span className="font-mono uppercase tracking-wider text-[10px]">
                  03 · Who It&apos;s Built For
                </span>
              </Badge>
            </div>
            <h2 className="audience-header-reveal font-display text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight leading-[1.12] text-[var(--text-primary)]">
              Built for Every{' '}
              <span className="bg-gradient-to-r from-[#8B2CF5] via-[#A855F7] to-[#5B19C9] dark:from-[#C98AFF] dark:via-[#E8D5FF] dark:to-[#A855F7] bg-clip-text text-transparent">
                Growth Journey
              </span>
            </h2>
            <p className="audience-header-reveal mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              Whether you are preparing for a high-stakes exam or pivoting into a new technical
              domain, Prabodha adapts to your starting baseline and target outcome.
            </p>
          </div>

          <div className="audience-header-reveal shrink-0">
            <Button
              variant="secondary"
              size="md"
              rightIcon={<ArrowUpRight className="w-4 h-4" />}
              onClick={() => onLaunchWorkspace('overview')}
            >
              Explore Your Path
            </Button>
          </div>
        </div>

        {/* Cards: Horizontal snap row on mobile, 3-col grid on desktop */}
        <div className="audience-grid flex lg:grid lg:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-4 lg:pb-0 -mx-5 px-5 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 scrollbar-none">
          {PERSONAS.map((persona) => {
            const Icon = persona.icon;
            return (
              <Card
                key={persona.id}
                variant="glass"
                padding="lg"
                interactive
                onClick={() => onLaunchWorkspace(persona.screen)}
                className="audience-card-item group relative flex flex-col justify-between min-w-[290px] sm:min-w-[330px] lg:min-w-0 snap-center bg-white/75 dark:bg-[#140D20]/80 backdrop-blur-xl border border-[#8B2CF5]/15 dark:border-[#C98AFF]/15 hover:border-[#8B2CF5]/45 dark:hover:border-[#C98AFF]/40 hover:-translate-y-1.5 hover:shadow-[0_20px_48px_-12px_rgba(139,44,245,0.22)]"
              >
                <div>
                  {/* Top Row: Icon Badge + Metric */}
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8B2CF5] to-[#5B19C9] text-white flex items-center justify-center shadow-[0_8px_20px_-4px_rgba(139,44,245,0.45)] group-hover:scale-105 transition-transform duration-200">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[11px] text-[var(--text-muted)] bg-[var(--bg-subtle)] px-2.5 py-1 rounded-full border border-[var(--border-subtle)]">
                      {persona.metric}
                    </span>
                  </div>

                  {/* Title & 2-line Description */}
                  <h3 className="font-display text-xl font-bold text-[var(--text-primary)] mb-2 group-hover:text-[#8B2CF5] dark:group-hover:text-[#C98AFF] transition-colors">
                    {persona.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                    {persona.description}
                  </p>
                </div>

                {/* Footer: Target Outcome Pill */}
                <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#E8D5FF]/70 text-[#5B19C9] dark:bg-[#8B2CF5]/20 dark:text-[#E8D5FF] border border-[#8B2CF5]/20">
                    <Sparkles className="w-3 h-3 text-[#8B2CF5] dark:text-[#C98AFF]" />
                    {persona.outcome}
                  </span>
                  <span className="w-7 h-7 rounded-full flex items-center justify-center text-[var(--text-muted)] group-hover:bg-[#8B2CF5] group-hover:text-white transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
