import React, { useEffect, useState } from 'react';
import { Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { restoreSession } from '../store/AppContext';
import { colors } from '../theme/tokens';

export default function Index() {
  const [target, setTarget] = useState<string | null>(null);

  useEffect(() => {
    restoreSession().then(({ session }) => setTarget(session ? '/(tabs)' : '/login'));
  }, []);

  if (!target) {
    return <View style={{ flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' }}><ActivityIndicator color={colors.brand} size="large" /></View>;
  }
  return <Redirect href={target as never} />;
}
