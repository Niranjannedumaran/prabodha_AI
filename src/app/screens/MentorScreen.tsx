import React, { useState } from 'react';
import { Send, Plus, Search, Paperclip, Sparkles, Target, Layers, Map } from 'lucide-react';
import { MentorMode, CAREER_ROLES } from '../../data/prabodhaData';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Card, Badge, Avatar } from '../../components/ui/DisplayPrimitives';
import { Button, IconButton } from '../../components/ui/Button';
import { Input } from '../../components/ui/FormControls';

const MODES: MentorMode[] = ['Learn', 'Practice', 'Evaluate', 'Plan', 'Reflect'];

const SUGGESTED_PROMPTS: Record<MentorMode, string> = {
  Learn: 'Explain compound component state boundaries with a clean example.',
  Practice: 'Give me a 10-minute refactor drill for React Component Architecture.',
  Evaluate: 'Evaluate my readiness for Senior Frontend Systems Engineer.',
  Plan: 'What is my best 3-step sequence for this week?',
  Reflect: 'Summarize my recent progress and highlight my biggest blind spot.',
};

export const MentorScreen: React.FC = () => {
  const {
    conversations,
    sendMentorMessage,
    createConversation,
    profile,
    skills,
    roadmap,
    showToast,
  } = useWorkspace();

  const [activeConvId, setActiveConvId] = useState(conversations[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [mode, setMode] = useState<MentorMode>('Plan');
  const [draft, setDraft] = useState('');

  const activeConv = conversations.find((c) => c.id === activeConvId) ?? conversations[0];
  const filteredConvs = conversations.filter((c) =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const targetRole = CAREER_ROLES.find((r) => r.id === profile.targetCareerId) ?? CAREER_ROLES[0];
  const currentMilestone = roadmap.find((m) => m.status === 'current') ?? roadmap[0];
  const relatedSkill = skills.find((s) => s.name === activeConv.relatedSkill) ?? skills[0];

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    sendMentorMessage(activeConv.id, trimmed, mode);
    setDraft('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      {/* Left: Conversation Sidebar */}
      <Card padding="sm" className="lg:col-span-3 flex flex-col gap-3">
        <Button
          variant="primary"
          size="sm"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={() => {
            const id = createConversation();
            setActiveConvId(id);
          }}
        >
          New Conversation
        </Button>

        <Input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search threads..."
          leftSlot={<Search className="w-3.5 h-3.5" />}
        />

        <div className="space-y-1.5 flex-1 overflow-y-auto max-h-[420px]">
          {filteredConvs.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveConvId(c.id)}
              className={`w-full text-left p-2.5 rounded-[10px] border transition-colors ${
                c.id === activeConv.id
                  ? 'border-[#8B2CF5]/40 bg-[#E8D5FF]/45 dark:bg-[#8B2CF5]/20'
                  : 'border-transparent hover:bg-[var(--bg-subtle)]'
              }`}
            >
              <div className="text-xs font-semibold text-[var(--text-primary)] truncate">{c.title}</div>
              <div className="flex items-center justify-between text-[10px] text-[var(--text-muted)] mt-1">
                <span className="truncate">{c.relatedSkill}</span>
                <span>{c.updatedAt}</span>
              </div>
            </button>
          ))}
        </div>
      </Card>

      {/* Center: Chat Workspace */}
      <Card padding="none" className="lg:col-span-6 flex flex-col min-h-[540px] overflow-hidden">
        {/* Mode Switcher */}
        <div className="px-4 py-3 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 bg-[var(--bg-subtle)]/50">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#8B2CF5]" />
            <span className="text-xs font-semibold text-[var(--text-primary)]">Mentor Mode:</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {MODES.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors ${
                  mode === m
                    ? 'bg-[#8B2CF5] text-white'
                    : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {activeConv.messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div key={msg.id} className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
                {!isUser && (
                  <div className="w-8 h-8 rounded-full bg-[#8B2CF5] text-white flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                )}
                <div
                  className={`max-w-[82%] rounded-[14px] px-4 py-3 text-sm leading-relaxed ${
                    isUser
                      ? 'bg-[#8B2CF5] text-white'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-1">
                    <span className={`text-[10px] font-semibold uppercase tracking-wider ${isUser ? 'text-[#E8D5FF]' : 'text-[#8B2CF5]'}`}>
                      {isUser ? profile.name : `Prabodha Mentor · ${msg.mode ?? 'Guide'}`}
                    </span>
                    <span className={`type-data text-[10px] ${isUser ? 'text-white/75' : 'text-[var(--text-muted)]'}`}>
                      {msg.timestamp}
                    </span>
                  </div>
                  <p>{msg.text}</p>
                </div>
                {isUser && <Avatar name={profile.name} size="sm" className="shrink-0" />}
              </div>
            );
          })}
        </div>

        {/* Suggested Prompt + Composer */}
        <div className="p-4 border-t border-[var(--border-subtle)] space-y-2.5 bg-[var(--bg-elevated)]">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setDraft(SUGGESTED_PROMPTS[mode])}
              className="text-[11px] px-3 py-1 rounded-full bg-[var(--bg-subtle)] hover:bg-[#E8D5FF]/60 dark:hover:bg-[#8B2CF5]/25 text-[var(--text-secondary)] whitespace-nowrap transition-colors"
            >
              Suggested ({mode}): {SUGGESTED_PROMPTS[mode]}
            </button>
          </div>
          <form onSubmit={handleSend} className="flex items-center gap-2">
            <IconButton
              label="Attach context file (demo)"
              variant="outline"
              onClick={() => showToast('Mock attachment linked from Document Learning.')}
            >
              <Paperclip className="w-4 h-4" />
            </IconButton>
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={`Ask in ${mode} mode...`}
              className="flex-1 h-10 px-3.5 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-base)] text-sm focus:outline-none focus:ring-2 focus:ring-[#8B2CF5]/30 focus:border-[#8B2CF5]"
            />
            <Button type="submit" disabled={!draft.trim()} rightIcon={<Send className="w-3.5 h-3.5" />}>
              Send
            </Button>
          </form>
        </div>
      </Card>

      {/* Right: Growth Context Panel */}
      <Card padding="md" className="lg:col-span-3 space-y-4">
        <div className="type-label text-[var(--text-muted)]">Active Growth Context</div>

        <div className="p-3 rounded-[10px] bg-[var(--bg-subtle)] space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
            <Target className="w-3.5 h-3.5 text-[#8B2CF5]" /> Target Goal
          </div>
          <div className="text-xs text-[var(--text-secondary)]">{targetRole.title}</div>
        </div>

        <div className="p-3 rounded-[10px] bg-[var(--bg-subtle)] space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
            <Layers className="w-3.5 h-3.5 text-[#8B2CF5]" /> Related Skill
          </div>
          <div className="text-xs text-[var(--text-secondary)]">{relatedSkill.name}</div>
          <Badge tone="violet">{relatedSkill.currentLevel}% / {relatedSkill.targetLevel}%</Badge>
        </div>

        <div className="p-3 rounded-[10px] bg-[var(--bg-subtle)] space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
            <Map className="w-3.5 h-3.5 text-[#8B2CF5]" /> Current Milestone
          </div>
          <div className="text-xs text-[var(--text-secondary)]">{currentMilestone.title}</div>
        </div>
      </Card>
    </div>
  );
};
