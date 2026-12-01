import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Bot, Clock, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { Badge } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { AppScreen } from '../../context/WorkspaceContext';

gsap.registerPlugin(ScrollTrigger);

interface FutureVisionProps {
  onLaunchWorkspace: (screen?: AppScreen) => void;
}

interface FutureFeature {
  title: string;
  status: string;
  description: string;
  icon: React.ReactNode;
  tag: string;
}

const FUTURE_FEATURES: FutureFeature[] = [
  {
    title: 'Personal AI Agents',
    status: 'In Development',
    description:
      'Autonomous study & research companions that help organize learning tasks, surface relevant readings, and prepare structured review briefs.',
    icon: <Bot className="w-5 h-5 text-[#C98AFF]" />,
    tag: 'PHASE 02 · AUTONOMOUS WORKFLOWS',
  },
  {
    title: 'Peer Collaboration',
    status: 'Coming Soon',
    description:
      'Connect with others on similar growth paths for focused study sprints, structured project critiques, and shared accountability.',
    icon: <Users className="w-5 h-5 text-[#C98AFF]" />,
    tag: 'PHASE 02 · COHORT NETWORKS',
  },
  {
    title: 'Employer Verification',
    status: 'Coming Soon',
    description:
      'Optional cryptographic & mentor-backed verification for your evidence portfolio so hiring teams can inspect authentic proof of work.',
    icon: <ShieldCheck className="w-5 h-5 text-[#D7FF00]" />,
    tag: 'PHASE 03 · TRUSTED CREDENTIALS',
  },
];

export const FutureVision: React.FC<FutureVisionProps> = ({ onLaunchWorkspace }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useTheme();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.vision-card',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
      gsap.fromTo(
        '.vision-mascot',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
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
      id="future-vision"
      className="relative py-24 sm:py-32 bg-[#090511] text-[#FAF8FF] overflow-hidden"
    >
      {/* Atmospheric Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 w-[520px] h-[520px] rounded-full bg-[#8B2CF5]/15 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/6 w-[380px] h-[380px] rounded-full bg-[#5B19C9]/20 blur-[120px]"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Narrative + Mascot Visual Anchor */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C98AFF]/25 bg-[#140D20] px-3 py-1 text-xs font-mono uppercase tracking-wider text-[#E8D5FF]">
              <Sparkles className="w-3.5 h-3.5 text-[#D7FF00]" />
              <span>Roadmap · Transparently Built</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1]">
              The Future of Personal Growth
            </h2>

            <p className="text-base text-[#FAF8FF]/75 leading-relaxed">
              Today&apos;s workspace already gives you the Growth Graph, AI Mentor, Skill
              Intelligence, and Evidence Portfolio. Here is what we are actively building next—shared
              honestly, without vaporware promises.
            </p>

            {/* Mascot Anchor Card */}
            <div className="vision-mascot relative mt-6 rounded-2xl bg-[#140D20]/90 border border-white/10 p-5 flex items-center gap-5">
              <div className="relative shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-[#090511] border border-[#C98AFF]/20 overflow-hidden flex items-center justify-center">
                <img
                  src="/assets/mascots/robot-compass.png"
                  alt="Prabodha AI compass mascot"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain p-1.5"
                />
              </div>
              <div className="space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#D7FF00]">
                  Guided Horizon
                </span>
                <p className="text-sm text-[#FAF8FF]/85 leading-snug">
                  Explore what&apos;s live right now in the interactive prototype while we shape
                  these upcoming capabilities.
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onLaunchWorkspace('roadmap')}
                  rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                  className="!px-0 !h-auto text-[#C98AFF] hover:text-[#D7FF00] hover:!bg-transparent"
                >
                  View live workspace roadmap
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column: 3 Translucent Coming-Soon Cards */}
          <div className="lg:col-span-7 space-y-4">
            {FUTURE_FEATURES.map((item) => (
              <div
                key={item.title}
                className="vision-card rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 hover:border-[#C98AFF]/35 transition-colors p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#8B2CF5]/20 border border-[#C98AFF]/25 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-widest text-[#C98AFF]/80">
                        {item.tag}
                      </span>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#FAF8FF]">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <Badge
                    tone={item.status === 'In Development' ? 'lime' : 'violet'}
                    className="!px-3 !py-1 font-mono uppercase tracking-wider text-[10px]"
                  >
                    <Clock className="w-3 h-3" />
                    {item.status}
                  </Badge>
                </div>

                <p className="text-sm sm:text-base text-[#FAF8FF]/75 leading-relaxed pl-0 sm:pl-[52px]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
