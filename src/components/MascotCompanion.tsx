import React, { useState } from 'react';
import { Sparkles, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface MascotCompanionProps {
  onOpenContact: () => void;
}

export const MascotCompanion: React.FC<MascotCompanionProps> = ({ onOpenContact }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [tipIndex, setTipIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const tips = [
    'Your potential has no syllabus. What are you curious to build today?',
    'Curiosity turns hard problems into fascinating adventures.',
    'First-principles thinking unlocks what conventional checklists miss.',
    'Mentorship is not about grading tests—it is about opening horizons.',
  ];

  const nextTip = () => {
    setTipIndex((prev) => (prev + 1) % tips.length);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end pointer-events-auto">
      {/* Speech Bubble Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.94, filter: 'blur(3px)' }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 8, scale: 0.96, filter: 'blur(2px)' }
            }
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 w-72 sm:w-80 bg-white/95 dark:bg-[#151221]/95 backdrop-blur-xl rounded-2xl p-4 shadow-soft-xl border border-[#E8E1F5] dark:border-[#2A223B]"
          >
            <div className="flex items-center justify-between pb-2 border-b border-[#F1ECFA] dark:border-[#221B30]">
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#7652C8] dark:text-[#EDE7FA]">
                <Sparkles className="w-3.5 h-3.5 text-[#7652C8] dark:text-[#9B74F3]" />
                <span>PRABODHA INTELLECT</span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-[#85818D] hover:text-[#17151D] dark:text-white/60 dark:hover:text-white p-1 rounded-lg active:scale-[0.92] transition-transform duration-100"
                aria-label="Close companion spark"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="text-xs text-[#302044] dark:text-white/90 font-medium my-3 leading-relaxed">
              "{tips[tipIndex]}"
            </p>

            <div className="flex items-center justify-between pt-2 border-t border-[#F1ECFA] dark:border-[#221B30]">
              <button
                onClick={nextTip}
                className="text-[11px] text-[#7652C8] dark:text-[#9B74F3] hover:underline font-semibold active:scale-[0.96] transition-transform duration-100"
              >
                Next spark ✦
              </button>

              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenContact();
                }}
                className="text-[11px] bg-[#EDE7FA] dark:bg-[#7652C8]/30 hover:bg-[#7652C8] hover:text-white text-[#7652C8] dark:text-[#EDE7FA] px-2.5 py-1 rounded-lg font-medium active:scale-[0.96] transition-all duration-120 flex items-center gap-1"
              >
                <span>Ask mentor</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Mascot Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center gap-2.5 bg-white/95 dark:bg-[#181424]/95 backdrop-blur-md pl-1.5 pr-3 py-1.5 rounded-full shadow-soft-lg border border-[#E8E1F5] dark:border-[#2A223B] hover:border-[#7652C8]/50 hover:shadow-glow-purple active:scale-[0.95] transition-all duration-150"
        aria-label="Toggle Prabodha Companion"
      >
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#EDE7FA] dark:bg-[#251E38] flex items-center justify-center overflow-hidden transition-transform duration-150 group-hover:scale-105 flex-shrink-0">
          <img
            src="/assets/mascots/robot-welcome.png"
            alt="Prabodha Mascot Companion"
            className="w-full h-full object-contain filter drop-shadow-sm"
          />
        </div>
        <div className="text-left hidden sm:block pr-1">
          <div className="text-[11px] font-bold text-[#17151D] dark:text-white leading-none">
            Cognitive Spark
          </div>
          <div className="text-[9px] text-[#85818D] dark:text-white/60 font-mono mt-0.5">
            Click to interact
          </div>
        </div>
      </button>
    </div>
  );
};
