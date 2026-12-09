import React, { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp, type Stream } from '../store/AppContext';
import { usePalette } from '../hooks/usePalette';
import { fonts, radius, spacing, streamLabels } from '../theme/tokens';

const STREAMS: Stream[] = ['cs', 'ca', 'engineering', 'medical'];

export default function LoginScreen() {
  const { signIn } = useApp();
  const c = usePalette();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [stream, setStream] = useState<Stream>('cs');

  const submit = async () => {
    await signIn({ name: name.trim() || 'Learner', email: email.trim(), stream });
    router.replace('/(tabs)');
  };

  return (
    <KeyboardAvoidingView style={[styles.screen, { backgroundColor: c.bg }]} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[styles.content, { paddingTop: insets.top + spacing.xxl, paddingBottom: insets.bottom + spacing.lg }]}>
        <Image source={require('../assets/logo.png')} style={styles.logo} resizeMode="contain" />
        <Text style={[styles.brand, { color: c.textPrimary }]}>PRABODHA</Text>
        <Text style={[styles.tagline, { color: c.brandLight}]}>Your growth. Intelligently guided.</Text>
        <Image source={require('../assets/mascot.png')} style={styles.mascot} resizeMode="contain" />

        <Text style={[styles.label, { color: c.textSecondary }]}>Name</Text>
        <TextInput style={[styles.input, { backgroundColor: c.bgElevated, borderColor: c.border, color: c.textPrimary }]} value={name} onChangeText={setName} placeholder="Your name" placeholderTextColor={c.textMuted} autoCapitalize="words" />
        <Text style={[styles.label, { color: c.textSecondary }]}>Email</Text>
        <TextInput style={[styles.input, { backgroundColor: c.bgElevated, borderColor: c.border, color: c.textPrimary }]} value={email} onChangeText={setEmail} placeholder="you@example.com" placeholderTextColor={c.textMuted} keyboardType="email-address" autoCapitalize="none" />

        <Text style={[styles.label, { color: c.textSecondary }]}>Academic stream</Text>
        <View style={styles.streamRow}>
          {STREAMS.map((s) => (
            <Pressable key={s} style={[styles.chip, { backgroundColor: c.bgElevated, borderColor: c.border }, stream === s && { borderColor: c.brand, backgroundColor: c.actionSecondaryBg }]} onPress={() => setStream(s)}>
              <Text style={[styles.chipText, { color: c.textSecondary }, stream === s && { color: c.brandLight}]}>{streamLabels[s]}</Text>
            </Pressable>
          ))}
        </View>

        <Pressable style={[styles.cta, { backgroundColor: c.actionPrimaryBg }]} onPress={submit}>
          <Text style={[styles.ctaText, { color: c.actionPrimaryText }]}>Continue</Text>
        </Pressable>
        <Text style={[styles.note, { color: c.textMuted }]}>Demo sign-in — no backend required yet.</Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { flex: 1, width: '100%', maxWidth: 440, alignSelf: 'center', paddingHorizontal: spacing.xl, justifyContent: 'center' },
  logo: { width: 180, height: 56, alignSelf: 'center', marginBottom: spacing.sm },
  mascot: { width: 120, height: 120, alignSelf: 'center', marginVertical: spacing.md },
  brand: { fontSize: 30, fontWeight: '800', letterSpacing: 2, textAlign: 'center', fontFamily: fonts.display },
  tagline: { fontSize: 14, textAlign: 'center', marginTop: spacing.xs, marginBottom: spacing.sm },
  label: { fontSize: 12, fontWeight: '700', marginBottom: spacing.xs, marginTop: spacing.md },
  input: { borderRadius: radius.input, borderWidth: 1, fontSize: 16, paddingHorizontal: spacing.lg, paddingVertical: spacing.md, fontFamily: fonts.sans },
  streamRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: { borderRadius: radius.full, borderWidth: 1, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm },
  chipText: { fontSize: 12, fontWeight: '600' },
  cta: { borderRadius: radius.card, paddingVertical: spacing.lg, alignItems: 'center', marginTop: spacing.xl, minHeight: 52, justifyContent: 'center' },
  ctaText: { fontSize: 16, fontWeight: '800' },
  note: { fontSize: 11, textAlign: 'center', marginTop: spacing.md },
});
