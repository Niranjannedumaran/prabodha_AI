import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../../store/AppContext';
import { usePalette } from '../../hooks/usePalette';
import { api } from '../../services/api';
import { fonts, radius, spacing, streamLabels } from '../../theme/tokens';

interface Progress { readiness: number; streakDays: number; xp: number; level: number; levelTitle: string; focusMinutesToday: number }

const QUESTS = [
  { id: 'q-article', title: 'Read 1 New Knowledge Article', desc: 'Open any curated article in Learn Hub and mark it read.', xp: 25, done: true, route: '/(tabs)/learn', cta: 'Open Learn' },
  { id: 'q-practice', title: 'Complete 1 Practice Challenge', desc: 'Submit a drill or scenario challenge in Practice.', xp: 35, done: false, route: '/module/skills', cta: 'Run Practice' },
  { id: 'q-focus', title: 'Hit 15m Daily Focus Sprint', desc: 'Log at least 15 focused minutes today to lock your streak.', xp: 30, done: true, route: '/(tabs)/index', cta: 'Log +15m' },
];

const BADGES = [
  { title: 'Focus Cadence', hint: '15m focus on 5+ days', earned: true },
  { title: 'First Steps', hint: 'Complete onboarding', earned: true },
  { title: 'Deep Reader', hint: '10 articles read', earned: false },
  { title: 'Quiz Master', hint: '5 perfect scores', earned: false },
];

export default function OverviewScreen() {
  const { session, stream } = useApp();
  const c = usePalette();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [p, setP] = useState<Progress | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getStreamProgress(stream).then((d) => {
      setP({ ...d, levelTitle: d.level >= 7 ? 'Scholar' : 'Seeker' });
      setLoading(false);
    });
  }, [stream]);

  const questsDone = QUESTS.filter((q) => q.done).length;
  const firstName = session?.name?.split(' ')[0] ?? 'Learner';

  return (
    <ScrollView style={[styles.screen, { backgroundColor: c.bg }]} contentContainerStyle={[styles.content, { paddingTop: insets.top + spacing.lg, width: '100%', maxWidth: 720, alignSelf: 'center' }]}>
      {/* Hero — mirrors web Overview greeting card */}
      <View style={[styles.hero, { backgroundColor: c.bgElevated, borderColor: c.border }]}>
        <View style={styles.heroRow}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.heroKicker, { color: c.brandLight }]}>PRABODHA AI · {streamLabels[stream].toUpperCase()}</Text>
            <Text style={[styles.heroTitle, { color: c.textPrimary }]}>Namaste, {firstName}</Text>
            <Text style={[styles.heroSub, { color: c.textMuted }]}>Your growth. Intelligently guided.</Text>
          </View>
          <View style={[styles.levelBadge, { backgroundColor: c.actionSecondaryBg, borderColor: c.border }]}>
            <Text style={[styles.levelNum, { color: c.brandLight }]}>Lv {p?.level ?? '–'}</Text>
            <Text style={[styles.levelTitle, { color: c.textMuted }]}>{p?.levelTitle ?? ''}</Text>
          </View>
        </View>
      </View>

      {loading ? <ActivityIndicator color={c.brand} style={{ marginTop: spacing.xl }} /> : (
        <>
          {/* KPI strip — mirrors web KPI row */}
          <View style={styles.kpiRow}>
            {[
              { icon: 'flash' as const, label: 'XP', value: String(p?.xp ?? 0), tint: c.lime },
              { icon: 'flame' as const, label: 'Streak', value: `${p?.streakDays ?? 0}d`, tint: c.warning },
              { icon: 'time' as const, label: 'Focus today', value: `${p?.focusMinutesToday ?? 0}m`, tint: c.info },
              { icon: 'speedometer' as const, label: 'Readiness', value: `${p?.readiness ?? 0}%`, tint: c.brand },
            ].map((k) => (
              <View key={k.label} style={[styles.kpi, { backgroundColor: c.bgElevated, borderColor: c.border }]}>
                <Ionicons name={k.icon} size={16} color={k.tint} />
                <Text style={[styles.kpiValue, { color: c.textPrimary }]}>{k.value}</Text>
                <Text style={[styles.kpiLabel, { color: c.textMuted }]}>{k.label}</Text>
              </View>
            ))}
          </View>

          {/* Next Best Step */}
          <View style={[styles.card, { backgroundColor: c.bgElevated, borderColor: c.border }]}>
            <View style={[styles.nextBadge, { backgroundColor: c.actionSecondaryBg }]}><Text style={[styles.nextBadgeText, { color: c.actionSecondaryText }]}>NEXT BEST STEP</Text></View>
            <Text style={[styles.nextTitle, { color: c.textPrimary }]}>Complete your Secretarial Standards module</Text>
            <Text style={[styles.nextSub, { color: c.textMuted }]}>Highest-impact gap · ~25 min · boosts readiness most</Text>
            <Pressable style={[styles.nextBtn, { backgroundColor: c.actionPrimaryBg }]} onPress={() => router.push('/(tabs)/learn' as never)}>
              <Text style={[styles.nextBtnText, { color: c.actionPrimaryText }]}>Start now</Text>
            </Pressable>
          </View>

          {/* Daily Learning Quests — mirrors web gamifiedQuestsHub */}
          <View style={[styles.card, { backgroundColor: c.bgElevated, borderColor: c.border }]}>
            <View style={styles.cardHead}>
              <Text style={[styles.cardTitle, { color: c.textPrimary }]}>Daily Learning Quests</Text>
              <View style={[styles.chip, { backgroundColor: questsDone === QUESTS.length ? c.successBg : c.actionSecondaryBg }]}>
                <Text style={[styles.chipText, { color: questsDone === QUESTS.length ? c.success : c.actionSecondaryText }]}>
                  {questsDone === QUESTS.length ? 'Chest ready +75 XP' : `Quests ${questsDone}/${QUESTS.length}`}
                </Text>
              </View>
            </View>
            {QUESTS.map((q) => (
              <Pressable key={q.id} style={styles.quest} onPress={() => router.push(q.route as never)}>
                <Ionicons name={q.done ? 'checkmark-circle' : 'ellipse-outline'} size={22} color={q.done ? c.success : c.textMuted} />
                <View style={{ flex: 1 }}>
                  <Text style={[styles.questTitle, { color: c.textPrimary }]}>{q.title}</Text>
                  <Text style={[styles.questDesc, { color: c.textMuted }]} numberOfLines={2}>{q.desc}</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={[styles.questXp, { color: c.lime }]}>+{q.xp} XP</Text>
                  <Text style={[styles.questCta, { color: c.brandLight }]}>{q.cta} ›</Text>
                </View>
              </Pressable>
            ))}
          </View>

          {/* Badges — mirrors web badge grid */}
          <View style={[styles.card, { backgroundColor: c.bgElevated, borderColor: c.border }]}>
            <View style={styles.cardHead}>
              <Text style={[styles.cardTitle, { color: c.textPrimary }]}>Learning Badges</Text>
              <Text style={[styles.cardMeta, { color: c.textMuted }]}>{BADGES.filter((b) => b.earned).length}/{BADGES.length} Unlocked</Text>
            </View>
            <View style={styles.badgeGrid}>
              {BADGES.map((b) => (
                <View key={b.title} style={[styles.badge, { backgroundColor: c.bgSubtle, borderColor: c.border, opacity: b.earned ? 1 : 0.45 }]}>
                  <Ionicons name={b.earned ? 'trophy' : 'lock-closed'} size={20} color={b.earned ? c.lime : c.textMuted} />
                  <Text style={[styles.badgeTitle, { color: c.textPrimary }]}>{b.title}</Text>
                  <Text style={[styles.badgeHint, { color: c.textMuted }]}>{b.hint}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Today's Checklist */}
          <View style={[styles.card, { backgroundColor: c.bgElevated, borderColor: c.border }]}>
            <Text style={[styles.cardTitle, { color: c.textPrimary }]}>Today's Checklist</Text>
            {['Morning revision circle', '15m focus sprint', '1 flashcard deck'].map((t, i) => (
              <View key={t} style={styles.checkRow}>
                <Ionicons name={i < 2 ? 'checkbox' : 'square-outline'} size={18} color={i < 2 ? c.success : c.textMuted} />
                <Text style={[styles.checkText, { color: i < 2 ? c.textSecondary : c.textMuted }]}>{t}</Text>
              </View>
            ))}
          </View>
        </>
      )}
      <View style={{ height: spacing.xxl }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { paddingHorizontal: spacing.lg },
  hero: { borderRadius: radius.hero, borderWidth: 1, padding: spacing.lg, marginBottom: spacing.lg },
  heroRow: { flexDirection: 'row', alignItems: 'center' },
  heroKicker: { fontSize: 10, fontWeight: '800', letterSpacing: 1.5, fontFamily: fonts.mono },
  heroTitle: { fontSize: 26, fontWeight: '800', marginTop: spacing.xs, fontFamily: fonts.display },
  heroSub: { fontSize: 13, marginTop: 2 },
  levelBadge: { borderRadius: radius.card, borderWidth: 1, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, alignItems: 'center' },
  levelNum: { fontSize: 18, fontWeight: '800' },
  levelTitle: { fontSize: 10, fontWeight: '700' },
  kpiRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.lg },
  kpi: { flex: 1, borderRadius: radius.card, borderWidth: 1, padding: spacing.md, alignItems: 'center' },
  kpiValue: { fontSize: 17, fontWeight: '800', marginTop: 4 },
  kpiLabel: { fontSize: 9, fontWeight: '700', marginTop: 2, textTransform: 'uppercase', letterSpacing: 0.5 },
  card: { borderRadius: radius.card, borderWidth: 1, padding: spacing.lg, marginBottom: spacing.lg },
  cardHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
  cardTitle: { fontSize: 15, fontWeight: '800', fontFamily: fonts.display },
  cardMeta: { fontSize: 11, fontWeight: '700' },
  chip: { borderRadius: radius.full, paddingHorizontal: spacing.sm, paddingVertical: 3 },
  chipText: { fontSize: 10, fontWeight: '800' },
  nextBadge: { alignSelf: 'flex-start', borderRadius: radius.full, paddingHorizontal: spacing.sm, paddingVertical: 3, marginBottom: spacing.sm },
  nextBadgeText: { fontSize: 9, fontWeight: '800', letterSpacing: 1 },
  nextTitle: { fontSize: 17, fontWeight: '800', fontFamily: fonts.display },
  nextSub: { fontSize: 12, marginTop: 4 },
  nextBtn: { borderRadius: radius.control, paddingVertical: spacing.sm, paddingHorizontal: spacing.lg, alignSelf: 'flex-start', marginTop: spacing.md, minHeight: 40, justifyContent: 'center' },
  nextBtnText: { fontSize: 13, fontWeight: '800' },
  quest: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.sm, borderTopWidth: 1, borderTopColor: 'rgba(128,128,128,0.08)' },
  questTitle: { fontSize: 13, fontWeight: '700' },
  questDesc: { fontSize: 11, marginTop: 1 },
  questXp: { fontSize: 12, fontWeight: '800', fontFamily: fonts.mono },
  questCta: { fontSize: 11, fontWeight: '700', marginTop: 2 },
  badgeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  badge: { width: '48%', borderRadius: radius.card, borderWidth: 1, padding: spacing.md, alignItems: 'center' },
  badgeTitle: { fontSize: 12, fontWeight: '800', marginTop: spacing.xs },
  badgeHint: { fontSize: 10, marginTop: 2, textAlign: 'center' },
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: 6 },
  checkText: { fontSize: 13 },
});
