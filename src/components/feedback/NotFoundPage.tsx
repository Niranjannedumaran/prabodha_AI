import React from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowLeft, Compass, Zap } from 'lucide-react';
import { AnimatedPrabodhaEmblem } from '../svg/PrabodhaMotionSVGs';

interface NotFoundPageProps {
  attemptedPath?: string;
  onGoHome: () => void;
  onOpenWorkspace: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  attemptedPath,
  onGoHome,
  onOpenWorkspace,
}) => {
  const shouldReduce = Boolean(useReducedMotion());
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(40);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(580px circle at ${smoothX}% ${smoothY}%, rgba(139,44,245,0.22), rgba(215,255,0,0.04) 45%, transparent 72%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
    pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className="relative min-h-screen bg-[#090511] text-[#F5F5F7] flex items-center justify-center px-5 py-16 overflow-hidden"
    >
      {!shouldReduce && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg }}
          className="pointer-events-none absolute inset-0"
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full bg-[#8B2CF5]/15 blur-[140px]"
      />

      <motion.main
        initial={shouldReduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 150, damping: 24 }}
        className="relative z-10 max-w-lg w-full rounded-[28px] bg-gradient-to-br from-white/[0.08] via-[#1B0D35]/75 to-white/[0.03] border border-white/[0.12] p-7 sm:p-10 text-center backdrop-blur-xl shadow-[0_28px_70px_rgba(0,0,0,0.55)]"
      >
        <div className="flex justify-center mb-5">
          <AnimatedPrabodhaEmblem size={44} />
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D7FF00] mb-4">
          <Compass className="w-3.5 h-3.5" />
          <span>Route Not Mapped</span>
        </div>

        <h1 className="font-display font-black text-6xl sm:text-7xl tracking-[-0.05em] bg-gradient-to-b from-white via-white to-[#C98AFF] bg-clip-text text-transparent leading-none mb-3">
          404
        </h1>

        <h2 className="font-display font-semibold text-xl sm:text-2xl text-white tracking-tight mb-2">
          We couldn’t find that page.
        </h2>

        <p className="text-sm text-[#A1A1AA] leading-relaxed mb-6">
          {attemptedPath ? (
            <>
              The path <code className="px-1.5 py-0.5 rounded bg-white/10 text-[#D7FF00] font-mono text-xs">{attemptedPath}</code> isn’t connected to your Prabodha AI workspace.
            </>
          ) : (
            'The page you’re looking for may have moved or does not exist.'
          )}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <motion.button
            type="button"
            onClick={onGoHome}
            whileHover={shouldReduce ? undefined : { scale: 1.03, y: -1 }}
            whileTap={shouldReduce ? undefined : { scale: 0.96 }}
            className="w-full sm:w-auto h-11 px-6 rounded-full bg-white text-[#090511] hover:bg-[#D7FF00] text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </motion.button>

          <motion.button
            type="button"
            onClick={onOpenWorkspace}
            whileHover={shouldReduce ? undefined : { scale: 1.03, y: -1 }}
            whileTap={shouldReduce ? undefined : { scale: 0.96 }}
            className="w-full sm:w-auto h-11 px-6 rounded-full bg-[#8B2CF5] hover:bg-[#9D4BFF] text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2"
          >
            <Zap className="w-4 h-4" />
            <span>Open Workspace</span>
          </motion.button>
        </div>
      </motion.main>
    </div>
  );
};
