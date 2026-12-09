import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { unstable_createElement } from 'react-native-web';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../theme/tokens';

// Dev-only device preview shell (Expo Web). Renders the REAL app inside a
// device-sized iframe viewport. Not part of production navigation.

interface Device { label: string; w: number; h: number; notch?: boolean }
const DEVICES: Device[] = [
  { label: 'iPhone SE', w: 375, h: 667 },
  { label: 'iPhone 15', w: 393, h: 852, notch: true },
  { label: 'Pixel 8', w: 412, h: 915 },
  { label: 'Small phone', w: 320, h: 568 },
  { label: 'Large phone', w: 430, h: 932 },
  { label: 'iPad portrait', w: 768, h: 1024 },
  { label: 'iPad landscape', w: 1024, h: 768 },
  { label: 'Android tablet', w: 800, h: 1280 },
];

export default function PreviewScreen() {
  const [device, setDevice] = useState<Device>(DEVICES[1]);
  const [landscape, setLandscape] = useState(false);
  const insets = useSafeAreaInsets();

  const w = landscape && device.w < device.h ? device.h : device.w;
  const h = landscape && device.w < device.h ? device.w : device.h;
  const scale = Math.min(1, 900 / w, 700 / h);

  const frame = (
    <View style={[styles.device, { width: w * scale, height: h * scale, borderRadius: device.w < 600 ? 36 * scale : 24 * scale }]}>
      {Platform.OS === 'web' ? (
        unstable_createElement('iframe', {
          src: '/',
          style: { width: w, height: h, border: 'none', transform: `scale(${scale})`, transformOrigin: 'top left', backgroundColor: colors.bg },
          title: 'Prabodha device preview',
        }) as unknown as React.ReactElement
      ) : (
        <Text style={{ color: colors.textMuted, padding: 20 }}>Device preview is web-only.</Text>
      )}
      {device.notch && !landscape && <View style={[styles.notch, { width: w * 0.35 * scale, top: 8 * scale }]} />}
    </View>
  );

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 12 }]}>
      <Text style={styles.title}>Prabodha — Device Preview (dev)</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {DEVICES.map((d) => (
          <Pressable key={d.label} style={[styles.chip, device.label === d.label && styles.chipActive]} onPress={() => { setDevice(d); setLandscape(false); }}>
            <Text style={[styles.chipText, device.label === d.label && styles.chipTextActive]}>{d.label}</Text>
          </Pressable>
        ))}
      </ScrollView>
      <View style={styles.controls}>
        <Pressable style={[styles.btn, landscape && styles.btnActive]} onPress={() => setLandscape((l) => !l)}>
          <Text style={styles.btnText}>{landscape ? 'Landscape' : 'Portrait'} ⟳</Text>
        </Pressable>
        <Text style={styles.dim}>{w} × {h} logical px</Text>
      </View>
      <ScrollView contentContainerStyle={styles.stage} keyboardShouldPersistTaps="handled">
        {frame}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#05030c' },
  title: { color: colors.textPrimary, fontSize: 18, fontWeight: '800', textAlign: 'center', marginBottom: 10 },
  chips: { gap: 8, paddingHorizontal: 16, paddingBottom: 10 },
  chip: { backgroundColor: colors.bgElevated, borderRadius: 999, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 14, paddingVertical: 8 },
  chipActive: { borderColor: colors.brand, backgroundColor: 'rgba(139,44,245,0.2)' },
  chipText: { color: colors.textSecondary, fontSize: 12, fontWeight: '700' },
  chipTextActive: { color: colors.brandLight },
  controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 8 },
  btn: { backgroundColor: colors.bgElevated, borderRadius: 999, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 16, paddingVertical: 8 },
  btnActive: { borderColor: colors.brand },
  btnText: { color: colors.textPrimary, fontSize: 12, fontWeight: '700' },
  dim: { color: colors.textMuted, fontSize: 11 },
  stage: { flexGrow: 1, alignItems: 'center', justifyContent: 'flex-start', paddingVertical: 16 },
  device: { backgroundColor: '#000', borderWidth: 3, borderColor: '#2a2140', overflow: 'hidden', position: 'relative' },
  notch: { position: 'absolute', alignSelf: 'center', height: 22 * 0.4, borderRadius: 12, backgroundColor: '#000' },
});
