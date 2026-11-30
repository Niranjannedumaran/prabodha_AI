import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Zap, Sparkles } from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';

interface HeroProps {
  onOpenContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContact }) => {
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-[92vh] pt-32 pb-20 md:pt-40 md:pb-28 flex items-center overflow-hidden bg-[#F8F6FD] dark:bg-[#08070D] text-[#17151D] dark:text-white transition-colors duration-500"
    >
      {/* 1. Deep Atmospheric Studio Lighting (Linear / Vercel style) */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none select-none -z-0 opacity-80 dark:opacity-60"
        style={{
          background: 'radial-gradient(ellipse 85% 60% at 50% 0%, rgba(118, 82, 200, 0.22), transparent 70%)',
        }}
      />

      {/* 2. Interactive Spotlight Beam following cursor */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 -z-0 hidden md:block"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(118, 82, 200, 0.12), transparent 75%)`,
        }}
      />

      {/* 3. Precision Architectural Grid with Smooth Radial Vignette Mask */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(118,82,200,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(118,82,200,0.06)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black_35%,transparent_90%)] pointer-events-none select-none -z-0" 
      />

      {/* 4. Precision SVG Trajectory System passing gracefully across the headline */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible opacity-75 dark:opacity-50"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="heroTrajectoryGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7652C8" stopOpacity="0.1" />
            <stop offset="40%" stopColor="#9B74F3" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#13A8FF" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* Primary diagonal trajectory passing behind text */}
        <line
          x1="2%"
          y1="80%"
          x2="98%"
          y2="18%"
          stroke="url(#heroTrajectoryGrad)"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          className="animate-trajectory-flow"
        />

        {/* Waypoint coordinate nodes */}
        <circle cx="24%" cy="66%" r="4" fill="#7652C8" />
        <circle cx="24%" cy="66%" r="10" fill="none" stroke="#7652C8" strokeWidth="1" opacity="0.4" />

        <circle cx="54%" cy="47%" r="4.5" fill="#9B74F3" />
        <circle cx="54%" cy="47%" r="12" fill="none" stroke="#9B74F3" strokeWidth="1" opacity="0.35" />

        <circle cx="82%" cy="28%" r="4" fill="#EDE7FA" />
        <circle cx="82%" cy="28%" r="9" fill="none" stroke="#EDE7FA" strokeWidth="1" opacity="0.4" />
      </svg>

      {/* 5. Minimal Blueprint Coordinate Marks */}
      <div className="absolute top-28 left-8 text-[10px] font-mono text-[#7652C8]/50 dark:text-white/25 select-none hidden lg:block pointer-events-none">
        + [COORDINATE: 0x7652 // TRAJECTORY ACTIVE]
      </div>
      <div className="absolute top-28 right-12 text-[10px] font-mono text-[#7652C8]/50 dark:text-white/25 select-none hidden lg:block pointer-events-none">
        + [HORIZON // UNBOUNDED]
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Editorial Headline & Copy */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-left z-10"
          >
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 dark:bg-[#151221]/95 border border-[#E8E1F5] dark:border-[#2A223B] shadow-soft-sm mb-6 transition-transform hover:scale-[1.02]">
              <span className="flex h-2 w-2 rounded-full bg-[#7652C8] dark:bg-[#9B74F3] animate-pulse" />
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#7652C8] dark:text-[#EDE7FA]">
                THE FUTURE OF LEARNING STARTS WITH CURIOSITY.
              </span>
            </div>

            {/* Main Headline - Exactly matching user screenshot (Unbounded / font-wide + editorial-underline-hero) */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-wide font-black uppercase tracking-tight leading-[1.08] mb-6 text-[#17151D] dark:text-white">
              YOUR <br />
              POTENTIAL <br />
              HAS{' '}
              <span className="font-editorial italic font-normal lowercase tracking-normal text-[#7652C8] dark:text-[#EDE7FA] editorial-underline">
                no syllabus.
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg lg:text-xl text-[#4B5563] dark:text-white/80 leading-relaxed max-w-2xl mb-6 font-normal">
              Learning should be more than completing lessons or preparing for the next examination. It should help you discover what you're capable of, explore new possibilities, and build the confidence to move forward.
            </p>

            <blockquote className="text-sm sm:text-base text-[#7652C8] dark:text-[#EDE7FA]/80 leading-relaxed max-w-xl mb-9 border-l-4 border-[#7652C8] pl-4 italic font-editorial text-lg sm:text-xl bg-[#EDE7FA]/30 dark:bg-[#7652C8]/10 py-3 pr-4 rounded-r-xl">
              "Prabodha AI brings learning, exploration and personal growth into one evolving experience."
            </blockquote>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <a
                href="#sessions"
                className="group inline-flex items-center justify-center gap-3 bg-[#7652C8] hover:bg-[#6440b8] text-white px-8 py-4 rounded-xl font-semibold text-sm sm:text-base shadow-soft hover:shadow-glow-purple transition-all duration-300 active:scale-95"
              >
                <span>Explore Masterclasses</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href="#demo"
                className="inline-flex items-center justify-center gap-2.5 bg-white dark:bg-[#151221] hover:bg-[#FAF8FE] dark:hover:bg-[#1E192D] text-[#17151D] dark:text-white border border-[#E8E1F5] dark:border-[#2A223B] hover:border-[#7652C8]/50 px-7 py-4 rounded-xl font-medium text-sm sm:text-base shadow-soft-sm transition-all duration-200"
              >
                <Zap className="w-4 h-4 text-[#7652C8] dark:text-[#EDE7FA]" />
                <span>Try Live Sandbox</span>
              </a>
            </div>

            {/* Micro Highlights with JetBrains Mono numbers */}
            <div className="grid grid-cols-3 gap-6 pt-10 mt-10 border-t border-[#E8E1F5] dark:border-[#221B30] w-full max-w-lg">
              <div>
                <div className="text-xl sm:text-2xl font-mono font-bold text-[#17151D] dark:text-white">01</div>
                <div className="text-[11px] sm:text-xs text-[#85818D] dark:text-white/60 font-medium mt-0.5">Learn Knowledge</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-mono font-bold text-[#7652C8] dark:text-[#9B74F3]">02</div>
                <div className="text-[11px] sm:text-xs text-[#85818D] dark:text-white/60 font-medium mt-0.5">Explore Pathways</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-mono font-bold text-[#17151D] dark:text-white">03</div>
                <div className="text-[11px] sm:text-xs text-[#85818D] dark:text-white/60 font-medium mt-0.5">Evolve Potential</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Layered Mascot Duo Composition with Spatial Depth (Restored) */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            {/* Visual Halo Center */}
            <div className="relative w-full max-w-[480px] aspect-square flex items-center justify-center">
              
              {/* Outer soft ring */}
              <div className="absolute inset-0 rounded-full border border-[#EDE7FA] dark:border-[#2A223B] animate-[spin_60s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border border-dashed border-[#7652C8]/20 dark:border-[#7652C8]/40 animate-[spin_40s_linear_infinite_reverse]" />
              <div className="absolute inset-10 rounded-full bg-gradient-to-b from-[#EDE7FA]/70 dark:from-[#181424]/90 to-[#F7F4FC] dark:to-[#0A090F] shadow-soft-lg -z-0" />

              {/* Student Mascot Image */}
              <div className="relative z-10 w-[68%] -ml-12 filter drop-shadow-2xl transition-transform duration-700 hover:scale-105">
                <img
                  src="/assets/mascots/student-peace.png"
                  alt="Prabodha Student Mascot - Curious, ambitious learner"
                  className="w-full h-auto object-contain select-none pointer-events-none"
                  loading="eager"
                />
              </div>

              {/* AI Robot Mascot Companion */}
              <div className="absolute -top-6 -right-4 z-20 w-[48%] animate-float-slow filter drop-shadow-xl transition-transform duration-500 hover:scale-110">
                <img
                  src="/assets/mascots/robot-welcome.png"
                  alt="Prabodha AI Robot Mascot - Guiding and supportive companion"
                  className="w-full h-auto object-contain select-none pointer-events-none"
                  loading="eager"
                />
              </div>

              {/* Floating Insight Pill 1 with Spotlight */}
              <div className="absolute -bottom-2 -left-4 z-30">
                <SpotlightCard className="glass-card dark:bg-[#181424]/90 px-4 py-2.5 rounded-2xl shadow-soft flex items-center gap-3 animate-float-delayed border border-[#E8E1F5] dark:border-[#2A223B]">
                  <div className="w-8 h-8 rounded-xl bg-[#EDE7FA] dark:bg-[#7652C8]/30 flex items-center justify-center text-[#7652C8] dark:text-[#EDE7FA]">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#17151D] dark:text-white">Beyond Syllabus</div>
                    <div className="text-[10px] text-[#85818D] dark:text-white/60">Self-directed growth</div>
                  </div>
                </SpotlightCard>
              </div>

              {/* Floating Insight Pill 2 */}
              <div className="absolute top-12 -left-6 z-30 hidden sm:block">
                <div className="glass-card dark:bg-[#181424]/90 px-3.5 py-2 rounded-xl shadow-soft flex items-center gap-2 border border-[#E8E1F5] dark:border-[#2A223B] animate-float-slow">
                  <Sparkles className="w-3.5 h-3.5 text-[#7652C8] dark:text-[#EDE7FA]" />
                  <span className="text-[11px] font-mono font-semibold text-[#302044] dark:text-white/90">
                    Socratic AI Mentor
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
