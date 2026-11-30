import React, { useState } from 'react';
import { Sparkles, Terminal, Compass, CheckCircle, Send, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

export const InteractiveDemo: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'tutor' | 'graph' | 'quiz'>('tutor');
  const shouldReduceMotion = useReducedMotion();

  // Tutor Simulator state
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; tag?: string }>>([
    {
      sender: 'ai',
      text: "Hello! I am your Prabodha Learning Companion. Instead of just handing you plain answers, I'm here to explore ideas with you from first principles. What are you curious about today?",
      tag: 'Prabodha Socratic Guide',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const presetQueries = [
    'How do neural networks generalize?',
    'Why does curiosity produce better retention?',
    'How do I pivot into modern AI systems?',
  ];

  const handleSendQuery = (query: string) => {
    if (!query.trim()) return;

    const newHistory = [...chatMessages, { sender: 'user' as const, text: query }];
    setChatMessages(newHistory);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = '';
      if (query.toLowerCase().includes('neural') || query.toLowerCase().includes('generalize')) {
        reply =
          "Think of a neural network not as a giant spreadsheet, but like a flexible landscape of hills and valleys. When learning, it isn't memorizing specific raindrops—it's shaping gravity so any future drop naturally flows to the right river. What happens if the landscape becomes too steep?";
      } else if (query.toLowerCase().includes('curiosity') || query.toLowerCase().includes('retention')) {
        reply =
          "When you are forced to memorize for an exam, the brain treats knowledge as temporary baggage to drop at the exit. But when curiosity strikes, dopamine flags the insight as vital survival knowledge. What was the last thing you learned purely because you couldn't sleep without knowing?";
      } else {
        reply =
          "That is an exciting crossroad! Traditional engineering gave you foundational mental models (systems thinking, debugging, constraints). The secret isn't starting over from scratch—it's mapping those foundational strengths directly into agent architectures and model evaluations. Ready to map your skills radar?";
      }

      setChatMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: reply,
          tag: 'Curiosity Scaffolding',
        },
      ]);
      setIsTyping(false);
    }, 700);
  };

  // Knowledge Graph interactive state
  const [selectedNode, setSelectedNode] = useState<{
    id: string;
    title: string;
    category: string;
    prereq: string;
    horizon: string;
    insight: string;
  }>({
    id: 'ai-agents',
    title: 'Autonomous Cognitive Agents',
    category: 'Frontier AI Systems',
    prereq: 'Algorithmic Thinking • State Machines',
    horizon: 'AI Systems Architect • Research Lead',
    insight: 'Connects perception, memory vector retrieval, and reflective tool selection into purposeful action.',
  });

  const graphNodes = [
    {
      id: 'ai-agents',
      title: 'Autonomous Cognitive Agents',
      category: 'Frontier AI Systems',
      prereq: 'Algorithmic Thinking • Vector Search',
      horizon: 'AI Systems Architect • Robotics Specialist',
      insight: 'Connects perception, memory vector retrieval, and reflective tool selection into purposeful action.',
      x: '30%',
      y: '30%',
    },
    {
      id: 'math-geometry',
      title: 'Spatial Geometry & Vectors',
      category: 'Foundations',
      prereq: 'Linear Algebra Intuitions',
      horizon: 'Graphics Engineer • ML Modeler',
      insight: 'Transforms abstract numbers into multi-dimensional vectors where distance represents semantic meaning.',
      x: '70%',
      y: '25%',
    },
    {
      id: 'career-compass',
      title: 'Multidisciplinary Synthesis',
      category: 'Career Vector',
      prereq: 'Domain Fundamentals',
      horizon: 'Product Lead • Frontier Strategist',
      insight: 'The intersection of multiple cognitive domains creates defensible, non-commoditized creative leverage.',
      x: '50%',
      y: '70%',
    },
  ];

  // Quiz Lab state
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);

  const handleQuizSelect = (idx: number) => {
    setQuizAnswer(idx);
    setShowCelebration(idx === 1);
  };

  const tabs = [
    { id: 'tutor' as const, label: 'Socratic AI Companion', icon: Terminal },
    { id: 'graph' as const, label: 'Interactive Knowledge Map', icon: Compass },
    { id: 'quiz' as const, label: 'First-Principles Lab', icon: Sparkles },
  ];

  return (
    <section id="demo" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#7652C8] dark:text-[#EDE7FA] bg-[#EDE7FA]/80 dark:bg-[#7652C8]/20 border border-[#E8E1F5] dark:border-[#2A223B] px-3.5 py-1.5 rounded-full mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#7652C8] dark:text-[#9B74F3]" />
            <span>HANDS-ON LEARNING SANDBOX</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-wide font-black uppercase tracking-tight mb-4 leading-[1.08]">
            Experience the <br />
            <span className="font-editorial italic font-normal lowercase tracking-normal text-[#7652C8] dark:text-[#EDE7FA] editorial-underline">
              Prabodha method.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#4B5563] dark:text-white/70 leading-relaxed font-light max-w-xl mx-auto">
            Test-drive our interactive learning architecture right in your browser. Feel the difference between passive listening and active, curiosity-driven discovery.
          </p>

          {/* Mode Switcher with Fluid Shared Layout Pill */}
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl bg-white dark:bg-[#151221] border border-[#E8E1F5] dark:border-[#2A223B] shadow-soft-sm max-w-full">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap active:scale-[0.97] transition-colors duration-150 ${
                    isActive
                      ? 'text-white'
                      : 'text-[#85818D] dark:text-white/60 hover:text-[#17151D] dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeSandboxTab"
                      className="absolute inset-0 bg-[#7652C8] rounded-xl shadow-sm z-0"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.1 }
                          : { type: 'spring', stiffness: 460, damping: 35 }
                      }
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Demo Stage Container */}
        <div className="bg-white dark:bg-[#120F1D] rounded-3xl border border-[#E8E1F5] dark:border-[#221B30] shadow-soft-xl overflow-hidden">
          
          {/* Top Browser chrome bar */}
          <div className="px-5 sm:px-6 py-3.5 bg-[#F7F4FC] dark:bg-[#181424] border-b border-[#E8E1F5] dark:border-[#221B30] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span className="ml-2 text-[11px] font-mono text-[#85818D] dark:text-white/50 hidden sm:inline">
                prabodha.learning/sandbox-live
              </span>
            </div>
            <div className="flex items-center gap-2 text-[10px] font-mono text-[#7652C8] dark:text-[#EDE7FA] bg-white dark:bg-[#201B30] border border-[#E8E1F5] dark:border-[#2A223B] px-3 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 ring-2 ring-emerald-400/20" />
              <span>Active Environment</span>
            </div>
          </div>

          {/* Animated Tab Content Switcher */}
          <AnimatePresence mode="wait">
            {activeTab === 'tutor' && (
              <motion.div
                key="tutor"
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                className="p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch"
              >
                {/* Chat Column */}
                <div className="lg:col-span-8 flex flex-col justify-between min-h-[380px] bg-[#F7F4FC] dark:bg-[#181424] rounded-2xl p-4 sm:p-5 border border-[#E8E1F5] dark:border-[#2A223B]">
                  
                  {/* Conversation area */}
                  <div className="space-y-3 overflow-y-auto pr-1 flex-1 max-h-[280px]">
                    {chatMessages.map((msg, i) => (
                      <motion.div
                        key={i}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: 8, filter: 'blur(3px)' }
                        }
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                      >
                        {msg.tag && (
                          <span className="text-[10px] font-mono font-semibold uppercase text-[#7652C8] dark:text-[#EDE7FA] mb-1">
                            {msg.tag}
                          </span>
                        )}
                        <div
                          className={`max-w-[92%] sm:max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                            msg.sender === 'user'
                              ? 'bg-[#7652C8] text-white shadow-soft-sm'
                              : 'bg-white dark:bg-[#120F1D] text-[#17151D] dark:text-white border border-[#E8E1F5] dark:border-[#2A223B]'
                          }`}
                        >
                          {msg.text}
                        </div>
                      </motion.div>
                    ))}

                    {isTyping && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center gap-1.5 text-xs text-[#85818D] dark:text-white/50 pl-2 py-1 font-mono"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#7652C8] animate-bounce" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#7652C8] animate-bounce [animation-delay:0.15s]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#7652C8] animate-bounce [animation-delay:0.3s]" />
                        <span className="ml-1 text-[11px]">Companion synthesizing intuition...</span>
                      </motion.div>
                    )}
                  </div>

                  {/* Preset Prompts & Input Bar */}
                  <div className="pt-4 border-t border-[#E8E1F5] dark:border-[#221B30] mt-3">
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {presetQueries.map((q) => (
                        <button
                          key={q}
                          onClick={() => handleSendQuery(q)}
                          className="text-[10px] sm:text-[11px] bg-white dark:bg-[#120F1D] hover:bg-[#EDE7FA] dark:hover:bg-[#201B30] active:scale-[0.97] border border-[#E8E1F5] dark:border-[#2A223B] px-2.5 py-1 rounded-full text-[#302044] dark:text-white/80 transition-all duration-120"
                        >
                          {q}
                        </button>
                      ))}
                    </div>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleSendQuery(inputText);
                      }}
                      className="flex items-center gap-2"
                    >
                      <input
                        type="text"
                        placeholder="Ask anything you are genuinely curious about..."
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        className="flex-1 px-4 py-2.5 rounded-xl bg-white dark:bg-[#120F1D] border border-[#E8E1F5] dark:border-[#2A223B] text-xs sm:text-sm text-[#17151D] dark:text-white placeholder:text-[#85818D] focus:outline-none focus:ring-2 focus:ring-[#7652C8] transition-shadow duration-150"
                      />
                      <button
                        type="submit"
                        disabled={!inputText.trim()}
                        className="px-4 py-2.5 bg-[#7652C8] text-white rounded-xl text-xs font-semibold disabled:opacity-50 hover:bg-[#623cb8] active:scale-[0.96] transition-all duration-120 flex items-center gap-1.5 shadow-sm"
                      >
                        <span>Send</span>
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </form>
                  </div>

                </div>

                {/* Informational Cognitive Scaffolding Panel */}
                <div className="lg:col-span-4 flex flex-col justify-between p-6 bg-[#F7F4FC] dark:bg-[#181424] rounded-2xl border border-[#E8E1F5] dark:border-[#2A223B]">
                  <div>
                    <div className="text-[10px] font-mono text-[#7652C8] dark:text-[#EDE7FA] uppercase tracking-wider font-bold mb-2">
                      COGNITIVE METHODOLOGY
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-[#17151D] dark:text-white mb-2">
                      Socratic Inquiry vs. Plain Answers
                    </h4>
                    <p className="text-xs text-[#4B5563] dark:text-white/70 leading-relaxed font-light">
                      When an AI simply answers your question, your brain remains passive. Prabodha prompts you with intuitive analogies that guide you to reconstruct the concept yourself.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E8E1F5] dark:border-[#221B30] space-y-2 mt-4 text-[11px] font-mono text-[#85818D] dark:text-white/50">
                    <div className="flex items-center justify-between">
                      <span>Intuition Index:</span>
                      <span className="text-[#7652C8] dark:text-[#EDE7FA] font-bold">96% Mastery</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Recall Stability:</span>
                      <span className="text-emerald-500 font-bold">High (3.4x)</span>
                    </div>
                  </div>
                </div>

              </motion.div>
            )}

            {activeTab === 'graph' && (
              <motion.div
                key="graph"
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                className="p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch"
              >
                {/* Canvas */}
                <div className="lg:col-span-7 relative min-h-[320px] bg-[#F7F4FC] dark:bg-[#181424] rounded-2xl p-6 border border-[#E8E1F5] dark:border-[#2A223B] flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(#7652C8_1px,transparent_1px)] [background-size:20px_20px] opacity-15" />

                  <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <line x1="30%" y1="30%" x2="70%" y2="25%" stroke="#7652C8" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
                    <line x1="30%" y1="30%" x2="50%" y2="70%" stroke="#7652C8" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
                    <line x1="70%" y1="25%" x2="50%" y2="70%" stroke="#7652C8" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
                  </svg>

                  {graphNodes.map((node) => {
                    const isSelected = selectedNode.id === node.id;
                    return (
                      <button
                        key={node.id}
                        onClick={() => setSelectedNode(node)}
                        style={{ left: node.x, top: node.y }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-2xl active:scale-[0.96] transition-all duration-200 z-10 ${
                          isSelected
                            ? 'bg-[#7652C8] text-white shadow-glow-purple ring-2 ring-[#7652C8]/30'
                            : 'bg-white dark:bg-[#120F1D] text-[#17151D] dark:text-white border border-[#E8E1F5] dark:border-[#221B30] hover:border-[#7652C8]/50 shadow-soft-sm'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-white' : 'bg-[#7652C8]'}`} />
                          <span className="text-[11px] sm:text-xs font-bold whitespace-nowrap">{node.title}</span>
                        </div>
                      </button>
                    );
                  })}

                  <div className="absolute bottom-3 left-3 text-[10px] font-mono text-[#85818D] dark:text-white/50">
                    ✦ Click any node to inspect conceptual dependencies
                  </div>
                </div>

                {/* Inspector Panel */}
                <div className="lg:col-span-5 p-5 sm:p-6 bg-[#F7F4FC] dark:bg-[#181424] rounded-2xl border border-[#E8E1F5] dark:border-[#2A223B] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#7652C8] dark:text-[#EDE7FA] bg-[#EDE7FA] dark:bg-[#7652C8]/30 px-2.5 py-0.5 rounded-full">
                        {selectedNode.category}
                      </span>
                      <span className="text-[10px] font-mono text-[#85818D]">Interactive Node</span>
                    </div>

                    <h3 className="text-xl font-bold font-display text-[#17151D] dark:text-white tracking-tight mb-2">
                      {selectedNode.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#4B5563] dark:text-white/80 leading-relaxed mb-4 font-light">
                      {selectedNode.insight}
                    </p>

                    <div className="space-y-2">
                      <div className="p-3 bg-white dark:bg-[#120F1D] rounded-xl border border-[#E8E1F5] dark:border-[#221B30]">
                        <div className="text-[9px] font-mono text-[#85818D] dark:text-white/50 uppercase font-bold">
                          Cognitive Prerequisites
                        </div>
                        <div className="text-xs font-semibold text-[#17151D] dark:text-white mt-0.5">
                          {selectedNode.prereq}
                        </div>
                      </div>

                      <div className="p-3 bg-white dark:bg-[#120F1D] rounded-xl border border-[#E8E1F5] dark:border-[#221B30]">
                        <div className="text-[9px] font-mono text-[#85818D] dark:text-white/50 uppercase font-bold">
                          Emerging Horizon
                        </div>
                        <div className="text-xs font-semibold text-[#7652C8] dark:text-[#EDE7FA] mt-0.5">
                          {selectedNode.horizon}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E8E1F5] dark:border-[#221B30] mt-4">
                    <a
                      href="#sessions"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#7652C8] hover:bg-[#623cb8] active:scale-[0.97] text-white py-2 rounded-xl text-xs font-semibold transition-all duration-150"
                    >
                      <span>View Curriculum Tracks</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

              </motion.div>
            )}

            {activeTab === 'quiz' && (
              <motion.div
                key="quiz"
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                className="p-5 sm:p-8 lg:p-10 space-y-6"
              >
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-wider text-[#7652C8] dark:text-[#EDE7FA] mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>FIRST-PRINCIPLES MICRO-CHALLENGE</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold font-display text-[#17151D] dark:text-white tracking-tight leading-snug">
                    "If you have to master a completely new subject in 48 hours, which strategy builds genuine intuition fastest?"
                  </h3>
                </div>

                <div className="space-y-3 max-w-2xl">
                  {[
                    'Read through 400 pages of reference textbooks back-to-back without pause.',
                    'Teach the core mechanism to a 10-year-old using elementary analogies (Feynman Technique).',
                    'Highlight all definitions and re-read standardized flashcards repeatedly.',
                  ].map((option, idx) => {
                    const isSelected = quizAnswer === idx;
                    const isCorrect = idx === 1;

                    return (
                      <button
                        key={idx}
                        onClick={() => handleQuizSelect(idx)}
                        className={`w-full text-left p-4 rounded-2xl border text-xs sm:text-sm active:scale-[0.98] transition-all duration-150 flex items-center justify-between ${
                          isSelected
                            ? isCorrect
                              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200 ring-2 ring-emerald-500/20'
                              : 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-900 dark:text-rose-200'
                            : 'bg-[#F7F4FC] dark:bg-[#181424] border-[#E8E1F5] dark:border-[#2A223B] text-[#302044] dark:text-white/90 hover:border-[#7652C8]/50'
                        }`}
                      >
                        <span className="pr-4">{option}</span>
                        {isSelected && isCorrect && <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {showCelebration && (
                  <motion.div
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-2xl border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-300 leading-relaxed max-w-2xl font-light"
                  >
                    <span className="font-bold">Correct!</span> Forcing yourself to explain an idea in simple terms immediately exposes cognitive gaps and transforms abstract facts into lasting mental models.
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
};
