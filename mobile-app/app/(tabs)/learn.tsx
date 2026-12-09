import React from 'react';
import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp, type Stream } from '../../store/AppContext';
import { colors, spacing, radius, streamLabels } from '../../theme/tokens';

const STREAMS: Stream[] = ['cs', 'ca', 'engineering', 'medical'];

const MODULES = [
  { title: 'Foundations', items: ['Stream orientation', 'Study system setup', 'Goal setting'] },
  { title: 'Core subjects', items: ['Laws & governance', 'Practice drills', 'Case studies'] },
  { title: 'Assessment prep', items: ['Mock tests', 'Weak-area revision', 'Exam strategy'] },
];

export default function LearnScreen() {
  const { stream, setStream } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={[styles.content, { paddingTop: insets.top + spacing.lg, width: '100%', maxWidth: 720, alignSelf: 'center' }]}>
      <Text style={styles.title}>Learn</Text>
      <Text style={styles.sub}>Academic stream</Text>

      <View style={styles.streamRow}>
        {STREAMS.map((s) => (
          <Pressable key={s} style={[styles.streamChip, stream === s && styles.streamChipActive]} onPress={() => setStream(s)}>
            <Text style={[styles.streamText, stream === s && styles.streamTextActive]}>{streamLabels[s]}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable style={styles.assistantCard} onPress={() => router.push('/assistant' as never)}>
        <Text style={styles.assistantTitle}>Ask Prabodha AI</Text>
        <Text style={styles.assistantSub}>Chat tutor · tap to start a conversation</Text>
      </Pressable>

      {MODULES.map((m) => (
        <View key={m.title} style={styles.moduleCard}>
          <Text style={styles.moduleTitle}>{m.title}</Text>
          {m.items.map((it) => (
            <View key={it} style={styles.itemRow}>
              <View style={styles.itemDot} />
              <Text style={styles.itemText}>{it}</Text>
            </View>
          ))}
        </View>
      ))}
      <View style={{ height: spacing.xxl }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: spacing.lg },
  title: { color: colors.textPrimary, fontSize: 26, fontWeight: '800' },
  sub: { color: colors.textMuted, fontSize: 14, marginTop: 2, marginBottom: spacing.lg },
  streamRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.lg },
  streamChip: { backgroundColor: colors.bgElevated, borderRadius: radius.full, borderWidth: 1, borderColor: colors.border, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm },
  streamChipActive: { borderColor: colors.brand, backgroundColor: 'rgba(139,44,245,0.15)' },
  streamText: { color: colors.textSecondary, fontSize: 12, fontWeight: '600' },
  streamTextActive: { color: colors.brandLight },
  assistantCard: { backgroundColor: colors.bgElevated, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.brand, padding: spacing.lg, marginBottom: spacing.lg },
  assistantTitle: { color: colors.textPrimary, fontSize: 16, fontWeight: '800' },
  assistantSub: { color: colors.textMuted, fontSize: 12, marginTop: 4 },
  moduleCard: { backgroundColor: colors.bgElevated, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.lg, marginBottom: spacing.md },
  moduleTitle: { color: colors.brandLight, fontSize: 12, fontWeight: '800', letterSpacing: 1, textTransform: 'uppercase', marginBottom: spacing.sm },
  itemRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6 },
  itemDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.brand, marginRight: spacing.sm },
  itemText: { color: colors.textSecondary, fontSize: 14 },
});
