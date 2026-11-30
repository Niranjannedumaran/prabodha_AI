import React, { useState } from 'react';
import { ArrowRight, Cpu, Sparkles, CheckCircle2, Compass, Network, Activity } from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';

export const IntroducingPrabodha: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'graph' | 'radar' | 'companion'>('graph');

  const conceptualPillars = [
    {
      id: 'graph' as const,
      label: 'Knowledge Graph',
      tagline: 'From isolated lessons to interconnected understanding',
      description:
        'Instead of disjointed chapter PDFs, ideas are mapped into organic knowledge nodes showing prerequisites, real-world analogies, and multi-disciplinary links.',
      status: 'Conceptual Architecture',
      features: ['Contextual concept mapping', 'Cross-discipline links', 'Visual prerequisite clarity'],
      svgVisual: (
        <svg viewBox="0 0 200 140" className="w-full h-full" fill="none">
          <line x1="40" y1="40" x2="100" y2="30" stroke="#7652C8" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
          <line x1="100" y1="30" x2="160" y2="50" stroke="#7652C8" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
          <line x1="40" y1="40" x2="70" y2="100" stroke="#7652C8" strokeWidth="1.5" opacity="0.4" />
          <line x1="100" y1="30" x2="140" y2="110" stroke="#7652C8" strokeWidth="1.5" opacity="0.4" />
          <line x1="70" y1="100" x2="140" y2="110" stroke="#9B74F3" strokeWidth="1.5" opacity="0.7" />

          <circle cx="40" cy="40" r="10" fill="#EDE7FA" stroke="#7652C8" strokeWidth="2" />
          <circle cx="100" cy="30" r="14" fill="#7652C8" />
          <circle cx="160" cy="50" r="9" fill="#13A8FF" />
          <circle cx="70" cy="100" r="11" fill="#9B74F3" />
          <circle cx="140" cy="110" r="12" fill="#EDE7FA" stroke="#9B74F3" strokeWidth="2" />
        </svg>
      ),
    },
    {
      id: 'radar' as const,
      label: 'Opportunity Radar',
      tagline: 'Bridging curiosity with emerging real-world pathways',
      description:
        'Connects what you learn with real industry vectors, competitive horizons, and personal exploration projects rather than generic test scores.',
      status: 'Exploratory Framework',
      features: ['Dynamic trajectory exploration', 'Skill relevance mapping', 'Curiosity-led roadmaps'],
      svgVisual: (
        <svg viewBox="0 0 200 140" className="w-full h-full" fill="none">
          <circle cx="100" cy="70" r="55" stroke="#7652C8" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
          <circle cx="100" cy="70" r="35" stroke="#7652C8" strokeWidth="1" opacity="0.5" />
          <circle cx="100" cy="70" r="15" stroke="#7652C8" strokeWidth="1" opacity="0.7" />
          <polygon points="100,25 145,80 65,95 75,45" fill="#7652C8" fillOpacity="0.25" stroke="#9B74F3" strokeWidth="1.5" />
          <circle cx="100" cy="70" r="4" fill="#13A8FF" />
        </svg>
      ),
    },
    {
      id: 'companion' as const,
      label: 'Socratic Companion',
      tagline: 'Supportive guidance tailored to how you think',
      description:
        'An adaptive companion that does not just answer questions, but sparks deeper inquiry, asks clarifying prompts, and celebrates incremental progress.',
      status: 'In Active Development',
      features: ['Socratic inquiry prompts', 'Adaptive pacing cues', 'Encouragement at roadblocks'],
      svgVisual: (
        <svg viewBox="0 0 200 140" className="w-full h-full" fill="none">
          <rect x="25" y="20" width="150" height="40" rx="10" fill="#EDE7FA" fillOpacity="0.5" stroke="#7652C8" strokeWidth="1.5" />
          <rect x="35" y="75" width="140" height="45" rx="10" fill="#7652C8" fillOpacity="0.15" stroke="#9B74F3" strokeWidth="1.5" />
          <circle cx="45" cy="40" r="5" fill="#7652C8" />
          <line x1="60" y1="36" x2="145" y2="36" stroke="#7652C8" strokeWidth="2" strokeLinecap="round" />
          <line x1="60" y1="44" x2="115" y2="44" stroke="#7652C8" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
          <circle cx="55" cy="95" r="5" fill="#13A8FF" />
          <line x1="70" y1="91" x2="155" y2="91" stroke="#9B74F3" strokeWidth="2" strokeLinecap="round" />
          <line x1="70" y1="99" x2="130" y2="99" stroke="#9B74F3" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        </svg>
      ),
    },
  ];

  const currentPillar = conceptualPillars.find((p) => p.id === activeTab)!;

  return (
    <section id="platform" className="py-20 sm:py-28 md:py-36 relative overflow-hidden bg-white dark:bg-[#0A090F] text-[#17151D] dark:text-white transition-colors duration-300">
      
      {/* Precision grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(118,82,200,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(118,82,200,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDE7FA] dark:bg-[#7652C8]/20 text-[#7652C8] dark:text-[#EDE7FA] text-xs font-mono uppercase tracking-wider mb-4 border border-[#E8E1F5] dark:border-[#302044]">
            <Cpu className="w-3.5 h-3.5" />
            <span>PLATFORM SCHEMATIC</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-wide font-black uppercase tracking-tight mb-4 leading-[1.08]">
            A new perspective on <br className="hidden sm:inline" />
            <span className="font-editorial italic font-normal lowercase tracking-normal text-[#7652C8] dark:text-[#EDE7FA] editorial-underline">
              learning and growth.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#4B5563] dark:text-white/70 leading-relaxed font-light max-w-2xl mx-auto">
            Prabodha AI is being built to bring together the different parts of personal development — learning, discovering opportunities, building knowledge, and exploring what comes next.
          </p>
        </div>

        {/* Conceptual Product Preview Canvas */}
        <div className="bg-[#F7F4FC] dark:bg-[#120F1D] rounded-3xl border border-[#E8E1F5] dark:border-[#221B30] shadow-soft-xl overflow-hidden">
          
          {/* Top Control Bar */}
          <div className="bg-white dark:bg-[#181424] border-b border-[#E8E1F5] dark:border-[#221B30] px-5 sm:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 w-full md:w-auto">
              <span className="w-3 h-3 rounded-full bg-rose-400" />
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="w-3 h-3 rounded-full bg-emerald-400" />
              <span className="ml-3 text-xs font-mono text-[#85818D] dark:text-white/50">
                prabodha.internal/system-canvas
              </span>
            </div>

            {/* Interactive Concept Tabs - Flex wrap without scrollbars */}
            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F7F4FC] dark:bg-[#120F1D] rounded-xl border border-[#E8E1F5] dark:border-[#2A223B]">
              {conceptualPillars.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-[#7652C8] text-white shadow-sm'
                      : 'text-[#85818D] dark:text-white/60 hover:text-[#17151D] dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="text-[11px] font-mono text-[#7652C8] dark:text-[#EDE7FA] bg-[#EDE7FA] dark:bg-[#7652C8]/30 px-3 py-1 rounded-full font-medium hidden lg:block">
              {currentPillar.status}
            </div>
          </div>

          {/* Interactive Conceptual Visualization Body */}
          <div className="p-6 sm:p-10 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Architectural Narrative */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-wider uppercase text-[#7652C8] dark:text-[#EDE7FA]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>CONCEPTUAL ARCHITECTURE</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-display">
                {currentPillar.tagline}
              </h3>

              <p className="text-sm sm:text-base text-[#4B5563] dark:text-white/80 leading-relaxed font-light">
                {currentPillar.description}
              </p>

              <div className="space-y-3 pt-2">
                {currentPillar.features.map((feat) => (
                  <div key={feat} className="flex items-center gap-3 text-xs sm:text-sm text-[#302044] dark:text-white/90">
                    <CheckCircle2 className="w-4 h-4 text-[#7652C8] dark:text-[#9B74F3] flex-shrink-0" />
                    <span className="font-medium">{feat}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <a
                  href="#approach"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#7652C8] dark:text-[#EDE7FA] hover:text-[#5833aa] group"
                >
                  <span>Explore Our Approach</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>

            {/* Right Column: Architectural SVG Blueprint Canvas */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl bg-white dark:bg-[#181424] border border-[#E8E1F5] dark:border-[#2A223B] p-6 sm:p-8 min-h-[300px] flex flex-col justify-between overflow-hidden shadow-soft-sm">
                
                {/* Background coordinate grid */}
                <div className="absolute inset-0 bg-[radial-gradient(rgba(118,82,200,0.06)_1px,transparent_1px)] dark:bg-[radial-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

                <div className="relative z-10 w-full aspect-[16/9] flex items-center justify-center">
                  {currentPillar.svgVisual}
                </div>

                <div className="relative z-10 pt-4 border-t border-[#E8E1F5] dark:border-[#2A223B] flex items-center justify-between text-[11px] font-mono text-[#85818D] dark:text-white/50">
                  <span>STATE: {currentPillar.status}</span>
                  <span className="text-[#7652C8] dark:text-[#EDE7FA]">PRABODHA CORE</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
