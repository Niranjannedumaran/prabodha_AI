import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../store/AppContext';
import { api } from '../../services/api';
import { colors, spacing, radius } from '../../theme/tokens';

interface Gap { skill: string; level: number; target: number }

export default function GrowthScreen() {
  const { stream } = useApp();
  const insets = useSafeAreaInsets();
  const [gaps, setGaps] = useState<Gap[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.getSkillGaps(stream).then((d) => { setGaps(d); setLoading(false); });
  }, [stream]);

  return (
    <View style={[styles.screen, { paddingTop: insets.top + spacing.lg }]}>
      <Text style={styles.title}>Growth</Text>
      <Text style={styles.sub}>Skill intelligence & progress</Text>
      {loading ? (
        <ActivityIndicator color={colors.brand} style={{ marginTop: spacing.xl }} />
      ) : (
        <FlatList
          data={gaps}
          keyExtractor={(g) => g.skill}
          contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.xxl, width: '100%', maxWidth: 720, alignSelf: 'center' }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardTop}>
                <Text style={styles.skill}>{item.skill}</Text>
                <Text style={styles.pct}>{item.level}%</Text>
              </View>
              <View style={styles.track}>
                <View style={[styles.fill, { width: `${item.level}%` }]} />
                <View style={[styles.target, { left: `${item.target}%` }]} />
              </View>
              <Text style={styles.hint}>Target {item.target}% · gap {item.target - item.level} pts</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: spacing.lg },
  title: { color: colors.textPrimary, fontSize: 26, fontWeight: '800' },
  sub: { color: colors.textMuted, fontSize: 14, marginTop: 2, marginBottom: spacing.lg },
  card: { backgroundColor: colors.bgElevated, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.lg, marginBottom: spacing.md },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.sm },
  skill: { color: colors.textPrimary, fontSize: 15, fontWeight: '700' },
  pct: { color: colors.brandLight, fontSize: 14, fontWeight: '800' },
  track: { height: 8, borderRadius: 4, backgroundColor: colors.bgSubtle, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: colors.brand, borderRadius: 4 },
  target: { position: 'absolute', top: -2, width: 2, height: 12, backgroundColor: colors.lime },
  hint: { color: colors.textMuted, fontSize: 11, marginTop: spacing.sm },
});
