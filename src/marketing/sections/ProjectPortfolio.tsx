import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowDown,
  FolderKanban,
  Award,
  Lock,
  CheckCircle2,
  Clock,
  CircleDashed,
  ShieldCheck,
  FileCode2,
  ClipboardCheck,
  BookOpenText,
  Sparkles,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../../components/ui/Button';
import { Badge, Card } from '../../components/ui/DisplayPrimitives';
import { AppScreen } from '../../context/WorkspaceContext';

gsap.registerPlugin(ScrollTrigger);

interface KanbanTask {
  id: string;
  title: string;
  tag: string;
  due: string;
}

interface KanbanColumn {
  title: 'To Do' | 'In Progress' | 'Done';
  count: number;
  accentClass: string;
  icon: React.ReactNode;
  tasks: KanbanTask[];
}

const KANBAN_COLUMNS: KanbanColumn[] = [
  {
    title: 'To Do',
    count: 2,
    accentClass: 'text-[#8B2CF5] dark:text-[#C98AFF]',
    icon: <CircleDashed className="w-3.5 h-3.5 text-[#8B2CF5] dark:text-[#C98AFF]" />,
    tasks: [
      { id: 't1', title: 'Add keyboard focus traps', tag: 'A11y', due: 'Milestone 3' },
      { id: 't2', title: 'Write integration specs', tag: 'Testing', due: 'Milestone 4' },
    ],
  },
  {
    title: 'In Progress',
    count: 2,
    accentClass: 'text-[#5B19C9] dark:text-[#E8D5FF]',
    icon: <Clock className="w-3.5 h-3.5 text-[#A855F7]" />,
    tasks: [
      { id: 't3', title: 'Optimize state selector memoization', tag: 'Perf', due: 'Active' },
      { id: 't4', title: 'Build streaming response hook', tag: 'React', due: 'Review' },
    ],
  },
  {
    title: 'Done',
    count: 2,
    accentClass: 'text-emerald-600 dark:text-emerald-400',
    icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />,
    tasks: [
      { id: 't5', title: 'Design token contrast audit', tag: 'UI Sys', due: 'Verified' },
      { id: 't6', title: 'API error boundary fallback', tag: 'Resilience', due: 'Verified' },
    ],
  },
];

interface EvidencePreviewItem {
  id: string;
  title: string;
  type: 'Assessment' | 'Project' | 'Reflection';
  badgeTone: 'info' | 'violet' | 'lime';
  verified: boolean;
  visibility: 'Private' | 'Shareable';
  summary: string;
  timestamp: string;
}

const EVIDENCE_ITEMS: EvidencePreviewItem[] = [
  {
    id: 'e1',
    title: 'Resilient UI Architecture',
    type: 'Project',
    badgeTone: 'violet',
    verified: true,
    visibility: 'Private',
    summary: 'Completed 6/6 milestones with error boundary and token audit artifacts.',
    timestamp: 'Synced from Studio',
  },
  {
    id: 'e2',
    title: 'Async State & Concurrency Check',
    type: 'Assessment',
    badgeTone: 'info',
    verified: true,
    visibility: 'Private',
    summary: 'Scored 92% across race-condition debugging and cancellation patterns.',
    timestamp: 'Verified Rubric',
  },
  {
    id: 'e3',
    title: 'Architecture Tradeoff Note',
    type: 'Reflection',
    badgeTone: 'lime',
    verified: false,
    visibility: 'Private',
    summary: 'Documented why optimistic updates were deferred for billing mutations.',
    timestamp: 'Drafted Today',
  },
];

export const ProjectPortfolio: React.FC<{
  onLaunchWorkspace: (screen?: AppScreen) => void;
}> = ({ onLaunchWorkspace }) => {
  const { isDark, reducedMotion } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.pp-header', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.pp-panel', {
        y: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.pp-panels-wrap',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.pp-connector', {
        scale: 0.85,
        opacity: 0,
        duration: 0.5,
        delay: 0.25,
        ease: 'back.out(1.6)',
        scrollTrigger: {
          trigger: '.pp-panels-wrap',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const getTypeIcon = (type: EvidencePreviewItem['type']) => {
    switch (type) {
      case 'Project':
        return <FileCode2 className="w-3.5 h-3.5" />;
      case 'Assessment':
        return <ClipboardCheck className="w-3.5 h-3.5" />;
      case 'Reflection':
        return <BookOpenText className="w-3.5 h-3.5" />;
    }
  };

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className={`relative py-20 sm:py-28 overflow-hidden ${
        isDark ? 'bg-[#090511] text-[#FAF8FF]' : 'bg-[#FAF8FF] text-[#090511]'
      }`}
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/3 h-80 opacity-40 blur-3xl"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(139, 44, 245, 0.18), transparent)'
            : 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(201, 138, 255, 0.25), transparent)',
        }}
      />

      <div className="relative max-w-[1280px] mx-auto px-5 sm:px-6">
        {/* Section Header */}
        <div className="pp-header max-w-3xl mx-auto text-center mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Badge tone="violet" dot>
              <span className="font-mono uppercase tracking-wider text-[11px]">
                Section 11 · Studio to Proof
              </span>
            </Badge>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.12] mb-4">
            Project Studio &amp; Evidence Portfolio
          </h2>
          <p
            className={`text-base sm:text-lg leading-relaxed max-w-2xl mx-auto ${
              isDark ? 'text-[#C98AFF]/80' : 'text-[#4B3F63]'
            }`}
          >
            Every shipped milestone in Project Studio feeds directly into your Evidence Portfolio.
            Keep your work private by default while you refine it, then share verified proof only
            when you are ready.
          </p>
        </div>

        {/* Side-by-side panels with connecting flow badge */}
        <div className="pp-panels-wrap relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-5 items-stretch">
          {/* Left Panel: Project Studio */}
          <Card
            variant={isDark ? 'dark' : 'elevated'}
            padding="lg"
            className="pp-panel lg:col-span-6 flex flex-col justify-between relative overflow-hidden"
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#8B2CF5]/15 border border-[#8B2CF5]/30 flex items-center justify-center text-[#8B2CF5] dark:text-[#C98AFF]">
                    <FolderKanban className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#8B2CF5] dark:text-[#C98AFF] block">
                      Workspace 01
                    </span>
                    <h3 className="font-display text-xl font-bold tracking-tight">
                      Project Studio
                    </h3>
                  </div>
                </div>
                <Badge tone="neutral">
                  <span className="font-mono text-[11px]">3 Milestones</span>
                </Badge>
              </div>

              <p
                className={`text-sm mb-6 ${
                  isDark ? 'text-[#E8D5FF]/75' : 'text-[#52466B]'
                }`}
              >
                Break real-world builds into scoped tasks, ship against clear acceptance criteria,
                and turn completed deliverables into structured proof.
              </p>

              {/* Stylized 3-Column Kanban */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {KANBAN_COLUMNS.map((col) => (
                  <div
                    key={col.title}
                    className={`rounded-xl p-3 border ${
                      isDark
                        ? 'bg-[#090511]/80 border-[#C98AFF]/15'
                        : 'bg-[#FAF8FF] border-[#8B2CF5]/15'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-current/10">
                      <div className="flex items-center gap-1.5">
                        {col.icon}
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wide">
                          {col.title}
                        </span>
                      </div>
                      <span
                        className={`font-mono text-[10px] px-1.5 py-0.5 rounded ${
                          isDark ? 'bg-[#140D20] text-[#C98AFF]' : 'bg-[#E8D5FF]/60 text-[#5B19C9]'
                        }`}
                      >
                        {col.count}
                      </span>
                    </div>

                    <div className="space-y-2">
                      {col.tasks.map((task) => (
                        <div
                          key={task.id}
                          className={`rounded-lg p-2.5 border text-left transition-colors ${
                            isDark
                              ? 'bg-[#140D20] border-[#C98AFF]/15 hover:border-[#8B2CF5]/50'
                              : 'bg-white border-[#8B2CF5]/12 shadow-xs hover:border-[#8B2CF5]/40'
                          }`}
                        >
                          <p className="text-xs font-medium leading-snug mb-2">{task.title}</p>
                          <div className="flex items-center justify-between gap-1">
                            <span
                              className={`font-mono text-[10px] px-1.5 py-0.5 rounded ${
                                isDark
                                  ? 'bg-[#8B2CF5]/20 text-[#E8D5FF]'
                                  : 'bg-[#E8D5FF]/70 text-[#5B19C9]'
                              }`}
                            >
                              {task.tag}
                            </span>
                            <span
                              className={`font-mono text-[10px] ${
                                col.title === 'Done'
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : isDark
                                  ? 'text-[#C98AFF]/70'
                                  : 'text-[#6E6188]'
                              }`}
                            >
                              {task.due}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-current/10 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs text-[#8B2CF5] dark:text-[#C98AFF] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Done tasks auto-attach artifacts
              </span>
              <Button
                variant="primary"
                size="md"
                rightIcon={<ArrowRight className="w-4 h-4" />}
                onClick={() => onLaunchWorkspace('projects')}
              >
                Build Projects
              </Button>
            </div>
          </Card>

          {/* Center Connecting Flow Badge (Desktop overlay / Mobile inline) */}
          <div className="pp-connector flex lg:hidden items-center justify-center -my-2 z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D7FF00] text-[#090511] font-mono text-xs font-semibold shadow-md border border-[#090511]/10">
              <ArrowDown className="w-3.5 h-3.5" />
              <span>Feeds Evidence</span>
            </div>
          </div>

          <div className="pp-connector hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
            <div className="flex flex-col items-center gap-1 px-3 py-2 rounded-2xl bg-[#D7FF00] text-[#090511] font-mono text-[11px] font-bold shadow-lg border-2 border-[#090511]/10">
              <ArrowRight className="w-4 h-4" />
              <span className="whitespace-nowrap">Auto-Sync</span>
            </div>
          </div>

          {/* Right Panel: Evidence Portfolio */}
          <Card
            variant={isDark ? 'dark' : 'elevated'}
            padding="lg"
            className="pp-panel lg:col-span-6 flex flex-col justify-between relative overflow-hidden"
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#D7FF00]/20 border border-[#D7FF00]/40 flex items-center justify-center text-[#5B19C9] dark:text-[#D7FF00]">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#8B2CF5] dark:text-[#C98AFF] block">
                      Workspace 02
                    </span>
                    <h3 className="font-display text-xl font-bold tracking-tight">
                      Evidence Portfolio
                    </h3>
                  </div>
                </div>
                <Badge tone="neutral">
                  <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                    <Lock className="w-3 h-3" /> Private by default
                  </span>
                </Badge>
              </div>

              <p
                className={`text-sm mb-6 ${
                  isDark ? 'text-[#E8D5FF]/75' : 'text-[#52466B]'
                }`}
              >
                Combine completed projects, verified assessments, and technical reflections into
                one credible record—private until you choose to publish a link.
              </p>

              {/* Evidence Cards Grid */}
              <div className="space-y-3">
                {EVIDENCE_ITEMS.map((item) => (
                  <div
                    key={item.id}
                    className={`rounded-xl p-3.5 border transition-colors ${
                      isDark
                        ? 'bg-[#090511]/80 border-[#C98AFF]/15 hover:border-[#8B2CF5]/50'
                        : 'bg-[#FAF8FF] border-[#8B2CF5]/15 hover:border-[#8B2CF5]/40'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2">
                        <Badge tone={item.badgeTone}>
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider">
                            {getTypeIcon(item.type)}
                            {item.type}
                          </span>
                        </Badge>
                        <h4 className="font-display text-sm font-semibold">{item.title}</h4>
                      </div>

                      <div className="flex items-center gap-2">
                        {item.verified ? (
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            Verified
                          </span>
                        ) : (
                          <span
                            className={`inline-flex items-center gap-1 font-mono text-[11px] ${
                              isDark ? 'text-[#C98AFF]/70' : 'text-[#6E6188]'
                            }`}
                          >
                            <Clock className="w-3.5 h-3.5" />
                            Pending Review
                          </span>
                        )}
                      </div>
                    </div>

                    <p
                      className={`text-xs leading-relaxed mb-2 ${
                        isDark ? 'text-[#E8D5FF]/70' : 'text-[#52466B]'
                      }`}
                    >
                      {item.summary}
                    </p>

                    <div className="flex items-center justify-between font-mono text-[10px] opacity-75">
                      <span>{item.timestamp}</span>
                      <span className="inline-flex items-center gap-1">
                        <Lock className="w-2.5 h-2.5" />
                        {item.visibility}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-current/10 flex flex-wrap items-center justify-between gap-3">
              <span
                className={`font-mono text-xs flex items-center gap-1.5 ${
                  isDark ? 'text-[#E8D5FF]/75' : 'text-[#52466B]'
                }`}
              >
                <Lock className="w-3.5 h-3.5 text-[#8B2CF5] dark:text-[#C98AFF]" />
                You control what becomes public
              </span>
              <Button
                variant="lime"
                size="md"
                rightIcon={<ArrowRight className="w-4 h-4" />}
                onClick={() => onLaunchWorkspace('portfolio')}
              >
                View Portfolio
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
