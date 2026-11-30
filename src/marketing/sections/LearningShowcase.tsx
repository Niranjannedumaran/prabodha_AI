import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  FileText,
  HelpCircle,
  NotebookPen,
  Sparkles,
} from 'lucide-react';
import { AppScreen } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../../components/ui/Button';
import { Badge, Card } from '../../components/ui/DisplayPrimitives';

gsap.registerPlugin(ScrollTrigger);

const TOPICS = [
  { id: 't1', title: '1. Cache-Aside Fundamentals', status: 'done' as const, duration: '6m' },
  { id: 't2', title: '2. Invalidation & TTL Patterns', status: 'active' as const, duration: '9m' },
  { id: 't3', title: '3. Stale-While-Revalidate', status: 'next' as const, duration: '8m' },
  { id: 't4', title: '4. Stampede Prevention', status: 'next' as const, duration: '11m' },
];

export const LearningShowcase: React.FC<{ onLaunchWorkspace: (screen?: AppScreen) => void }> = ({
  onLaunchWorkspace,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useTheme();
  const [selectedCheck, setSelectedCheck] = useState<'a' | 'b'>('b');

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.learning-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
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
      id="learning"
      className="relative py-20 lg:py-28 bg-[#FAF8FF] dark:bg-[#090511] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
        {/* Section Header */}
        <div className="learning-reveal max-w-2xl mx-auto text-center space-y-4 mb-12 lg:mb-14">
          <div className="inline-flex items-center gap-2">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#8B2CF5] dark:text-[#C98AFF] font-semibold">
              08 / Personalized Learning Sessions
            </span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] tracking-tight text-[#090511] dark:text-[#FAF8FF]">
            Learn in depth,{' '}
            <span className="text-[#8B2CF5] dark:text-[#C98AFF]">without switching tabs</span>
          </h2>
          <p className="text-base sm:text-lg text-[#4A3E63] dark:text-[#C9BFE0]">
            Structured lessons generated from your skill gaps and uploaded documents—complete with
            runnable code snippets, inline knowledge checks, and persistent notes.
          </p>
        </div>

        {/* 3-Column Stylized Lesson Reader inside Window Chrome */}
        <div className="learning-reveal rounded-2xl border border-[#8B2CF5]/20 dark:border-[#C98AFF]/20 bg-white dark:bg-[#140D20] shadow-elevated overflow-hidden">
          {/* Crisp Window Chrome */}
          <div className="px-4 sm:px-5 py-3 border-b border-[#8B2CF5]/15 dark:border-white/10 bg-[#F3EEFF]/70 dark:bg-[#090511]/80 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
              <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
            </div>
            <div className="font-mono text-[11px] text-[#4A3E63] dark:text-[#C9BFE0] bg-white/80 dark:bg-white/5 px-3 py-1 rounded-md border border-[#8B2CF5]/15 dark:border-white/10 truncate">
              prabodha.ai/learn/system-design/cache-invalidation
            </div>
            <Badge tone="violet" className="hidden sm:inline-flex">
              52% Complete
            </Badge>
          </div>

          {/* 3-Column Reader Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#8B2CF5]/15 dark:divide-white/10">
            {/* Column 1: Topic Sidebar */}
            <aside className="lg:col-span-3 p-4 sm:p-5 bg-[#FAF8FF]/70 dark:bg-[#090511]/40 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#6E618C] dark:text-[#A598C4] font-semibold">
                  Session Modules
                </span>
                <BookOpen className="w-3.5 h-3.5 text-[#8B2CF5] dark:text-[#C98AFF]" />
              </div>

              <ul className="space-y-1.5">
                {TOPICS.map((topic) => (
                  <li
                    key={topic.id}
                    className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                      topic.status === 'active'
                        ? 'bg-[#8B2CF5]/12 dark:bg-[#8B2CF5]/25 text-[#5B19C9] dark:text-[#E8D5FF] border border-[#8B2CF5]/30'
                        : 'text-[#4A3E63] dark:text-[#C9BFE0]'
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      {topic.status === 'done' ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      ) : (
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 ${
                            topic.status === 'active'
                              ? 'bg-[#8B2CF5] dark:bg-[#D7FF00]'
                              : 'bg-[#C9BFE0]/50 dark:bg-white/20'
                          }`}
                        />
                      )}
                      <span className="truncate">{topic.title}</span>
                    </span>
                    <span className="font-mono text-[10px] opacity-70 shrink-0">
                      {topic.duration}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Document Learning Source */}
              <div className="pt-3 border-t border-[#8B2CF5]/10 dark:border-white/10">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#6E618C] dark:text-[#A598C4] mb-2">
                  Document Learning Source
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-lg bg-white dark:bg-[#140D20] border border-[#8B2CF5]/15 dark:border-white/10 text-xs">
                  <FileText className="w-4 h-4 text-[#8B2CF5] dark:text-[#C98AFF] shrink-0" />
                  <div className="min-w-0">
                    <div className="font-medium text-[#090511] dark:text-[#FAF8FF] truncate">
                      RFC-9111-Caching.pdf
                    </div>
                    <div className="font-mono text-[10px] text-[#6E618C] dark:text-[#A598C4]">
                      4 sections indexed
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            {/* Column 2: Main Lesson Content Area */}
            <div className="lg:col-span-6 p-5 sm:p-6 space-y-5">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="violet">System Design</Badge>
                  <Badge tone="neutral">Inline Code + Check</Badge>
                </div>
                <h3 className="font-display font-bold text-xl text-[#090511] dark:text-[#FAF8FF]">
                  Invalidation & Stale-While-Revalidate
                </h3>
                <p className="text-sm leading-relaxed text-[#4A3E63] dark:text-[#C9BFE0]">
                  Instead of blocking user requests during cache misses, serve the slightly stale
                  entry immediately while refreshing asynchronously in the background.
                </p>
              </div>

              {/* Inline Code Snippet */}
              <div className="rounded-xl bg-[#090511] text-[#FAF8FF] p-4 border border-[#C98AFF]/20 font-mono text-xs overflow-x-auto">
                <div className="flex items-center justify-between text-[10px] text-[#A598C4] pb-2 mb-2 border-b border-white/10">
                  <span className="flex items-center gap-1.5">
                    <Code2 className="w-3.5 h-3.5 text-[#D7FF00]" />
                    cachePolicy.ts
                  </span>
                  <span>TypeScript</span>
                </div>
                <pre className="leading-relaxed">
                  <code>
                    <span className="text-[#C98AFF]">export async function</span>{' '}
                    <span className="text-[#D7FF00]">getWithSWR</span>(key: string) {'{\n'}
                    {'  '}const entry = await redis.get(key);{'\n'}
                    {'  '}if (entry?.isStale) queueRevalidation(key);{'\n'}
                    {'  '}return entry?.value ?? fetchFresh(key);{'\n'}
                    {'}'}
                  </code>
                </pre>
              </div>

              {/* Inline Knowledge Check */}
              <div className="rounded-xl p-4 bg-[#F3EEFF]/70 dark:bg-[#1E1430] border border-[#8B2CF5]/20 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5B19C9] dark:text-[#C98AFF]">
                    <HelpCircle className="w-3.5 h-3.5" />
                    Inline Knowledge Check
                  </span>
                  <span className="font-mono text-[10px] text-emerald-600 dark:text-[#D7FF00]">
                    {selectedCheck === 'b' ? '+15 XP Verified' : 'Try again'}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-medium text-[#090511] dark:text-[#FAF8FF]">
                  When should you avoid stale-while-revalidate?
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCheck('a')}
                    className={`text-left px-3 py-2 rounded-lg text-xs border transition-colors cursor-pointer ${
                      selectedCheck === 'a'
                        ? 'bg-rose-500/10 border-rose-500/40 text-rose-700 dark:text-rose-300'
                        : 'bg-white dark:bg-[#140D20] border-[#8B2CF5]/15 text-[#4A3E63] dark:text-[#C9BFE0]'
                    }`}
                  >
                    A. Read-heavy product catalogs
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedCheck('b')}
                    className={`text-left px-3 py-2 rounded-lg text-xs border transition-colors cursor-pointer ${
                      selectedCheck === 'b'
                        ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-800 dark:text-emerald-300 font-medium'
                        : 'bg-white dark:bg-[#140D20] border-[#8B2CF5]/15 text-[#4A3E63] dark:text-[#C9BFE0]'
                    }`}
                  >
                    B. Account balance & ledger writes
                  </button>
                </div>
              </div>
            </div>

            {/* Column 3: Personal Notes Panel */}
            <aside className="lg:col-span-3 p-4 sm:p-5 bg-[#FAF8FF]/70 dark:bg-[#090511]/40 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#6E618C] dark:text-[#A598C4] font-semibold">
                  Personal Notes
                </span>
                <NotebookPen className="w-3.5 h-3.5 text-[#8B2CF5] dark:text-[#C98AFF]" />
              </div>

              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-white dark:bg-[#140D20] border border-[#8B2CF5]/15 dark:border-white/10 space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-[10px] text-[#8B2CF5] dark:text-[#C98AFF]">
                    <span>PINNED NOTE</span>
                    <span>2m ago</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#4A3E63] dark:text-[#C9BFE0]">
                    Pair SWR with request coalescing so 1,000 concurrent stale hits trigger only 1
                    origin refresh.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-[#E8D5FF]/35 dark:bg-[#8B2CF5]/10 border border-dashed border-[#8B2CF5]/30 space-y-1">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#5B19C9] dark:text-[#E8D5FF]">
                    <Sparkles className="w-3 h-3" />
                    <span>MENTOR LINKED</span>
                  </div>
                  <p className="text-[11px] text-[#4A3E63] dark:text-[#C9BFE0]">
                    Saved to your System Design study vault & Growth Graph.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* 3 Concise Feature Callouts + CTA */}
        <div className="learning-reveal mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          <Card variant="subtle" padding="sm" className="space-y-1.5">
            <div className="flex items-center gap-2 font-display font-bold text-sm text-[#090511] dark:text-[#FAF8FF]">
              <HelpCircle className="w-4 h-4 text-[#8B2CF5] dark:text-[#C98AFF]" />
              <span>Inline Knowledge Checks</span>
            </div>
            <p className="text-xs leading-relaxed text-[#4A3E63] dark:text-[#C9BFE0]">
              Verify comprehension mid-lesson with quick conceptual checks before moving forward.
            </p>
          </Card>

          <Card variant="subtle" padding="sm" className="space-y-1.5">
            <div className="flex items-center gap-2 font-display font-bold text-sm text-[#090511] dark:text-[#FAF8FF]">
              <Code2 className="w-4 h-4 text-[#8B2CF5] dark:text-[#C98AFF]" />
              <span>Code Snippets & Personal Notes</span>
            </div>
            <p className="text-xs leading-relaxed text-[#4A3E63] dark:text-[#C9BFE0]">
              Inspect clean implementation patterns and capture timestamped notes tied to each topic.
            </p>
          </Card>

          <Card variant="subtle" padding="sm" className="space-y-1.5">
            <div className="flex items-center gap-2 font-display font-bold text-sm text-[#090511] dark:text-[#FAF8FF]">
              <FileText className="w-4 h-4 text-[#8B2CF5] dark:text-[#C98AFF]" />
              <span>Document Learning</span>
            </div>
            <p className="text-xs leading-relaxed text-[#4A3E63] dark:text-[#C9BFE0]">
              Turn RFCs, specs, and PDFs into structured interactive modules with source citations.
            </p>
          </Card>
        </div>

        <div className="learning-reveal mt-8 flex justify-center">
          <Button
            variant="primary"
            size="lg"
            rightIcon={<ArrowRight className="w-4 h-4" />}
            onClick={() => onLaunchWorkspace('learn')}
          >
            Start Learning
          </Button>
        </div>
      </div>
    </section>
  );
};
