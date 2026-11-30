import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { motion, useReducedMotion } from 'framer-motion';
import { Clock, Bot, Users, ShieldCheck } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { ScrollWordReveal } from '../../components/motion/ScrollWordReveal';

const UPCOMING = [
  {
    title: 'Personal AI Agents',
    status: 'In Development',
    desc: 'Autonomous study companions that help organize research and surface timely practice nudges.',
    icon: Bot,
  },
  {
    title: 'Peer Collaboration',
    status: 'Coming Soon',
    desc: 'Connect with learners pursuing adjacent target roles for structured code and project reviews.',
    icon: Users,
  },
  {
    title: 'External Verification',
    status: 'Coming Soon',
    desc: 'Optional cryptographic and mentor-backed verification for items in your Evidence Portfolio.',
    icon: ShieldCheck,
  },
];

export const FutureNextSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const mascotFloatRef = useRef<HTMLDivElement>(null);
  const { reducedMotion: themeReducedMotion } = useTheme();
  const framerReduced = useReducedMotion();
  const shouldReduce = themeReducedMotion || Boolean(framerReduced);

  useEffect(() => {
    if (shouldReduce || !mascotFloatRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(mascotFloatRef.current, {
        y: -7,
        duration: 2.7,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [shouldReduce]);

  const cardGridVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduce ? 0 : 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: shouldReduce
      ? { opacity: 1, y: 0, scale: 1 }
      : { opacity: 0, y: 24, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: 'spring', damping: 26, stiffness: 140 },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="future-vision"
      className="relative bg-[var(--bg-base)] text-[var(--text-primary)] py-14 sm:py-20 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="rounded-[28px] bg-[#F5F2FA] dark:bg-[#140D20] border border-[rgba(91,25,201,0.08)] dark:border-white/10 p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            <motion.span
              initial={shouldReduce ? false : { opacity: 0, y: -8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: 'spring', damping: 26, stiffness: 170 }}
              className="inline-block px-3 py-1 rounded-full bg-white dark:bg-[#8B2CF5]/20 font-mono text-[11px] uppercase tracking-[0.14em] text-[#8B2CF5] dark:text-[#C98AFF] font-semibold"
            >
              What we are building next
            </motion.span>
            <ScrollWordReveal
              as="h2"
              text="Autonomous Growth Agents"
              delay={0.05}
              className="font-display font-semibold tracking-[-0.04em] text-[2rem] sm:text-[3rem] lg:text-[3.4rem] leading-[1.06] text-[var(--text-primary)]"
            />
            <motion.p
              initial={shouldReduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: 'spring', damping: 28, stiffness: 120, delay: shouldReduce ? 0 : 0.12 }}
              className="text-sm sm:text-base text-[var(--text-secondary)] max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              The current prototype focuses on your core Growth Graph, AI Mentor, and Evidence Portfolio. Here is what is actively in development for upcoming releases:
            </motion.p>

            <motion.div
              variants={cardGridVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2 text-left"
            >
              {UPCOMING.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    variants={cardVariants}
                    whileHover={shouldReduce ? undefined : { y: -3, scale: 1.015 }}
                    transition={{ type: 'spring', damping: 22, stiffness: 300 }}
                    className="rounded-[20px] bg-[var(--bg-elevated)] border border-[rgba(91,25,201,0.08)] dark:border-white/10 p-4 sm:p-5 space-y-2 shadow-card hover:shadow-elevated transition-shadow"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Icon className="w-4 h-4 text-[#8B2CF5] dark:text-[#C98AFF]" />
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--text-muted)]">
                        <Clock className="w-3 h-3" /> {item.status}
                      </span>
                    </div>
                    <h3 className="font-display font-semibold text-sm text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={shouldReduce ? false : { opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: 'spring', damping: 24, stiffness: 140 }}
            >
              <div ref={mascotFloatRef}>
                <img
                  src="/assets/mascots/robot-compass.png"
                  alt="Prabodha AI future vision companion"
                  className="w-48 sm:w-64 h-auto object-contain drop-shadow-[0_24px_40px_rgba(91,25,201,0.22)]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
