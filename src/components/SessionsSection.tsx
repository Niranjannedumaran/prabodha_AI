import React, { useState } from 'react';
import { Bookmark, BookmarkCheck, ArrowRight, Layers, Sparkles, Compass, CheckCircle2, Cpu, LineChart, Code2, Brain } from 'lucide-react';
import { useWatchlist, SessionItem } from '../context/WatchlistContext';
import { SpotlightCard } from './SpotlightCard';

interface SessionsSectionProps {
  onSelectSession: (session: SessionItem) => void;
}

export const SessionsSection: React.FC<SessionsSectionProps> = ({ onSelectSession }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const { toggleWatchlist, isInWatchlist } = useWatchlist();

  const categories = ['All', 'AI & Frontiers', 'Foundations', 'Career Vector', 'Creative Tech', 'Cognitive Science'];

  const learningPathways: Array<SessionItem & { svgIcon: React.ReactNode; mentalModels: string[] }> = [
    {
      id: 'ai-frontiers-101',
      title: 'First-Principles AI Architecture & Cognitive Agents',
      category: 'AI & Frontiers',
      level: 'Intermediate',
      duration: '4h 30m • 8 Modules',
      instructor: 'Dr. Aris Thorne',
      instructorRole: 'Principal AI Researcher & Systems Architect',
      rating: 4.96,
      studentsCount: '4.2k curious minds',
      thumbnail: '',
      tags: ['Neural Models', 'Agentic Systems', 'Cognitive Scaffolding'],
      description:
        'Dismantle the black box of machine intelligence. Learn how modern AI agents perceive, reflect, plan, and reason from fundamental computational mechanics.',
      mentalModels: ['State Space Exploration', 'Vector Latent Representation', 'Reflective Tool Use'],
      svgIcon: (
        <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
          <circle cx="60" cy="60" r="45" stroke="#7652C8" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
          <circle cx="60" cy="60" r="30" stroke="#9B74F3" strokeWidth="1.5" opacity="0.6" />
          <circle cx="60" cy="60" r="6" fill="#7652C8" />
          <circle cx="35" cy="45" r="4" fill="#13A8FF" />
          <circle cx="85" cy="45" r="4" fill="#13A8FF" />
          <circle cx="45" cy="80" r="4" fill="#9B74F3" />
          <circle cx="75" cy="80" r="4" fill="#9B74F3" />
          <line x1="60" y1="60" x2="35" y2="45" stroke="#7652C8" strokeWidth="1.5" opacity="0.7" />
          <line x1="60" y1="60" x2="85" y2="45" stroke="#7652C8" strokeWidth="1.5" opacity="0.7" />
          <line x1="60" y1="60" x2="45" y2="80" stroke="#7652C8" strokeWidth="1.5" opacity="0.7" />
          <line x1="60" y1="60" x2="75" y2="80" stroke="#7652C8" strokeWidth="1.5" opacity="0.7" />
        </svg>
      ),
    },
    {
      id: 'math-intuition-202',
      title: 'Mathematical Intuition: Beyond Standard Formulas',
      category: 'Foundations',
      level: 'Foundational',
      duration: '3h 15m • 6 Modules',
      instructor: 'Elena Rostova',
      instructorRole: 'Curiosity Educator & Olympiad Mentor',
      rating: 4.98,
      studentsCount: '6.8k learners',
      thumbnail: '',
      tags: ['Visual Calculus', 'Spatial Intuition', 'Pattern Discovery'],
      description:
        'Experience the profound beauty of mathematics visually. Bridge abstract symbols with spatial geometry and dynamic simulations that stay with you forever.',
      mentalModels: ['Geometric Limits', 'Invariant Transformations', 'Probabilistic Reasoning'],
      svgIcon: (
        <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
          <ellipse cx="60" cy="60" rx="48" ry="22" stroke="#7652C8" strokeWidth="1.5" transform="rotate(-30 60 60)" opacity="0.7" />
          <ellipse cx="60" cy="60" rx="48" ry="22" stroke="#13A8FF" strokeWidth="1.5" transform="rotate(30 60 60)" opacity="0.7" />
          <ellipse cx="60" cy="60" rx="48" ry="22" stroke="#9B74F3" strokeWidth="1" transform="rotate(90 60 60)" opacity="0.4" />
          <circle cx="60" cy="60" r="5" fill="#7652C8" />
        </svg>
      ),
    },
    {
      id: 'career-navigation-303',
      title: 'Strategic Career Navigation in the Age of Acceleration',
      category: 'Career Vector',
      level: 'Mastery',
      duration: '2h 45m • 5 Modules',
      instructor: 'Marcus Vance',
      instructorRole: 'Founding Talent Partner & Tech Strategist',
      rating: 4.92,
      studentsCount: '3.9k professionals',
      thumbnail: '',
      tags: ['Uncharted Paths', 'Portfolio Leverage', 'Asymmetric Growth'],
      description:
        'Stop blindly following rigid job titles. Build a resilient personal compass to discover emerging multidisciplinary roles and position yourself ahead of curve shifts.',
      mentalModels: ['Asymmetric Upside', 'Skill Stacking', 'Signal vs Noise'],
      svgIcon: (
        <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
          <line x1="20" y1="100" x2="100" y2="100" stroke="#E8E1F5" strokeWidth="1.5" />
          <line x1="20" y1="100" x2="20" y2="20" stroke="#E8E1F5" strokeWidth="1.5" />
          <path d="M 20 95 Q 60 85 80 50 T 105 20" stroke="#7652C8" strokeWidth="2.5" fill="none" />
          <circle cx="105" cy="20" r="4" fill="#9B74F3" />
          <line x1="105" y1="20" x2="105" y2="100" stroke="#9B74F3" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
        </svg>
      ),
    },
    {
      id: 'creative-systems-404',
      title: 'Creative Systems Engineering: Code & Spatial UI',
      category: 'Creative Tech',
      level: 'Advanced',
      duration: '5h 10m • 10 Modules',
      instructor: 'Siddharth Roy',
      instructorRole: 'Creative Director & WebGL Pioneer',
      rating: 4.95,
      studentsCount: '5.1k creators',
      thumbnail: '',
      tags: ['Interactive Canvas', 'Micro-interactions', 'System Aesthetics'],
      description:
        'Master the synthesis of code, design discipline, and spatial motion. Build distinctive digital experiences that evoke wonder and command attention.',
      mentalModels: ['Spatial Hierarchy', 'Kinetic Feedback', 'Design Tokens'],
      svgIcon: (
        <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
          <rect x="25" y="25" width="70" height="70" rx="8" stroke="#7652C8" strokeWidth="1.5" opacity="0.6" />
          <rect x="35" y="35" width="50" height="50" rx="6" stroke="#9B74F3" strokeWidth="1.5" opacity="0.8" />
          <circle cx="60" cy="60" r="8" fill="#13A8FF" />
          <line x1="25" y1="25" x2="35" y2="35" stroke="#7652C8" strokeWidth="1.5" />
          <line x1="95" y1="25" x2="85" y2="35" stroke="#7652C8" strokeWidth="1.5" />
          <line x1="25" y1="95" x2="35" y2="85" stroke="#7652C8" strokeWidth="1.5" />
          <line x1="95" y1="95" x2="85" y2="85" stroke="#7652C8" strokeWidth="1.5" />
        </svg>
      ),
    },
    {
      id: 'aspirant-diagnostics-505',
      title: 'Competitive Exam Rigor: Diagnostic Mental Models',
      category: 'Foundations',
      level: 'Intermediate',
      duration: '3h 50m • 7 Modules',
      instructor: 'Priya Narayanan',
      instructorRole: 'Cognitive Performance Coach',
      rating: 4.94,
      studentsCount: '8.4k aspirants',
      thumbnail: '',
      tags: ['Error Analysis', 'Speed-Accuracy Balance', 'Cognitive Stamina'],
      description:
        'Break free from brute-force question drilling. Discover personalized error diagnosis, cognitive load management, and calm composure under exam conditions.',
      mentalModels: ['Diagnostic Root-Cause', 'Calibrated Speed', 'Spaced Recall'],
      svgIcon: (
        <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
          <polygon points="60,20 100,85 20,85" stroke="#7652C8" strokeWidth="1.5" opacity="0.7" />
          <polygon points="60,35 88,80 32,80" stroke="#9B74F3" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
          <circle cx="60" cy="55" r="5" fill="#7652C8" />
          <line x1="60" y1="55" x2="60" y2="20" stroke="#7652C8" strokeWidth="1.5" />
        </svg>
      ),
    },
    {
      id: 'socratic-thinking-606',
      title: 'Autonomous Inquiry: The Art of Asking Better Questions',
      category: 'Cognitive Science',
      level: 'Foundational',
      duration: '2h 20m • 4 Modules',
      instructor: 'Dr. Maya Lin',
      instructorRole: 'Epistemology & Education Theorist',
      rating: 4.99,
      studentsCount: '2.7k thinkers',
      thumbnail: '',
      tags: ['Socratic Method', 'First-Principles', 'Meta-Learning'],
      description:
        'Answers are cheap; high-value questions are priceless. Cultivate the rare habit of structural inquiry that helps you untangle complex dilemmas with ease.',
      mentalModels: ['Dialectical Questioning', 'Deconstruction', 'Analogy Mapping'],
      svgIcon: (
        <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
          <circle cx="60" cy="60" r="40" stroke="#7652C8" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M 60 40 C 68 40 74 46 74 53 C 74 61 65 63 65 72" stroke="#9B74F3" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="65" cy="80" r="2.5" fill="#9B74F3" />
        </svg>
      ),
    },
  ];

  const filteredPathways = activeCategory === 'All'
    ? learningPathways
    : learningPathways.filter((s) => s.category === activeCategory);

  return (
    <section id="sessions" className="py-20 sm:py-28 md:py-36 bg-[#FBF9FE] dark:bg-[#0A090F] text-[#17151D] dark:text-white transition-colors duration-300 relative border-t border-[#E8E1F5] dark:border-[#221B30]">
      
      {/* Precision hairline grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(118,82,200,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(118,82,200,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDE7FA] dark:bg-[#7652C8]/20 text-[#7652C8] dark:text-[#EDE7FA] text-xs font-mono uppercase tracking-wider mb-4 border border-[#E8E1F5] dark:border-[#302044]">
              <Compass className="w-3.5 h-3.5 text-[#7652C8] dark:text-[#9B74F3]" />
              <span>SYSTEM CURRICULUM</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-wide font-black uppercase tracking-tight text-[#17151D] dark:text-white leading-[1.08]">
              Exploration Tracks & <br className="hidden sm:inline" />
              <span className="font-editorial italic font-normal lowercase tracking-normal text-[#7652C8] dark:text-[#EDE7FA] editorial-underline">
                cognitive pathways.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563] dark:text-white/70 mt-4 max-w-xl font-light leading-relaxed">
              Carefully architected knowledge tracks connecting first-principles foundations with emerging industry horizons.
            </p>
          </div>

          {/* Clean Filter Tabs - Flex wrap without any scrollbar */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap active:scale-[0.96] transition-all duration-150 ${
                  activeCategory === cat
                    ? 'bg-[#7652C8] text-white shadow-soft-sm'
                    : 'bg-white dark:bg-[#151221] text-[#85818D] dark:text-white/60 hover:text-[#17151D] dark:hover:text-white border border-[#E8E1F5] dark:border-[#2A223B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Pathways Grid - Clean SVG Architectural Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredPathways.map((pathway) => {
            const saved = isInWatchlist(pathway.id);

            return (
              <SpotlightCard
                key={pathway.id}
                className="bg-white dark:bg-[#120F1D] rounded-3xl border border-[#E8E1F5] dark:border-[#221B30] shadow-soft hover:shadow-soft-xl transition-all duration-300 flex flex-col justify-between group overflow-hidden"
              >
                <div className="p-6 sm:p-7">
                  
                  {/* Card Header: Category & Save Bookmark Button */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#7652C8] dark:text-[#EDE7FA] bg-[#EDE7FA] dark:bg-[#7652C8]/25 px-2.5 py-1 rounded-lg">
                      {pathway.category}
                    </span>

                    <button
                      onClick={() => toggleWatchlist(pathway)}
                      className={`p-2 rounded-xl border active:scale-[0.9] transition-all duration-150 ${
                        saved
                          ? 'bg-[#7652C8] border-[#7652C8] text-white shadow-sm'
                          : 'border-[#E8E1F5] dark:border-[#2A223B] text-[#85818D] hover:text-[#7652C8] dark:hover:text-white hover:bg-[#F7F4FC] dark:hover:bg-[#1B162B]'
                      }`}
                      title={saved ? 'Remove from saved tracks' : 'Save to Watchlist'}
                      aria-label="Bookmark track"
                    >
                      {saved ? <BookmarkCheck className="w-4 h-4 fill-white" /> : <Bookmark className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Architectural SVG Diagram Banner */}
                  <div className="relative aspect-[16/9] w-full rounded-2xl bg-[#F7F4FC] dark:bg-[#181424] border border-[#E8E1F5] dark:border-[#2A223B] flex items-center justify-center p-6 mb-6 overflow-hidden group-hover:border-[#7652C8]/50 transition-colors">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 transition-transform duration-300 ease-out group-hover:scale-105">
                      {pathway.svgIcon}
                    </div>
                    
                    {/* Level / Duration Tag */}
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-[#85818D] dark:text-white/50">
                      <span>{pathway.level}</span>
                      <span>{pathway.duration}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#17151D] dark:text-white mb-2 leading-snug group-hover:text-[#7652C8] dark:group-hover:text-[#EDE7FA] transition-colors">
                    {pathway.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-[#4B5563] dark:text-white/70 leading-relaxed mb-5 font-normal">
                    {pathway.description}
                  </p>

                  {/* Mental Models Acquired */}
                  <div className="space-y-1.5 pt-3 border-t border-[#E8E1F5] dark:border-[#221B30]">
                    <div className="text-[10px] font-mono text-[#85818D] dark:text-white/50 uppercase font-semibold">
                      Core Mental Models:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {pathway.mentalModels.map((model) => (
                        <span
                          key={model}
                          className="text-[10px] bg-[#F7F4FC] dark:bg-[#181424] text-[#302044] dark:text-white/80 border border-[#E8E1F5] dark:border-[#2A223B] px-2 py-0.5 rounded-md"
                        >
                          {model}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Card Action Footer */}
                <div className="p-6 sm:p-7 pt-0 border-t border-[#F7F4FC] dark:border-[#1E182B] flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-[#17151D] dark:text-white">{pathway.instructor}</div>
                    <div className="text-[10px] text-[#85818D] dark:text-white/50">{pathway.instructorRole}</div>
                  </div>

                  <button
                    onClick={() => onSelectSession(pathway)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7652C8] dark:text-[#EDE7FA] group-hover:translate-x-0.5 transition-transform"
                  >
                    <span>View Syllabus</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

      </div>
    </section>
  );
};
