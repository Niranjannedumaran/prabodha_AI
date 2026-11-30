import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { Badge } from '../../components/ui/DisplayPrimitives';
import { AppScreen } from '../../context/WorkspaceContext';
import { ScrollWordReveal } from '../../components/motion/ScrollWordReveal';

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
  const { reducedMotion: themeReducedMotion } = useTheme();
  const framerReduced = useReducedMotion();
  const shouldReduce = themeReducedMotion || Boolean(framerReduced);

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  const listVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduce ? 0 : 0.055,
      },
    },
  };

  const itemVariants = {
    hidden: shouldReduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', damping: 28, stiffness: 160 },
    },
  };

  return (
    <section
      id="faq"
      className="py-14 sm:py-20 bg-[var(--bg-base)] text-[var(--text-primary)]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', damping: 28, stiffness: 130 }}
            className="text-center mb-10 sm:mb-12"
          >
            <Badge tone="violet" className="mb-4 font-mono uppercase tracking-wider">
              <HelpCircle className="w-3 h-3" />
              Clarity First
            </Badge>
            <ScrollWordReveal
              as="h2"
              text="Frequently Asked Questions"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4"
            />
            <p className="text-base text-[var(--text-secondary)]">
              Honest answers on how Prabodha works, what it measures, and what it never promises.
            </p>
          </motion.div>

          {/* Accordion */}
          <motion.div
            variants={listVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="space-y-3"
          >
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-button-${idx}`;

              return (
                <motion.div
                  key={item.question}
                  variants={itemVariants}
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
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={
                        shouldReduce
                          ? { duration: 0 }
                          : { type: 'spring', damping: 24, stiffness: 280 }
                      }
                      className="shrink-0"
                    >
                      <ChevronDown className="w-5 h-5 text-[#8B2CF5] dark:text-[#C98AFF]" />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={shouldReduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={shouldReduce ? undefined : { height: 0, opacity: 0 }}
                        transition={
                          shouldReduce
                            ? { duration: 0 }
                            : {
                                height: { type: 'spring', damping: 30, stiffness: 300 },
                                opacity: { duration: 0.2 },
                              }
                        }
                        className="overflow-hidden"
                      >
                        <p className="px-5 sm:px-6 pb-5 pt-0 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>

          <div className="mt-10 text-center">
            <motion.button
              type="button"
              whileHover={shouldReduce ? undefined : { x: 2 }}
              onClick={() => onLaunchWorkspace('overview')}
              className="text-sm font-medium text-[#8B2CF5] dark:text-[#C98AFF] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B2CF5] rounded"
            >
              Still curious? Try the interactive workspace prototype →
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};
