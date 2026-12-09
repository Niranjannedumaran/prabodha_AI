import React, { useMemo, useRef, useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View, ActivityIndicator, Alert, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useChats, type ChatConv, type ChatMessage } from '../../store/chatStore';
import { colors, spacing, radius } from '../../theme/tokens';

const SECTIONS = [
  { key: 'chats', label: 'Chats' }, { key: 'groups', label: 'Groups' },
  { key: 'communities', label: 'Communities' }, { key: 'saved', label: 'Saved' },
  { key: 'archived', label: 'Archived' },
] as const;
type Sec = (typeof SECTIONS)[number]['key'];

const KIND: Record<string, string> = { dm: 'Direct', group: 'Group', community: 'Community' };

export default function CommunityScreen() {
  const { convs, loading, pinned, saved, archived, togglePin, toggleSave, toggleArchive, toggleMute, markUnread, sendMessage, markRead } = useChats();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;
  const [section, setSection] = useState<Sec>('chats');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const chatRef = useRef<FlatList<ChatMessage>>(null);
  const selected = convs.find((c) => c.id === selectedId) ?? null;

  const list = useMemo(() => {
    let l = convs.filter((c) => {
      if (section === 'saved') return saved.includes(c.id);
      if (section === 'archived') return archived.includes(c.id);
      if (section === 'chats') return c.kind === 'dm' && !archived.includes(c.id);
      if (section === 'groups') return c.kind === 'group' && !archived.includes(c.id);
      return c.kind === 'community' && !archived.includes(c.id);
    });
    if (query.trim()) l = l.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()) || c.lastMessage.toLowerCase().includes(query.toLowerCase()));
    return [...l].sort((a, b) => Number(pinned.includes(b.id)) - Number(pinned.includes(a.id)) || b.lastTime.localeCompare(a.lastTime));
  }, [convs, section, query, pinned, saved, archived]);

  const actions = (c: (typeof convs)[number]) => {
    const pinLabel = pinned.includes(c.id) ? 'Unpin' : pinned.length >= 5 ? 'Pin limit reached (5)' : 'Pin';
    Alert.alert(c.name, undefined, [
      { text: pinLabel, onPress: () => { if (!pinned.includes(c.id) && pinned.length < 5) togglePin(c.id); else if (pinned.includes(c.id)) togglePin(c.id); } },
      { text: saved.includes(c.id) ? 'Remove saved view' : 'Save view', onPress: () => toggleSave(c.id) },
      { text: archived.includes(c.id) ? 'Unarchive' : 'Archive', onPress: () => toggleArchive(c.id) },
      { text: c.muted ? 'Unmute' : 'Mute', onPress: () => toggleMute(c.id) },
      { text: 'Mark as unread', onPress: () => markUnread(c.id) },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top + spacing.sm }]}>
      <Text style={styles.title}>Community</Text>
      <FlatList
        horizontal
        data={SECTIONS as unknown as { key: Sec; label: string }[]}
        keyExtractor={(s) => s.key}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabRow}
        renderItem={({ item }) => (
          <Pressable style={[styles.tab, section === item.key && styles.tabActive]} onPress={() => setSection(item.key)}>
            <Text style={[styles.tabText, section === item.key && styles.tabTextActive]}>{item.label}</Text>
          </Pressable>
        )}
      />
      <TextInput style={styles.search} value={query} onChangeText={setQuery} placeholder="Search chats" placeholderTextColor={colors.textMuted} />
      {isTablet ? (
        <View style={styles.splitRow}>
          {renderList(400)}
          <TabletChat conv={selected} draft={draft} setDraft={setDraft} chatRef={chatRef} insets={insets} />
        </View>
      ) : (
        renderList()
      )}
    </View>
  );

  function renderList(maxWidth = 720) {
    return (
      <FlatList
        data={list}
        keyExtractor={(c) => c.id}
        style={isTablet ? { flex: 1 } : undefined}
        contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.xxl, width: '100%', maxWidth, alignSelf: isTablet ? 'flex-start' : 'center' }}
        ListEmptyComponent={loading ? <ActivityIndicator color={colors.brand} style={{ marginTop: 40 }} /> : <Text style={styles.empty}>{query ? 'No matches.' : 'Nothing here yet.'}</Text>}
        renderItem={({ item }) => (
          <Pressable style={styles.row} onPress={() => { if (isTablet) { setSelectedId(item.id); markRead(item.id); } else router.push(`/chat/${item.id}` as never); }} onLongPress={() => actions(item)} delayLongPress={350}>
            {pinned.includes(item.id) && <Text style={styles.pin}>📌</Text>}
            <View style={styles.avatar}><Text style={styles.avatarText}>{item.name.slice(0, 2).toUpperCase()}</Text></View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <View style={styles.rowTop}>
                <Text style={styles.name} numberOfLines={1}>{item.name}{item.muted ? ' 🔕' : ''}</Text>
                <Text style={styles.time}>{item.lastTime}</Text>
              </View>
              <View style={styles.rowBottom}>
                <Text style={styles.preview} numberOfLines={1}>{item.lastMessage}</Text>
                {item.unread > 0 && <View style={styles.badge}><Text style={styles.badgeText}>{item.unread}</Text></View>}
              </View>
              <Text style={styles.kind}>{KIND[item.kind]}{item.members ? ` · ${item.members}` : ''}</Text>
            </View>
          </Pressable>
        )}
      />
    );
  }
}

function TabletChat({ conv, draft, setDraft, chatRef, insets }: {
  conv: ChatConv | null; draft: string; setDraft: (s: string) => void;
  chatRef: React.RefObject<FlatList<ChatMessage>>; insets: { bottom: number };
}) {
  const { sendMessage } = useChats();
  if (!conv) {
    return <View style={styles.detailEmpty}><Text style={styles.detailEmptyText}>Select a conversation</Text></View>;
  }
  return (
    <View style={styles.detailPane}>
      <View style={styles.detailHead}>
        <Text style={styles.detailTitle} numberOfLines={1}>{conv.name}</Text>
        <Text style={styles.detailSub}>{KIND[conv.kind]}{conv.members ? ` · ${conv.members} members` : ''}</Text>
      </View>
      <FlatList
        ref={chatRef}
        data={conv.messages}
        keyExtractor={(m) => m.id}
        contentContainerStyle={styles.msgList}
        onContentSizeChange={() => chatRef.current?.scrollToEnd({ animated: false })}
        renderItem={({ item }) => {
          const mine = item.senderId === 'me';
          if (item.deleted) return <Text style={styles.deleted}>This message was deleted</Text>;
          return (
            <View style={[styles.msgRow, mine && styles.msgRowMine]}>
              <View style={[styles.msgBubble, mine ? styles.msgBubbleMine : styles.msgBubbleOther, item.kind === 'system' && styles.msgBubbleSystem]}>
                {!mine && item.kind !== 'system' && <Text style={styles.sender}>{item.senderName}</Text>}
                {item.kind === 'poll' && item.poll ? (
                  <View>
                    <Text style={styles.msgText}>{item.text}</Text>
                    {item.poll.options.map((o, i) => {
                      const total = item.poll!.votes.reduce((a, b) => a + b, 0) || 1;
                      return (
                        <View key={o} style={styles.pollRow}>
                          <View style={[styles.pollFill, { width: `${(item.poll!.votes[i] / total) * 100}%` }]} />
                          <Text style={styles.pollText}>{o} · {item.poll!.votes[i]}</Text>
                        </View>
                      );
                    })}
                  </View>
                ) : (
                  <Text style={[styles.msgText, item.kind === 'system' && styles.systemText]}>{item.text}</Text>
                )}
                <Text style={styles.time}>{item.time}</Text>
              </View>
            </View>
          );
        }}
      />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={[styles.composer, { paddingBottom: Math.max(insets.bottom, spacing.sm) }]}>
          <TextInput style={styles.composerInput} value={draft} onChangeText={setDraft} placeholder="Message…" placeholderTextColor={colors.textMuted} multiline />
          <Pressable style={[styles.sendBtn, !draft.trim() && { opacity: 0.4 }]} onPress={() => { if (draft.trim()) { sendMessage(conv.id, draft.trim()); setDraft(''); } }} disabled={!draft.trim()}>
            <Text style={styles.sendText}>➤</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  title: { color: colors.textPrimary, fontSize: 26, fontWeight: '800', paddingHorizontal: spacing.lg, paddingBottom: spacing.sm },
  tabRow: { paddingHorizontal: spacing.lg, gap: spacing.xs, paddingBottom: spacing.sm },
  tab: { paddingHorizontal: spacing.md, paddingVertical: 6, borderRadius: radius.full, backgroundColor: colors.bgElevated, borderWidth: 1, borderColor: colors.border },
  tabActive: { borderColor: colors.brand, backgroundColor: 'rgba(139,44,245,0.15)' },
  tabText: { color: colors.textMuted, fontSize: 12, fontWeight: '700' },
  tabTextActive: { color: colors.brandLight },
  search: { marginHorizontal: spacing.lg, marginBottom: spacing.sm, backgroundColor: colors.bgElevated, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, color: colors.textPrimary, fontSize: 14, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.bgElevated, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.md, marginBottom: spacing.sm },
  pin: { fontSize: 12, marginRight: 4 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.brandDark, alignItems: 'center', justifyContent: 'center', marginRight: spacing.md },
  avatarText: { color: '#fff', fontWeight: '800', fontSize: 14 },
  rowTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { color: colors.textPrimary, fontSize: 15, fontWeight: '700', flex: 1 },
  time: { color: colors.textMuted, fontSize: 11, marginLeft: spacing.sm },
  rowBottom: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  preview: { color: colors.textMuted, fontSize: 13, flex: 1 },
  badge: { backgroundColor: colors.brand, borderRadius: radius.full, minWidth: 20, height: 20, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6, marginLeft: spacing.sm },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '800' },
  kind: { color: colors.brandLight, fontSize: 10, fontWeight: '700', letterSpacing: 0.5, marginTop: 2 },
  empty: { color: colors.textMuted, textAlign: 'center', marginTop: 40, fontSize: 14 },
  splitRow: { flexDirection: 'row', flex: 1, gap: spacing.md, paddingHorizontal: spacing.lg },
  detailEmpty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  detailEmptyText: { color: colors.textMuted, fontSize: 15 },
  detailPane: { flex: 1, backgroundColor: colors.bgElevated, borderRadius: radius.xl, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' },
  detailHead: { padding: spacing.lg, borderBottomWidth: 1, borderBottomColor: colors.border },
  detailTitle: { color: colors.textPrimary, fontSize: 16, fontWeight: '800' },
  detailSub: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  msgList: { padding: spacing.md, flexGrow: 1 },
  msgRow: { flexDirection: 'row', marginBottom: spacing.sm },
  msgRowMine: { justifyContent: 'flex-end' },
  msgBubble: { maxWidth: '78%', borderRadius: radius.lg, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderWidth: 1, borderColor: colors.border },
  msgBubbleMine: { backgroundColor: colors.brandDark, borderColor: 'rgba(139,44,245,0.4)' },
  msgBubbleOther: { backgroundColor: colors.bgSubtle },
  msgBubbleSystem: { backgroundColor: 'transparent', borderColor: 'transparent', alignSelf: 'center', maxWidth: '90%' },
  sender: { color: colors.brandLight, fontSize: 11, fontWeight: '800', marginBottom: 2 },
  msgText: { color: colors.textPrimary, fontSize: 15 },
  systemText: { color: colors.textMuted, fontSize: 12, textAlign: 'center' },
  pollRow: { height: 28, borderRadius: 6, backgroundColor: colors.bg, justifyContent: 'center', paddingHorizontal: spacing.sm, marginTop: 4, overflow: 'hidden' },
  pollFill: { position: 'absolute', left: 0, top: 0, bottom: 0, backgroundColor: 'rgba(139,44,245,0.35)' },
  pollText: { color: colors.textSecondary, fontSize: 12, fontWeight: '600' },
  deleted: { color: colors.textMuted, fontSize: 12, fontStyle: 'italic', textAlign: 'center', marginVertical: 4 },
  composer: { flexDirection: 'row', alignItems: 'flex-end', paddingHorizontal: spacing.md, paddingTop: spacing.sm, borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.bg },
  composerInput: { flex: 1, backgroundColor: colors.bgSubtle, borderRadius: radius.xl, color: colors.textPrimary, fontSize: 15, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, maxHeight: 120, borderWidth: 1, borderColor: colors.border },
  sendBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.brand, alignItems: 'center', justifyContent: 'center', marginLeft: spacing.sm },
  sendText: { color: '#fff', fontSize: 16, fontWeight: '800' },
});
