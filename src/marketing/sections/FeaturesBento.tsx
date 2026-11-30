import React from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion';
import { Network, Sparkles, Layers, Dumbbell, Award, ArrowUpRight, LucideIcon } from 'lucide-react';
import { AppScreen } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { SectionGuides } from './SectionGuides';
import { ScrollWordReveal } from '../../components/motion/ScrollWordReveal';

interface FeatureCardItem {
  id: string;
  title: string;
  desc: string;
  icon: LucideIcon;
  screen: AppScreen;
  span: string;
  tag: string;
}

const FEATURE_CARDS: FeatureCardItem[] = [
  {
    id: 'growth',
    title: 'Personal Growth Graph',
    desc: 'See how your skills, projects, assessments, and target role connect in one interactive network.',
    icon: Network,
    screen: 'growth',
    span: 'lg:col-span-3',
    tag: '8 Categories',
  },
  {
    id: 'mentor',
    title: 'Contextual AI Mentor',
    desc: 'Guidance anchored to your live roadmap and skill gaps—switch between Learn, Practice, Evaluate, Plan, and Reflect.',
    icon: Sparkles,
    screen: 'mentor',
    span: 'lg:col-span-3',
    tag: '5 Mentor Modes',
  },
  {
    id: 'skills',
    title: 'Skill Intelligence',
    desc: 'Honest provenance states from self-declared to verified, with clear subskill gap diagnostics.',
    icon: Layers,
    screen: 'skills',
    span: 'lg:col-span-2',
    tag: 'Provenance-Aware',
  },
  {
    id: 'practice',
    title: 'Practice & Diagnostics',
    desc: 'Coding drills, architectural scenarios, and timed assessments that update your skill graph.',
    icon: Dumbbell,
    screen: 'practice',
    span: 'lg:col-span-2',
    tag: 'Active Recall',
  },
  {
    id: 'portfolio',
    title: 'Evidence Portfolio',
    desc: 'Turn Project Studio milestones into reviewable, private-by-default proof of capability.',
    icon: Award,
    screen: 'portfolio',
    span: 'lg:col-span-2',
    tag: 'Private by Default',
  },
];

const SpotlightBentoCard: React.FC<{
  card: FeatureCardItem;
  shouldReduce: boolean;
  onLaunch: (screen: AppScreen) => void;
}> = ({ card, shouldReduce, onLaunch }) => {
  const Icon = card.icon;
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(139,44,245,0.14), transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (shouldReduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const cardVariants = {
    hidden: shouldReduce
      ? { opacity: 1, y: 0, scale: 1 }
      : { opacity: 0, y: 34, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: 'spring', damping: 25, stiffness: 125 },
    },
  };

  return (
    <motion.button
      variants={cardVariants}
      type="button"
      onClick={() => onLaunch(card.screen)}
      onMouseMove={handleMouseMove}
      whileHover={shouldReduce ? undefined : { scale: 1.022, y: -4 }}
      whileTap={shouldReduce ? undefined : { scale: 0.985 }}
      transition={{ type: 'spring', damping: 20, stiffness: 320 }}
      className={`${card.span} relative overflow-hidden group text-left rounded-[18px] bg-white dark:bg-[#1B122B] border border-[rgba(91,25,201,0.12)] dark:border-[#C98AFF]/15 p-5 sm:p-7 flex flex-col justify-between min-h-[172px] sm:min-h-[220px] hover:border-[#8B2CF5]/50 hover:shadow-elevated transition-colors`}
    >
      {!shouldReduce && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      )}

      <div className="relative z-10 flex items-start justify-between gap-3 w-full">
        <div className="w-10 h-10 rounded-[10px] bg-[#F3EEFF] dark:bg-[#8B2CF5]/20 text-[#8B2CF5] dark:text-[#C98AFF] flex items-center justify-center transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
          <Icon className="w-5 h-5" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F6F2FF] dark:bg-white/5 text-[#5B19C9] dark:text-[#D7FF00]">
          {card.tag}
        </span>
      </div>

      <div className="relative z-10 mt-6 w-full">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display font-semibold text-lg sm:text-xl text-[var(--text-primary)]">
            {card.title}
          </h3>
          <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[#8B2CF5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
        </div>
        <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">
          {card.desc}
        </p>
      </div>
    </motion.button>
  );
};

export const FeaturesBento: React.FC<{ onLaunchWorkspace: (screen?: AppScreen) => void }> = ({
  onLaunchWorkspace,
}) => {
  const { reducedMotion: themeReducedMotion } = useTheme();
  const framerReduced = useReducedMotion();
  const shouldReduce = themeReducedMotion || Boolean(framerReduced);

  const gridVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduce ? 0 : 0.09,
      },
    },
  };

  return (
    <section
      id="features"
      className="section-guided section-guided--light relative bg-[var(--bg-base)] text-[var(--text-primary)]"
    >
      <SectionGuides />

      <div className="mx-[var(--section-guide-inset)] bg-[#F5F0FF] dark:bg-[#140D20] px-4 sm:px-10 lg:px-14 py-10 sm:py-20">
        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-16">
          <motion.span
            initial={shouldReduce ? false : { opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ type: 'spring', damping: 26, stiffness: 180 }}
            className="inline-block font-mono text-xs uppercase tracking-[0.14em] text-[#8B2CF5] font-semibold"
          >
            Features
          </motion.span>
          <ScrollWordReveal
            as="h2"
            text="Intelligently designed for more than courses."
            delay={0.06}
            className="font-display font-medium tracking-[-0.04em] text-[2rem] sm:text-[3rem] lg:text-[3.5rem] leading-[1.08] mt-3 text-[var(--text-primary)]"
          />
        </div>

        {/* 5-Card Bento Grid */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5"
        >
          {FEATURE_CARDS.map((card) => (
            <SpotlightBentoCard
              key={card.id}
              card={card}
              shouldReduce={shouldReduce}
              onLaunch={onLaunchWorkspace}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};
