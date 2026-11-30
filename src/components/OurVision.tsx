import React, { useState } from 'react';
import { ArrowRight, ShieldCheck, Compass, MoveRight, Sparkles } from 'lucide-react';

interface OurVisionProps {
  onOpenContact: () => void;
}

export const OurVision: React.FC<OurVisionProps> = ({ onOpenContact }) => {
  const [activeVector, setActiveVector] = useState<number>(0);

  const vectors = [
    {
      title: 'Autonomous Trajectory',
      desc: 'Learners steering their own curiosity rather than being constrained by static syllabi.',
      coordinate: 'VECTOR 01 // DIRECTIONAL CLARITY',
      metric: 'Self-Determined Pacing',
    },
    {
      title: 'Cognitive Mentorship',
      desc: 'Intelligent AI companions providing real-time Socratic inquiry at every cognitive bottleneck.',
      coordinate: 'VECTOR 02 // ADAPTIVE SCAFFOLDING',
      metric: 'First-Principles Guidance',
    },
    {
      title: 'Holistic Capability',
      desc: 'Connecting fundamental conceptual theory with practical real-world leverage.',
      coordinate: 'VECTOR 03 // CONTINUOUS EVOLUTION',
      metric: 'Lifelong Adaptability',
    },
  ];

  return (
    <section id="vision" className="relative py-24 sm:py-32 md:py-44 bg-[#08070D] text-white overflow-hidden select-none">
      
      {/* Precision architectural grid lines - exactly like reference */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:40px_40px] sm:bg-[size:64px_64px] pointer-events-none" />
      
      {/* Precision SVG dashed trajectory lines with waypoint dots passing across the section */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible opacity-50">
        <defs>
          <linearGradient id="gridTrajectory" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7652C8" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#9B74F3" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#13A8FF" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* Diagonal trajectory line matching reference */}
        <line
          x1="5%"
          y1="85%"
          x2="95%"
          y2="15%"
          stroke="url(#gridTrajectory)"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />

        {/* Waypoint coordinate nodes */}
        <circle cx="25%" cy="70%" r="4" fill="#9B74F3" />
        <circle cx="25%" cy="70%" r="9" fill="none" stroke="#9B74F3" strokeWidth="1" opacity="0.4" />

        <circle cx="50%" cy="50%" r="4" fill="#13A8FF" />
        <circle cx="50%" cy="50%" r="10" fill="none" stroke="#13A8FF" strokeWidth="1" opacity="0.4" />

        <circle cx="75%" cy="30%" r="4" fill="#EDE7FA" />
        <circle cx="75%" cy="30%" r="9" fill="none" stroke="#EDE7FA" strokeWidth="1" opacity="0.4" />
      </svg>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        
        {/* Main Section Header with Exact Typography Style from Screenshot */}
        <div className="max-w-4xl mb-16 sm:mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] sm:text-xs font-mono tracking-widest text-[#EDE7FA] uppercase mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#9B74F3]" />
            <span>THE LONG-TERM HORIZON</span>
          </div>

          {/* Heading matching user's uploaded image: Unbounded Wide + Newsreader Italic with underline */}
          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-wide font-black text-white tracking-tight leading-[1.08] uppercase mb-4">
            Building for a <br />
            world that <br />
            <span className="font-editorial italic lowercase font-normal tracking-normal text-[#EDE7FA] editorial-underline">
              never stops evolving.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-white/70 max-w-2xl mt-6 leading-relaxed font-sans font-light">
            Our vision is to make intelligent, accessible, and engaging learning experiences available to more people across the globe. We imagine a future where discovering knowledge, exploring opportunities, and developing personal capabilities feel connected rather than separate.
          </p>
        </div>

        {/* Architectural 2-Column Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Interactive Vector Navigation */}
          <div className="lg:col-span-5 space-y-4">
            <div className="text-[11px] font-mono text-[#9B74F3] tracking-widest uppercase mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#9B74F3] animate-pulse" />
              <span>TRAJECTORY MILESTONES</span>
            </div>

            {vectors.map((vec, i) => {
              const isActive = activeVector === i;
              return (
                <div
                  key={vec.coordinate}
                  onClick={() => setActiveVector(i)}
                  className={`cursor-pointer p-5 sm:p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden group ${
                    isActive
                      ? 'bg-white/10 border-[#7652C8] shadow-[0_0_30px_rgba(118,82,200,0.25)]'
                      : 'bg-white/[0.02] border-white/10 hover:border-white/20 hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="text-[10px] font-mono text-white/50 mb-1.5 flex items-center justify-between">
                    <span>{vec.coordinate}</span>
                    <span className="text-[#9B74F3] font-semibold">{vec.metric}</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white mb-1.5 flex items-center justify-between">
                    <span>{vec.title}</span>
                    <MoveRight className={`w-4 h-4 transition-transform ${isActive ? 'translate-x-1 text-[#9B74F3]' : 'opacity-30'}`} />
                  </h3>

                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light">
                    {vec.desc}
                  </p>
                </div>
              );
            })}

            <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <button
                onClick={onOpenContact}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#7652C8] hover:bg-[#855fe0] text-white px-7 py-3.5 rounded-xl text-xs font-semibold shadow-soft hover:shadow-glow-purple transition-all active:scale-95"
              >
                <span>Partner With Our Vision</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <span className="text-xs text-white/40 flex items-center gap-1.5 font-mono">
                <ShieldCheck className="w-4 h-4 text-[#9B74F3]" />
                Building with long-term responsibility
              </span>
            </div>
          </div>

          {/* Right Column: High-End Conceptual Blueprint Artifact */}
          <div className="lg:col-span-7 relative">
            <div className="relative rounded-3xl p-6 sm:p-8 bg-[#0E0C16] border border-white/15 overflow-hidden shadow-2xl">
              
              {/* Top Blueprint Bar */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10 text-xs font-mono text-white/50">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="text-white font-semibold">PRABODHA CORE SCHEMATIC</span>
                </div>
                <span>SYS_REV_2026.11</span>
              </div>

              {/* Architectural Vector Schematic SVG */}
              <div className="relative aspect-[16/10] w-full bg-[#08070D] rounded-2xl border border-white/10 p-6 flex flex-col justify-between overflow-hidden">
                
                {/* Background coordinate grid */}
                <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

                {/* Vector Diagram Geometry */}
                <div className="relative z-10 grid grid-cols-3 gap-4 h-full items-center">
                  
                  {/* Node 1: Curiosity */}
                  <div className="p-4 rounded-xl bg-white/5 border border-[#7652C8]/40 text-center">
                    <div className="w-8 h-8 mx-auto rounded-lg bg-[#7652C8]/20 flex items-center justify-center text-[#EDE7FA] mb-2 font-mono text-xs font-bold">
                      01
                    </div>
                    <div className="text-xs font-bold text-white">Curiosity Ingestion</div>
                    <div className="text-[10px] text-white/50 mt-1 font-mono">Open Question Vectors</div>
                  </div>

                  {/* Connecting Arrow */}
                  <div className="flex flex-col items-center justify-center">
                    <div className="w-full h-px bg-gradient-to-r from-[#7652C8] to-[#13A8FF] relative">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t-2 border-r-2 border-[#13A8FF] rotate-45" />
                    </div>
                    <span className="text-[9px] font-mono text-white/40 mt-1 uppercase">Socratic Synthesis</span>
                  </div>

                  {/* Node 2: Capability */}
                  <div className="p-4 rounded-xl bg-white/5 border border-[#13A8FF]/40 text-center">
                    <div className="w-8 h-8 mx-auto rounded-lg bg-[#13A8FF]/20 flex items-center justify-center text-[#13A8FF] mb-2 font-mono text-xs font-bold">
                      02
                    </div>
                    <div className="text-xs font-bold text-white">Action & Impact</div>
                    <div className="text-[10px] text-white/50 mt-1 font-mono">Real-world Leverage</div>
                  </div>

                </div>

                {/* Bottom Status Ticker */}
                <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-white/60">
                  <span>CORE THESIS: Potential has no syllabus.</span>
                  <span className="text-[#9B74F3]">CONTINUOUS ADAPTATION</span>
                </div>

              </div>

              {/* Sub-caption */}
              <div className="mt-4 text-[11px] text-white/50 font-mono leading-relaxed">
                * Architecture schematic representing our multi-layered cognitive scaffolding currently under active research and development.
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
