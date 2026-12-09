import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { seedConversations } from '../data/seeds';
import type { Stream } from './AppContext';
import { api } from '../services/api';

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  time: string;
  kind?: 'text' | 'system' | 'poll' | 'event' | 'image' | 'doc';
  poll?: { options: string[]; votes: number[]; voted?: number };
  reactions?: Record<string, string[]>; // emoji -> senderIds
  edited?: boolean;
  deleted?: boolean;
  attachment?: { name: string; kind: 'image' | 'doc' };
}

export interface ChatConv {
  id: string; kind: 'dm' | 'group' | 'community'; name: string;
  unread: number; lastMessage: string; lastTime: string;
  members?: number; online?: number; muted?: boolean;
  messages: ChatMessage[];
}

interface ChatState {
  convs: ChatConv[];
  loading: boolean;
  pinned: string[]; saved: string[]; archived: string[];
  togglePin: (id: string) => void;
  toggleSave: (id: string) => void;
  toggleArchive: (id: string) => void;
  toggleMute: (id: string) => void;
  markUnread: (id: string) => void;
  sendMessage: (convId: string, text: string, attachment?: ChatMessage['attachment']) => void;
  editMessage: (convId: string, msgId: string, text: string) => void;
  deleteMessage: (convId: string, msgId: string) => void;
  reactMessage: (convId: string, msgId: string, emoji: string) => void;
  votePoll: (convId: string, msgId: string, optionIdx: number) => void;
  markRead: (convId: string) => void;
}

const Ctx = createContext<ChatState | null>(null);
const KEY = 'prabodha_chats_v1';
const MAX_PINNED = 5;

export const ChatProvider: React.FC<{ stream: Stream; children: React.ReactNode }> = ({ stream, children }) => {
  const [convs, setConvs] = useState<ChatConv[]>([]);
  const [loading, setLoading] = useState(true);
  const [pinned, setPinned] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [archived, setArchived] = useState<string[]>([]);

  // hydrate
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        if (raw) {
          const d = JSON.parse(raw);
          setConvs(d.convs ?? []); setPinned(d.pinned ?? []); setSaved(d.saved ?? []); setArchived(d.archived ?? []);
          setLoading(false); return;
        }
      } catch {}
      const seed = await api.getConversations(stream);
      setConvs(seed as ChatConv[]);
      setLoading(false);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stream]);

  // persist
  useEffect(() => {
    if (loading) return;
    AsyncStorage.setItem(KEY, JSON.stringify({ convs, pinned, saved, archived })).catch(() => {});
  }, [convs, pinned, saved, archived, loading]);

  const patch = useCallback((convId: string, fn: (c: ChatConv) => ChatConv) => {
    setConvs((cs) => cs.map((c) => (c.id === convId ? fn(c) : c)));
  }, []);

  const togglePin = useCallback((id: string) => {
    setPinned((p) => {
      if (p.includes(id)) return p.filter((x) => x !== id);
      if (p.length >= MAX_PINNED) return p; // limit enforced; UI shows toast/alert
      return [...p, id];
    });
  }, []);

  const toggleSave = useCallback((id: string) => setSaved((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]), []);
  const toggleArchive = useCallback((id: string) => setArchived((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]), []);
  const toggleMute = useCallback((id: string) => patch(id, (c) => ({ ...c, muted: !c.muted })), [patch]);
  const markUnread = useCallback((id: string) => patch(id, (c) => ({ ...c, unread: c.unread + 1 })), [patch]);
  const markRead = useCallback((id: string) => patch(id, (c) => ({ ...c, unread: 0 })), [patch]);

  const now = () => new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

  const sendMessage = useCallback((convId: string, text: string, attachment?: ChatMessage['attachment']) => {
    const msg: ChatMessage = {
      id: `m${Date.now()}`, senderId: 'me', senderName: 'You',
      text: attachment ? '' : text, time: now(), attachment,
      kind: attachment?.kind === 'image' ? 'image' : attachment ? 'doc' : 'text',
    };
    patch(convId, (c) => ({ ...c, messages: [...c.messages, msg], lastMessage: attachment ? `📎 ${attachment.name}` : text, lastTime: 'now' }));
    api.sendMessage(convId, text); // honest no-op seam
  }, [patch]);

  const editMessage = useCallback((convId: string, msgId: string, text: string) => {
    patch(convId, (c) => ({ ...c, messages: c.messages.map((m) => m.id === msgId ? { ...m, text, edited: true } : m) }));
  }, [patch]);

  const deleteMessage = useCallback((convId: string, msgId: string) => {
    patch(convId, (c) => ({ ...c, messages: c.messages.map((m) => m.id === msgId ? { ...m, deleted: true, text: '' } : m) }));
  }, [patch]);

  const reactMessage = useCallback((convId: string, msgId: string, emoji: string) => {
    patch(convId, (c) => ({
      ...c,
      messages: c.messages.map((m) => {
        if (m.id !== msgId) return m;
        const r = { ...(m.reactions ?? {}) };
        const has = (r[emoji] ?? []).includes('me');
        const users = has ? (r[emoji] ?? []).filter((u) => u !== 'me') : [...(r[emoji] ?? []), 'me'];
        if (users.length) r[emoji] = users; else delete r[emoji];
        return { ...m, reactions: r };
      }),
    }));
  }, [patch]);

  const votePoll = useCallback((convId: string, msgId: string, optionIdx: number) => {
    patch(convId, (c) => ({
      ...c,
      messages: c.messages.map((m) => {
        if (m.id !== msgId || !m.poll || m.poll.voted != null) return m;
        const votes = [...m.poll.votes]; votes[optionIdx] += 1;
        return { ...m, poll: { ...m.poll, votes, voted: optionIdx } };
      }),
    }));
  }, [patch]);

  const value = useMemo<ChatState>(() => ({
    convs, loading, pinned, saved, archived,
    togglePin, toggleSave, toggleArchive, toggleMute, markUnread, sendMessage,
    editMessage, deleteMessage, reactMessage, votePoll, markRead,
  }), [convs, loading, pinned, saved, archived, togglePin, toggleSave, toggleArchive, toggleMute, markUnread, sendMessage, editMessage, deleteMessage, reactMessage, votePoll, markRead]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useChats = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error('useChats outside ChatProvider');
  return v;
};
