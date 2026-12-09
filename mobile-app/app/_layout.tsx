import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import { AppProvider, useApp } from '../store/AppContext';
import { ChatProvider } from '../store/chatStore';
import { dark, light } from '../theme/tokens';

function Providers({ children }: { children: React.ReactNode }) {
  const { stream } = useApp();
  return <ChatProvider stream={stream}>{children}</ChatProvider>;
}

function ThemedStack() {
  const { theme } = useApp();
  const c = theme === 'dark' ? dark : light;
  return (
    <>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: c.bgElevated },
          headerTintColor: c.textPrimary,
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: c.bg },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false, presentation: 'modal' }} />
        <Stack.Screen name="chat/[id]" options={{ title: 'Chat' }} />
        <Stack.Screen name="assistant" options={{ title: 'Prabodha AI' }} />
        <Stack.Screen name="module/[name]" options={{ title: 'Module' }} />
        {__DEV__ && <Stack.Screen name="preview" options={{ title: 'Device Preview', headerShown: false }} />}
      </Stack>
    </>
  );
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Manrope_700Bold: require('@expo-google-fonts/manrope/700Bold/Manrope_700Bold.ttf'),
    Inter_400Regular: require('@expo-google-fonts/inter/400Regular/Inter_400Regular.ttf'),
    Inter_500Medium: require('@expo-google-fonts/inter/500Medium/Inter_500Medium.ttf'),
    Inter_600SemiBold: require('@expo-google-fonts/inter/600SemiBold/Inter_600SemiBold.ttf'),
    Inter_700Bold: require('@expo-google-fonts/inter/700Bold/Inter_700Bold.ttf'),
    JetBrainsMono_400Regular: require('@expo-google-fonts/jetbrains-mono/400Regular/JetBrainsMono_400Regular.ttf'),
  });

  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <AppProvider>
        <Providers>
          <ThemedStack />
        </Providers>
      </AppProvider>
    </SafeAreaProvider>
  );
}
