import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { Badge } from '../../components/ui/DisplayPrimitives';
import { AppScreen } from '../../context/WorkspaceContext';

gsap.registerPlugin(ScrollTrigger);

interface FAQProps {
  onLaunchWorkspace: (screen?: AppScreen) => void;
}

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'How is Prabodha different from an AI chatbot or course platform?',
    answer:
      'A generic chatbot forgets your goals between prompts, and a course platform treats every learner like they are starting from zero. Prabodha combines a persistent Growth Graph, verified Skill Intelligence, adaptive practice, and an Evidence Portfolio so every conversation and exercise builds on a single, structured model of what you can actually do.',
  },
  {
    question: 'Does Prabodha guarantee job placement or certified credentials?',
    answer:
      'No. Prabodha does not make job guarantees or issue accredited degrees. Instead, it helps you close real capability gaps and organize tangible proof of work—projects, practice logs, and decision notes—that demonstrate your readiness clearly.',
  },
  {
    question: 'How does Skill Intelligence distinguish self-declared from verified skills?',
    answer:
      'Self-declared skills reflect topics you have marked as familiar. Verified skills require completed practice checkpoints, applied project milestones, or mentor-reviewed artifacts inside the workspace. Both remain visible on your Growth Graph so you always see where confidence is backed by evidence.',
  },
  {
    question: 'Who controls what appears in my Evidence Portfolio?',
    answer:
      'You do. Every project, assessment summary, and artifact defaults to private inside your workspace. You choose item-by-item what to publish or share, and you can toggle visibility at any time.',
  },
  {
    question: 'Is Prabodha free to use?',
    answer:
      'This interactive V2 prototype is completely free to explore right in your browser with local mock data. Early-access waitlist members will receive founding access details and transparent pricing tiers before general launch.',
  },
  {
    question: 'What happens to my data?',
    answer:
      'In this frontend prototype, all progress, notes, and mentor conversations stay in your browser session with local mock state—nothing is sold or shared with third-party advertisers. Full data export and deletion controls are a core design principle.',
  },
  {
    question: 'Can I use Prabodha for exam preparation?',
    answer:
      'Yes. You can map an exam syllabus into your Skill Intelligence tree, use Personalized Learning to target weak domains first, and run timed active-recall drills in the Practice Engine to track readiness ahead of test day.',
  },
  {
    question: 'How does the AI Mentor work?',
    answer:
      'The AI Mentor reads your active goal, skill states, and recent practice history to give grounded guidance. You can switch between Socratic questioning, direct coaching, or artifact review depending on whether you want a hint, a structured plan, or critical feedback.',
  },
];

export const FAQ: React.FC<FAQProps> = ({ onLaunchWorkspace }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useTheme();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.faq-item',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.05,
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

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="py-24 sm:py-32 bg-[var(--bg-base)] text-[var(--text-primary)]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-14">
            <Badge tone="violet" className="mb-4 font-mono uppercase tracking-wider">
              <HelpCircle className="w-3 h-3" />
              Clarity First
            </Badge>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-base text-[var(--text-secondary)]">
              Honest answers on how Prabodha works, what it measures, and what it never promises.
            </p>
          </div>

          {/* Accordion */}
          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-button-${idx}`;

              return (
                <div
                  key={item.question}
                  className={`faq-item rounded-2xl border transition-colors ${
                    isOpen
                      ? 'bg-[var(--bg-elevated)] border-[#8B2CF5]/40 shadow-sm'
                      : 'bg-[var(--bg-subtle)]/60 border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleIndex(idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B2CF5] rounded-2xl"
                  >
                    <span className="font-display font-semibold text-base sm:text-lg text-[var(--text-primary)]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#8B2CF5] dark:text-[#C98AFF] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                    />
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 sm:px-6 pb-5 pt-0 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => onLaunchWorkspace('overview')}
              className="text-sm font-medium text-[#8B2CF5] dark:text-[#C98AFF] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B2CF5] rounded"
            >
              Still curious? Try the interactive workspace prototype →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
