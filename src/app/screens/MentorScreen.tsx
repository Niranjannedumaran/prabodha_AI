import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUp,
  Check,
  ChevronDown,
  Copy,
  Layers,
  Map,
  Mic,
  PanelLeft,
  Paperclip,
  Plus,
  RotateCw,
  Search,
  Sparkles,
  Target,
  ThumbsUp,
  X,
  Crown,
  Bookmark,
  Bot,
  Image as ImageIcon,
} from 'lucide-react';
import { MentorMode, CAREER_ROLES } from '../../data/prabodhaData';
import { useWorkspace } from '../../context/WorkspaceContext';
import { ACADEMIC_STREAMS } from '../../data/streamsData';
import { useTheme } from '../../context/ThemeContext';
import { AgentTaskRunner } from '../components/AgentTaskRunner';

const MODES: { id: MentorMode; desc: string }[] = [
  { id: 'Plan', desc: 'Sequence weekly priorities & milestones' },
  { id: 'Learn', desc: 'First-principles explanations & mental models' },
  { id: 'Practice', desc: 'Hands-on coding & refactoring drills' },
  { id: 'Evaluate', desc: 'Calibrate readiness against role benchmarks' },
  { id: 'Reflect', desc: 'Review progress & surface blind spots' },
];

const STARTER_CARDS: { title: string; prompt: string; mode: MentorMode }[] = [
  {
    title: 'Prioritize my week',
    prompt: 'What is my highest-leverage 3-step sequence for this week?',
    mode: 'Plan',
  },
  {
    title: 'State architecture drill',
    prompt: 'Give me a 10-minute refactor drill for React Component Architecture.',
    mode: 'Practice',
  },
  {
    title: 'Check role readiness',
    prompt: 'Evaluate my readiness for Senior Frontend Systems Engineer.',
    mode: 'Evaluate',
  },
  {
    title: 'Close Web Perf gap',
    prompt: 'Explain the fastest way to turn my AI-inferred Web Performance score into verified proof.',
    mode: 'Learn',
  },
];

const VOICE_SAMPLES = [
  'What should I focus on in the next 15 minutes to close Phase 02?',
  'Give me a focused practice drill to strengthen React state boundaries.',
];

/** Renders **bold** markdown inline cleanly without external dependencies */
function renderInlineBold(line: string): React.ReactNode {
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i} className="font-semibold text-[var(--text-primary)]">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}

/** Apple Intelligence / Gemini style ambient orb */
const IntelligenceOrb: React.FC<{ thinking?: boolean; size?: 'sm' | 'lg' }> = ({
  thinking = false,
  size = 'sm',
}) => {
  const dim = size === 'lg' ? 'w-14 h-14' : 'w-7 h-7';
  const iconDim = size === 'lg' ? 'w-6 h-6' : 'w-3.5 h-3.5';
  return (
    <div className={`relative ${dim} shrink-0 flex items-center justify-center`}>
      <span
        className={`absolute inset-0 rounded-full bg-gradient-to-tr from-[#5B19C9] via-[#8B2CF5] to-[#00CCFF] opacity-85 ${
          thinking ? 'animate-spin' : ''
        }`}
        style={{ filter: size === 'lg' ? 'blur(6px)' : 'blur(2px)' }}
      />
      <span className="relative inset-[2px] w-[calc(100%-3px)] h-[calc(100%-3px)] rounded-full bg-[#090511] flex items-center justify-center border border-white/20">
        <Sparkles className={`${iconDim} text-[#E8D5FF] ${thinking ? 'animate-pulse' : ''}`} />
      </span>
    </div>
  );
};

export const MentorScreen: React.FC = () => {
  const {
    conversations,
    sendMentorMessage,
    createConversation,
    profile,
    skills,
    roadmap,
    navigateTo,
    selectedContextId,
    setSelectedContextId,
    showToast,
    isProAccess,
    openCheckout,
    freePromptsRemaining,
    savedConvIds,
    toggleSaveConversation,
    academicStream,
  } = useWorkspace();
  const isPro = isProAccess;

  const streamMeta = ACADEMIC_STREAMS.find((s) => s.id === academicStream) ?? ACADEMIC_STREAMS[0];
  const starterCards: { title: string; prompt: string; mode: MentorMode }[] = [
    STARTER_CARDS[0],
    {
      title: `${streamMeta.shortName} practice drill`,
      prompt: `Give me a 10-minute practice drill on ${streamMeta.recommendedTopics[0].title}.`,
      mode: 'Practice',
    },
    {
      title: 'Check role readiness',
      prompt: `Evaluate my readiness for ${streamMeta.careerDirections[0]}.`,
      mode: 'Evaluate',
    },
    {
      title: `Learn ${streamMeta.subjects[0]}`,
      prompt: `Explain ${streamMeta.recommendedTopics[1]?.title ?? streamMeta.recommendedTopics[0].title} and how it supports ${streamMeta.careerDirections[0]}.`,
      mode: 'Learn',
    },
  ];
  const { reducedMotion: themeReduced } = useTheme();
  const shouldReduce = themeReduced || Boolean(useReducedMotion());

  const [activeConvId, setActiveConvId] = useState(conversations[0].id);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [modeMenuOpen, setModeMenuOpen] = useState(false);
  const [contextOpen, setContextOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mode, setMode] = useState<MentorMode>('Plan');
  const [draft, setDraft] = useState('');
  const [listening, setListening] = useState(false);
  const [thinkingMsgId, setThinkingMsgId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [agentView, setAgentView] = useState(false);
  const [onlySaved, setOnlySaved] = useState(false);
  const [language, setLanguage] = useState<'EN' | 'HI' | 'TA'>('EN');
  const [attachedImage, setAttachedImage] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const modeMenuRef = useRef<HTMLDivElement>(null);
  const contextRef = useRef<HTMLDivElement>(null);

  const activeConv = conversations.find((c) => c.id === activeConvId) ?? conversations[0];

  useEffect(() => {
    if (selectedContextId && conversations.some((c) => c.id === selectedContextId)) {
      setActiveConvId(selectedContextId);
      setSelectedContextId(null);
    }
  }, [selectedContextId, conversations, setSelectedContextId]);
  const filteredConvs = conversations.filter(
    (c) =>
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      (!onlySaved || savedConvIds.includes(c.id))
  );

  const targetRole = CAREER_ROLES.find((r) => r.id === profile.targetCareerId) ?? CAREER_ROLES[0];
  const currentMilestone = roadmap.find((m) => m.status === 'current') ?? roadmap[0];
  const relatedSkill = skills.find((s) => s.name === activeConv.relatedSkill) ?? skills[0];
  const avgReadiness = Math.round(
    skills.reduce((acc, s) => acc + s.currentLevel, 0) / Math.max(1, skills.length)
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: shouldReduce ? 'auto' : 'smooth' });
  }, [activeConv.messages.length, thinkingMsgId, shouldReduce]);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (modeMenuRef.current && !modeMenuRef.current.contains(e.target as Node)) {
        setModeMenuOpen(false);
      }
      if (contextRef.current && !contextRef.current.contains(e.target as Node)) {
        setContextOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, []);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [draft]);

  const submitPrompt = (text: string, chosenMode: MentorMode = mode) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    if (!isPro && freePromptsRemaining <= 0) {
      showToast('Free daily limit reached. Switch to Student / Pro for unlimited Copilot.');
      return;
    }
    const prevLastId = activeConv.messages[activeConv.messages.length - 1]?.id;
    sendMentorMessage(activeConv.id, trimmed, chosenMode);
    setDraft('');
    setThinkingMsgId(prevLastId ?? 'pending');
    window.setTimeout(() => {
      setThinkingMsgId(null);
    }, shouldReduce ? 50 : 480);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submitPrompt(draft);
    }
  };

  const toggleVoiceInput = () => {
    if (listening) {
      setListening(false);
      return;
    }
    setListening(true);
    window.setTimeout(() => {
      setListening(false);
      const voicePool = [
        VOICE_SAMPLES[0],
        `Give me a focused practice drill on ${streamMeta.recommendedTopics[0].title}.`,
        `How do I strengthen my ${streamMeta.subjects[0]} for ${streamMeta.careerDirections[0]}?`,
      ];
      const sample = voicePool[Math.floor(Math.random() * voicePool.length)];
      setDraft(sample);
      textareaRef.current?.focus();
    }, 1400);
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      showToast('Copied response.');
    }
  };

  const handleNewChat = () => {
    const id = createConversation('New Growth Session', relatedSkill.name);
    setActiveConvId(id);
    setSidebarOpen(false);
  };

  const isFreshThread = activeConv.messages.length <= 1;

  return (
    <div className="relative flex flex-1 h-full min-h-0 bg-[var(--bg-base)] overflow-hidden">
      {/* Collapsible Threads Rail */}
      <AnimatePresence initial={false}>
        {sidebarOpen && (
          <motion.aside
            initial={shouldReduce ? false : { width: 0, opacity: 0 }}
            animate={{ width: 260, opacity: 1 }}
            exit={shouldReduce ? undefined : { width: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="shrink-0 border-r border-[var(--border-subtle)] bg-[var(--bg-elevated)] flex flex-col overflow-hidden z-20"
          >
            <div className="p-3 flex items-center justify-between gap-2 border-b border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={handleNewChat}
                className="flex-1 h-9 px-3 rounded-[10px] bg-[var(--bg-subtle)] hover:border-[#8B2CF5]/50 border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)] flex items-center gap-2 transition-colors"
              >
                <Plus className="w-3.5 h-3.5 text-[#8B2CF5]" />
                <span>New chat</span>
              </button>
              <button
                type="button"
                aria-label="Close threads"
                onClick={() => setSidebarOpen(false)}
                className="h-9 w-9 rounded-[10px] hover:bg-[var(--bg-subtle)] text-[var(--text-muted)] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-2.5">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search chats..."
                  className="w-full h-8 pl-8 pr-2.5 rounded-[8px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] focus:border-[#8B2CF5] outline-none text-xs text-[var(--text-primary)]"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-2 pb-3 space-y-1">
              <div className="px-2 py-1 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                <span>{onlySaved ? 'Saved Threads' : 'Recent'}</span>
                <button
                  type="button"
                  onClick={() => setOnlySaved((s) => !s)}
                  className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded ${
                    onlySaved ? 'bg-[#8B2CF5]/15 text-[#8B2CF5]' : 'hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Bookmark className="w-3 h-3" />
                  <span>{onlySaved ? 'All' : 'Saved'}</span>
                </button>
              </div>
              {filteredConvs.map((c) => {
                const isActive = c.id === activeConv.id;
                const isSaved = savedConvIds.includes(c.id);
                return (
                  <div
                    key={c.id}
                    className={`w-full flex items-center justify-between gap-1 px-2.5 py-2 rounded-[9px] transition-colors ${
                      isActive
                        ? 'bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]/60'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveConvId(c.id)}
                      className="flex-1 min-w-0 text-left"
                    >
                      <div className="text-xs font-medium truncate">{c.title}</div>
                      <div className="text-[10px] text-[var(--text-muted)] truncate mt-0.5">
                        {c.relatedSkill} · {c.updatedAt}
                      </div>
                    </button>
                    <button
                      type="button"
                      aria-label={isSaved ? 'Unsave conversation' : 'Save conversation'}
                      onClick={() => toggleSaveConversation(c.id)}
                      className={`p-1 rounded shrink-0 ${isSaved ? 'text-[#8B2CF5]' : 'text-[var(--text-muted)]'}`}
                    >
                      <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                );
              })}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Conversational Canvas */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        {/* Top Bar (Single Clean Mode Selector + Grounded Plan Pill) */}
        <div className="px-4 sm:px-6 py-2.5 flex items-center justify-between gap-2 z-10">
          <div className="flex items-center gap-1.5 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen((o) => !o)}
              aria-label="Toggle chat history"
              className="h-8 w-8 rounded-[9px] hover:bg-[var(--bg-subtle)] text-[var(--text-secondary)] flex items-center justify-center transition-colors"
            >
              <PanelLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleNewChat}
              title="New chat"
              className="h-8 w-8 rounded-[9px] hover:bg-[var(--bg-subtle)] text-[var(--text-secondary)] flex items-center justify-center transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>

            {/* Single Clean Mode Dropdown */}
            <div className="relative" ref={modeMenuRef}>
              <button
                type="button"
                onClick={() => setModeMenuOpen((o) => !o)}
                className="h-8 px-2.5 rounded-[10px] hover:bg-[var(--bg-subtle)] flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] transition-colors"
              >
                <span>Prabodha</span>
                <span className="text-[#8B2CF5] font-medium">{mode}</span>
                {!isPro && (
                  <span className="ml-1 px-1.5 py-0.5 rounded-full bg-[var(--bg-subtle)] text-[10px] font-mono text-[var(--text-muted)]">
                    Free · {freePromptsRemaining} left
                  </span>
                )}
                <ChevronDown className="w-3.5 h-3.5 text-[var(--text-muted)]" />
              </button>

              <AnimatePresence>
                {modeMenuOpen && (
                  <motion.div
                    initial={shouldReduce ? false : { opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.98 }}
                    transition={{ duration: 0.14 }}
                    className="absolute left-0 mt-1.5 w-64 rounded-[14px] bg-[var(--bg-floating)] border border-[var(--border-strong)] shadow-floating p-1.5 z-40"
                  >
                    {MODES.map((m) => {
                      const lockedInFree = !isPro && (m.id === 'Evaluate' || m.id === 'Reflect');
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => {
                            if (lockedInFree) {
                              openCheckout('student');
                              setModeMenuOpen(false);
                              return;
                            }
                            setMode(m.id);
                            setModeMenuOpen(false);
                          }}
                          className={`w-full text-left px-3 py-2 rounded-[10px] transition-colors flex items-start justify-between gap-2 ${
                            mode === m.id
                              ? 'bg-[#E8D5FF]/60 dark:bg-[#8B2CF5]/20 text-[var(--text-primary)]'
                              : 'hover:bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                          }`}
                        >
                          <div>
                            <div className="text-xs font-semibold flex items-center gap-1.5">
                              <span>{m.id}</span>
                              {lockedInFree && (
                                <span className="px-1.5 py-0.5 rounded bg-[#8B2CF5]/15 text-[#8B2CF5] font-mono text-[9px]">
                                  PRO
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-[var(--text-muted)]">{m.desc}</div>
                          </div>
                          {mode === m.id && <Check className="w-3.5 h-3.5 text-[#8B2CF5] mt-0.5 shrink-0" />}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Grounded Context Pill */}
          <div className="relative" ref={contextRef}>
            <button
              type="button"
              onClick={() => setContextOpen((o) => !o)}
              className="h-8 px-3 rounded-full bg-[var(--bg-elevated)] hover:border-[#8B2CF5]/40 border border-[var(--border-subtle)] text-xs font-medium text-[var(--text-secondary)] flex items-center gap-2 transition-colors tabular-nums"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
              <span className="hidden sm:inline truncate max-w-[190px]">{currentMilestone.phase}: {currentMilestone.title}</span>
              <span className="sm:hidden">{currentMilestone.phase}</span>
              <span className="font-mono text-[11px] text-[#8B2CF5]">{avgReadiness}%</span>
            </button>

            <AnimatePresence>
              {contextOpen && (
                <motion.div
                  initial={shouldReduce ? false : { opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.14 }}
                  className="absolute right-0 mt-1.5 w-76 rounded-[16px] bg-[var(--bg-floating)] border border-[var(--border-strong)] shadow-floating p-3.5 z-40 space-y-2.5"
                >
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Active Plan & Context
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo('career')}
                    className="w-full text-left p-2.5 rounded-[10px] bg-[var(--bg-subtle)] hover:border-[#8B2CF5]/40 border border-transparent transition-colors"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
                      <Target className="w-3.5 h-3.5 text-[#8B2CF5]" /> Target Role
                    </div>
                    <div className="text-xs text-[var(--text-secondary)] mt-0.5">{targetRole.title}</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('skills', relatedSkill.id)}
                    className="w-full text-left p-2.5 rounded-[10px] bg-[var(--bg-subtle)] hover:border-[#8B2CF5]/40 border border-transparent transition-colors"
                  >
                    <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-primary)]">
                      <span className="flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-[#8B2CF5]" /> {relatedSkill.name}
                      </span>
                      <span className="font-mono text-[#8B2CF5]">
                        {relatedSkill.currentLevel}/{relatedSkill.targetLevel}%
                      </span>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('roadmap')}
                    className="w-full text-left p-2.5 rounded-[10px] bg-[var(--bg-subtle)] hover:border-[#8B2CF5]/40 border border-transparent transition-colors"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
                      <Map className="w-3.5 h-3.5 text-[#8B2CF5]" /> {currentMilestone.phase}
                    </div>
                    <div className="text-xs text-[var(--text-secondary)] mt-0.5">{currentMilestone.title}</div>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {agentView ? (
          <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4">
            <div className="max-w-[740px] mx-auto">
              <AgentTaskRunner />
            </div>
          </div>
        ) : (
        /* Centered Message Stream */
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4">
          <div className="max-w-[740px] mx-auto space-y-6">
            {isFreshThread && (
              <div className="py-6 sm:py-10 text-center space-y-6">
                <div className="flex justify-center">
                  <IntelligenceOrb size="lg" />
                </div>
                <div className="space-y-1.5">
                  <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-tight text-[var(--text-primary)]">
                    How can we move forward, {profile.name.split(' ')[0]}?
                  </h2>
                  <p className="text-sm text-[var(--text-muted)]">
                    {avgReadiness}% readiness for {targetRole.title} · {currentMilestone.phase}: {currentMilestone.title}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left max-w-xl mx-auto pt-2">
                  {starterCards.map((card) => (
                    <button
                      key={card.title}
                      type="button"
                      onClick={() => {
                        setMode(card.mode);
                        submitPrompt(card.prompt, card.mode);
                      }}
                      className="p-3.5 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-[#8B2CF5]/40 transition-all text-left group"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[var(--text-primary)] group-hover:text-[#8B2CF5] transition-colors">
                          {card.title}
                        </span>
                        <span className="font-mono text-[10px] text-[var(--text-muted)]">{card.mode}</span>
                      </div>
                      <p className="text-xs text-[var(--text-muted)] mt-1 line-clamp-2">{card.prompt}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeConv.messages.map((msg, index) => {
              const isUser = msg.sender === 'user';
              const isLastAssistant = !isUser && index === activeConv.messages.length - 1;
              const isStillThinking = isLastAssistant && Boolean(thinkingMsgId);

              if (isUser) {
                return (
                  <motion.div
                    key={msg.id}
                    initial={shouldReduce ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-end"
                  >
                    <div className="max-w-[82%] sm:max-w-[74%] rounded-[20px] rounded-br-[6px] px-4 py-2.5 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[15px] leading-relaxed text-[var(--text-primary)]">
                      {msg.text}
                    </div>
                  </motion.div>
                );
              }

              const lines = msg.text.split('\n');

              return (
                <motion.div
                  key={msg.id}
                  initial={shouldReduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="group flex items-start gap-3.5 sm:gap-4"
                >
                  <IntelligenceOrb thinking={isStillThinking} size="sm" />

                  <div className="flex-1 min-w-0 space-y-2.5 pt-0.5">
                    {isStillThinking ? (
                      <div className="flex items-center gap-2 text-sm text-[var(--text-muted)] py-1">
                        <span className="animate-pulse">Planning from your live growth graph...</span>
                      </div>
                    ) : (
                      <>
                        <div className="text-[15px] leading-[1.7] text-[var(--text-secondary)] space-y-1.5">
                          {lines.map((line, li) =>
                            line.trim() === '' ? (
                              <div key={li} className="h-1" />
                            ) : (
                              <p key={li}>{renderInlineBold(line)}</p>
                            )
                          )}
                        </div>

                        {/* Contextual Plan Action Chips when in Plan / Evaluate mode */}
                        {(msg.mode === 'Plan' || msg.mode === 'Evaluate') && (
                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => navigateTo('learn')}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-elevated)] hover:border-[#8B2CF5]/50 border border-[var(--border-subtle)] text-xs font-medium text-[var(--text-primary)] transition-colors"
                            >
                              <span>Start Lesson 2</span>
                              <ArrowRight className="w-3 h-3 text-[#8B2CF5]" />
                            </button>
                            <button
                              type="button"
                              onClick={() => navigateTo('projects')}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-elevated)] hover:border-[#8B2CF5]/50 border border-[var(--border-subtle)] text-xs font-medium text-[var(--text-primary)] transition-colors"
                            >
                              <span>Project Studio</span>
                              <ArrowRight className="w-3 h-3 text-[#8B2CF5]" />
                            </button>
                            <button
                              type="button"
                              onClick={() => navigateTo('roadmap')}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-elevated)] hover:border-[#8B2CF5]/50 border border-[var(--border-subtle)] text-xs font-medium text-[var(--text-primary)] transition-colors"
                            >
                              <span>View {currentMilestone.phase}</span>
                              <ArrowRight className="w-3 h-3 text-[#8B2CF5]" />
                            </button>
                          </div>
                        )}

                        {/* Subtle ChatGPT/Claude Action Strip */}
                        <div className="flex items-center gap-1 pt-0.5 opacity-75 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                          <button
                            type="button"
                            onClick={() => handleCopy(msg.id, msg.text)}
                            title="Copy response"
                            className="h-7 px-2 rounded-[7px] hover:bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 text-[11px] transition-colors"
                          >
                            {copiedId === msg.id ? (
                              <Check className="w-3.5 h-3.5 text-[#10B981]" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setLikedIds((prev) => ({ ...prev, [msg.id]: !prev[msg.id] }))
                            }
                            title="Helpful"
                            className={`h-7 px-2 rounded-[7px] hover:bg-[var(--bg-subtle)] inline-flex items-center text-[11px] transition-colors ${
                              likedIds[msg.id]
                                ? 'text-[#8B2CF5]'
                                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                            }`}
                          >
                            <ThumbsUp className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              submitPrompt('Refine this plan into a 15-minute sprint for today.', mode)
                            }
                            title="Refine plan"
                            className="h-7 px-2 rounded-[7px] hover:bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 text-[11px] transition-colors"
                          >
                            <RotateCw className="w-3.5 h-3.5" />
                          </button>

                          <span className="ml-2 font-mono text-[10px] text-[var(--text-muted)]">
                            {msg.mode ?? mode} · {msg.timestamp}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </motion.div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>
        </div>
        )}

        {/* Floating ChatGPT / Claude / Siri Style Pill Composer (Zero duplicate modes!) */}
        <div className="px-3 sm:px-6 pb-4 pt-2 bg-gradient-to-t from-[var(--bg-base)] via-[var(--bg-base)]/95 to-transparent">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitPrompt(draft);
            }}
            className={`max-w-[740px] mx-auto rounded-[24px] border bg-[var(--bg-elevated)]/90 backdrop-blur-xl transition-all p-2.5 sm:p-3 ${
              listening
                ? 'border-[#8B2CF5] ring-4 ring-[#8B2CF5]/20 shadow-[0_0_32px_rgba(139,44,245,0.28)]'
                : 'border-[var(--border-strong)] focus-within:border-[#8B2CF5]/70 focus-within:ring-4 focus-within:ring-[#8B2CF5]/10 shadow-elevated'
            }`}
          >
            <textarea
              ref={textareaRef}
              rows={1}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={
                listening
                  ? 'Listening (Siri voice simulation)...'
                  : `Message Prabodha (${mode})...`
              }
              className="w-full resize-none bg-transparent px-2.5 py-1.5 text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none max-h-40 leading-relaxed"
            />

            <div className="flex items-center justify-between gap-2 pt-2 mt-1">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setAgentView((v) => !v)}
                  className={`h-7 px-2.5 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 border transition-colors ${
                    agentView
                      ? 'bg-[#8B2CF5] text-white border-[#8B2CF5]'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                  }`}
                >
                  <Bot className="w-3.5 h-3.5" />
                  <span>{agentView ? 'Back to Chat' : 'AI Agent'}</span>
                </button>
                <select
                  value={language}
                  onChange={(e) => {
                    setLanguage(e.target.value as 'EN' | 'HI' | 'TA');
                    showToast(`Tutor language preference: ${e.target.value}`);
                  }}
                  aria-label="Learning language"
                  className="h-7 px-2 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[10px] font-mono text-[var(--text-primary)]"
                >
                  <option value="EN">EN</option>
                  <option value="HI">HI</option>
                  <option value="TA">TA</option>
                </select>
                <label
                  title="Attach study image"
                  className="h-8 w-8 rounded-full hover:bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ImageIcon className="w-4 h-4" />
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      setAttachedImage(file.name);
                      showToast(`Attached image: ${file.name}`);
                      e.target.value = '';
                    }}
                  />
                </label>
                <button
                  type="button"
                  title="Attach skill or roadmap context"
                  onClick={() => showToast(`Attached context: ${currentMilestone.phase} · ${relatedSkill.name}`)}
                  className="h-8 w-8 rounded-full hover:bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] inline-flex items-center justify-center transition-colors"
                >
                  <Paperclip className="w-4 h-4" />
                </button>
                {attachedImage && (
                  <span className="px-2 py-0.5 rounded-full bg-[#8B2CF5]/15 text-[#8B2CF5] text-[10px] font-mono">
                    {attachedImage}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                {isPro ? (
                  <button
                    type="button"
                    onClick={toggleVoiceInput}
                    aria-label="Voice prompt"
                    className={`h-8 px-2.5 rounded-full inline-flex items-center gap-1.5 text-xs font-medium transition-all ${
                      listening
                        ? 'bg-gradient-to-r from-[#8B2CF5] to-[#00CCFF] text-white animate-pulse'
                        : 'hover:bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Mic className="w-4 h-4" />
                    {listening && <span>Listening</span>}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => openCheckout('student')}
                    title="Voice input & unlimited prompts require Student / Pro"
                    className="h-7 px-2.5 rounded-full bg-[#8B2CF5]/15 hover:bg-[#8B2CF5] text-[#8B2CF5] hover:text-white text-[11px] font-semibold inline-flex items-center gap-1 transition-colors"
                  >
                    <Crown className="w-3 h-3" />
                    <span>Pro Voice</span>
                  </button>
                )}

                <button
                  type="submit"
                  disabled={!draft.trim()}
                  aria-label="Send message"
                  className={`h-8 w-8 rounded-full inline-flex items-center justify-center transition-all ${
                    draft.trim()
                      ? 'bg-[#090511] text-white dark:bg-white dark:text-[#090511] hover:scale-105 shadow-sm'
                      : 'bg-[var(--border-subtle)] text-[var(--text-muted)] cursor-not-allowed'
                  }`}
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
              </div>
            </div>
          </form>

          <p className="text-center text-[11px] text-[var(--text-muted)] mt-2">
            Prabodha Copilot is grounded in your {avgReadiness}% readiness & {currentMilestone.phase} plan.
          </p>
        </div>
      </div>
    </div>
  );
};
