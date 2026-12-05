import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Archive,
  ArrowLeft,
  BellOff,
  Bookmark,
  Check,
  CheckCheck,
  ChevronDown,
  Copy,
  FileText,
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
type ChatFilter = 'all' | 'unread' | 'groups' | 'communities' | 'archived';
type MainView = 'chats' | 'discover';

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

export const CommunityScreen: React.FC = () => {
  const { academicStream, showToast } = useWorkspace();
  const streamLabel = STREAM_LABELS[academicStream];

  const [conversations, setConversations] = useState<Conversation[]>(() => buildSeedConversations(academicStream));
  const [activeId, setActiveId] = useState<string>('dm-priya');
  const [filter, setFilter] = useState<ChatFilter>('all');
  const [search, setSearch] = useState('');
  const [mainView, setMainView] = useState<MainView>('chats');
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

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const docInputRef = useRef<HTMLInputElement>(null);

  const active = conversations.find((c) => c.id === activeId) ?? null;
  const isDm = active?.kind === 'dm';
  const isGroupLike = active?.kind === 'group' || active?.kind === 'community' || active?.kind === 'room';

  // Reset community state when the academic stream changes
  useEffect(() => {
    setConversations(buildSeedConversations(academicStream));
    setActiveId('dm-priya');
    setMobileChat(false);
    setMainView('chats');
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

  const patchConversation = (id: string, patch: Partial<Conversation>) =>
    setConversations((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));

  const openConversation = (id: string) => {
    setActiveId(id);
    setMobileChat(true);
    setMainView('chats');
    patchConversation(id, { unread: 0 });
  };

  const filteredConvos = useMemo(() => {
    const q = search.trim().toLowerCase();
    const base = conversations.filter((c) => {
      if (filter === 'archived') return c.isArchived;
      if (c.isArchived) return false;
      if (filter === 'unread') return c.unread > 0;
      if (filter === 'groups') return c.kind === 'group' || c.kind === 'room';
      if (filter === 'communities') return c.kind === 'community';
      return true;
    });
    const matched = q ? base.filter((c) => c.name.toLowerCase().includes(q) || c.lastMessage.toLowerCase().includes(q)) : base;
    return [...matched].sort((a, b) => Number(b.isPinned ?? false) - Number(a.isPinned ?? false));
  }, [conversations, filter, search]);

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

  // ---------- render helpers ----------

  const renderConversationRow = (c: Conversation) => {
    const isActive = c.id === activeId;
    return (
      <button
        key={c.id}
        type="button"
        onClick={() => openConversation(c.id)}
        className={`w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors ${
          isActive ? 'bg-[#E8D5FF]/60 dark:bg-[#8B2CF5]/20' : 'hover:bg-[var(--bg-subtle)]'
        }`}
      >
        <div className="relative shrink-0">
          <Avatar name={c.name} size="md" />
          {c.kind === 'dm' && (
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[var(--bg-elevated)] bg-[#25D366]" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className={`text-sm font-semibold truncate ${isActive ? 'text-[#5B19C9] dark:text-white' : 'text-[var(--text-primary)]'}`}>
              {c.kind === 'community' ? <Megaphone className="w-3.5 h-3.5 inline mr-1 -mt-0.5 text-[#8B2CF5]" /> : null}
              {c.name}
            </span>
            <span className="text-[10px] text-[var(--text-muted)] shrink-0">{c.lastTime}</span>
          </div>
          <div className="flex items-center justify-between gap-2 mt-0.5">
            <span className="text-xs text-[var(--text-muted)] truncate">
              {c.kind === 'dm' ? '' : `${c.kind === 'community' ? '📢 ' : ''}`}
              {c.lastMessage}
            </span>
            <span className="flex items-center gap-1 shrink-0">
              {c.isMuted && <VolumeX className="w-3 h-3 text-[var(--text-muted)]" />}
              {c.isPinned && <Pin className="w-3 h-3 text-[var(--text-muted)] rotate-45" />}
              {c.unread > 0 && (
                <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#8B2CF5] text-white text-[10px] font-bold flex items-center justify-center">
                  {c.unread}
                </span>
              )}
            </span>
          </div>
        </div>
      </button>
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
                  m.text && <p className="whitespace-pre-wrap leading-snug">{m.text}</p>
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
        className="w-full lg:w-[300px] shrink-0 border-l border-[var(--border-subtle)] bg-[var(--bg-elevated)] overflow-y-auto"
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
          <Users className="w-4 h-4 text-[#8B2CF5]" />
          <span className="text-sm font-bold text-[var(--text-primary)]">Discover communities</span>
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
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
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

  // ---------- main render ----------

  const chatListPanel = (
    <div className="w-full lg:w-[340px] shrink-0 flex flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 min-h-0">
      {/* panel header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border-subtle)]">
        <Avatar name="You" size="md" />
        <div className="flex-1 min-w-0">
          <div className="text-sm font-bold text-[var(--text-primary)]">Prabodha Community</div>
          <div className="text-[10px] text-[var(--text-muted)]">{streamLabel} · {conversations.reduce((n, c) => n + c.unread, 0)} unread</div>
        </div>
        <button type="button" title="New chat" onClick={() => setShowNewChat(true)} className="p-2 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[#8B2CF5]"><SquarePen className="w-5 h-5" /></button>
        <button type="button" title="Discover communities" onClick={() => setMainView(mainView === 'discover' ? 'chats' : 'discover')} className={`p-2 rounded-lg transition-colors ${mainView === 'discover' ? 'bg-[#8B2CF5]/15 text-[#8B2CF5]' : 'text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]'}`}><Users className="w-5 h-5" /></button>
        <button type="button" title="New group" onClick={() => setShowNewGroup(true)} className="p-2 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[#8B2CF5]"><Plus className="w-5 h-5" /></button>
      </div>

      {mainView === 'chats' ? (
        <>
          {/* search + filters */}
          <div className="px-3 pt-3 pb-2 space-y-2">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
              <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search or start a chat" className="pl-9" />
            </div>
            <div className="flex gap-1 overflow-x-auto pb-0.5">
              {(['all', 'unread', 'groups', 'communities'] as const).map((f) => (
                <button key={f} type="button" onClick={() => setFilter(f)} className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap border transition-colors ${filter === f ? 'bg-[#8B2CF5] text-white border-[#8B2CF5]' : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'}`}>
                  {f === 'all' ? 'All' : f === 'unread' ? 'Unread' : f === 'groups' ? 'Groups' : 'Communities'}
                </button>
              ))}
            </div>
          </div>

          {/* conversation list */}
          <div className="flex-1 overflow-y-auto">
            {filteredConvos.length === 0 && (
              <div className="px-4 py-10 text-center text-sm text-[var(--text-muted)]">
                {search ? 'No chats match your search.' : 'No conversations here yet.'}
              </div>
            )}
            {filteredConvos.map(renderConversationRow)}
            {archivedConvos.length > 0 && (
              <div className="border-t border-[var(--border-subtle)]">
                <button type="button" onClick={() => setShowArchived((v) => !v)} className="w-full flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]">
                  <Archive className="w-3.5 h-3.5" /> Archived ({archivedConvos.length}) <ChevronDown className={`w-3.5 h-3.5 ml-auto transition-transform ${showArchived ? 'rotate-180' : ''}`} />
                </button>
                {showArchived && archivedConvos.map(renderConversationRow)}
              </div>
            )}
          </div>
        </>
      ) : (
        renderDiscoverView()
      )}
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
        <Button variant="secondary" size="sm" onClick={() => setMainView('discover')}><Users className="w-4 h-4 mr-1.5" /> Discover</Button>
      </div>
    </div>
  );

  const unreadIndex = active ? active.messages.length - active.unread : -1;
  let dateShown = false;

  const chatPanel = active ? (
    <div className="flex-1 flex flex-col min-w-0 min-h-0">
      {renderChatHeader()}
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
        {active.messages.map((m, idx) => {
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
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendText(draft); }
            }}
            rows={1}
            placeholder={active.kind === 'dm' ? `Message ${active.name.split(' ')[0]}…` : `Message ${active.name}…`}
            className="flex-1 resize-none bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none py-2 max-h-32"
          />
          <button
            type="button"
            onClick={() => sendText(draft)}
            disabled={!draft.trim()}
            className="p-2.5 rounded-full bg-[#8B2CF5] text-white disabled:opacity-40 hover:bg-[#9D4BFF] transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <div className="text-[10px] text-[var(--text-muted)] text-center mt-1.5 flex items-center justify-center gap-1">
          <Megaphone className="w-3 h-3" /> Be kind — harassment or spam can lead to suspension or ban.
        </div>
      </div>
    </div>
  ) : null;

  return (
    <div className="flex-1 flex flex-col min-h-0 w-full">
      {/* mobile: list OR chat, desktop: list + chat + info */}
      <div className="flex-1 flex min-h-0">
        {/* left panel — hidden on mobile when chat open */}
        <div className={`${mobileChat ? 'hidden lg:flex' : 'flex'} flex-1 lg:flex-none`}>
          {chatListPanel}
        </div>
        {/* center */}
        <div className={`${mobileChat ? 'flex' : 'hidden lg:flex'} flex-1 flex-col min-w-0 min-h-0 relative`}>
          {chatPanel ?? renderEmptyChat()}
        </div>
        {/* right panel */}
        <AnimatePresence>
          {infoOpen && active && (
            <div className={`${mobileChat ? 'fixed inset-0 z-40 lg:static lg:z-auto' : 'hidden lg:block'} flex`}>
              <div className="absolute inset-0 bg-black/30 lg:hidden" onClick={() => setInfoOpen(false)} />
              <div className="relative ml-auto h-full w-full max-w-[340px] lg:max-w-none lg:w-[300px]">
                {renderInfoPanel()}
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>
      {renderNewChatSheet()}
      {renderNewGroupModal()}
    </div>
  );
};
