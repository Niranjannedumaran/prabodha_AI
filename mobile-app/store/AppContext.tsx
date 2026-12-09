import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Stream = 'cs' | 'ca' | 'engineering' | 'medical';

interface Session {
  name: string;
  email: string;
  stream: Stream;
}

interface AppState {
  session: Session | null;
  stream: Stream;
  theme: 'light' | 'dark';
  signIn: (s: Session) => Promise<void>;
  signOut: () => Promise<void>;
  setStream: (s: Stream) => void;
  toggleTheme: () => void;
}

const Ctx = createContext<AppState | null>(null);
const SESSION_KEY = 'prabodha_session';
const STREAM_KEY = 'prabodha_stream';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [stream, setStreamState] = useState<Stream>('cs');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    AsyncStorage.getItem('prabodha_theme').then((t) => {
      if (t === 'dark' || t === 'light') setTheme(t);
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const n = t === 'light' ? 'dark' : 'light';
      AsyncStorage.setItem('prabodha_theme', n).catch(() => {});
      return n;
    });
  }, []);

  const signIn = useCallback(async (s: Session) => {
    setSession(s);
    setStreamState(s.stream);
    await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(s));
    await SecureStore.setItemAsync(STREAM_KEY, s.stream);
  }, []);

  const signOut = useCallback(async () => {
    setSession(null);
    await SecureStore.deleteItemAsync(SESSION_KEY);
  }, []);

  const setStream = useCallback((s: Stream) => {
    setStreamState(s);
    SecureStore.setItemAsync(STREAM_KEY, s).catch(() => {});
  }, []);

  return <Ctx.Provider value={{ session, stream, theme, signIn, signOut, setStream, toggleTheme }}>{children}</Ctx.Provider>;
};

export const useApp = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error('useApp outside provider');
  return v;
};

export const restoreSession = async (): Promise<{ session: Session | null; stream: Stream }> => {
  try {
    const raw = await SecureStore.getItemAsync(SESSION_KEY);
    const sRaw = await SecureStore.getItemAsync(STREAM_KEY);
    return {
      session: raw ? (JSON.parse(raw) as Session) : null,
      stream: (sRaw as Stream) ?? 'cs',
    };
  } catch {
    return { session: null, stream: 'cs' };
  }
};
