import React, { useEffect, useRef, useState } from 'react';
import { Alert, FlatList, KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, Text, TextInput, View, ActivityIndicator } from 'react-native';
import { Stack } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Clipboard from 'expo-clipboard';
import { useApp } from '../store/AppContext';
import { streamLabels, colors, spacing, radius } from '../theme/tokens';

interface Msg { id: string; role: 'user' | 'ai'; text: string }
interface Conv { id: string; title: string; msgs: Msg[]; updatedAt: number }

const KEY = 'prabodha_assistant_v1';
const SUGGESTIONS = ['Explain Board Meeting Minutes', 'Quiz me on Corporate Laws', 'Plan my week', 'Resume tips'];

function mockReply(q: string, stream: string): string {
  const s = streamLabels[stream as keyof typeof streamLabels] ?? stream;
  return `Here's a focused answer for your ${s} track: ${q}\n\n• Start with the core concept, then apply it to a practical case.\n• Revise the related flashcards after this block.\n• Want me to quiz you on this topic next?`;
}

export default function AssistantScreen() {
  const { stream } = useApp();
  const insets = useSafeAreaInsets();
  const [convs, setConvs] = useState<Conv[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [typing, setTyping] = useState(false);
  const [listOpen, setListOpen] = useState(false);
  const [renaming, setRenaming] = useState<Conv | null>(null);
  const [renameText, setRenameText] = useState('');
  const listRef = useRef<FlatList<Msg>>(null);

  useEffect(() => {
    AsyncStorage.getItem(KEY).then((raw) => {
      if (raw) { try { setConvs(JSON.parse(raw)); } catch {} }
    });
  }, []);
  useEffect(() => {
    AsyncStorage.setItem(KEY, JSON.stringify(convs)).catch(() => {});
  }, [convs]);

  const active = convs.find((c) => c.id === activeId) ?? null;
  const msgs = active?.msgs ?? [];

  const patchActive = (fn: (c: Conv) => Conv) =>
    setConvs((cs) => cs.map((c) => (c.id === activeId ? fn(c) : c)));

  const newChat = () => {
    const c: Conv = { id: `c${Date.now()}`, title: 'New chat', msgs: [{ id: 'w', role: 'ai', text: `Namaste! I'm your Prabodha AI tutor for ${streamLabels[stream]}. Ask anything.` }], updatedAt: Date.now() };
    setConvs((cs) => [c, ...cs]);
    setActiveId(c.id);
    setListOpen(false);
  };

  const send = (text?: string) => {
    const q = (text ?? draft).trim();
    if (!q || typing) return;
    let cid = activeId;
    if (!cid) { newChat(); return; } // first message starts a chat
    setDraft('');
    const userMsg: Msg = { id: `u${Date.now()}`, role: 'user', text: q };
    patchActive((c) => ({
      ...c, updatedAt: Date.now(),
      title: c.msgs.filter((m) => m.role === 'user').length === 0 ? q.slice(0, 40) : c.title,
      msgs: [...c.msgs, userMsg],
    }));
    setTyping(true);
    setTimeout(() => {
      patchActive((c) => ({ ...c, msgs: [...c.msgs, { id: `a${Date.now()}`, role: 'ai', text: mockReply(q, stream) }] }));
      setTyping(false);
      setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 50);
    }, 900);
  };

  const convActions = (c: Conv) => {
    Alert.alert(c.title, undefined, [
      { text: 'Rename', onPress: () => { setRenaming(c); setRenameText(c.title); } },
      { text: 'Delete', style: 'destructive', onPress: () => Alert.alert('Delete chat?', 'This cannot be undone.', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => { setConvs((cs) => cs.filter((x) => x.id !== c.id)); if (activeId === c.id) setActiveId(null); } },
      ]) },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const clearActive = () => {
    if (!active) return;
    Alert.alert('Clear conversation?', undefined, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear', style: 'destructive', onPress: () => patchActive((c) => ({ ...c, msgs: c.msgs.slice(0, 1), title: 'New chat' })) },
    ]);
  };

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}>
      <Stack.Screen options={{
        title: 'Prabodha AI',
        headerRight: () => (
          <View style={{ flexDirection: 'row', gap: 16 }}>
            <Pressable onPress={() => setListOpen(true)}><Text style={styles.headerBtn}>☰</Text></Pressable>
            <Pressable onPress={newChat}><Text style={styles.headerBtn}>＋</Text></Pressable>
          </View>
        ),
      }} />

      {!active ? (
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyTitle}>Ask Prabodha AI</Text>
          <Text style={styles.emptySub}>Your personal tutor for {streamLabels[stream]}</Text>
          <View style={styles.suggestions}>
            {SUGGESTIONS.map((s) => (
              <Pressable key={s} style={styles.suggestion} onPress={() => send(s)}>
                <Text style={styles.suggestionText}>{s}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={styles.cta} onPress={() => { newChat(); setTimeout(() => listRef.current?.scrollToEnd({ animated: false }), 100); }}>
            <Text style={styles.ctaText}>Start a conversation</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <FlatList
            ref={listRef}
            data={msgs}
            keyExtractor={(m) => m.id}
            contentContainerStyle={styles.list}
            onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: false })}
            ListFooterComponent={typing ? <ActivityIndicator color={colors.brand} style={{ marginVertical: spacing.md }} /> : null}
            renderItem={({ item }) => (
              <Pressable onLongPress={() => item.role === 'ai' && Clipboard.setStringAsync(item.text)} delayLongPress={350}>
                <View style={[styles.row, item.role === 'user' && styles.rowUser]}>
                  <View style={[styles.bubble, item.role === 'user' ? styles.bubbleUser : styles.bubbleAi]}>
                    <Text style={styles.text}>{item.text}</Text>
                  </View>
                </View>
              </Pressable>
            )}
          />
          <View style={[styles.composer, { paddingBottom: Math.max(insets.bottom, spacing.sm) }]}>
            <TextInput style={styles.input} value={draft} onChangeText={setDraft} placeholder="Ask Prabodha AI…" placeholderTextColor={colors.textMuted} multiline onSubmitEditing={() => send()} />
            <Pressable style={[styles.sendBtn, !draft.trim() && { opacity: 0.4 }]} onPress={() => send()} disabled={!draft.trim() || typing}>
              <Text style={styles.sendText}>➤</Text>
            </Pressable>
          </View>
        </>
      )}

      <Modal visible={!!renaming} transparent animationType="fade" onRequestClose={() => setRenaming(null)}>
        <View style={styles.modalWrap}>
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>Rename conversation</Text>
            <TextInput style={styles.input} value={renameText} onChangeText={setRenameText} autoFocus />
            <Pressable style={styles.sheetClose} onPress={() => {
              if (renaming && renameText.trim()) setConvs((cs) => cs.map((c) => c.id === renaming.id ? { ...c, title: renameText.trim() } : c));
              setRenaming(null);
            }}><Text style={styles.sheetCloseText}>Save</Text></Pressable>
          </View>
        </View>
      </Modal>

      <Modal visible={listOpen} animationType="slide" transparent onRequestClose={() => setListOpen(false)}>
        <View style={styles.modalWrap}>
          <View style={[styles.sheet, { paddingBottom: insets.bottom + spacing.lg }]}>
            <View style={styles.sheetHead}>
              <Text style={styles.sheetTitle}>Conversations</Text>
              <Pressable onPress={newChat}><Text style={styles.newBtn}>New</Text></Pressable>
            </View>
            <FlatList
              data={convs}
              keyExtractor={(c) => c.id}
              style={{ maxHeight: 400 }}
              ListEmptyComponent={<Text style={styles.emptySub}>No conversations yet.</Text>}
              renderItem={({ item }) => (
                <Pressable style={[styles.convRow, item.id === activeId && styles.convRowActive]} onPress={() => { setActiveId(item.id); setListOpen(false); }} onLongPress={() => convActions(item)} delayLongPress={350}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.convTitle} numberOfLines={1}>{item.title}</Text>
                    <Text style={styles.convSub} numberOfLines={1}>{item.msgs[item.msgs.length - 1]?.text ?? ''}</Text>
                  </View>
                </Pressable>
              )}
            />
            {active && (
              <Pressable style={styles.clearBtn} onPress={() => { setListOpen(false); clearActive(); }}>
                <Text style={styles.clearText}>Clear current conversation</Text>
              </Pressable>
            )}
            <Pressable style={styles.sheetClose} onPress={() => setListOpen(false)}><Text style={styles.sheetCloseText}>Close</Text></Pressable>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  headerBtn: { color: colors.brandLight, fontSize: 20, fontWeight: '700' },
  emptyWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
  emptyTitle: { color: colors.textPrimary, fontSize: 24, fontWeight: '800' },
  emptySub: { color: colors.textMuted, fontSize: 14, marginTop: 6, textAlign: 'center' },
  suggestions: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, justifyContent: 'center', marginTop: spacing.xl },
  suggestion: { backgroundColor: colors.bgElevated, borderRadius: radius.full, borderWidth: 1, borderColor: colors.border, paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
  suggestionText: { color: colors.brandLight, fontSize: 12, fontWeight: '600' },
  cta: { backgroundColor: colors.brand, borderRadius: radius.lg, paddingHorizontal: spacing.xl, paddingVertical: spacing.md, marginTop: spacing.xl },
  ctaText: { color: '#fff', fontWeight: '800' },
  list: { padding: spacing.md, flexGrow: 1 },
  row: { flexDirection: 'row', marginBottom: spacing.sm },
  rowUser: { justifyContent: 'flex-end' },
  bubble: { maxWidth: '82%', borderRadius: radius.lg, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderWidth: 1, borderColor: colors.border },
  bubbleUser: { backgroundColor: colors.brandDark, borderColor: 'rgba(139,44,245,0.4)' },
  bubbleAi: { backgroundColor: colors.bgElevated },
  text: { color: colors.textPrimary, fontSize: 15, lineHeight: 21 },
  composer: { flexDirection: 'row', alignItems: 'flex-end', paddingHorizontal: spacing.md, paddingTop: spacing.sm, borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.bgElevated },
  input: { flex: 1, backgroundColor: colors.bgSubtle, borderRadius: radius.xl, color: colors.textPrimary, fontSize: 15, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, maxHeight: 120, borderWidth: 1, borderColor: colors.border },
  sendBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.brand, alignItems: 'center', justifyContent: 'center', marginLeft: spacing.sm },
  sendText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  modalWrap: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: colors.bgElevated, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, padding: spacing.lg },
  sheetHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
  sheetTitle: { color: colors.textPrimary, fontSize: 18, fontWeight: '800' },
  newBtn: { color: colors.brandLight, fontWeight: '800', fontSize: 14 },
  convRow: { paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border, borderRadius: radius.md },
  convRowActive: { backgroundColor: 'rgba(139,44,245,0.12)' },
  convTitle: { color: colors.textPrimary, fontSize: 15, fontWeight: '700' },
  convSub: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  clearBtn: { marginTop: spacing.md, alignItems: 'center', padding: spacing.sm },
  clearText: { color: colors.error, fontWeight: '700', fontSize: 13 },
  sheetClose: { marginTop: spacing.md, alignItems: 'center', padding: spacing.md, borderRadius: radius.lg, backgroundColor: colors.brand },
  sheetCloseText: { color: '#fff', fontWeight: '800' },
});
