import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View, Text } from 'react-native';
import { Button } from './src/components/common/Button';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { initDatabase } from './src/database';
import { getSession } from './src/services/auth/authService';
import { Session } from './src/types';
import { AuthStack } from './src/navigation/AuthStack';
import { MainTabs } from './src/navigation/MainTabs';
import { colors } from './src/theme/colors';

export default function App() {
  const [ready, setReady] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [error, setError] = useState<string | null>(null);

  const initialize = async () => {
    setError(null); setReady(false);
    (async () => {
      try {
        await initDatabase();
        setSession(await getSession());
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Inisialisasi aplikasi gagal.');
      } finally {
        setReady(true);
      }
    })();
  };
  useEffect(() => { initialize(); }, []);

  if (!ready) return <View style={{ flex:  1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}><ActivityIndicator size="large" color={colors.primary} /></View>;
  if (error) return <View style={{ flex: 1, justifyContent: 'center', padding: 24, backgroundColor: colors.background }}><Text style={{ color: colors.text, fontSize: 20, fontWeight: '800', marginBottom: 10 }}>Aplikasi tidak siap</Text><Text style={{ color: colors.muted, marginBottom: 18 }}>{error}</Text><Button title="Coba lagi" onPress={initialize} /></View>;

  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      {session
        ? <MainTabs session={session} onLogout={() => setSession(null)} />
        : <AuthStack onLogin={setSession} />}
    </NavigationContainer>
  );
}
