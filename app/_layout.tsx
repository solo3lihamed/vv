import { Stack } from "expo-router";
import { AppProvider } from '../context/AppContext';
import { useEffect } from 'react';
import { scheduleDailyNotification } from '../utils/notifications';

export default function RootLayout() {
  useEffect(() => {
    // Schedule daily notification when app starts
    scheduleDailyNotification();
  }, []);

  return (
    <AppProvider>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="favorites" options={{ title: 'Favorites' }} />
        <Stack.Screen name="settings" options={{ title: 'Settings' }} />
      </Stack>
    </AppProvider>
  );
}
