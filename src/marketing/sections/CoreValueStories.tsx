import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle2, Compass, Layers, ShieldCheck, Eye } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { AppScreen } from '../../context/WorkspaceContext';
import { Badge, Card } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';

gsap.registerPlugin(ScrollTrigger);

interface CoreValueStoriesProps {
  onLaunchWorkspace: (screen?: AppScreen) => void;
}

interface ValueStory {
  number: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  screen: AppScreen;
  image: string;
  imageAlt: string;
  icon: React.FC<{ className?: string }>;
  caption: string;
}

const VALUE_STORIES: ValueStory[] = [
  {
    number: '01',
    tag: 'Clarity',
    title: 'Know where you actually stand.',
    subtitle: 'Diagnostic precision over guesswork.',
    description:
      'Stop relying on vague self-ratings or scattered course completion bars. Prabodha maps your real capability across core concepts, applied depth, and blind spots so your baseline is undeniable.',
    highlights: [
      'Granular skill calibration across sub-domains',
      'Instant gap detection before you waste weeks',
    ],
    ctaLabel: 'Inspect Your Skill Map',
    screen: 'skills',
    image: '/assets/mascots/robot-idea.png',
    imageAlt: 'Prabodha AI mascot illuminating skill clarity',
    icon: Eye,
    caption: 'Baseline Calibration Engine',
  },
  {
    number: '02',
    tag: 'Direction',
    title: 'Compare real career paths.',
    subtitle: 'See the distance between now and next.',
    description:
      'Evaluate target roles side-by-side against live capability benchmarks. Understand exactly which skills transfer, which gaps matter most, and how much effort each path truly requires.',
    highlights: [
      'Side-by-side role readiness scoring',
      'Transferable strength & gap weighting',
    ],
    ctaLabel: 'Compare Career Paths',
    screen: 'career',
    image: '/assets/mascots/robot-compass.png',
    imageAlt: 'Prabodha AI mascot navigating career direction with a compass',
    icon: Compass,
    caption: 'Role-Fit Trajectory',
  },
  {
    number: '03',
    tag: 'Execution',
    title: 'Turn gaps into sequenced action.',
    subtitle: 'Every week engineered for momentum.',
    description:
      'Insight without execution stalls. Prabodha converts your skill gaps into a prioritized, dependency-aware roadmap with bite-sized learning sprints, practice labs, and milestone checkpoints.',
    highlights: [
      'Dependency-ordered weekly milestones',
      'Adaptive pacing that responds to your progress',
    ],
    ctaLabel: 'Open Execution Roadmap',
    screen: 'roadmap',
    image: '/assets/mascots/student-laptop-success.jpg',
    imageAlt: 'Learner executing a sequenced roadmap on laptop',
    icon: Layers,
    caption: 'Sequenced Sprint Planner',
  },
  {
    number: '04',
    tag: 'Proof',
    title: 'Show work, not just claims.',
    subtitle: 'Evidence-backed credibility.',
    description:
      'Certificates fade; verified artifacts speak. Package your completed projects, assessment scores, and mentor-reviewed milestones into a living proof portfolio that employers and evaluators trust.',
    highlights: [
      'Verified project & assessment evidence ledger',
      'Shareable proof links tied to real capabilities',
    ],
    ctaLabel: 'Build Proof Portfolio',
    screen: 'portfolio',
    image: '/assets/mascots/student-stand-thumb.png',
    imageAlt: 'Student standing confidently with verified proof',
    icon: ShieldCheck,
    caption: 'Verified Evidence Ledger',
  },
];

export const CoreValueStories: React.FC<CoreValueStoriesProps> = ({ onLaunchWorkspace }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useTheme();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.value-header-item', {
        y: 24,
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

      gsap.fromTo(
        '.value-progress-fill',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: '.value-stories-track',
            start: 'top 70%',
            end: 'bottom 75%',
            scrub: 0.6,
          },
        }
      );

      const blocks = gsap.utils.toArray<HTMLElement>('.value-story-block');
      blocks.forEach((block) => {
        gsap.from(block, {
          y: 36,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: block,
            start: 'top 82%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="value-stories"
      className="relative py-24 sm:py-32 bg-[var(--bg-subtle)]/60 dark:bg-[#0D0817] text-[var(--text-primary)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 sm:mb-24">
          <div className="value-header-item mb-4">
            <Badge tone="violet" dot>
              <span className="font-mono uppercase tracking-wider text-[10px]">
                04 · Core Value Narratives
              </span>
            </Badge>
          </div>
          <h2 className="value-header-item font-display text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight leading-[1.12]">
            From Uncertain Effort to{' '}
            <span className="text-[#8B2CF5] dark:text-[#C98AFF]">Verified Outcome</span>
          </h2>
          <p className="value-header-item mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            Four connected pillars replace fragmented learning with a single, evidence-driven
            progression system.
          </p>
        </div>

        {/* Stories Track with Vertical Progress Line */}
        <div className="value-stories-track relative pl-8 sm:pl-12 lg:pl-16">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 lg:left-5 top-4 bottom-4 w-[2px] bg-[#8B2CF5]/15 dark:bg-[#C98AFF]/15 rounded-full"
          >
            <div className="value-progress-fill w-full h-full bg-gradient-to-b from-[#8B2CF5] via-[#A855F7] to-[#D7FF00] rounded-full" />
          </div>

          <div className="space-y-20 sm:space-y-28">
            {VALUE_STORIES.map((story, idx) => {
              const isReversed = idx % 2 === 1;
              const Icon = story.icon;

              return (
                <div key={story.number} className="value-story-block relative">
                  {/* Glowing Spine Dot */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-[29px] sm:-left-[39px] lg:-left-[51px] top-6 w-4 h-4 rounded-full bg-[#8B2CF5] ring-4 ring-[#E8D5FF] dark:ring-[#8B2CF5]/30 shadow-[0_0_16px_rgba(139,44,245,0.75)] flex items-center justify-center"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D7FF00]" />
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    {/* Text Column */}
                    <div
                      className={`lg:col-span-6 ${
                        isReversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <Badge tone="violet">
                          <Icon className="w-3 h-3" />
                          <span>{story.tag}</span>
                        </Badge>
                        <span className="font-mono text-xs text-[var(--text-muted)]">
                          PILLAR {story.number}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight leading-tight text-[var(--text-primary)]">
                        {story.title}
                      </h3>
                      <p className="mt-1.5 font-display text-base font-semibold text-[#8B2CF5] dark:text-[#C98AFF]">
                        {story.subtitle}
                      </p>

                      <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed">
                        {story.description}
                      </p>

                      <ul className="mt-6 space-y-2.5">
                        {story.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#8B2CF5] dark:text-[#D7FF00] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7">
                        <Button
                          variant="primary"
                          size="md"
                          rightIcon={<ArrowRight className="w-4 h-4" />}
                          onClick={() => onLaunchWorkspace(story.screen)}
                        >
                          {story.ctaLabel}
                        </Button>
                      </div>
                    </div>

                    {/* Visual Column */}
                    <div
                      className={`lg:col-span-6 ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <Card
                        variant="elevated"
                        padding="none"
                        className="group relative overflow-hidden border border-[#8B2CF5]/20 dark:border-[#C98AFF]/20 bg-gradient-to-br from-[#FAF8FF] via-[#F3EEFF] to-[#E8D5FF]/60 dark:from-[#140D20] dark:via-[#1B102E] dark:to-[#090511]"
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -bottom-12 -right-12 w-56 h-56 rounded-full bg-[#8B2CF5]/20 blur-3xl group-hover:bg-[#A855F7]/30 transition-colors duration-500"
                        />

                        {/* Top Editorial Window Bar */}
                        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--border-subtle)] bg-white/50 dark:bg-[#090511]/50 backdrop-blur-sm">
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#8B2CF5]" />
                            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                              {story.caption}
                            </span>
                          </div>
                          <span className="font-mono text-[11px] font-semibold text-[#5B19C9] dark:text-[#D7FF00]">
                            #{story.number}
                          </span>
                        </div>

                        {/* Mascot Image Frame */}
                        <div className="relative h-[280px] sm:h-[320px] flex items-center justify-center p-6 overflow-hidden">
                          <img
                            src={story.image}
                            alt={story.imageAlt}
                            loading="lazy"
                            className="relative z-10 max-h-full w-auto max-w-full object-contain rounded-xl shadow-[0_16px_40px_-12px_rgba(9,5,17,0.28)] group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        </div>
                      </Card>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
