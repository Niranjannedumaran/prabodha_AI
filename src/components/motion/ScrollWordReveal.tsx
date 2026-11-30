import React, { useRef } from 'react';
import {
  motion,
  MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

interface ScrollWordRevealProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  delay?: number;
  stagger?: number;
  mode?: 'inView' | 'scrub';
  highlightWords?: string[];
  highlightClassName?: string;
}

const ScrubWord: React.FC<{
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  className?: string;
}> = ({ word, progress, range, className }) => {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const y = useTransform(progress, range, [8, 0]);
  return (
    <motion.span
      style={{ opacity, y }}
      className={`inline-block mr-[0.24em] last:mr-0 will-change-transform ${className ?? ''}`}
    >
      {word}
    </motion.span>
  );
};

export const ScrollWordReveal: React.FC<ScrollWordRevealProps> = ({
  text,
  className = '',
  as = 'h2',
  delay = 0,
  stagger = 0.045,
  mode = 'inView',
  highlightWords = [],
  highlightClassName = 'text-[#8B2CF5]',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { reducedMotion: themeReducedMotion } = useTheme();
  const framerReduced = useReducedMotion();
  const shouldReduce = themeReducedMotion || Boolean(framerReduced);

  const words = text.split(' ');

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.88', 'start 0.42'],
  });

  if (shouldReduce) {
    const Tag = as;
    return (
      <Tag className={className}>
        {words.map((word, idx) => {
          const clean = word.replace(/[.,!?]/g, '');
          const isHighlighted = highlightWords.includes(clean) || highlightWords.includes(word);
          return (
            <span
              key={`${word}-${idx}`}
              className={`inline-block mr-[0.24em] last:mr-0 ${isHighlighted ? highlightClassName : ''}`}
            >
              {word}
            </span>
          );
        })}
      </Tag>
    );
  }

  if (mode === 'scrub') {
    const Tag = motion[as];
    return (
      <div ref={containerRef}>
        <Tag className={className}>
          {words.map((word, idx) => {
            const start = idx / words.length;
            const end = start + 1 / words.length;
            const clean = word.replace(/[.,!?]/g, '');
            const isHighlighted = highlightWords.includes(clean) || highlightWords.includes(word);
            return (
              <ScrubWord
                key={`${word}-${idx}`}
                word={word}
                progress={scrollYProgress}
                range={[start, Math.min(1, end + 0.12)]}
                className={isHighlighted ? highlightClassName : ''}
              />
            );
          })}
        </Tag>
      </div>
    );
  }

  const Tag = motion[as];

  return (
    <Tag
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
      className={className}
    >
      {words.map((word, idx) => {
        const clean = word.replace(/[.,!?]/g, '');
        const isHighlighted = highlightWords.includes(clean) || highlightWords.includes(word);
        return (
          <motion.span
            key={`${word}-${idx}`}
            variants={{
              hidden: {
                opacity: 0.08,
                y: 16,
                filter: 'blur(4px)',
              },
              visible: {
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
                transition: {
                  duration: 0.48,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
            }}
            className={`inline-block mr-[0.24em] last:mr-0 will-change-transform ${
              isHighlighted ? highlightClassName : ''
            }`}
          >
            {word}
          </motion.span>
        );
      })}
    </Tag>
  );
};
