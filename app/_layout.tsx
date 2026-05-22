import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFrameworkReady } from '@/hooks/useFrameworkReady';
import { useAuthStore } from '@/store/authStore';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  useFrameworkReady();
  const { isAuthenticated, isLoading } = useAuthStore();
  const [initialRoute, setInitialRoute] = useState<'(auth)' | '(tabs)' | null>(null);

  useEffect(() => {
    if (!isLoading) {
      setInitialRoute(isAuthenticated ? '(tabs)' : '(auth)');
    }
  }, [isLoading, isAuthenticated]);

  if (isLoading || !initialRoute) {
    return (
      <SafeAreaProvider>
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
          <LoadingSpinner />
          <StatusBar style="auto" />
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }}>
        {initialRoute === '(auth)' && <Stack.Screen name="(auth)" />}
        {initialRoute === '(tabs)' && <Stack.Screen name="(tabs)" />}
        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}
