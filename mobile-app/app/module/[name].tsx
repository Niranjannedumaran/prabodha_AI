import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useContentWidth } from '../../hooks/useLayout';
import { colors, spacing, radius } from '../../theme/tokens';

type Row = { label: string; value?: string; bar?: number };
type Section = { title: string; rows?: Row[]; items?: string[]; note?: string };

const MODULES: Record<string, { title: string; sub: string; sections: Section[] }> = {
  career: {
    title: 'Career Discovery', sub: 'Paths matched to your stream & skills',
    sections: [
      { title: 'Recommended paths', items: ['Governance & Compliance Leadership', 'Capital Markets Specialist', 'Startup Finance & Ops'] },
      { title: 'Role fit', rows: [
        { label: 'Company Secretary (Senior)', value: '92%', bar: 92 },
        { label: 'Compliance Officer', value: '84%', bar: 84 },
        { label: 'Corporate Advisor', value: '76%', bar: 76 },
      ]},
      { title: 'Next actions', items: ['Complete Secretarial Standards module', 'Build 2 portfolio projects', 'Update resume headline'] },
    ],
  },
  skills: {
    title: 'Skill Intelligence', sub: 'Assessments, gaps and progress',
    sections: [
      { title: 'Assessments', items: ['Baseline skill audit', 'Subject mastery quiz', 'Case-study evaluation'] },
      { title: 'Skill levels', rows: [
        { label: 'Corporate Laws', value: '72%', bar: 72 },
        { label: 'Secretarial Standards', value: '55%', bar: 55 },
        { label: 'Tax Laws', value: '61%', bar: 61 },
        { label: 'Capital Markets', value: '48%', bar: 48 },
      ]},
      { title: 'Weak areas', note: 'Secretarial Standards and Capital Markets need the most reps — the roadmap schedules these first.' },
    ],
  },
  roadmap: {
    title: 'Growth Roadmap', sub: 'Your personalized phase plan',
    sections: [
      { title: 'Phase 1 · Foundation', items: ['Stream orientation', 'Study system', 'Goal setting'] },
      { title: 'Phase 2 · Core mastery', items: ['Laws & governance', 'Practice drills', 'Case studies'] },
      { title: 'Phase 3 · Assessment prep', items: ['Mock tests', 'Weak-area revision', 'Exam strategy'] },
      { title: 'Progress', rows: [{ label: 'Overall', value: '68%', bar: 68 }] },
    ],
  },
  resume: {
    title: 'Resume Intelligence', sub: 'Analyze, score and improve',
    sections: [
      { title: 'Your resume', note: 'Upload or paste your resume to get an ATS score, keyword gaps and section feedback.' },
      { title: 'Checklist', items: ['Quantify achievements', 'Mirror job keywords', 'One-page format', 'Strong action verbs'] },
    ],
  },
  interview: {
    title: 'Interview Prep', sub: 'Mock interviews and drills',
    sections: [
      { title: 'Practice modes', items: ['Behavioral Q&A', 'Technical case rounds', 'HR screening', 'Group discussion'] },
      { title: 'Upcoming', rows: [{ label: 'Mock interview #3', value: 'Tomorrow 6 PM' }] },
    ],
  },
  jobs: {
    title: 'Job Opportunities', sub: 'Roles matched to your profile',
    sections: [
      { title: 'Matches', rows: [
        { label: 'Compliance Analyst — Finserve', value: '94%' },
        { label: 'Junior Company Secretary — Meridian', value: '88%' },
        { label: 'Governance Associate — Northpeak', value: '81%' },
      ]},
      { title: 'Saved', items: ['2 listings saved'] },
    ],
  },
  portfolio: {
    title: 'Projects & Portfolio', sub: 'Evidence of your work',
    sections: [
      { title: 'Projects', items: ['Compliance audit case study', 'Capital markets research paper', 'Governance dashboard build'] },
      { title: 'Integrations', items: ['GitHub sync', 'Evidence uploads', 'Shareable portfolio link'] },
    ],
  },
  agent: {
    title: 'Personal AI Agent', sub: 'Tasks running for you',
    sections: [
      { title: 'Active tasks', rows: [
        { label: 'Daily study reminder', value: 'On' },
        { label: 'Weekly progress digest', value: 'On' },
        { label: 'Job alert matching', value: 'On' },
      ]},
      { title: 'Suggestions', items: ['Schedule revision for weak skills', 'Draft follow-up emails', 'Summarize missed lessons'] },
    ],
  },
  analytics: {
    title: 'Growth Analytics', sub: 'Your learning signals',
    sections: [
      { title: 'This week', rows: [
        { label: 'Study time', value: '6h 25m', bar: 78 },
        { label: 'XP earned', value: '+340', bar: 62 },
        { label: 'Consistency', value: '5/7 days', bar: 71 },
      ]},
      { title: 'Insights', items: ['Evening sessions retain 18% more', 'Flashcard review lifts quiz scores', 'Streaks correlate with readiness gains'] },
    ],
  },
  notifications: {
    title: 'Notifications', sub: 'Reminders and updates',
    sections: [
      { title: 'Recent', rows: [
        { label: 'Study block starts in 30 min', value: '2m ago' },
        { label: 'Priya replied in Community', value: '10m ago' },
        { label: 'Weekly digest ready', value: '1h ago' },
      ]},
      { title: 'Channels', items: ['Study reminders', 'Community mentions', 'Weekly digest', 'Job alerts'] },
    ],
  },
  settings: {
    title: 'Settings', sub: 'Account, privacy, preferences',
    sections: [
      { title: 'Preferences', note: 'Toggles for reminders, appearance, AI behavior and data controls are wired here.' },
      { title: 'Account', rows: [{ label: 'Sign out', value: 'From Profile tab' }] },
    ],
  },
};

export default function ModuleScreen() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const mod = MODULES[name ?? ''] ?? MODULES.career;
  const insets = useSafeAreaInsets();
  const contentWidth = useContentWidth();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={[styles.content, { paddingTop: insets.top + spacing.lg, width: '100%', maxWidth: contentWidth, alignSelf: 'center' }]}>
      <Stack.Screen options={{ title: mod.title }} />
      <Text style={styles.title}>{mod.title}</Text>
      <Text style={styles.sub}>{mod.sub}</Text>

      {mod.sections.map((s) => (
        <View key={s.title} style={styles.card}>
          <Text style={styles.sectionTitle}>{s.title}</Text>
          {s.note && <Text style={styles.note}>{s.note}</Text>}
          {s.items?.map((it) => (
            <View key={it} style={styles.itemRow}>
              <View style={styles.dot} />
              <Text style={styles.itemText}>{it}</Text>
            </View>
          ))}
          {s.rows?.map((r) => (
            <View key={r.label} style={styles.rowItem}>
              <View style={styles.rowTop}>
                <Text style={styles.rowLabel}>{r.label}</Text>
                {r.value && <Text style={styles.rowValue}>{r.value}</Text>}
              </View>
              {r.bar != null && (
                <View style={styles.track}>
                  <View style={[styles.fill, { width: `${r.bar}%` }]} />
                </View>
              )}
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
  card: { backgroundColor: colors.bgElevated, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.lg, marginBottom: spacing.md },
  sectionTitle: { color: colors.brandLight, fontSize: 12, fontWeight: '800', letterSpacing: 1, textTransform: 'uppercase', marginBottom: spacing.sm },
  note: { color: colors.textSecondary, fontSize: 13, lineHeight: 19, marginBottom: spacing.sm },
  itemRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.brand, marginRight: spacing.sm },
  itemText: { color: colors.textSecondary, fontSize: 14 },
  rowItem: { paddingVertical: 8 },
  rowTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  rowLabel: { color: colors.textPrimary, fontSize: 14, fontWeight: '600' },
  rowValue: { color: colors.brandLight, fontSize: 13, fontWeight: '700' },
  track: { height: 6, borderRadius: 3, backgroundColor: colors.bgSubtle, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: colors.brand, borderRadius: 3 },
});
