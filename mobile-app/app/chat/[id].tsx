import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, FlatList, KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, Text, TextInput, View, ScrollView } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import * as Clipboard from 'expo-clipboard';
import { useChats, type ChatMessage } from '../../store/chatStore';
import { colors, spacing, radius } from '../../theme/tokens';

const REACTIONS = ['👍', '❤️', '😂', '😮', '😢', '🙏'];

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { convs, sendMessage, editMessage, deleteMessage, reactMessage, votePoll, markRead, toggleMute, markUnread } = useChats();
  const insets = useSafeAreaInsets();
  const conv = convs.find((c) => c.id === id);
  const [draft, setDraft] = useState('');
  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [editing, setEditing] = useState<ChatMessage | null>(null);
  const [reactFor, setReactFor] = useState<ChatMessage | null>(null);
  const [infoOpen, setInfoOpen] = useState(false);
  const listRef = useRef<FlatList<ChatMessage>>(null);

  useEffect(() => { if (id) markRead(id); }, [id, markRead]);

  const visible = useMemo(() => {
    const msgs = conv?.messages ?? [];
    if (!search.trim()) return msgs;
    return msgs.filter((m) => !m.deleted && m.text.toLowerCase().includes(search.toLowerCase()));
  }, [conv, search]);

  const send = () => {
    const text = (editing ? draft : draft).trim();
    if (!text || !conv) return;
    if (editing) { editMessage(conv.id, editing.id, text); setEditing(null); }
    else sendMessage(conv.id, text);
    setDraft('');
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 50);
  };

  const pickImage = async () => {
    const r = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.7 });
    if (!r.canceled && r.assets[0]) sendMessage(conv!.id, '', { name: r.assets[0].fileName ?? 'photo.jpg', kind: 'image' });
  };
  const pickDoc = async () => {
    const r = await DocumentPicker.getDocumentAsync({ copyToCacheDirectory: true });
    if (!r.canceled && r.assets[0]) sendMessage(conv!.id, '', { name: r.assets[0].name, kind: 'doc' });
  };

  const longPressMsg = (m: ChatMessage) => {
    if (m.deleted || m.kind === 'system') return;
    const mine = m.senderId === 'me';
    Alert.alert(m.senderName, undefined, [
      { text: 'React', onPress: () => setReactFor(m) },
      ...(mine ? [{ text: 'Edit', onPress: () => { setEditing(m); setDraft(m.text); } }] : []),
      { text: 'Copy', onPress: () => Clipboard.setStringAsync(m.text) },
      ...(mine ? [{ text: 'Delete', style: 'destructive' as const, onPress: () => conv && deleteMessage(conv.id, m.id) }] : []),
      { text: 'Cancel', style: 'cancel' as const },
    ]);
  };

  const headerRight = (
    <View style={{ flexDirection: 'row', gap: 16 }}>
      <Pressable onPress={() => setShowSearch((s) => !s)}><Text style={styles.headerBtn}>⌕</Text></Pressable>
      <Pressable onPress={() => setInfoOpen(true)}><Text style={styles.headerBtn}>ⓘ</Text></Pressable>
    </View>
  );

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}>
      <Stack.Screen options={{ title: conv?.name ?? 'Chat', headerRight: () => headerRight }} />
      {showSearch && (
        <TextInput style={styles.searchBar} value={search} onChangeText={setSearch} placeholder="Search in chat" placeholderTextColor={colors.textMuted} autoFocus />
      )}
      <FlatList
        ref={listRef}
        data={visible}
        keyExtractor={(m) => m.id}
        contentContainerStyle={styles.list}
        onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: false })}
        ListEmptyComponent={<Text style={styles.empty}>{search ? 'No matches.' : 'No messages yet — say hello 👋'}</Text>}
        renderItem={({ item }) => {
          const mine = item.senderId === 'me';
          if (item.deleted) return <Text style={styles.deleted}>🚫 This message was deleted</Text>;
          return (
            <Pressable onLongPress={() => longPressMsg(item)} delayLongPress={350}>
              <View style={[styles.bubbleRow, mine && styles.bubbleRowMine]}>
                <View style={[styles.bubble, mine ? styles.bubbleMine : styles.bubbleOther, item.kind === 'system' && styles.bubbleSystem]}>
                  {!mine && item.kind !== 'system' && <Text style={styles.sender}>{item.senderName}</Text>}
                  {item.kind === 'image' ? (
                    <View style={styles.attachment}><Text style={styles.attachmentIcon}>🖼</Text><Text style={styles.msgText}>{item.attachment?.name}</Text></View>
                  ) : item.kind === 'doc' ? (
                    <View style={styles.attachment}><Text style={styles.attachmentIcon}>📄</Text><Text style={styles.msgText}>{item.attachment?.name}</Text></View>
                  ) : item.kind === 'poll' && item.poll ? (
                    <View>
                      <Text style={styles.msgText}>{item.text}</Text>
                      {item.poll.options.map((o, i) => {
                        const total = item.poll!.votes.reduce((a, b) => a + b, 0) || 1;
                        return (
                          <Pressable key={o} style={styles.pollRow} disabled={item.poll!.voted != null} onPress={() => conv && votePoll(conv.id, item.id, i)}>
                            <View style={[styles.pollFill, { width: `${(item.poll!.votes[i] / total) * 100}%` }]} />
                            <Text style={styles.pollText}>{o} · {item.poll!.votes[i]}</Text>
                          </Pressable>
                        );
                      })}
                      {item.poll.voted != null && <Text style={styles.pollVoted}>You voted</Text>}
                    </View>
                  ) : (
                    <Text style={[styles.msgText, item.kind === 'system' && styles.systemText]}>{item.text}</Text>
                  )}
                  <View style={styles.bubbleFoot}>
                    {item.edited && <Text style={styles.edited}>edited · </Text>}
                    <Text style={styles.time}>{item.time}</Text>
                  </View>
                </View>
              </View>
              {item.reactions && Object.keys(item.reactions).length > 0 && (
                <View style={[styles.reactions, mine && styles.reactionsMine]}>
                  {Object.entries(item.reactions).map(([e, users]) => (
                    <Pressable key={e} style={styles.reactionChip} onPress={() => conv && reactMessage(conv.id, item.id, e)}>
                      <Text style={{ fontSize: 13 }}>{e} {users.length}</Text>
                    </Pressable>
                  ))}
                </View>
              )}
            </Pressable>
          );
        }}
      />
      {reactFor && (
        <View style={[styles.reactBar, { bottom: 70 + insets.bottom }]}>
          {REACTIONS.map((e) => (
            <Pressable key={e} style={styles.reactBtn} onPress={() => { if (conv) reactMessage(conv.id, reactFor.id, e); setReactFor(null); }}>
              <Text style={{ fontSize: 22 }}>{e}</Text>
            </Pressable>
          ))}
        </View>
      )}
      <View style={[styles.composer, { paddingBottom: Math.max(insets.bottom, spacing.sm) }]}>
        <Pressable style={styles.attachBtn} onPress={() => Alert.alert('Attach', undefined, [
          { text: 'Photo', onPress: pickImage }, { text: 'Document', onPress: pickDoc }, { text: 'Cancel', style: 'cancel' },
        ])}><Text style={styles.attachIcon}>📎</Text></Pressable>
        <TextInput
          style={styles.input}
          value={draft}
          onChangeText={setDraft}
          placeholder={editing ? 'Edit message…' : 'Message…'}
          placeholderTextColor={colors.textMuted}
          multiline
        />
        {editing && <Pressable onPress={() => { setEditing(null); setDraft(''); }} style={styles.cancelEdit}><Text style={{ color: colors.textMuted }}>✕</Text></Pressable>}
        <Pressable style={[styles.sendBtn, !draft.trim() && { opacity: 0.4 }]} onPress={send} disabled={!draft.trim()}>
          <Text style={styles.sendText}>{editing ? '✓' : '➤'}</Text>
        </Pressable>
      </View>

      <Modal visible={infoOpen} animationType="slide" transparent onRequestClose={() => setInfoOpen(false)}>
        <View style={styles.modalWrap}>
          <View style={[styles.sheet, { paddingBottom: insets.bottom + spacing.lg }]}>
            <Text style={styles.sheetTitle}>{conv?.name}</Text>
            <Text style={styles.sheetSub}>{!conv ? '' : conv.kind === 'dm' ? 'Direct message' : conv.kind === 'group' ? `Group · ${conv.members} members · ${conv.online} online` : `Community · ${conv.members} members`}</Text>
            <ScrollView style={{ marginTop: spacing.md }}>
              {conv?.muted && <Text style={styles.sheetRow}>🔕 Muted</Text>}
              {[
                { label: conv?.muted ? 'Unmute notifications' : 'Mute notifications', fn: () => conv && toggleMute(conv.id) },
                { label: 'Mark as unread', fn: () => { if (conv) { markUnread(conv.id); setInfoOpen(false); } } },
                { label: 'Search in chat', fn: () => { setInfoOpen(false); setShowSearch(true); } },
                { label: 'Report / Block', fn: () => Alert.alert('Report', 'Report submitted — moderators will review. (Local demo)') },
              ].map((a) => (
                <Pressable key={a.label} style={styles.sheetRow} onPress={() => { a.fn(); }}>
                  <Text style={styles.sheetRowText}>{a.label}</Text>
                </Pressable>
              ))}
            </ScrollView>
            <Pressable style={styles.sheetClose} onPress={() => setInfoOpen(false)}><Text style={styles.sheetCloseText}>Close</Text></Pressable>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  headerBtn: { color: colors.brandLight, fontSize: 20, fontWeight: '700' },
  searchBar: { marginHorizontal: spacing.lg, marginBottom: spacing.sm, backgroundColor: colors.bgElevated, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, color: colors.textPrimary, fontSize: 14, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm },
  list: { padding: spacing.md, flexGrow: 1 },
  empty: { color: colors.textMuted, textAlign: 'center', marginTop: 60, fontSize: 14 },
  deleted: { color: colors.textMuted, fontSize: 12, fontStyle: 'italic', textAlign: 'center', marginVertical: 4 },
  bubbleRow: { flexDirection: 'row', marginBottom: 2 },
  bubbleRowMine: { justifyContent: 'flex-end' },
  bubble: { maxWidth: '78%', borderRadius: radius.lg, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderWidth: 1, borderColor: colors.border, marginBottom: 2 },
  bubbleMine: { backgroundColor: colors.brandDark, borderColor: 'rgba(139,44,245,0.4)' },
  bubbleOther: { backgroundColor: colors.bgElevated },
  bubbleSystem: { backgroundColor: 'transparent', borderColor: 'transparent', alignSelf: 'center', maxWidth: '90%' },
  sender: { color: colors.brandLight, fontSize: 11, fontWeight: '800', marginBottom: 2 },
  msgText: { color: colors.textPrimary, fontSize: 15 },
  systemText: { color: colors.textMuted, fontSize: 12, textAlign: 'center' },
  attachment: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: 4 },
  attachmentIcon: { fontSize: 20 },
  bubbleFoot: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 2 },
  edited: { color: colors.textMuted, fontSize: 10, fontStyle: 'italic' },
  time: { color: colors.textMuted, fontSize: 10 },
  reactions: { flexDirection: 'row', gap: 4, marginLeft: spacing.sm, marginBottom: 4 },
  reactionsMine: { justifyContent: 'flex-end', marginRight: spacing.sm },
  reactionChip: { backgroundColor: colors.bgSubtle, borderRadius: radius.full, paddingHorizontal: 8, paddingVertical: 2, borderWidth: 1, borderColor: colors.border },
  reactBar: { position: 'absolute', alignSelf: 'center', flexDirection: 'row', backgroundColor: colors.bgElevated, borderRadius: radius.xl, borderWidth: 1, borderColor: colors.border, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, gap: spacing.sm, elevation: 8 },
  reactBtn: { padding: 4 },
  pollRow: { height: 28, borderRadius: 6, backgroundColor: colors.bgSubtle, justifyContent: 'center', paddingHorizontal: spacing.sm, marginTop: 4, overflow: 'hidden' },
  pollFill: { position: 'absolute', left: 0, top: 0, bottom: 0, backgroundColor: 'rgba(139,44,245,0.35)' },
  pollText: { color: colors.textSecondary, fontSize: 12, fontWeight: '600' },
  pollVoted: { color: colors.brandLight, fontSize: 10, marginTop: 4, fontWeight: '700' },
  composer: { flexDirection: 'row', alignItems: 'flex-end', paddingHorizontal: spacing.md, paddingTop: spacing.sm, borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.bgElevated },
  attachBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  attachIcon: { fontSize: 20 },
  input: { flex: 1, backgroundColor: colors.bgSubtle, borderRadius: radius.xl, color: colors.textPrimary, fontSize: 15, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, maxHeight: 120, borderWidth: 1, borderColor: colors.border },
  cancelEdit: { padding: spacing.sm },
  sendBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.brand, alignItems: 'center', justifyContent: 'center', marginLeft: spacing.sm },
  sendText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  modalWrap: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: colors.bgElevated, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, padding: spacing.lg },
  sheetTitle: { color: colors.textPrimary, fontSize: 18, fontWeight: '800' },
  sheetSub: { color: colors.textMuted, fontSize: 13, marginTop: 4 },
  sheetRow: { paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
  sheetRowText: { color: colors.textPrimary, fontSize: 15 },
  sheetClose: { marginTop: spacing.md, alignItems: 'center', padding: spacing.md, borderRadius: radius.lg, backgroundColor: colors.brand },
  sheetCloseText: { color: '#fff', fontWeight: '800' },
});
