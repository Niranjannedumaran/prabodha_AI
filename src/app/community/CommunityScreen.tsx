import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Archive,
  ArrowLeft,
  BarChart3,
  BellOff,
  Bookmark,
  CalendarDays,
  Check,
  CheckCheck,
  ChevronDown,
  Copy,
  FileText,
  Flag,
  Compass,
  Forward,
  Globe,
  Image as ImageIcon,
  Info,
  Link2,
  Lock,
  Megaphone,
  MessageCircle,
  MoreVertical,
  Paperclip,
  Pencil,
  Pin,
  Plus,
  Reply,
  Search,
  Send,
  Smile,
  SquarePen,
  Trash2,
  Users,
  VolumeX,
  X,
} from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/DisplayPrimitives';
import { Avatar } from '../../components/ui/DisplayPrimitives';
import { Input } from '../../components/ui/FormControls';
import {
  buildDiscoverableCommunities,
  buildSeedConversations,
  CATEGORY_LABELS,
  COMMUNITY_MEMBERS,
  INCOMING_POOL,
  STREAM_LABELS,
  subjectsForStream,
  type CommunityMember,
  type CommunityMessage,
  type Conversation,
  type DiscoverableCommunity,
} from './communityData';

type FriendState = 'none' | 'pending-out' | 'pending-in' | 'friend';
type ChatFilter = 'all' | 'unread' | 'pinned';
type Section = 'chats' | 'groups' | 'communities' | 'saved' | 'discover';

const MAX_PINNED = 5;
const PINS_KEY = 'prabodha_community_pins_v1';
const LIST_W_KEY = 'prabodha_community_list_w';
const INFO_W_KEY = 'prabodha_community_info_w';
const LIST_W = { min: 260, max: 460, def: 340 };
const INFO_W = { min: 260, max: 420, def: 300 };

const clampW = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const loadWidth = (key: string, min: number, max: number, def: number) => {
  try {
    const raw = localStorage.getItem(key);
    const n = raw ? Number(raw) : NaN;
    return Number.isFinite(n) ? clampW(n, min, max) : def;
  } catch { return def; }
};

const loadPins = (): string[] => {
  try {
    const raw = localStorage.getItem(PINS_KEY);
    const arr = raw ? (JSON.parse(raw) as string[]) : [];
    return Array.isArray(arr) ? arr.filter((x) => typeof x === 'string').slice(0, MAX_PINNED) : [];
  } catch {
    return [];
  }
};

const QUICK_REACTIONS = ['👍', '❤️', '😂', '🎉'];
const EMOJIS = ['😀', '😂', '😊', '😍', '🤔', '👍', '👎', '🙏', '🔥', '🎉', '💯', '✅', '📚', '⏰', '❤️', '🚀'];
const STATUS_LABEL: Record<CommunityMember['status'], string> = {
  online: 'Online',
  studying: 'Studying now',
  idle: 'Idle',
  away: 'Away',
};
const STATUS_COLOR: Record<CommunityMember['status'], string> = {
  online: 'bg-[#25D366]',
  studying: 'bg-[#0EA5E9]',
  idle: 'bg-amber-400',
  away: 'bg-gray-400',
};

let msgSeq = 100;
const nextId = (p: string) => `${p}-${++msgSeq}-${Date.now() % 10000}`;
const nowTime = () =>
  new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true });

const initialsOf = (name: string) =>
  name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();

const totalVotes = (poll: { options: { votes: string[] }[] }) =>
  poll.options.reduce((n, o) => n + o.votes.length, 0);

/** Renders message text with @mentions highlighted */
const renderMentionText = (text: string) => {
  const parts = text.split(/(@[\w]+(?:\s+[\w]+)?|@all\b)/gi);
  return parts.map((p, i) =>
    /^@/i.test(p) ? (
      <span key={i} className="font-semibold text-[#53BDEB] bg-white/10 rounded px-0.5">{p}</span>
    ) : (
      <React.Fragment key={i}>{p}</React.Fragment>
    )
  );
};

export const CommunityScreen: React.FC = () => {
  const { academicStream, showToast } = useWorkspace();
  const streamLabel = STREAM_LABELS[academicStream];

  const [conversations, setConversations] = useState<Conversation[]>(() => buildSeedConversations(academicStream));
  const [activeId, setActiveId] = useState<string>('dm-priya');
  const [filter, setFilter] = useState<ChatFilter>('all');
  const [section, setSection] = useState<Section>('chats');
  const [search, setSearch] = useState('');
  const [discoverSearch, setDiscoverSearch] = useState('');
  const [discoverStream, setDiscoverStream] = useState<'all' | typeof academicStream>('all');
  const [discoverVisibility, setDiscoverVisibility] = useState<'all' | 'public' | 'private'>('all');
  const [joinedIds, setJoinedIds] = useState<Set<string>>(new Set());
  const [requestSent, setRequestSent] = useState<Set<string>>(new Set());

  const [friendStates, setFriendStates] = useState<Record<string, FriendState>>({ m1: 'friend', m2: 'friend', m6: 'pending-in', m7: 'pending-in' });
  const [dmContacts, setDmContacts] = useState<CommunityMember[]>(() => COMMUNITY_MEMBERS.filter((m) => ['m1', 'm2'].includes(m.id)));

  const [infoOpen, setInfoOpen] = useState(false);
  const [mobileChat, setMobileChat] = useState(false);
  const [showNewChat, setShowNewChat] = useState(false);
  const [showNewGroup, setShowNewGroup] = useState(false);
  const [showArchived, setShowArchived] = useState(false);
  const [newGroup, setNewGroup] = useState({ name: '', kind: 'group' as 'group' | 'community', visibility: 'public' as 'public' | 'private' });

  const [draft, setDraft] = useState('');
  const [replyTo, setReplyTo] = useState<CommunityMessage | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [typingConvId, setTypingConvId] = useState<string | null>(null);
  const [emojiOpen, setEmojiOpen] = useState(false);
  const [menuMsgId, setMenuMsgId] = useState<string | null>(null);
  const [reactBarMsgId, setReactBarMsgId] = useState<string | null>(null);
  const [pendingImage, setPendingImage] = useState<{ name: string; dataUrl: string } | null>(null);
  const [pendingDoc, setPendingDoc] = useState<{ name: string; size: string } | null>(null);

  // pinned conversations (max 5, persisted, manual only)
  const [pinnedIds, setPinnedIds] = useState<string[]>(loadPins);
  const [rowMenuId, setRowMenuId] = useState<string | null>(null);
  const [confirmAction, setConfirmAction] = useState<{ title: string; body: string; onConfirm: () => void } | null>(null);

  // in-conversation search
  const [chatSearchOpen, setChatSearchOpen] = useState(false);
  const [chatSearch, setChatSearch] = useState('');

  // polls & events composer
  const [showPollModal, setShowPollModal] = useState(false);
  const [pollDraft, setPollDraft] = useState({ question: '', options: ['', ''], multiple: false, anonymous: false });
  const [showEventModal, setShowEventModal] = useState(false);
  const [eventDraft, setEventDraft] = useState({ name: '', description: '', startsAt: '', link: '' });

  // group settings (info panel)
  const [groupEdit, setGroupEdit] = useState<{ name: string; description: string } | null>(null);
  const [memberQuery, setMemberQuery] = useState('');
  const [groupPerms, setGroupPerms] = useState<Record<string, boolean>>({
    sendMessages: true, editInfo: false, inviteMembers: true, approveJoins: false, pinMessages: true, announcements: false,
  });

  // per-conversation drafts
  const draftsRef = useRef<Record<string, string>>({});

  // resizable panels (desktop only, persisted)
  const [listWidth, setListWidth] = useState(() => loadWidth(LIST_W_KEY, LIST_W.min, LIST_W.max, LIST_W.def));
  const [infoWidth, setInfoWidth] = useState(() => loadWidth(INFO_W_KEY, INFO_W.min, INFO_W.max, INFO_W.def));
  const [isDesktop, setIsDesktop] = useState(() => typeof window !== 'undefined' && window.innerWidth >= 1024);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const fn = () => setIsDesktop(mq.matches);
    mq.addEventListener('change', fn);
    return () => mq.removeEventListener('change', fn);
  }, []);

  const persistWidth = (key: string, w: number) => {
    try { localStorage.setItem(key, String(Math.round(w))); } catch { /* ignore */ }
  };

  const startResize = (e: React.PointerEvent, side: 'left' | 'right') => {
    e.preventDefault();
    const startX = e.clientX;
    const startW = side === 'left' ? listWidth : infoWidth;
    const cfg = side === 'left' ? LIST_W : INFO_W;
    const key = side === 'left' ? LIST_W_KEY : INFO_W_KEY;
    const apply = side === 'left' ? setListWidth : setInfoWidth;
    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      apply(clampW(startW + (side === 'left' ? dx : -dx), cfg.min, cfg.max));
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      document.body.style.userSelect = '';
      persistWidth(key, side === 'left' ? listWidth : infoWidth);
    };
    document.body.style.userSelect = 'none';
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  const nudgeWidth = (side: 'left' | 'right', delta: number) => {
    if (side === 'left') {
      const w = clampW(listWidth + delta, LIST_W.min, LIST_W.max);
      setListWidth(w); persistWidth(LIST_W_KEY, w);
    } else {
      const w = clampW(infoWidth + delta, INFO_W.min, INFO_W.max);
      setInfoWidth(w); persistWidth(INFO_W_KEY, w);
    }
  };

  const resizeHandleProps = (side: 'left' | 'right') => ({
    role: 'separator' as const,
    'aria-orientation': 'vertical' as const,
    'aria-label': side === 'left' ? 'Resize conversation list' : 'Resize details panel',
    'aria-valuenow': Math.round(side === 'left' ? listWidth : infoWidth),
    'aria-valuemin': (side === 'left' ? LIST_W : INFO_W).min,
    'aria-valuemax': (side === 'left' ? LIST_W : INFO_W).max,
    tabIndex: 0,
    onPointerDown: (ev: React.PointerEvent) => startResize(ev, side),
    onKeyDown: (ev: React.KeyboardEvent) => {
      if (ev.key === 'ArrowLeft') { ev.preventDefault(); nudgeWidth(side, side === 'left' ? -16 : 16); }
      if (ev.key === 'ArrowRight') { ev.preventDefault(); nudgeWidth(side, side === 'left' ? 16 : -16); }
    },
    className: 'hidden lg:flex w-1.5 shrink-0 cursor-col-resize items-center justify-center bg-transparent hover:bg-[#8B2CF5]/25 focus:bg-[#8B2CF5]/25 focus:outline-none transition-colors',
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const docInputRef = useRef<HTMLInputElement>(null);

  const savedConvo = useMemo<Conversation>(() => {
    const msgs: CommunityMessage[] = [];
    conversations.forEach((c) =>
      c.messages.forEach((m) => {
        if (m.saved) msgs.push({ ...m, senderName: `${c.name} · ${m.senderName}` });
      })
    );
    return {
      id: 'saved-all', kind: 'dm', name: 'Saved messages', initials: 'SM', accent: '#8B2CF5',
      unread: 0, lastMessage: '', lastTime: '', messages: msgs,
    };
  }, [conversations]);

  const savedCount = savedConvo.messages.length;
  const isSavedView = activeId === 'saved-all';

  const active = isSavedView ? savedConvo : (conversations.find((c) => c.id === activeId) ?? null);
  const isDm = active?.kind === 'dm' && !isSavedView;
  const isGroupLike = !isSavedView && (active?.kind === 'group' || active?.kind === 'community' || active?.kind === 'room');

  // Reset community state when the academic stream changes
  useEffect(() => {
    setConversations(buildSeedConversations(academicStream));
    setActiveId('dm-priya');
    setMobileChat(false);
    setSection('chats');
    setJoinedIds(new Set());
    setRequestSent(new Set());
    setFriendStates({ m1: 'friend', m2: 'friend', m6: 'pending-in', m7: 'pending-in' });
    setDmContacts(COMMUNITY_MEMBERS.filter((m) => ['m1', 'm2'].includes(m.id)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [academicStream]);

  // Live incoming message simulation
  useEffect(() => {
    const t = setInterval(() => {
      setConversations((prev) => {
        const pool = INCOMING_POOL[Math.floor(Math.random() * INCOMING_POOL.length)];
        const sender = COMMUNITY_MEMBERS.find((m) => m.id === pool.senderId) ?? COMMUNITY_MEMBERS[0];
        const candidates = prev.filter((c) => c.kind !== 'dm' || c.name === sender.name);
        if (!candidates.length) return prev;
        const target = candidates[Math.floor(Math.random() * candidates.length)];
        const msg: CommunityMessage = {
          id: nextId('in'), senderId: pool.senderId, senderName: pool.senderName,
          text: pool.texts[Math.floor(Math.random() * pool.texts.length)],
          time: nowTime(),
        };
        const updated = prev.map((c) =>
          c.id === target.id
            ? { ...c, messages: [...c.messages, msg], lastMessage: `${pool.senderName}: ${msg.text}`, lastTime: 'now', unread: c.id === activeId ? c.unread : c.unread + 1 }
            : c
        );
        return updated;
      });
      setTypingConvId(null);
    }, 28000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [active?.messages.length, typingConvId]);

  // Escape closes overlays/menus
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setEmojiOpen(false); setMenuMsgId(null); setRowMenuId(null);
      setShowPollModal(false); setShowEventModal(false); setShowNewChat(false);
      setShowNewGroup(false); setConfirmAction(null); setChatSearchOpen(false);
      setInfoOpen(false); setGroupEdit(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const patchConversation = (id: string, patch: Partial<Conversation>) =>
    setConversations((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));

  const openConversation = (id: string) => {
    if (activeId && activeId !== id) draftsRef.current[activeId] = draft;
    setDraft(draftsRef.current[id] ?? '');
    setActiveId(id);
    setMobileChat(true);
    setSection('chats');
    setChatSearchOpen(false);
    setChatSearch('');
    patchConversation(id, { unread: 0 });
  };

  // Section scoping: chats = everything, groups/communities = their kinds only
  const sectionConvos = useMemo(() => {
    if (section === 'groups') return conversations.filter((c) => (c.kind === 'group' || c.kind === 'room') && !c.isArchived);
    if (section === 'communities') return conversations.filter((c) => c.kind === 'community' && !c.isArchived);
    return conversations.filter((c) => !c.isArchived);
  }, [conversations, section]);

  const filteredConvos = useMemo(() => {
    const q = search.trim().toLowerCase();
    const base = sectionConvos.filter((c) => {
      if (filter === 'unread') return c.unread > 0;
      if (filter === 'pinned') return pinnedIds.includes(c.id);
      return true;
    });
    const matched = q ? base.filter((c) => c.name.toLowerCase().includes(q) || c.lastMessage.toLowerCase().includes(q)) : base;
    // pinned chats float to top in the user's chosen order
    return [...matched].sort((a, b) => {
      const pa = pinnedIds.indexOf(a.id);
      const pb = pinnedIds.indexOf(b.id);
      if (pa !== -1 && pb !== -1) return pa - pb;
      if (pa !== -1) return -1;
      if (pb !== -1) return 1;
      return 0;
    });
  }, [sectionConvos, filter, search, pinnedIds]);

  const pinnedConvos = useMemo(
    () => pinnedIds.map((id) => conversations.find((c) => c.id === id)).filter((c): c is Conversation => Boolean(c)),
    [pinnedIds, conversations]
  );
  const recentConvos = useMemo(
    () => filteredConvos.filter((c) => !pinnedIds.includes(c.id)),
    [filteredConvos, pinnedIds]
  );

  const archivedConvos = conversations.filter((c) => c.isArchived);

  const discoverable = useMemo(() => {
    let list = buildDiscoverableCommunities(discoverStream === 'all' ? academicStream : discoverStream);
    if (discoverStream === 'all') {
      list = (['cs', 'ca', 'engineering', 'medical'] as const).flatMap((s) => buildDiscoverableCommunities(s));
    }
    const q = discoverSearch.trim().toLowerCase();
    return list.filter((c) => {
      if (discoverVisibility !== 'all' && c.visibility !== discoverVisibility) return false;
      if (!q) return true;
      return c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q) || c.subject.toLowerCase().includes(q);
    });
  }, [discoverStream, discoverSearch, discoverVisibility, academicStream]);

  // ---------- messaging actions ----------

  const deliverTick = (convId: string, msgId: string) => {
    setTimeout(() => {
      setConversations((prev) => prev.map((c) =>
        c.id !== convId ? c : {
          ...c,
          messages: c.messages.map((m) => (m.id === msgId && m.senderId === 'me' ? { ...m, status: 'delivered' as const } : m)),
        }
      ));
    }, 700);
  };

  const sendText = (text: string) => {
    if (!active || !text.trim()) return;
    const msg: CommunityMessage = {
      id: nextId('me'), senderId: 'me', senderName: 'You', text: text.trim(), time: nowTime(),
      status: 'sent', replyToId: replyTo?.id,
    };
    patchConversation(active.id, {
      messages: [...active.messages, msg],
      lastMessage: text.trim(), lastTime: 'now',
    });
    setDraft('');
    setReplyTo(null);
    setEditingId(null);
    deliverTick(active.id, msg.id);

    if (active.kind === 'dm') {
      const contact = dmContacts.find((m) => m.name === active.name) ?? COMMUNITY_MEMBERS[0];
      setTypingConvId(active.id);
      const pool = INCOMING_POOL.find((p) => p.senderName === contact.name) ?? INCOMING_POOL[0];
      const replyText = pool.texts[Math.floor(Math.random() * pool.texts.length)];
      setTimeout(() => {
        setTypingConvId(null);
        const reply: CommunityMessage = {
          id: nextId('in'), senderId: contact.id, senderName: contact.name,
          text: replyText, time: nowTime(),
        };
        setConversations((prev) => prev.map((c) => {
          if (c.id !== active.id) return c;
          const isRead = true;
          return {
            ...c,
            messages: [
              ...c.messages.map((m) => (m.senderId === 'me' ? { ...m, status: 'read' as const } : m)),
              reply,
            ],
            lastMessage: `${contact.name}: ${replyText}`, lastTime: 'now', unread: isRead ? 0 : c.unread,
          };
        }));
      }, 2600);
    }
  };

  const sendAttachment = (kind: 'image' | 'doc', name: string, dataUrl?: string) => {
    if (!active) return;
    const msg: CommunityMessage = {
      id: nextId('me'), senderId: 'me', senderName: 'You', text: '', time: nowTime(),
      kind, attachmentName: name, attachmentMeta: kind === 'image' ? 'Photo' : 'Document',
      // store dataUrl on a transient field for preview
      ...(dataUrl ? { linkUrl: dataUrl } : {}),
    } as CommunityMessage;
    patchConversation(active.id, {
      messages: [...active.messages, msg],
      lastMessage: `📎 ${name}`, lastTime: 'now',
    });
    deliverTick(active.id, msg.id);
    setPendingImage(null);
    setPendingDoc(null);
  };

  const onPickImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result);
      setPendingImage({ name: f.name, dataUrl });
      sendAttachment('image', f.name, dataUrl);
    };
    reader.readAsDataURL(f);
    e.target.value = '';
  };

  const onPickDoc = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const size = f.size > 1048576 ? `${(f.size / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(f.size / 1024))} KB`;
    setPendingDoc({ name: f.name, size });
    const msg: CommunityMessage = {
      id: nextId('me'), senderId: 'me', senderName: 'You', text: '', time: nowTime(),
      kind: 'doc', attachmentName: f.name, attachmentMeta: size,
    };
    if (active) {
      patchConversation(active.id, { messages: [...active.messages, msg], lastMessage: `📎 ${f.name}`, lastTime: 'now' });
      deliverTick(active.id, msg.id);
    }
    setPendingDoc(null);
    e.target.value = '';
  };

  const startEdit = (m: CommunityMessage) => {
    setEditingId(m.id);
    setEditText(m.text);
    setMenuMsgId(null);
  };

  const saveEdit = () => {
    if (!active || !editingId || !editText.trim()) return;
    patchConversation(active.id, {
      messages: active.messages.map((m) => (m.id === editingId ? { ...m, text: editText.trim(), edited: true } : m)),
    });
    setEditingId(null);
    setEditText('');
  };

  const deleteMessage = (id: string) => {
    if (!active) return;
    patchConversation(active.id, { messages: active.messages.filter((m) => m.id !== id) });
    setMenuMsgId(null);
    showToast?.('Message deleted', 'info');
  };

  const toggleReaction = (convId: string, msgId: string, emoji: string) => {
    setConversations((prev) => prev.map((c) => {
      if (c.id !== convId) return c;
      return {
        ...c,
        messages: c.messages.map((m) => {
          if (m.id !== msgId) return m;
          const reactions = [...(m.reactions ?? [])];
          const existing = reactions.find((r) => r.emoji === emoji);
          if (existing) {
            if (existing.by.includes('me')) {
              existing.by = existing.by.filter((b) => b !== 'me');
              if (!existing.by.length) return { ...m, reactions: reactions.filter((r) => r !== existing) };
            } else existing.by.push('me');
          } else reactions.push({ emoji, by: ['me'] });
          return { ...m, reactions };
        }),
      };
    }));
    setReactBarMsgId(null);
  };

  const togglePinMessage = (convId: string, msgId: string) => {
    setConversations((prev) => prev.map((c) => ({
      ...c,
      messages: c.messages.map((m) => (m.id === msgId ? { ...m, pinned: !m.pinned } : m)),
    })));
    setMenuMsgId(null);
    if (active) showToast?.('Message pinned', 'success');
  };

  const toggleSaveMessage = (convId: string, msgId: string) => {
    setConversations((prev) => prev.map((c) => ({
      ...c,
      messages: c.messages.map((m) => (m.id === msgId ? { ...m, saved: !m.saved } : m)),
    })));
    setMenuMsgId(null);
    showToast?.('Saved to bookmarks', 'success');
  };

  // ---------- friend system ----------

  const sendFriendRequest = (m: CommunityMember) => {
    setFriendStates((s) => ({ ...s, [m.id]: 'pending-out' }));
    showToast?.(`Friend request sent to ${m.name}`, 'success');
    setTimeout(() => {
      setFriendStates((s) => {
        if (s[m.id] !== 'pending-out') return s;
        return { ...s, [m.id]: 'friend' };
      });
      setDmContacts((prev) => (prev.some((c) => c.id === m.id) ? prev : [...prev, m]));
      setConversations((prev) => {
        if (prev.some((c) => c.name === m.name)) return prev;
        const welcome: CommunityMessage = {
          id: nextId('in'), senderId: m.id, senderName: m.name,
          text: `Hey! Good to connect — ${streamLabel} study group is active. What are you working on?`, time: nowTime(),
        };
        return [...prev, {
          id: `dm-${m.id}`, kind: 'dm' as const, name: m.name, initials: m.initials, accent: '#8B2CF5',
          unread: 1, lastMessage: welcome.text, lastTime: 'now', messages: [welcome],
        }];
      });
      showToast?.(`${m.name} accepted your friend request`, 'success');
    }, 7000);
  };

  const respondFriendRequest = (m: CommunityMember, accept: boolean) => {
    setFriendStates((s) => {
      const next = { ...s };
      delete next[m.id];
      return next;
    });
    if (!accept) return;
    setDmContacts((prev) => (prev.some((c) => c.id === m.id) ? prev : [...prev, m]));
    setConversations((prev) => {
      if (prev.some((c) => c.name === m.name)) return prev;
      const hello: CommunityMessage = {
        id: nextId('in'), senderId: m.id, senderName: m.name,
        text: 'Thanks for adding me! Excited to study together 🙌', time: nowTime(),
      };
      return [...prev, {
        id: `dm-${m.id}`, kind: 'dm' as const, name: m.name, initials: m.initials, accent: '#0EA5E9',
        unread: 1, lastMessage: hello.text, lastTime: 'now', messages: [hello],
      }];
    });
    showToast?.(`You are now friends with ${m.name}`, 'success');
  };

  const incomingRequests = COMMUNITY_MEMBERS.filter((m) => friendStates[m.id] === 'pending-in');
  const outgoingPending = COMMUNITY_MEMBERS.filter((m) => friendStates[m.id] === 'pending-out');

  const createRoom = () => {
    const name = newGroup.name.trim();
    if (!name) return;
    const conv: Conversation = {
      id: nextId('room'), kind: newGroup.kind === 'community' ? 'community' : 'room',
      name, initials: initialsOf(name), accent: '#8B2CF5',
      description: `${newGroup.visibility === 'private' ? 'Invite only' : 'Public'} ${newGroup.kind} created by you`,
      isPrivate: newGroup.visibility === 'private', memberCount: 1, onlineCount: 1,
      unread: 0, lastMessage: 'You created this conversation', lastTime: 'now', messages: [],
      memberIds: [], joined: true,
    };
    setConversations((prev) => [conv, ...prev]);
    setNewGroup({ name: '', kind: 'group', visibility: 'public' });
    setShowNewGroup(false);
    openConversation(conv.id);
    showToast?.(`${name} created`, 'success');
  };

  const joinCommunity = (c: DiscoverableCommunity) => {
    if (joinedIds.has(c.id) || requestSent.has(c.id)) return;
    if (c.visibility === 'private') {
      setRequestSent((s) => new Set(s).add(c.id));
      showToast?.('Membership request sent — an admin will review it', 'success');
      return;
    }
    setJoinedIds((s) => new Set(s).add(c.id));
    const conv: Conversation = {
      id: `joined-${c.id}`, kind: c.kind === 'community' ? 'community' : 'group',
      name: c.name, initials: c.initials, accent: c.accent, description: c.description,
      memberCount: c.members, onlineCount: c.online, unread: 0,
      lastMessage: 'You joined this community', lastTime: 'now', messages: [],
      memberIds: [], joined: true,
    };
    setConversations((prev) => (prev.some((x) => x.id === conv.id) ? prev : [conv, ...prev]));
    showToast?.(`Joined ${c.name}`, 'success');
  };

  const leaveConversation = () => {
    if (!active || !isGroupLike) return;
    setConversations((prev) => prev.filter((c) => c.id !== active.id));
    setActiveId(conversations.find((c) => c.id !== active.id)?.id ?? '');
    setInfoOpen(false);
    setMobileChat(false);
    showToast?.(`You left ${active.name}`, 'info');
  };

  // ---------- pinned conversations (max 5, manual, persisted) ----------

  const persistPins = (ids: string[]) => {
    setPinnedIds(ids);
    try { localStorage.setItem(PINS_KEY, JSON.stringify(ids.slice(0, MAX_PINNED))); } catch { /* ignore */ }
  };

  const isPinnedConv = (id: string) => pinnedIds.includes(id);

  const pinConversation = (id: string) => {
    if (pinnedIds.includes(id)) {
      persistPins(pinnedIds.filter((p) => p !== id));
      showToast?.('Chat unpinned', 'info');
      return;
    }
    if (pinnedIds.length >= MAX_PINNED) {
      showToast?.(`Pin limit reached — you can pin up to ${MAX_PINNED} chats. Unpin one first.`, 'warning');
      setFilter('pinned');
      return;
    }
    persistPins([...pinnedIds, id]);
    showToast?.('Chat pinned', 'success');
  };

  // ---------- chat management ----------

  const toggleMute = (c: Conversation) => {
    patchConversation(c.id, { isMuted: !c.isMuted });
    showToast?.(c.isMuted ? `${c.name} unmuted` : `${c.name} muted`, 'info');
  };

  const toggleArchive = (c: Conversation) => {
    patchConversation(c.id, { isArchived: !c.isArchived });
    if (c.isArchived) persistPins(pinnedIds.filter((p) => p !== c.id));
    showToast?.(c.isArchived ? `${c.name} unarchived` : `${c.name} archived`, 'info');
    setRowMenuId(null);
  };

  const markUnread = (c: Conversation) => {
    patchConversation(c.id, { unread: Math.max(1, c.unread) });
    showToast?.(`${c.name} marked as unread`, 'info');
    setRowMenuId(null);
  };

  const clearHistory = (c: Conversation) => {
    setConfirmAction({
      title: `Clear chat with ${c.name}?`,
      body: 'All messages in this conversation will be permanently deleted. This cannot be undone.',
      onConfirm: () => {
        patchConversation(c.id, { messages: [], unread: 0, lastMessage: '', lastTime: '' });
        showToast?.('Chat history cleared', 'info');
        setConfirmAction(null);
      },
    });
    setRowMenuId(null);
  };

  const deleteConversation = (c: Conversation) => {
    setConfirmAction({
      title: `Delete ${c.name}?`,
      body: c.kind === 'dm'
        ? 'This removes the conversation from your chats. The other person keeps their copy.'
        : 'This removes the conversation from your chats. Group history is kept for other members.',
      onConfirm: () => {
        setConversations((prev) => prev.filter((x) => x.id !== c.id));
        persistPins(pinnedIds.filter((p) => p !== c.id));
        if (activeId === c.id) {
          const next = conversations.find((x) => x.id !== c.id && !x.isArchived);
          setActiveId(next?.id ?? '');
          setMobileChat(false);
        }
        showToast?.('Conversation deleted', 'info');
        setConfirmAction(null);
      },
    });
    setRowMenuId(null);
  };

  // ---------- polls & events ----------

  // Seeded groups list their admins (user is a regular member);
  // user-created rooms have no admins list — the creator (you) is admin.
  const isGroupAdmin = (c: Conversation | null) =>
    c ? (c.admins ? c.admins.includes('You') : c.kind !== 'dm') : false;

  const canPostAnnouncement = (c: Conversation | null) =>
    !c?.isAnnouncement || isGroupAdmin(c);

  const createPoll = () => {
    if (!active || !pollDraft.question.trim() || pollDraft.options.filter((o) => o.trim()).length < 2) return;
    const msg: CommunityMessage = {
      id: nextId('me'), senderId: 'me', senderName: 'You', text: '', time: nowTime(),
      kind: 'poll',
      poll: {
        question: pollDraft.question.trim(),
        options: pollDraft.options.filter((o) => o.trim()).map((o) => ({ text: o.trim(), votes: [] })),
        multiple: pollDraft.multiple, anonymous: pollDraft.anonymous,
      },
    };
    patchConversation(active.id, { messages: [...active.messages, msg], lastMessage: `📊 Poll: ${msg.poll!.question}`, lastTime: 'now' });
    setPollDraft({ question: '', options: ['', ''], multiple: false, anonymous: false });
    setShowPollModal(false);
    showToast?.('Poll created', 'success');
  };

  const votePoll = (convId: string, msgId: string, optIdx: number) => {
    setConversations((prev) => prev.map((c) => {
      if (c.id !== convId) return c;
      return {
        ...c,
        messages: c.messages.map((m) => {
          if (m.id !== msgId || !m.poll || m.poll.closed) return m;
          const poll = { ...m.poll, options: m.poll.options.map((o) => ({ ...o, votes: [...o.votes] })) };
          poll.options.forEach((o) => { o.votes = o.votes.filter((v) => v !== 'me'); });
          if (!poll.multiple || !poll.options[optIdx].votes.includes('me')) {
            if (poll.multiple) {
              // toggle
              const has = poll.options[optIdx].votes.includes('me');
              if (has) poll.options[optIdx].votes = poll.options[optIdx].votes.filter((v) => v !== 'me');
              else poll.options[optIdx].votes.push('me');
            } else {
              poll.options[optIdx].votes.push('me');
            }
          }
          return { ...m, poll };
        }),
      };
    }));
  };

  const createEvent = () => {
    if (!active || !eventDraft.name.trim() || !eventDraft.startsAt.trim()) return;
    const msg: CommunityMessage = {
      id: nextId('me'), senderId: 'me', senderName: 'You', text: '', time: nowTime(),
      kind: 'event',
      event: {
        name: eventDraft.name.trim(), description: eventDraft.description.trim() || undefined,
        startsAt: eventDraft.startsAt.trim(), link: eventDraft.link.trim() || undefined,
        going: 1, maybe: 0, notGoing: 0, myRsvp: 'going',
      },
    };
    patchConversation(active.id, { messages: [...active.messages, msg], lastMessage: `📅 ${msg.event!.name}`, lastTime: 'now' });
    setEventDraft({ name: '', description: '', startsAt: '', link: '' });
    setShowEventModal(false);
    showToast?.('Event created — 1 going (you)', 'success');
  };

  const rsvpEvent = (convId: string, msgId: string, rsvp: 'going' | 'maybe' | 'notgoing') => {
    setConversations((prev) => prev.map((c) => {
      if (c.id !== convId) return c;
      return {
        ...c,
        messages: c.messages.map((m) => {
          if (m.id !== msgId || !m.event) return m;
          const ev = { ...m.event };
          const prevRsvp = ev.myRsvp;
          if (prevRsvp === rsvp) { ev.myRsvp = undefined; }
          else {
            if (prevRsvp === 'going') ev.going = Math.max(0, ev.going - 1);
            if (prevRsvp === 'maybe') ev.maybe = Math.max(0, ev.maybe - 1);
            if (prevRsvp === 'notgoing') ev.notGoing = Math.max(0, ev.notGoing - 1);
            ev.myRsvp = rsvp;
            if (rsvp === 'going') ev.going += 1;
            if (rsvp === 'maybe') ev.maybe += 1;
            if (rsvp === 'notgoing') ev.notGoing += 1;
          }
          return { ...m, event: ev };
        }),
      };
    }));
  };

  // ---------- mentions ----------

  const containsAllMention = (text: string) => /(^|\s)@all\b/i.test(text);
  const isGroupAdminUser = isGroupAdmin(active);

  const sendWithMentionGuard = () => {
    if (active && isGroupLike && containsAllMention(draft) && !isGroupAdminUser) {
      showToast?.('Only group admins can use @all mentions', 'warning');
      return;
    }
    sendText(draft);
  };

  // ---------- group settings ----------

  const saveGroupInfo = () => {
    if (!active || !groupEdit) return;
    patchConversation(active.id, {
      name: groupEdit.name.trim() || active.name,
      description: groupEdit.description.trim(),
    });
    setGroupEdit(null);
    showToast?.('Group info updated', 'success');
  };

  const copyInviteLink = () => {
    const link = `https://prabodha.ai/community/join/${active?.id ?? 'group'}`;
    navigator.clipboard?.writeText(link).catch(() => {});
    showToast?.('Invite link copied', 'success');
  };

  const togglePerm = (key: string) => setGroupPerms((p) => ({ ...p, [key]: !p[key] }));

  const PERMISSION_LABELS: { key: string; label: string; desc: string }[] = [
    { key: 'sendMessages', label: 'Send messages', desc: 'Members can post in this group' },
    { key: 'editInfo', label: 'Edit group info', desc: 'Admins only — name, description, photo' },
    { key: 'inviteMembers', label: 'Invite members', desc: 'Members can share the invite link' },
    { key: 'approveJoins', label: 'Approve join requests', desc: 'Admins review membership requests' },
    { key: 'pinMessages', label: 'Pin messages', desc: 'Members can pin important messages' },
    { key: 'announcements', label: 'Post announcements', desc: 'Only announcement channels — admin only' },
  ];

  // ---------- render helpers ----------

  const renderRowMenu = (c: Conversation) => (
    <AnimatePresence>
      {rowMenuId === c.id && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setRowMenuId(null)} />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="absolute right-2 top-10 z-40 w-48 rounded-xl bg-[var(--bg-floating)] border border-[var(--border-strong)] shadow-floating py-1"
          >
            <button type="button" onClick={() => { pinConversation(c.id); setRowMenuId(null); }} className="w-full flex items-center gap-2 px-3 py-2 text-xs text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]">
              <Pin className="w-3.5 h-3.5" /> {isPinnedConv(c.id) ? 'Unpin chat' : 'Pin chat'}
            </button>
            <button type="button" onClick={() => toggleMute(c)} className="w-full flex items-center gap-2 px-3 py-2 text-xs text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]">
              <BellOff className="w-3.5 h-3.5" /> {c.isMuted ? 'Unmute' : 'Mute notifications'}
            </button>
            <button type="button" onClick={() => toggleArchive(c)} className="w-full flex items-center gap-2 px-3 py-2 text-xs text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]">
              <Archive className="w-3.5 h-3.5" /> {c.isArchived ? 'Unarchive' : 'Archive'}
            </button>
            <button type="button" onClick={() => markUnread(c)} className="w-full flex items-center gap-2 px-3 py-2 text-xs text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]">
              <MessageCircle className="w-3.5 h-3.5" /> Mark as unread
            </button>
            <button type="button" onClick={() => clearHistory(c)} className="w-full flex items-center gap-2 px-3 py-2 text-xs text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]">
              <Trash2 className="w-3.5 h-3.5" /> Clear history
            </button>
            <button type="button" onClick={() => deleteConversation(c)} className="w-full flex items-center gap-2 px-3 py-2 text-xs text-red-500 hover:bg-red-500/10">
              <Trash2 className="w-3.5 h-3.5" /> Delete chat
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  const renderConversationRow = (c: Conversation) => {
    const isActive = c.id === activeId;
    const pinned = isPinnedConv(c.id);
    return (
      <div key={c.id} className="relative group/row">
        <button
          type="button"
          onClick={() => openConversation(c.id)}
          onContextMenu={(e) => { e.preventDefault(); setRowMenuId(c.id); }}
          className={`w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors ${
            isActive ? 'bg-[#E8D5FF]/60 dark:bg-[#8B2CF5]/20' : 'hover:bg-[var(--bg-subtle)]'
          }`}
        >
          <div className="relative shrink-0">
            <Avatar name={c.name} size="md" />
            {c.kind === 'dm' && (
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[var(--bg-elevated)] bg-[#25D366]" />
            )}
            {c.isAnnouncement && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#F59E0B] border-2 border-[var(--bg-elevated)] flex items-center justify-center"><Megaphone className="w-2.5 h-2.5 text-white" /></span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <span className={`text-sm font-semibold truncate ${isActive ? 'text-[#5B19C9] dark:text-white' : 'text-[var(--text-primary)]'}`}>
                {c.kind === 'community' && !c.isAnnouncement ? <Megaphone className="w-3.5 h-3.5 inline mr-1 -mt-0.5 text-[#8B2CF5]" /> : null}
                {c.name}
              </span>
              <span className="text-[10px] text-[var(--text-muted)] shrink-0">{c.lastTime}</span>
            </div>
            <div className="flex items-center justify-between gap-2 mt-0.5">
              <span className="text-xs text-[var(--text-muted)] truncate">
                {c.lastMessage}
              </span>
              <span className="flex items-center gap-1 shrink-0">
                {c.isMuted && <VolumeX className="w-3 h-3 text-[var(--text-muted)]" />}
                {pinned && <Pin className="w-3 h-3 text-[#8B2CF5] rotate-45" />}
                {c.unread > 0 && (
                  <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#8B2CF5] text-white text-[10px] font-bold flex items-center justify-center">
                    {c.unread}
                  </span>
                )}
              </span>
            </div>
          </div>
        </button>
        <button
          type="button"
          aria-label={`Options for ${c.name}`}
          onClick={() => setRowMenuId(rowMenuId === c.id ? null : c.id)}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] opacity-0 group-hover/row:opacity-100 transition-opacity"
        >
          <MoreVertical className="w-4 h-4" />
        </button>
        {renderRowMenu(c)}
      </div>
    );
  };

  const renderMessageBubble = (m: CommunityMessage, isOwn: boolean, showSender: boolean) => {
    const replyTarget = m.replyToId ? active?.messages.find((x) => x.id === m.replyToId) : null;
    const isEditing = editingId === m.id;
    return (
      <motion.div
        key={m.id}
        layout
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18 }}
        className={`group relative flex ${isOwn ? 'justify-end' : 'justify-start'} mb-1.5`}
        onMouseEnter={() => setReactBarMsgId(m.id)}
        onMouseLeave={() => setReactBarMsgId((v) => (v === m.id ? null : v))}
      >
        {!isOwn && active?.kind === 'community' && (
          <div className="w-7 shrink-0 mr-2">
            {showSender && <Avatar name={m.senderName} size="sm" />}
          </div>
        )}
        <div className={`relative max-w-[75%] sm:max-w-[65%] ${isOwn ? 'items-end' : 'items-start'} flex flex-col`}>
          {/* hover action bar */}
          <AnimatePresence>
            {reactBarMsgId === m.id && m.kind !== 'system' && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={`absolute -top-8 z-10 flex items-center gap-0.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-lg px-1 py-0.5 ${isOwn ? 'right-0' : 'left-0'}`}
              >
                {QUICK_REACTIONS.map((e) => (
                  <button key={e} type="button" onClick={() => toggleReaction(active!.id, m.id, e)} className="px-1 text-sm hover:scale-125 transition-transform">{e}</button>
                ))}
                <button type="button" title="Reply" onClick={() => setReplyTo(m)} className="p-1 text-[var(--text-muted)] hover:text-[#8B2CF5]"><Reply className="w-3.5 h-3.5" /></button>
                <button type="button" title="More" onClick={() => setMenuMsgId(menuMsgId === m.id ? null : m.id)} className="p-1 text-[var(--text-muted)] hover:text-[#8B2CF5]"><MoreVertical className="w-3.5 h-3.5" /></button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* context menu */}
          <AnimatePresence>
            {menuMsgId === m.id && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className={`absolute top-0 z-20 w-44 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-xl py-1 ${isOwn ? 'right-full mr-2' : 'left-full ml-2'}`}
              >
                <button type="button" onClick={() => { navigator.clipboard?.writeText(m.text).catch(() => {}); setMenuMsgId(null); showToast?.('Copied', 'info'); }} className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"><Copy className="w-3.5 h-3.5" /> Copy</button>
                <button type="button" onClick={() => { setReplyTo(m); setMenuMsgId(null); }} className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"><Reply className="w-3.5 h-3.5" /> Reply</button>
                <button type="button" onClick={() => togglePinMessage(active!.id, m.id)} className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"><Pin className="w-3.5 h-3.5" /> {m.pinned ? 'Unpin' : 'Pin'}</button>
                <button type="button" onClick={() => toggleSaveMessage(active!.id, m.id)} className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"><Bookmark className="w-3.5 h-3.5" /> {m.saved ? 'Unsave' : 'Save'}</button>
                <button type="button" onClick={() => showToast?.('Message forwarded', 'success')} className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"><Forward className="w-3.5 h-3.5" /> Forward</button>
                <button type="button" onClick={() => { showToast?.('Report submitted — our team will review it', 'success'); setMenuMsgId(null); }} className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-amber-600 hover:bg-amber-500/10"><Flag className="w-3.5 h-3.5" /> Report</button>
                {isOwn && (
                  <>
                    <button type="button" onClick={() => startEdit(m)} className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"><Pencil className="w-3.5 h-3.5" /> Edit</button>
                    <button type="button" onClick={() => deleteMessage(m.id)} className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-red-500 hover:bg-red-500/10"><Trash2 className="w-3.5 h-3.5" /> Delete</button>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {!isOwn && active?.kind === 'community' && showSender && (
            <span className="text-[11px] font-semibold text-[#8B2CF5] mb-0.5 ml-1">{m.senderName.split(' ')[0]}</span>
          )}

          <div
            className={`rounded-2xl px-3 py-2 text-sm shadow-sm ${
              isOwn
                ? 'bg-[#8B2CF5] text-white rounded-br-md'
                : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)] rounded-bl-md'
            } ${m.kind === 'system' ? 'bg-transparent shadow-none text-[var(--text-muted)] text-xs italic' : ''}`}
          >
            {m.kind === 'system' ? (
              <span>{m.text}</span>
            ) : (
              <>
                {replyTarget && (
                  <div className={`mb-1.5 pl-2 border-l-2 ${isOwn ? 'border-white/50' : 'border-[#8B2CF5]'}`}>
                    <div className={`text-[11px] font-semibold ${isOwn ? 'text-white/80' : 'text-[#8B2CF5]'}`}>{replyTarget.senderName}</div>
                    <div className={`text-[11px] truncate ${isOwn ? 'text-white/70' : 'text-[var(--text-muted)]'}`}>{replyTarget.text || replyTarget.attachmentName}</div>
                  </div>
                )}
                {m.kind === 'image' && (
                  <div className="mb-1.5 rounded-lg overflow-hidden">
                    {m.linkUrl?.startsWith('data:') ? (
                      <img src={m.linkUrl} alt={m.attachmentName} className="max-h-48 w-full object-cover" />
                    ) : (
                      <div className="h-28 bg-gradient-to-br from-[#8B2CF5]/30 to-[#0EA5E9]/30 flex items-center justify-center"><ImageIcon className="w-8 h-8 text-[#8B2CF5]/60" /></div>
                    )}
                    <div className="text-[11px] opacity-80 mt-0.5">{m.attachmentName}</div>
                  </div>
                )}
                {m.kind === 'doc' && (
                  <div className={`flex items-center gap-2 mb-1 rounded-lg px-2 py-1.5 ${isOwn ? 'bg-white/15' : 'bg-[var(--bg-subtle)]'}`}>
                    <FileText className="w-5 h-5 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-xs font-medium truncate">{m.attachmentName}</div>
                      <div className="text-[10px] opacity-70">{m.attachmentMeta}</div>
                    </div>
                  </div>
                )}
                {m.kind === 'link' && (
                  <div className={`mb-1.5 rounded-lg px-2.5 py-2 ${isOwn ? 'bg-white/15' : 'bg-[var(--bg-subtle)] border border-[var(--border-subtle)]'}`}>
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold"><Link2 className="w-3 h-3" />{m.linkTitle ?? m.linkUrl}</div>
                    <div className="text-[10px] opacity-70 truncate">{m.linkUrl}</div>
                  </div>
                )}
                {m.kind === 'poll' && m.poll && (
                  <div className="mb-1 min-w-[220px]">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide opacity-80 mb-1.5">
                      <BarChart3 className="w-3.5 h-3.5" /> Poll {m.poll.multiple ? '· multiple choice' : ''} {m.poll.anonymous ? '· anonymous' : ''}
                    </div>
                    <div className={`text-sm font-semibold mb-2 ${isOwn ? 'text-white' : 'text-[var(--text-primary)]'}`}>{m.poll.question}</div>
                    <div className="space-y-1.5">
                      {m.poll.options.map((o, oi) => {
                        const total = m.poll!.options.reduce((n, op) => n + op.votes.length, 0) || 1;
                        const pct = Math.round((o.votes.length / total) * 100);
                        const voted = o.votes.includes('me');
                        return (
                          <button
                            key={oi}
                            type="button"
                            disabled={m.poll!.closed}
                            onClick={() => votePoll(active!.id, m.id, oi)}
                            className={`relative w-full text-left rounded-lg px-2.5 py-1.5 text-xs overflow-hidden transition-colors ${
                              voted ? (isOwn ? 'bg-white/25' : 'bg-[#8B2CF5]/15') : (isOwn ? 'bg-white/10 hover:bg-white/20' : 'bg-[var(--bg-subtle)] hover:bg-[#8B2CF5]/10')
                            } ${m.poll!.closed ? 'cursor-default' : 'cursor-pointer'}`}
                          >
                            <span className="absolute inset-y-0 left-0 bg-[#8B2CF5]/25" style={{ width: `${pct}%` }} />
                            <span className="relative flex items-center justify-between gap-2">
                              <span className="truncate">{o.text}{voted ? ' ✓' : ''}</span>
                              <span className="shrink-0 opacity-70">{o.votes.length} · {pct}%</span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="text-[10px] opacity-70 mt-1.5">{totalVotes(m.poll)} votes{m.poll.closed ? ' · closed' : ''}</div>
                  </div>
                )}
                {m.kind === 'event' && m.event && (
                  <div className="mb-1 min-w-[230px] rounded-xl overflow-hidden">
                    <div className={`px-3 py-2 ${isOwn ? 'bg-white/15' : 'bg-[#8B2CF5]/10'}`}>
                      <div className="flex items-center gap-1.5 text-[11px] font-bold"><CalendarDays className="w-3.5 h-3.5" /> Event</div>
                      <div className={`text-sm font-bold mt-0.5 ${isOwn ? 'text-white' : 'text-[var(--text-primary)]'}`}>{m.event.name}</div>
                      {m.event.description && <div className={`text-[11px] mt-0.5 ${isOwn ? 'text-white/80' : 'text-[var(--text-secondary)]'}`}>{m.event.description}</div>}
                      <div className={`text-[11px] mt-1 font-medium ${isOwn ? 'text-white/90' : 'text-[#8B2CF5]'}`}>🗓 {m.event.startsAt}</div>
                      {m.event.link && <div className={`text-[10px] mt-0.5 truncate ${isOwn ? 'text-white/70' : 'text-[var(--text-muted)]'}`}>{m.event.link}</div>}
                    </div>
                    <div className={`flex items-center gap-1 px-2 py-1.5 ${isOwn ? 'bg-white/10' : 'bg-[var(--bg-subtle)]'}`}>
                      {(['going', 'maybe', 'notgoing'] as const).map((r) => {
                        const labels = { going: 'Going', maybe: 'Maybe', notgoing: "Can't go" };
                        const counts = { going: m.event!.going, maybe: m.event!.maybe, notgoing: m.event!.notGoing };
                        const activeRsvp = m.event!.myRsvp === r;
                        return (
                          <button
                            key={r}
                            type="button"
                            onClick={() => rsvpEvent(active!.id, m.id, r)}
                            className={`flex-1 rounded-lg px-2 py-1 text-[11px] font-medium transition-colors ${
                              activeRsvp
                                ? 'bg-[#8B2CF5] text-white'
                                : isOwn ? 'bg-white/15 text-white/90 hover:bg-white/25' : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:bg-[#8B2CF5]/10'
                            }`}
                          >
                            {labels[r]} · {counts[r]}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
                {isEditing ? (
                  <div className="flex flex-col gap-1.5 min-w-[220px]">
                    <textarea
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      rows={2}
                      className="w-full rounded-lg bg-black/10 dark:bg-white/10 px-2 py-1 text-sm outline-none resize-none"
                    />
                    <div className="flex gap-1.5 justify-end">
                      <button type="button" onClick={() => setEditingId(null)} className="text-[11px] px-2 py-0.5 rounded-md bg-black/10 dark:bg-white/10">Cancel</button>
                      <button type="button" onClick={saveEdit} className="text-[11px] px-2 py-0.5 rounded-md bg-[#8B2CF5] text-white">Save</button>
                    </div>
                  </div>
                ) : (
                  m.text && <p className="whitespace-pre-wrap leading-snug">{renderMentionText(m.text)}</p>
                )}
              </>
            )}
            {m.kind !== 'system' && (
              <div className={`flex items-center justify-end gap-1 mt-0.5 text-[10px] ${isOwn ? 'text-white/75' : 'text-[var(--text-muted)]'}`}>
                {m.edited && <span className="italic">edited</span>}
                <span>{m.time}</span>
                {isOwn && (
                  m.status === 'read' ? <CheckCheck className="w-3.5 h-3.5 text-[#53BDEB]" /> :
                  m.status === 'delivered' ? <CheckCheck className="w-3.5 h-3.5" /> :
                  <Check className="w-3.5 h-3.5" />
                )}
              </div>
            )}
          </div>
          {m.reactions && m.reactions.length > 0 && (
            <div className="flex gap-1 mt-1 flex-wrap">
              {m.reactions.map((r) => (
                <button
                  key={r.emoji}
                  type="button"
                  onClick={() => toggleReaction(active!.id, m.id, r.emoji)}
                  className={`text-xs px-1.5 py-0.5 rounded-full border ${r.by.includes('me') ? 'bg-[#8B2CF5]/15 border-[#8B2CF5]/40' : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)]'}`}
                >
                  {r.emoji} {r.by.length}
                </button>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    );
  };

  const renderChatHeader = () => {
    if (!active) return null;
    const contact = dmContacts.find((m) => m.name === active.name);
    return (
      <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 backdrop-blur">
        <button type="button" className="lg:hidden p-1.5 -ml-1 rounded-lg hover:bg-[var(--bg-subtle)]" onClick={() => { setMobileChat(false); setInfoOpen(false); }}>
          <ArrowLeft className="w-5 h-5 text-[var(--text-secondary)]" />
        </button>
        <button type="button" onClick={() => setInfoOpen((v) => !v)} className="flex items-center gap-3 flex-1 min-w-0 text-left">
          <div className="relative shrink-0">
            <Avatar name={active.name} size="md" />
            {active.kind === 'dm' && contact && (
              <span className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[var(--bg-elevated)] ${STATUS_COLOR[contact.status]}`} />
            )}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-[var(--text-primary)] truncate flex items-center gap-1.5">
              {active.name}
              {active.isPrivate && <Lock className="w-3 h-3 text-[var(--text-muted)]" />}
            </div>
            <div className="text-[11px] text-[var(--text-muted)] truncate">
              {active.kind === 'dm'
                ? contact ? STATUS_LABEL[contact.status] : 'Friend'
                : `${active.onlineCount ?? 0} online · ${active.memberCount ?? 0} members`}
            </div>
          </div>
        </button>
        {isGroupLike && !active.isAnnouncement && (
          <>
            <button type="button" title="Create poll" onClick={() => setShowPollModal(true)} className="p-2 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[#8B2CF5]"><BarChart3 className="w-5 h-5" /></button>
            <button type="button" title="Create event" onClick={() => setShowEventModal(true)} className="p-2 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[#8B2CF5]"><CalendarDays className="w-5 h-5" /></button>
          </>
        )}
        <button type="button" title="Search in chat" onClick={() => { setChatSearchOpen((v) => !v); setChatSearch(''); }} className={`p-2 rounded-lg transition-colors ${chatSearchOpen ? 'bg-[#8B2CF5]/10 text-[#8B2CF5]' : 'text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]'}`}><Search className="w-5 h-5" /></button>
        <button type="button" onClick={() => setInfoOpen((v) => !v)} className={`p-2 rounded-lg transition-colors ${infoOpen ? 'bg-[#8B2CF5]/10 text-[#8B2CF5]' : 'text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]'}`} title="Chat info">
          <Info className="w-5 h-5" />
        </button>
      </div>
    );
  };

  const renderInfoPanel = () => {
    if (!active || !infoOpen) return null;
    const contact = dmContacts.find((m) => m.name === active.name);
    const pinnedMsgs = active.messages.filter((m) => m.pinned);
    const savedMsgs = active.messages.filter((m) => m.saved);
    const sharedDocs = active.messages.filter((m) => m.kind === 'doc');
    const sharedLinks = active.messages.filter((m) => m.kind === 'link');
    const sharedImages = active.messages.filter((m) => m.kind === 'image');

    return (
      <motion.aside
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 16 }}
        className="w-full h-full shrink-0 border-l border-[var(--border-subtle)] bg-[var(--bg-elevated)] overflow-y-auto"
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-subtle)]">
          <span className="text-sm font-semibold">Chat info</span>
          <button type="button" onClick={() => setInfoOpen(false)} className="p-1.5 rounded-lg hover:bg-[var(--bg-subtle)]"><X className="w-4 h-4" /></button>
        </div>
        <div className="p-4 flex flex-col items-center text-center border-b border-[var(--border-subtle)]">
          <Avatar name={active.name} size="xl" />
          <div className="mt-2 text-base font-bold text-[var(--text-primary)]">{active.name}</div>
          <div className="text-xs text-[var(--text-muted)] mt-0.5">
            {active.kind === 'dm'
              ? contact ? `${STATUS_LABEL[contact.status]} · ${contact.role}` : 'Friend'
              : `${active.memberCount} members · ${active.onlineCount} online`}
          </div>
          {active.description && <p className="text-xs text-[var(--text-secondary)] mt-2">{active.description}</p>}
        </div>

        {isGroupLike && (
          <div className="px-4 py-3 border-b border-[var(--border-subtle)]">
            <div className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide mb-2">Admins</div>
            {(active.admins ?? []).map((a) => (
              <div key={a} className="flex items-center gap-2 py-1">
                <Avatar name={a} size="sm" />
                <span className="text-sm text-[var(--text-primary)]">{a}</span>
                <Badge tone="violet">Admin</Badge>
              </div>
            ))}
            <button type="button" className="mt-2 text-xs text-[#8B2CF5] font-medium flex items-center gap-1"><Plus className="w-3.5 h-3.5" /> Invite members</button>
          </div>
        )}

        {isDm && contact && (
          <div className="px-4 py-3 border-b border-[var(--border-subtle)]">
            <div className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide mb-2">About</div>
            <div className="text-xs text-[var(--text-secondary)] space-y-1">
              <div>{contact.role}</div>
              {contact.mutual && <div>Mutual group: {contact.mutual}</div>}
            </div>
            <div className="flex gap-2 mt-3">
              <Button variant="outline" size="sm" onClick={() => showToast?.('Profile opened', 'info')}>View profile</Button>
              <Button variant="ghost" size="sm" className="text-red-500" onClick={() => showToast?.('Report submitted', 'success')}>Report</Button>
            </div>
          </div>
        )}

        {pinnedMsgs.length > 0 && (
          <div className="px-4 py-3 border-b border-[var(--border-subtle)]">
            <div className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide mb-2 flex items-center gap-1.5"><Pin className="w-3 h-3" /> Pinned messages</div>
            {pinnedMsgs.slice(0, 3).map((m) => (
              <div key={m.id} className="text-xs text-[var(--text-secondary)] bg-[var(--bg-subtle)] rounded-lg px-2.5 py-2 mb-1.5">
                <span className="font-semibold text-[#8B2CF5]">{m.senderName}: </span>{m.text || m.attachmentName}
              </div>
            ))}
          </div>
        )}

        {savedMsgs.length > 0 && (
          <div className="px-4 py-3 border-b border-[var(--border-subtle)]">
            <div className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide mb-2 flex items-center gap-1.5"><Bookmark className="w-3 h-3" /> Saved messages</div>
            {savedMsgs.slice(0, 3).map((m) => (
              <div key={m.id} className="text-xs text-[var(--text-secondary)] bg-[var(--bg-subtle)] rounded-lg px-2.5 py-2 mb-1.5">
                <span className="font-semibold text-[#8B2CF5]">{m.senderName}: </span>{m.text || m.attachmentName}
              </div>
            ))}
          </div>
        )}

        {sharedImages.length > 0 && (
          <div className="px-4 py-3 border-b border-[var(--border-subtle)]">
            <div className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide mb-2 flex items-center gap-1.5"><ImageIcon className="w-3 h-3" /> Media</div>
            <div className="grid grid-cols-3 gap-1.5">
              {sharedImages.slice(0, 6).map((m) => (
                <div key={m.id} className="aspect-square rounded-lg bg-gradient-to-br from-[#8B2CF5]/25 to-[#0EA5E9]/25 flex items-center justify-center overflow-hidden">
                  {m.linkUrl?.startsWith('data:') ? <img src={m.linkUrl} alt="" className="w-full h-full object-cover" /> : <ImageIcon className="w-5 h-5 text-[#8B2CF5]/50" />}
                </div>
              ))}
            </div>
          </div>
        )}

        {sharedDocs.length > 0 && (
          <div className="px-4 py-3 border-b border-[var(--border-subtle)]">
            <div className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide mb-2 flex items-center gap-1.5"><FileText className="w-3 h-3" /> Documents</div>
            {sharedDocs.slice(0, 4).map((m) => (
              <div key={m.id} className="flex items-center gap-2 py-1 text-xs text-[var(--text-secondary)]">
                <FileText className="w-4 h-4 text-[#8B2CF5] shrink-0" />
                <span className="truncate">{m.attachmentName}</span>
                <span className="text-[10px] text-[var(--text-muted)] ml-auto shrink-0">{m.attachmentMeta}</span>
              </div>
            ))}
          </div>
        )}

        {sharedLinks.length > 0 && (
          <div className="px-4 py-3 border-b border-[var(--border-subtle)]">
            <div className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide mb-2 flex items-center gap-1.5"><Link2 className="w-3 h-3" /> Links</div>
            {sharedLinks.slice(0, 4).map((m) => (
              <div key={m.id} className="text-xs text-[#8B2CF5] truncate py-1">{m.linkTitle ?? m.linkUrl}</div>
            ))}
          </div>
        )}

        {isGroupLike && (
          <div className="px-4 py-3 border-b border-[var(--border-subtle)]">
            <div className="flex items-center justify-between mb-2">
              <div className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide">Group settings</div>
              {isGroupAdminUser && !groupEdit && (
                <button type="button" onClick={() => setGroupEdit({ name: active.name, description: active.description ?? '' })} className="text-[11px] text-[#8B2CF5] font-medium flex items-center gap-1"><Pencil className="w-3 h-3" /> Edit</button>
              )}
            </div>
            {groupEdit ? (
              <div className="space-y-2">
                <Input value={groupEdit.name} onChange={(e) => setGroupEdit({ ...groupEdit, name: e.target.value })} placeholder="Group name" />
                <textarea value={groupEdit.description} onChange={(e) => setGroupEdit({ ...groupEdit, description: e.target.value })} rows={2} placeholder="Description" className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-2 text-xs outline-none resize-none" />
                <div className="flex gap-2">
                  <Button size="sm" variant="primary" onClick={saveGroupInfo}>Save</Button>
                  <Button size="sm" variant="ghost" onClick={() => setGroupEdit(null)}>Cancel</Button>
                </div>
              </div>
            ) : (
              <div className="text-xs text-[var(--text-secondary)] space-y-1">
                <div className="font-semibold text-[var(--text-primary)]">{active.name}</div>
                <div>{active.description || 'No description'}</div>
                <div className="text-[var(--text-muted)]">{active.memberCount} members · {active.onlineCount} online{active.isPrivate ? ' · Invite only' : ''}</div>
              </div>
            )}
            <div className="flex flex-wrap gap-2 mt-3">
              <Button size="sm" variant="outline" onClick={copyInviteLink}><Link2 className="w-3.5 h-3.5 mr-1" /> Invite link</Button>
              <Button size="sm" variant="outline" onClick={() => showToast?.('QR code generated — scan to join', 'success')}><Users className="w-3.5 h-3.5 mr-1" /> QR invite</Button>
            </div>
          </div>
        )}

        {isGroupLike && (
          <div className="px-4 py-3 border-b border-[var(--border-subtle)]">
            <div className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide mb-2">Permissions</div>
            <div className="space-y-2">
              {PERMISSION_LABELS.map((p) => (
                <button key={p.key} type="button" onClick={() => isGroupAdminUser && togglePerm(p.key)} className={`w-full flex items-center justify-between gap-2 text-left ${isGroupAdminUser ? 'cursor-pointer' : 'cursor-default opacity-80'}`}>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[var(--text-primary)]">{p.label}</div>
                    <div className="text-[10px] text-[var(--text-muted)]">{p.desc}</div>
                  </div>
                  <span className={`w-9 h-5 rounded-full relative transition-colors shrink-0 ${groupPerms[p.key] ? 'bg-[#8B2CF5]' : 'bg-[var(--bg-subtle)] border border-[var(--border-subtle)]'}`}>
                    <span className={`absolute top-0.5 w-3.5 h-3.5 rounded-full bg-white shadow transition-all ${groupPerms[p.key] ? 'left-4' : 'left-0.5'}`} />
                  </span>
                </button>
              ))}
            </div>
            {!isGroupAdminUser && <div className="text-[10px] text-[var(--text-muted)] mt-2">Only admins can change permissions.</div>}
          </div>
        )}

        {isGroupLike && (() => {
          const memberList = [
            { id: 'me', name: 'You', role: isGroupAdminUser ? 'Admin' : 'Member', status: 'online' as const },
            ...(active.memberIds ?? []).map((id) => {
              const m = COMMUNITY_MEMBERS.find((x) => x.id === id);
              return m ? { id: m.id, name: m.name, role: (active.admins ?? []).includes(m.name) ? 'Admin' : 'Member', status: m.status } : null;
            }).filter(Boolean) as { id: string; name: string; role: string; status: CommunityMember['status'] }[],
          ];
          const q = memberQuery.trim().toLowerCase();
          const filtered = q ? memberList.filter((m) => m.name.toLowerCase().includes(q)) : memberList;
          return (
            <div className="px-4 py-3 border-b border-[var(--border-subtle)]">
              <div className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide mb-2">Members · {memberList.length}</div>
              <div className="relative mb-2">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                <input value={memberQuery} onChange={(e) => setMemberQuery(e.target.value)} placeholder="Search members…" className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] pl-8 pr-2 py-1.5 text-xs outline-none" />
              </div>
              <div className="max-h-44 overflow-y-auto space-y-1">
                {filtered.map((m) => (
                  <div key={m.id} className="flex items-center gap-2 py-1">
                    <div className="relative">
                      <Avatar name={m.name} size="sm" />
                      <span className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border border-[var(--bg-elevated)] ${STATUS_COLOR[m.status]}`} />
                    </div>
                    <span className="text-xs font-medium text-[var(--text-primary)] truncate flex-1">{m.name}</span>
                    {m.role === 'Admin' && <Badge tone="violet">Admin</Badge>}
                    {isGroupAdminUser && m.id !== 'me' && m.role !== 'Admin' && (
                      <button type="button" onClick={() => showToast?.(`${m.name} promoted to admin`, 'success')} className="text-[10px] text-[#8B2CF5] font-medium">Make admin</button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        {isGroupLike && (
          <div className="px-4 py-3">
            <Button variant="ghost" size="sm" className="w-full text-red-500" onClick={leaveConversation}>
              <Trash2 className="w-3.5 h-3.5 mr-1.5" /> Leave {active.kind === 'community' ? 'community' : 'group'}
            </Button>
          </div>
        )}
      </motion.aside>
    );
  };

  const renderDiscoverView = () => (
    <div className="flex-1 flex flex-col min-h-0">
      <div className="px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80">
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setSection('chats')} className="p-1.5 -ml-1.5 rounded-lg hover:bg-[var(--bg-subtle)] lg:hidden"><ArrowLeft className="w-4 h-4 text-[var(--text-secondary)]" /></button>
          <Compass className="w-4 h-4 text-[#8B2CF5]" />
          <span className="text-sm font-bold text-[var(--text-primary)]">Discover communities</span>
          <button type="button" onClick={() => setSection('chats')} className="ml-auto text-[11px] font-semibold text-[#8B2CF5] hover:underline">Back to chats</button>
        </div>
        <p className="text-[11px] text-[var(--text-muted)] mt-0.5">Academic groups across all four streams — {streamLabel} highlighted</p>
      </div>
      <div className="px-4 py-3 space-y-2 border-b border-[var(--border-subtle)]">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <Input value={discoverSearch} onChange={(e) => setDiscoverSearch(e.target.value)} placeholder="Search communities, subjects…" className="pl-9" />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['all', 'cs', 'ca', 'engineering', 'medical'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setDiscoverStream(s)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${
                discoverStream === s ? 'bg-[#8B2CF5] text-white border-[#8B2CF5]' : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[#8B2CF5]/50'
              }`}
            >
              {s === 'all' ? 'All streams' : STREAM_LABELS[s]}
            </button>
          ))}
          {(['all', 'public', 'private'] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setDiscoverVisibility(v)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${
                discoverVisibility === v ? 'bg-[#0EA5E9]/15 text-[#0EA5E9] border-[#0EA5E9]/40' : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              {v === 'all' ? 'All' : v === 'public' ? <span className="flex items-center gap-1"><Globe className="w-3 h-3" />Public</span> : <span className="flex items-center gap-1"><Lock className="w-3 h-3" />Private</span>}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {discoverable.map((c) => {
            const joined = joinedIds.has(c.id) || requestSent.has(c.id) || conversations.some((x) => x.id === `joined-${c.id}`);
            return (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 flex flex-col"
              >
                <div className="flex items-start gap-3">
                  <Avatar name={c.name} size="lg" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-bold text-[var(--text-primary)] truncate">{c.name}</div>
                    <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)] mt-0.5">
                      {c.visibility === 'private' ? <Lock className="w-3 h-3" /> : <Globe className="w-3 h-3" />}
                      {c.kind === 'community' ? 'Community' : 'Group'} · {CATEGORY_LABELS[c.category]}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-[var(--text-secondary)] mt-2.5 line-clamp-2 flex-1">{c.description}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="text-[11px] text-[var(--text-muted)]">
                    <Users className="w-3 h-3 inline mr-1" />{c.members.toLocaleString('en-IN')} members · {c.online} online
                  </div>
                  <Badge tone={c.stream === academicStream ? 'violet' : 'neutral'}>{c.subject}</Badge>
                </div>
                <Button
                  variant={joined ? 'secondary' : 'primary'}
                  size="sm"
                  className="mt-3 w-full"
                  disabled={joined}
                  onClick={() => joinCommunity(c)}
                >
                  {requestSent.has(c.id) ? 'Request pending' : joined ? (c.visibility === 'private' ? 'Requested' : 'Joined') : c.visibility === 'private' ? 'Request to join' : 'Join'}
                </Button>
              </motion.div>
            );
          })}
          {discoverable.length === 0 && (
            <div className="col-span-full text-center py-12 text-sm text-[var(--text-muted)]">No communities match your filters.</div>
          )}
        </div>
      </div>
    </div>
  );

  const renderNewChatSheet = () => (
    <AnimatePresence>
      {showNewChat && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-black/30" onClick={() => setShowNewChat(false)} />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-0 inset-x-0 z-50 mx-auto max-w-md rounded-t-3xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] max-h-[75vh] flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-subtle)]">
              <span className="text-sm font-bold">New chat</span>
              <button type="button" onClick={() => setShowNewChat(false)} className="p-1.5 rounded-lg hover:bg-[var(--bg-subtle)]"><X className="w-4 h-4" /></button>
            </div>
            <div className="px-4 py-2 border-b border-[var(--border-subtle)]">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                <Input placeholder="Search members…" className="pl-9" />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-2">
              {incomingRequests.length > 0 && (
                <div className="px-2 py-2">
                  <div className="text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wide mb-1.5">Friend requests</div>
                  {incomingRequests.map((m) => (
                    <div key={m.id} className="flex items-center gap-3 px-2 py-2">
                      <Avatar name={m.name} size="md" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate">{m.name}</div>
                        <div className="text-[11px] text-[var(--text-muted)]">{m.mutual ? `Mutual: ${m.mutual}` : m.role}</div>
                      </div>
                      <Button size="sm" variant="primary" onClick={() => respondFriendRequest(m, true)}>Accept</Button>
                      <Button size="sm" variant="ghost" onClick={() => respondFriendRequest(m, false)}>Decline</Button>
                    </div>
                  ))}
                </div>
              )}
              {outgoingPending.length > 0 && (
                <div className="px-2 py-2">
                  <div className="text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wide mb-1.5">Pending sent</div>
                  {outgoingPending.map((m) => (
                    <div key={m.id} className="flex items-center gap-3 px-2 py-2 opacity-70">
                      <Avatar name={m.name} size="md" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate">{m.name}</div>
                        <div className="text-[11px] text-amber-500">Waiting for response…</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <div className="px-2 py-2">
                <div className="text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wide mb-1.5">Members · {streamLabel}</div>
                {COMMUNITY_MEMBERS.map((m) => {
                  const state = friendStates[m.id] ?? 'none';
                  const existing = conversations.find((c) => c.kind === 'dm' && c.name === m.name);
                  return (
                    <div key={m.id} className="flex items-center gap-3 px-2 py-2">
                      <Avatar name={m.name} size="md" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate flex items-center gap-1.5">
                          {m.name}
                          <span className={`w-2 h-2 rounded-full ${STATUS_COLOR[m.status]}`} />
                        </div>
                        <div className="text-[11px] text-[var(--text-muted)] truncate">{m.role}{m.mutual ? ` · ${m.mutual}` : ''}</div>
                      </div>
                      {state === 'friend' || existing ? (
                        <Button size="sm" variant="secondary" onClick={() => { setShowNewChat(false); if (existing) openConversation(existing.id); }}>Chat</Button>
                      ) : state === 'pending-out' ? (
                        <Badge tone="warning">Pending</Badge>
                      ) : state === 'pending-in' ? (
                        <Button size="sm" variant="primary" onClick={() => respondFriendRequest(m, true)}>Accept</Button>
                      ) : (
                        <Button size="sm" variant="outline" onClick={() => sendFriendRequest(m)}>Add</Button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="p-3 border-t border-[var(--border-subtle)]">
              <Button variant="secondary" size="sm" className="w-full" onClick={() => { setShowNewChat(false); setShowNewGroup(true); }}>
                <Plus className="w-4 h-4 mr-1.5" /> Create group or community
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  const renderNewGroupModal = () => (
    <AnimatePresence>
      {showNewGroup && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" onClick={() => setShowNewGroup(false)} />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="w-full max-w-md rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-2xl p-5 pointer-events-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold">Create {newGroup.kind === 'community' ? 'community' : 'group'}</h3>
                <button type="button" onClick={() => setShowNewGroup(false)} className="p-1.5 rounded-lg hover:bg-[var(--bg-subtle)]"><X className="w-4 h-4" /></button>
              </div>
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">Name</label>
              <Input value={newGroup.name} onChange={(e) => setNewGroup((g) => ({ ...g, name: e.target.value }))} placeholder={`e.g. ${streamLabel} Doubt Circle`} className="mb-3" />
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">Type</label>
              <div className="grid grid-cols-2 gap-2 mb-3">
                {(['group', 'community'] as const).map((k) => (
                  <button key={k} type="button" onClick={() => setNewGroup((g) => ({ ...g, kind: k }))} className={`rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition-colors ${newGroup.kind === k ? 'border-[#8B2CF5] bg-[#8B2CF5]/10 text-[#8B2CF5]' : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'}`}>
                    <div className="font-bold">{k === 'group' ? 'Group' : 'Community'}</div>
                    <div className="text-[10px] opacity-70 mt-0.5">{k === 'group' ? 'Private circle of members' : 'Large public space with channels'}</div>
                  </button>
                ))}
              </div>
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">Visibility</label>
              <div className="grid grid-cols-2 gap-2 mb-4">
                {(['public', 'private'] as const).map((v) => (
                  <button key={v} type="button" onClick={() => setNewGroup((g) => ({ ...g, visibility: v }))} className={`rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition-colors flex items-center gap-2 ${newGroup.visibility === v ? 'border-[#0EA5E9] bg-[#0EA5E9]/10 text-[#0EA5E9]' : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'}`}>
                    {v === 'public' ? <Globe className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                    <div>
                      <div className="font-bold">{v === 'public' ? 'Public' : 'Invite only'}</div>
                      <div className="text-[10px] opacity-70">{v === 'public' ? 'Anyone can find & join' : 'Members need an invite'}</div>
                    </div>
                  </button>
                ))}
              </div>
              <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 px-3 py-2 text-[11px] text-amber-600 dark:text-amber-400 mb-4">
                As creator you're responsible for keeping this space safe. Harassment, spam or academic dishonesty can lead to warnings, suspension or a permanent ban.
              </div>
              <Button variant="primary" className="w-full" disabled={!newGroup.name.trim()} onClick={createRoom}>Create</Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  const renderPollModal = () => (
    <AnimatePresence>
      {showPollModal && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" onClick={() => setShowPollModal(false)} />
          <motion.div initial={{ opacity: 0, scale: 0.96, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: 12 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <div className="w-full max-w-md rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-2xl p-5 pointer-events-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold flex items-center gap-2"><BarChart3 className="w-4 h-4 text-[#8B2CF5]" /> Create poll</h3>
                <button type="button" onClick={() => setShowPollModal(false)} className="p-1.5 rounded-lg hover:bg-[var(--bg-subtle)]"><X className="w-4 h-4" /></button>
              </div>
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">Question</label>
              <Input value={pollDraft.question} onChange={(e) => setPollDraft((d) => ({ ...d, question: e.target.value }))} placeholder="Ask the group…" className="mb-3" />
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">Options</label>
              <div className="space-y-2 mb-3">
                {pollDraft.options.map((o, i) => (
                  <div key={i} className="flex gap-2">
                    <Input value={o} onChange={(e) => setPollDraft((d) => ({ ...d, options: d.options.map((x, xi) => (xi === i ? e.target.value : x)) }))} placeholder={`Option ${i + 1}`} />
                    {pollDraft.options.length > 2 && (
                      <button type="button" onClick={() => setPollDraft((d) => ({ ...d, options: d.options.filter((_, xi) => xi !== i) }))} className="p-2 rounded-lg text-[var(--text-muted)] hover:bg-red-500/10 hover:text-red-500 shrink-0"><X className="w-4 h-4" /></button>
                    )}
                  </div>
                ))}
                {pollDraft.options.length < 6 && (
                  <button type="button" onClick={() => setPollDraft((d) => ({ ...d, options: [...d.options, ''] }))} className="text-xs text-[#8B2CF5] font-medium flex items-center gap-1"><Plus className="w-3.5 h-3.5" /> Add option</button>
                )}
              </div>
              <div className="flex gap-4 mb-4 text-xs text-[var(--text-secondary)]">
                <label className="flex items-center gap-1.5"><input type="checkbox" checked={pollDraft.multiple} onChange={(e) => setPollDraft((d) => ({ ...d, multiple: e.target.checked }))} className="accent-[#8B2CF5]" /> Multiple choice</label>
                <label className="flex items-center gap-1.5"><input type="checkbox" checked={pollDraft.anonymous} onChange={(e) => setPollDraft((d) => ({ ...d, anonymous: e.target.checked }))} className="accent-[#8B2CF5]" /> Anonymous</label>
              </div>
              <Button variant="primary" className="w-full" disabled={!pollDraft.question.trim() || pollDraft.options.filter((o) => o.trim()).length < 2} onClick={createPoll}>Post poll</Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  const renderEventModal = () => (
    <AnimatePresence>
      {showEventModal && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" onClick={() => setShowEventModal(false)} />
          <motion.div initial={{ opacity: 0, scale: 0.96, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: 12 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <div className="w-full max-w-md rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-2xl p-5 pointer-events-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold flex items-center gap-2"><CalendarDays className="w-4 h-4 text-[#8B2CF5]" /> Create event</h3>
                <button type="button" onClick={() => setShowEventModal(false)} className="p-1.5 rounded-lg hover:bg-[var(--bg-subtle)]"><X className="w-4 h-4" /></button>
              </div>
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">Event name</label>
              <Input value={eventDraft.name} onChange={(e) => setEventDraft((d) => ({ ...d, name: e.target.value }))} placeholder="e.g. Mock test, study session, doubt clinic" className="mb-3" />
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">Description</label>
              <textarea value={eventDraft.description} onChange={(e) => setEventDraft((d) => ({ ...d, description: e.target.value }))} rows={2} placeholder="What's happening?" className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-2 text-sm outline-none resize-none mb-3" />
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">Date & time</label>
              <Input value={eventDraft.startsAt} onChange={(e) => setEventDraft((d) => ({ ...d, startsAt: e.target.value }))} placeholder="e.g. Sat, 22 Mar · 6:00 PM IST" className="mb-3" />
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">Meeting link (optional)</label>
              <Input value={eventDraft.link} onChange={(e) => setEventDraft((d) => ({ ...d, link: e.target.value }))} placeholder="https://…" className="mb-4" />
              <Button variant="primary" className="w-full" disabled={!eventDraft.name.trim() || !eventDraft.startsAt.trim()} onClick={createEvent}>Create event</Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  const renderConfirmDialog = () => (
    <AnimatePresence>
      {confirmAction && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm" onClick={() => setConfirmAction(null)} />
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="fixed inset-0 z-[61] flex items-center justify-center p-4 pointer-events-none">
            <div className="w-full max-w-sm rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-2xl p-5 pointer-events-auto">
              <h3 className="text-base font-bold text-[var(--text-primary)]">{confirmAction.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] mt-2">{confirmAction.body}</p>
              <div className="flex gap-2 mt-4 justify-end">
                <Button variant="ghost" size="sm" onClick={() => setConfirmAction(null)}>Cancel</Button>
                <Button variant="danger" size="sm" onClick={confirmAction.onConfirm}>Confirm</Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  // ---------- main render ----------

  const SECTION_TABS: { id: Exclude<Section, 'discover'>; label: string; icon: React.ReactNode }[] = [
    { id: 'chats', label: 'Chats', icon: <MessageCircle className="w-3.5 h-3.5" /> },
    { id: 'groups', label: 'Groups', icon: <Users className="w-3.5 h-3.5" /> },
    { id: 'communities', label: 'Communities', icon: <Megaphone className="w-3.5 h-3.5" /> },
    { id: 'saved', label: 'Saved', icon: <Bookmark className="w-3.5 h-3.5" /> },
  ];

  const sectionEmptyText: Record<Section, string> = {
    chats: 'No conversations yet. Start a new chat or join a group.',
    groups: 'Your groups will appear here. Create one or discover public groups.',
    communities: 'Join a community to connect with people sharing your stream.',
    saved: 'Messages and resources you save will appear here.',
    discover: '',
  };

  const chatListPanel = (
    <div className="w-full shrink-0 flex flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 min-h-0" style={isDesktop ? { width: listWidth } : undefined}>
      {/* panel header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border-subtle)]">
        <Avatar name="You" size="md" />
        <div className="flex-1 min-w-0">
          <div className="text-sm font-bold text-[var(--text-primary)]">Prabodha Community</div>
          <div className="text-[10px] text-[var(--text-muted)]">{streamLabel} · {conversations.reduce((n, c) => n + c.unread, 0)} unread</div>
        </div>
        <button type="button" title="New chat" onClick={() => setShowNewChat(true)} className="p-2 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[#8B2CF5]"><SquarePen className="w-5 h-5" /></button>
        <button type="button" title="Discover communities" onClick={() => setSection(section === 'discover' ? 'chats' : 'discover')} className={`p-2 rounded-lg transition-colors ${section === 'discover' ? 'bg-[#8B2CF5]/15 text-[#8B2CF5]' : 'text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]'}`}><Compass className="w-5 h-5" /></button>
        <button type="button" title="New group" onClick={() => setShowNewGroup(true)} className="p-2 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[#8B2CF5]"><Plus className="w-5 h-5" /></button>
      </div>

      {/* section tabs */}
      <div className="flex gap-1 px-3 pt-2.5 overflow-x-auto border-b border-[var(--border-subtle)]" role="tablist" aria-label="Community sections">
        {SECTION_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={section === t.id}
            onClick={() => { setSection(t.id); setFilter('all'); setSearch(''); }}
            className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold border-b-2 transition-colors ${
              section === t.id ? 'border-[#8B2CF5] text-[#8B2CF5]' : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            {t.icon}{t.label}
            {t.id === 'chats' && conversations.reduce((n, c) => n + c.unread, 0) > 0 && (
              <span className="min-w-[16px] h-4 px-1 rounded-full bg-[#8B2CF5] text-white text-[9px] font-bold flex items-center justify-center">
                {conversations.reduce((n, c) => n + c.unread, 0)}
              </span>
            )}
          </button>
        ))}
      </div>

      {section !== 'saved' && (
        <>
          {/* search + filters */}
          <div className="px-3 pt-3 pb-2 space-y-2">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
              <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={section === 'chats' ? 'Search or start a chat' : `Search ${section}…`} className="pl-9" />
            </div>
            <div className="flex gap-1 overflow-x-auto pb-0.5">
              {(['all', 'unread', 'pinned'] as const).map((f) => (
                <button key={f} type="button" onClick={() => setFilter(f)} className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap border transition-colors ${filter === f ? 'bg-[#8B2CF5] text-white border-[#8B2CF5]' : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'}`}>
                  {f === 'all' ? 'All' : f === 'unread' ? 'Unread' : `Pinned (${pinnedIds.length}/${MAX_PINNED})`}
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {/* conversation list */}
      <div className="flex-1 overflow-y-auto">
        {section === 'saved' ? (
          savedCount > 0 ? (
            <button
              type="button"
              onClick={() => openConversation('saved-all')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors ${activeId === 'saved-all' ? 'bg-[#E8D5FF]/60 dark:bg-[#8B2CF5]/20' : 'hover:bg-[var(--bg-subtle)]'}`}
            >
              <div className="w-9 h-9 rounded-full bg-[#8B2CF5]/10 flex items-center justify-center shrink-0"><Bookmark className="w-4 h-4 text-[#8B2CF5]" /></div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-[var(--text-primary)]">Saved messages</div>
                <div className="text-xs text-[var(--text-muted)] truncate">{savedCount} bookmarked across chats</div>
              </div>
            </button>
          ) : (
            <div className="px-6 py-12 text-center">
              <Bookmark className="w-8 h-8 text-[var(--text-muted)]/50 mx-auto mb-2" />
              <p className="text-sm text-[var(--text-muted)]">{sectionEmptyText.saved}</p>
            </div>
          )
        ) : section === 'chats' && filter === 'all' && !search.trim() && pinnedConvos.length > 0 ? (
          <>
            <div className="px-4 pt-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5">
              <Pin className="w-3 h-3" /> Pinned · {pinnedConvos.length}/{MAX_PINNED}
            </div>
            {pinnedConvos.map(renderConversationRow)}
            <div className="px-4 pt-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Recent</div>
            {recentConvos.map(renderConversationRow)}
          </>
        ) : (
          <>
            {filteredConvos.length === 0 && (
              <div className="px-6 py-12 text-center">
                <p className="text-sm text-[var(--text-muted)]">{search ? 'No chats match your search.' : sectionEmptyText[section]}</p>
              </div>
            )}
            {filteredConvos.map(renderConversationRow)}
          </>
        )}
        {section === 'chats' && archivedConvos.length > 0 && (
          <div className="border-t border-[var(--border-subtle)]">
            <button type="button" onClick={() => setShowArchived((v) => !v)} className="w-full flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]">
              <Archive className="w-3.5 h-3.5" /> Archived ({archivedConvos.length}) <ChevronDown className={`w-3.5 h-3.5 ml-auto transition-transform ${showArchived ? 'rotate-180' : ''}`} />
            </button>
            {showArchived && archivedConvos.map(renderConversationRow)}
          </div>
        )}
        {(section === 'groups' || section === 'communities') && (
          <div className="p-3 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => setSection('discover')}
              className="w-full flex items-center justify-center gap-2 rounded-xl border border-dashed border-[#8B2CF5]/40 px-3 py-2.5 text-xs font-semibold text-[#8B2CF5] hover:bg-[#8B2CF5]/5 transition-colors"
            >
              <Compass className="w-3.5 h-3.5" /> Discover {section === 'groups' ? 'groups' : 'communities'}
            </button>
          </div>
        )}
      </div>
    </div>
  );

  const renderEmptyChat = () => (
    <div className="flex-1 hidden lg:flex flex-col items-center justify-center text-center p-8">
      <div className="w-16 h-16 rounded-2xl bg-[#8B2CF5]/10 flex items-center justify-center mb-4">
        <MessageCircle className="w-8 h-8 text-[#8B2CF5]" />
      </div>
      <h2 className="text-lg font-bold text-[var(--text-primary)]">Prabodha Community</h2>
      <p className="text-sm text-[var(--text-muted)] mt-1 max-w-xs">Send private messages, join {streamLabel} groups, or discover academic communities across all streams.</p>
      <div className="flex gap-2 mt-5">
        <Button variant="primary" size="sm" onClick={() => setShowNewChat(true)}><SquarePen className="w-4 h-4 mr-1.5" /> New chat</Button>
        <Button variant="secondary" size="sm" onClick={() => setSection('discover')}><Compass className="w-4 h-4 mr-1.5" /> Discover</Button>
      </div>
    </div>
  );

  const displayMessages = active && chatSearch.trim()
    ? active.messages.filter((m) =>
        (m.text || m.attachmentName || m.poll?.question || m.event?.name || '')
          .toLowerCase().includes(chatSearch.trim().toLowerCase()))
    : active?.messages ?? [];

  const unreadIndex = active ? active.messages.length - active.unread : -1;
  let dateShown = false;

  const chatPanel = active ? (
    <div className="flex-1 flex flex-col min-w-0 min-h-0">
      {renderChatHeader()}
      {/* in-conversation search */}
      <AnimatePresence>
        {chatSearchOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-4 py-2">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  autoFocus
                  value={chatSearch}
                  onChange={(e) => setChatSearch(e.target.value)}
                  onKeyDown={(e) => e.key === 'Escape' && setChatSearchOpen(false)}
                  placeholder="Search in this chat…"
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] pl-8 pr-3 py-1.5 text-xs outline-none focus:border-[#8B2CF5]/50"
                />
              </div>
              <span className="text-[11px] text-[var(--text-muted)] whitespace-nowrap">
                {chatSearch.trim() ? `${active.messages.filter((m) => (m.text || m.attachmentName || '').toLowerCase().includes(chatSearch.trim().toLowerCase())).length} results` : ''}
              </span>
              <button type="button" onClick={() => setChatSearchOpen(false)} className="p-1 rounded-lg hover:bg-[var(--bg-subtle)]"><X className="w-3.5 h-3.5" /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* pinned banner */}
      {active.messages.some((m) => m.pinned) && (
        <div className="px-4 py-1.5 bg-[#8B2CF5]/5 border-b border-[var(--border-subtle)] flex items-center gap-2 text-[11px] text-[var(--text-muted)]">
          <Pin className="w-3 h-3 text-[#8B2CF5] rotate-45" />
          <span className="truncate">{active.messages.find((m) => m.pinned)?.text || active.messages.find((m) => m.pinned)?.attachmentName}</span>
        </div>
      )}
      {/* messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 relative"
        style={active.kind === 'dm' ? { backgroundImage: 'radial-gradient(circle, rgba(139,44,245,0.06) 1px, transparent 1px)', backgroundSize: '22px 22px' } : undefined}
      >
        {displayMessages.map((m, idx) => {
          const isOwn = m.senderId === 'me';
          const prev = active.messages[idx - 1];
          const showSender = !prev || prev.senderId !== m.senderId;
          const showDate = !dateShown;
          if (showDate) dateShown = true;
          const showUnreadDivider = idx === Math.max(0, unreadIndex) && active.unread > 0 && !isOwn;
          return (
            <React.Fragment key={m.id}>
              {showDate && (
                <div className="flex justify-center my-3">
                  <span className="text-[11px] font-medium px-3 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-muted)]">Today</span>
                </div>
              )}
              {showUnreadDivider && (
                <div className="flex items-center gap-3 my-3">
                  <div className="flex-1 h-px bg-[#8B2CF5]/40" />
                  <span className="text-[11px] font-semibold text-[#8B2CF5]">Unread messages</span>
                  <div className="flex-1 h-px bg-[#8B2CF5]/40" />
                </div>
              )}
              {renderMessageBubble(m, isOwn, showSender)}
            </React.Fragment>
          );
        })}
        {typingConvId === active.id && (
          <div className="flex items-end gap-2 mb-1.5">
            {active.kind === 'community' && <Avatar name={active.name} size="sm" />}
            <div className="bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-2xl rounded-bl-md px-3 py-2.5 flex gap-1">
              {[0, 1, 2].map((i) => (
                <motion.span key={i} className="w-1.5 h-1.5 rounded-full bg-[#8B2CF5]" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.9, delay: i * 0.15 }} />
              ))}
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* reply preview */}
      <AnimatePresence>
        {replyTo && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} className="mx-4 mb-1 rounded-xl border border-[#8B2CF5]/30 bg-[#8B2CF5]/5 px-3 py-2 flex items-center gap-2">
            <div className="w-1 h-8 rounded-full bg-[#8B2CF5]" />
            <div className="flex-1 min-w-0">
              <div className="text-[11px] font-semibold text-[#8B2CF5]">{replyTo.senderName}</div>
              <div className="text-xs text-[var(--text-muted)] truncate">{replyTo.text || replyTo.attachmentName}</div>
            </div>
            <button type="button" onClick={() => setReplyTo(null)} className="p-1 rounded-lg hover:bg-[var(--bg-subtle)]"><X className="w-3.5 h-3.5" /></button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* composer */}
      {isSavedView ? (
        <div className="px-4 py-3 text-center text-xs text-[var(--text-muted)] border-t border-[var(--border-subtle)]">
          <Bookmark className="w-3.5 h-3.5 inline mr-1" /> Bookmarked messages are read-only — open the original chat to reply.
        </div>
      ) : active.isAnnouncement && !isGroupAdminUser ? (
        <div className="px-4 py-3 text-center border-t border-[var(--border-subtle)]">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/30 px-4 py-2 text-xs text-amber-600 dark:text-amber-400">
            <Megaphone className="w-3.5 h-3.5" /> Only admins can post announcements. You can still react and reply in threads.
          </div>
        </div>
      ) : (
      <div className="px-3 pb-3 pt-1">
        <div className="flex items-end gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1.5">
          <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={onPickImage} />
          <input ref={docInputRef} type="file" className="hidden" onChange={onPickDoc} />
          <div className="relative">
            <button type="button" onClick={() => setEmojiOpen((v) => !v)} className={`p-2 rounded-lg ${emojiOpen ? 'text-[#8B2CF5] bg-[#8B2CF5]/10' : 'text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]'}`}><Smile className="w-5 h-5" /></button>
            <AnimatePresence>
              {emojiOpen && (
                <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} className="absolute bottom-11 left-0 z-30 grid grid-cols-8 gap-0.5 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-xl p-2 w-[264px]">
                  {EMOJIS.map((e) => (
                    <button key={e} type="button" onClick={() => setDraft((d) => d + e)} className="text-lg p-1 rounded-lg hover:bg-[var(--bg-subtle)]">{e}</button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button type="button" title="Attach" onClick={() => docInputRef.current?.click()} className="p-2 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]"><Paperclip className="w-5 h-5" /></button>
          <button type="button" title="Photos" onClick={() => fileInputRef.current?.click()} className="p-2 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hidden sm:block"><ImageIcon className="w-5 h-5" /></button>
          <textarea
            value={draft}
            onChange={(e) => { setDraft(e.target.value); if (active) draftsRef.current[active.id] = e.target.value; }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendWithMentionGuard(); }
            }}
            rows={1}
            placeholder={active.kind === 'dm' ? `Message ${active.name.split(' ')[0]}…` : `Message ${active.name}…`}
            className="flex-1 resize-none bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none py-2 max-h-32"
          />
          <button
            type="button"
            onClick={() => sendWithMentionGuard()}
            disabled={!draft.trim()}
            className="p-2.5 rounded-full bg-[#8B2CF5] text-white disabled:opacity-40 hover:bg-[#9D4BFF] transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <div className="text-[10px] text-[var(--text-muted)] text-center mt-1.5 flex items-center justify-center gap-1">
          <Megaphone className="w-3 h-3" /> Be kind — harassment or spam can lead to suspension or ban.
          {isGroupLike && <span className="ml-2 text-[#8B2CF5]/70">· Type @name to mention · @all is admin-only</span>}
        </div>
      </div>
      )}
    </div>
  ) : null;

  return (
    <div className="flex-1 flex flex-col min-h-0 w-full">
      {section === 'discover' ? (
        /* Discover is a dedicated full-workspace view — never squeezed into the sidebar */
        <div className="flex-1 flex flex-col min-h-0">{renderDiscoverView()}</div>
      ) : (
        <div className="flex-1 flex min-h-0">
          {/* left panel — hidden on mobile when chat open */}
          <div className={`${mobileChat ? 'hidden lg:flex' : 'flex'} flex-1 lg:flex-none`}>
            {chatListPanel}
          </div>
          {/* resize handle: conversation list ↔ chat */}
          {isDesktop && !mobileChat && <div {...resizeHandleProps('left')}><span className="w-px h-8 rounded bg-[var(--border-strong)]" /></div>}
          {/* center */}
          <div className={`${mobileChat ? 'flex' : 'hidden lg:flex'} flex-1 flex-col min-w-0 min-h-0 relative`}>
            {chatPanel ?? renderEmptyChat()}
          </div>
          {/* resize handle: chat ↔ info panel */}
          {isDesktop && infoOpen && active && <div {...resizeHandleProps('right')}><span className="w-px h-8 rounded bg-[var(--border-strong)]" /></div>}
          {/* right panel */}
          <AnimatePresence>
            {infoOpen && active && (
              <div className={`${mobileChat ? 'fixed inset-0 z-40 lg:static lg:z-auto' : 'hidden lg:block'} flex`}>
                <div className="absolute inset-0 bg-black/30 lg:hidden" onClick={() => setInfoOpen(false)} />
                <div className="relative ml-auto h-full w-full max-w-[420px] lg:max-w-none" style={isDesktop ? { width: infoWidth } : undefined}>
                  {renderInfoPanel()}
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>
      )}
      {renderNewChatSheet()}
      {renderNewGroupModal()}
      {renderPollModal()}
      {renderEventModal()}
      {renderConfirmDialog()}
    </div>
  );
};
