import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Compass,
  Map,
  MessageSquare,
  Sparkles,
  Target,
} from 'lucide-react';
import { AppScreen } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../../components/ui/Button';
import { Badge, Card } from '../../components/ui/DisplayPrimitives';

gsap.registerPlugin(ScrollTrigger);

type MentorModeKey = 'Learn' | 'Practice' | 'Evaluate' | 'Plan' | 'Reflect';

interface ChatBubble {
  id: string;
  sender: 'user' | 'mentor';
  time: string;
  text: string;
  contextTag?: string;
}

interface MentorModeConfig {
  key: MentorModeKey;
  icon: React.ReactNode;
  tagline: string;
  bubbles: ChatBubble[];
}

const MENTOR_MODES: MentorModeConfig[] = [
  {
    key: 'Learn',
    icon: <BookOpen className="w-3.5 h-3.5" />,
    tagline: 'Concept breakdowns anchored to your active skill gaps',
    bubbles: [
      {
        id: 'l-1',
        sender: 'user',
        time: '10:14 AM',
        text: 'My System Design score is at 45%, and I keep getting stuck on distributed caching trade-offs for my target role.',
      },
      {
        id: 'l-2',
        sender: 'mentor',
        time: '10:14 AM',
        contextTag: 'Growth Graph • Target: Staff Frontend Engineer (80% target)',
        text: 'Looking at your Growth Graph, your React Architecture (72%) is already strong, so we can anchor caching to patterns you know—like stale-while-revalidate—before scaling out to Redis invalidation.',
      },
      {
        id: 'l-3',
        sender: 'user',
        time: '10:15 AM',
        text: 'That helps. Should I start with write-through or cache-aside first?',
      },
      {
        id: 'l-4',
        sender: 'mentor',
        time: '10:15 AM',
        contextTag: 'Recommended Lesson • 8 min read',
        text: 'Start with cache-aside. It solves 80% of read-heavy bottlenecks you’ll face in Staff-level architecture reviews. I’ve queued a 3-step visual breakdown in your Learn tab.',
      },
    ],
  },
  {
    key: 'Practice',
    icon: <Code2 className="w-3.5 h-3.5" />,
    tagline: 'Targeted drills calibrated to your weakest competencies',
    bubbles: [
      {
        id: 'p-1',
        sender: 'user',
        time: '10:18 AM',
        text: 'Give me a realistic drill to close my Testing gap before Friday’s milestone.',
      },
      {
        id: 'p-2',
        sender: 'mentor',
        time: '10:18 AM',
        contextTag: 'Growth Graph • Testing: 38% (User Declared)',
        text: 'Since Testing is still marked User Declared without verified evidence, let’s run a 12-minute integration test scenario on async race conditions in React hooks.',
      },
      {
        id: 'p-3',
        sender: 'user',
        time: '10:19 AM',
        text: 'Ready. Can we focus on mocking network retries cleanly?',
      },
      {
        id: 'p-4',
        sender: 'mentor',
        time: '10:19 AM',
        contextTag: 'Drill Queued • Assessment Supported',
        text: 'Loaded. Complete the 2 edge-case assertions and your Testing provenance will upgrade from User Declared to Assessment Supported.',
      },
    ],
  },
  {
    key: 'Evaluate',
    icon: <CheckCircle2 className="w-3.5 h-3.5" />,
    tagline: 'Honest readiness checks against role benchmarks',
    bubbles: [
      {
        id: 'e-1',
        sender: 'user',
        time: '10:22 AM',
        text: 'Am I actually ready to apply for Senior Full-Stack roles this month?',
      },
      {
        id: 'e-2',
        sender: 'mentor',
        time: '10:22 AM',
        contextTag: 'Role Readiness • 74% Match',
        text: 'Your TypeScript (85%) and React Architecture (72%) meet the bar. However, Node.js APIs (60% vs 85% target) and System Design (45%) are your two remaining blockers.',
      },
      {
        id: 'e-3',
        sender: 'user',
        time: '10:23 AM',
        text: 'Which one gives me the fastest credibility boost?',
      },
      {
        id: 'e-4',
        sender: 'mentor',
        time: '10:23 AM',
        contextTag: 'Evidence Gap Detected',
        text: 'Ship one rate-limited Node.js gateway artifact with load-test metrics. That turns inferred skill into Evidence Supported proof.',
      },
    ],
  },
  {
    key: 'Plan',
    icon: <Map className="w-3.5 h-3.5" />,
    tagline: 'Adaptive weekly roadmaps built around your schedule',
    bubbles: [
      {
        id: 'pl-1',
        sender: 'user',
        time: '10:26 AM',
        text: 'I only have 5 hours this week. How should I split my prep?',
      },
      {
        id: 'pl-2',
        sender: 'mentor',
        time: '10:26 AM',
        contextTag: 'Roadmap Sync • Week 4 of 8',
        text: 'Given your Staff Frontend target, spend 2.5 hrs on System Design caching patterns, 1.5 hrs on a timed Node.js API diagnostic, and 1 hr documenting your last project.',
      },
      {
        id: 'pl-3',
        sender: 'user',
        time: '10:27 AM',
        text: 'Can you push my Testing milestone to next week?',
      },
      {
        id: 'pl-4',
        sender: 'mentor',
        time: '10:27 AM',
        contextTag: 'Roadmap Updated',
        text: 'Done—shifted Testing drills to Week 5 while keeping your target readiness date on track.',
      },
    ],
  },
  {
    key: 'Reflect',
    icon: <Compass className="w-3.5 h-3.5" />,
    tagline: 'Structured retrospectives that capture real growth',
    bubbles: [
      {
        id: 'r-1',
        sender: 'user',
        time: '10:30 AM',
        text: 'I finished the API gateway build, though debugging auth middleware took twice as long as expected.',
      },
      {
        id: 'r-2',
        sender: 'mentor',
        time: '10:30 AM',
        contextTag: 'Reflection Logged • Portfolio Drafted',
        text: 'That friction is valuable signal. What specific assumption about JWT token rotation slowed you down?',
      },
      {
        id: 'r-3',
        sender: 'user',
        time: '10:31 AM',
        text: 'I didn’t account for concurrent refresh requests in-flight.',
      },
      {
        id: 'r-4',
        sender: 'mentor',
        time: '10:31 AM',
        contextTag: 'Growth Graph Updated • +6% Node.js APIs',
        text: 'Captured. I’ve added that takeaway to your engineering case study and updated your Node.js APIs node with verified project evidence.',
      },
    ],
  },
];

export const AIMentorShowcase: React.FC<{ onLaunchWorkspace: (screen?: AppScreen) => void }> = ({
  onLaunchWorkspace,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useTheme();
  const [activeMode, setActiveMode] = useState<MentorModeKey>('Learn');

  const currentConfig =
    MENTOR_MODES.find((m) => m.key === activeMode) ?? MENTOR_MODES[0];

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.mentor-bubble', {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.mentor-chat-window',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="ai-mentor"
      className="relative py-20 lg:py-28 overflow-hidden bg-gradient-to-b from-[#FAF8FF] via-[#F3EEFF]/75 to-[#FAF8FF] dark:from-[#090511] dark:via-[#140D20] dark:to-[#090511]"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 right-0 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#8B2CF5]/10 dark:bg-[#8B2CF5]/20 blur-[130px] pointer-events-none"
      />

      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Side: Editorial Narrative & Mode Pills */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#8B2CF5] dark:text-[#C98AFF] font-semibold">
                07 / Contextual AI Mentor
              </span>
              <Badge tone="violet" dot>
                Graph-Aware
              </Badge>
            </div>

            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.1] tracking-tight text-[#090511] dark:text-[#FAF8FF]">
              Your Contextual{' '}
              <span className="text-[#8B2CF5] dark:text-[#C98AFF]">AI Mentor</span>
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-[#4A3E63] dark:text-[#C9BFE0]">
              Not a generic chatbot. Your mentor reads your live Growth Graph, active target role,
              and verified evidence—adapting every answer to what you know and what you need next.
            </p>

            {/* 5 Interactive Mentor Mode Pills */}
            <div className="space-y-2.5 pt-1">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#6E618C] dark:text-[#A598C4]">
                Select mentor mode to preview
              </div>
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Mentor modes">
                {MENTOR_MODES.map((mode) => {
                  const isActive = mode.key === activeMode;
                  return (
                    <button
                      key={mode.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveMode(mode.key)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B2CF5] ${
                        isActive
                          ? 'bg-[#8B2CF5] text-white shadow-sm ring-2 ring-[#8B2CF5]/30'
                          : 'bg-white/80 dark:bg-[#140D20] text-[#4A3E63] dark:text-[#C9BFE0] border border-[#8B2CF5]/20 hover:border-[#8B2CF5]/50 hover:text-[#8B2CF5] dark:hover:text-[#E8D5FF]'
                      }`}
                    >
                      {mode.icon}
                      <span>{mode.key}</span>
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-[#6E618C] dark:text-[#A598C4] flex items-center gap-1.5 pt-0.5">
                <Sparkles className="w-3.5 h-3.5 text-[#8B2CF5] dark:text-[#C98AFF] shrink-0" />
                <span>{currentConfig.tagline}</span>
              </p>
            </div>

            <div className="pt-2">
              <Button
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="w-4 h-4" />}
                onClick={() => onLaunchWorkspace('mentor')}
              >
                Talk to Your Mentor
              </Button>
            </div>
          </div>

          {/* Right Side: Simulated Chat UI Mockup */}
          <div className="lg:col-span-7">
            <Card
              variant="elevated"
              padding="none"
              className="mentor-chat-window overflow-hidden border-[#8B2CF5]/20 dark:border-[#C98AFF]/20 bg-white/95 dark:bg-[#140D20]/95"
            >
              {/* Chat Header */}
              <div className="px-5 py-3.5 border-b border-[#8B2CF5]/15 dark:border-white/10 bg-[#FAF8FF] dark:bg-[#090511]/70 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8B2CF5] to-[#5B19C9] flex items-center justify-center text-white shadow-sm">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display font-bold text-sm text-[#090511] dark:text-[#FAF8FF]">
                        Prabodha Mentor
                      </span>
                      <Badge tone="lime" className="text-[10px] py-0 px-2">
                        {activeMode} Mode
                      </Badge>
                    </div>
                    <div className="font-mono text-[11px] text-[#6E618C] dark:text-[#A598C4] flex items-center gap-1.5">
                      <Target className="w-3 h-3 text-[#8B2CF5] dark:text-[#C98AFF]" />
                      <span>Context: Growth Graph • Staff Frontend Engineer</span>
                    </div>
                  </div>
                </div>
                <span className="font-mono text-[11px] text-[#8B2CF5] dark:text-[#C98AFF] bg-[#E8D5FF]/60 dark:bg-[#8B2CF5]/20 px-2.5 py-1 rounded-full">
                  Live Memory Synced
                </span>
              </div>

              {/* Chat Bubbles */}
              <div className="p-5 sm:p-6 space-y-4">
                {currentConfig.bubbles.map((bubble) => {
                  const isUser = bubble.sender === 'user';
                  return (
                    <div
                      key={bubble.id}
                      className={`mentor-bubble flex flex-col ${
                        isUser ? 'items-end' : 'items-start'
                      }`}
                    >
                      {bubble.contextTag && !isUser && (
                        <div className="mb-1.5 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#5B19C9] dark:text-[#C98AFF] bg-[#E8D5FF]/55 dark:bg-[#8B2CF5]/20 px-2.5 py-0.5 rounded-full border border-[#8B2CF5]/20">
                          <Sparkles className="w-2.5 h-2.5" />
                          <span>{bubble.contextTag}</span>
                        </div>
                      )}
                      <div
                        className={`max-w-[88%] sm:max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                          isUser
                            ? 'bg-[#8B2CF5] text-white rounded-br-sm shadow-sm'
                            : 'bg-[#F3EEFF]/80 dark:bg-[#1E1430] text-[#1D1530] dark:text-[#FAF8FF] border border-[#8B2CF5]/15 dark:border-[#C98AFF]/15 rounded-bl-sm'
                        }`}
                      >
                        {bubble.text}
                      </div>
                      <span className="mt-1 font-mono text-[10px] text-[#6E618C] dark:text-[#A598C4]">
                        {isUser ? 'You' : 'Prabodha'} • {bubble.time}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Simulated Composer Footer */}
              <div className="px-5 py-3 border-t border-[#8B2CF5]/10 dark:border-white/10 bg-[#FAF8FF]/80 dark:bg-[#090511]/60 flex items-center justify-between gap-3">
                <span className="text-xs text-[#6E618C] dark:text-[#A598C4] truncate">
                  Ask about a skill gap, artifact, or roadmap milestone...
                </span>
                <button
                  type="button"
                  onClick={() => onLaunchWorkspace('mentor')}
                  className="shrink-0 font-mono text-[11px] font-semibold text-[#8B2CF5] dark:text-[#D7FF00] hover:underline cursor-pointer"
                >
                  Open Full Session →
                </button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
