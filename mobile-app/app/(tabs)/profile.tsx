import React from 'react';
import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../store/AppContext';
import { colors, spacing, radius, streamLabels } from '../../theme/tokens';

const MENU = [
  { label: 'Career Discovery', sub: 'Paths, roles & opportunities', route: '/module/career' },
  { label: 'Growth Roadmap', sub: 'Your personalized phase plan', route: '/module/roadmap' },
  { label: 'Skill Intelligence', sub: 'Assessments, gaps & progress', route: '/module/skills' },
  { label: 'Projects & Portfolio', sub: 'Build evidence of skill', route: '/module/portfolio' },
  { label: 'Resume Intelligence', sub: 'Analyze & improve', route: '/module/resume' },
  { label: 'Interview Prep', sub: 'Mock interviews & drills', route: '/module/interview' },
  { label: 'Job Opportunities', sub: 'Roles matched to your profile', route: '/module/jobs' },
  { label: 'Personal AI Agent', sub: 'Tasks running for you', route: '/module/agent' },
  { label: 'Growth Analytics', sub: 'Learning insights', route: '/module/analytics' },
  { label: 'Notifications', sub: 'Reminders & updates', route: '/module/notifications' },
  { label: 'Settings', sub: 'Account, privacy, preferences', route: '/module/settings' },
];

export default function ProfileScreen() {
  const { session, stream, signOut } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const name = session?.name ?? 'Learner';

  return (
    <ScrollView style={styles.screen} contentContainerStyle={[styles.content, { paddingTop: insets.top + spacing.lg, width: '100%', maxWidth: 720, alignSelf: 'center' }]}>
      <View style={styles.identity}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{name.slice(0, 2).toUpperCase()}</Text></View>
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.meta}>{streamLabels[stream]}{session?.email ? ` · ${session.email}` : ''}</Text>
        </View>
      </View>

      {MENU.map((m) => (
        <Pressable key={m.label} style={styles.row} onPress={() => router.push(m.route as never)}>
          <View style={{ flex: 1 }}>
            <Text style={styles.rowLabel}>{m.label}</Text>
            <Text style={styles.rowSub}>{m.sub}</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </Pressable>
      ))}

      <Pressable style={styles.signOut} onPress={() => signOut()}>
        <Text style={styles.signOutText}>Sign out</Text>
      </Pressable>
      <View style={{ height: spacing.xxl }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: spacing.lg },
  identity: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.bgElevated, borderRadius: radius.xl, borderWidth: 1, borderColor: colors.border, padding: spacing.lg, marginBottom: spacing.lg },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.brand, alignItems: 'center', justifyContent: 'center', marginRight: spacing.md },
  avatarText: { color: '#fff', fontWeight: '800', fontSize: 18 },
  name: { color: colors.textPrimary, fontSize: 18, fontWeight: '800' },
  meta: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.bgElevated, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.lg, marginBottom: spacing.sm },
  rowLabel: { color: colors.textPrimary, fontSize: 15, fontWeight: '700' },
  rowSub: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  chevron: { color: colors.brandLight, fontSize: 22 },
  signOut: { marginTop: spacing.md, alignItems: 'center', padding: spacing.md, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.error, borderStyle: 'dashed' },
  signOutText: { color: colors.error, fontWeight: '700' },
});
