import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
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

  useEffect(() => {
    (async () => {
      try {
        await initDatabase();
        setSession(await getSession());
      } finally {
        setReady(true);
      }
    })();
  }, []);

  if (!ready) return <View style={{ flex:  1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}><ActivityIndicator size="large" color={colors.primary} /></View>;

  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      {session
        ? <MainTabs session={session} onLogout={() => setSession(null)} />
        : <AuthStack onLogin={setSession} />}
    </NavigationContainer>
  );
}
