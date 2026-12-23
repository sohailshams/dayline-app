import '../../global.css';

import { ClerkProvider, useAuth } from '@clerk/expo';
import { tokenCache } from '@clerk/expo/token-cache';
import { PortalHost } from '@rn-primitives/portal';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack, ThemeProvider } from 'expo-router';

import { NAV_THEME } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;
if (!publishableKey) {
  throw new Error('Add your Clerk Publishable Key to the .env.local file');
}

const queryClient = new QueryClient();

const Screens = () => {
  const { isLoaded, isSignedIn } = useAuth();
  if (!isLoaded) return null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!isSignedIn}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="log/urine/new"
          options={{ headerShown: true, title: 'Urine log' }}
        />
        <Stack.Screen
          name="log/urine/[id]"
          options={{ headerShown: true, title: 'Urine log' }}
        />
        <Stack.Screen
          name="log/stoolLog/CreateStoolLog"
          options={{ headerShown: true, title: 'Stool log' }}
        />
        <Stack.Screen
          name="log/stoolLog/[id]"
          options={{ headerShown: true, title: 'Stool log' }}
        />
      </Stack.Protected>
      <Stack.Protected guard={!isSignedIn}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
    </Stack>
  );
};

const RootLayout = () => {
  const colorScheme = useColorScheme();

  return (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider
          value={NAV_THEME[colorScheme === 'dark' ? 'dark' : 'light']}
        >
          <Screens />
          <PortalHost />
        </ThemeProvider>
      </QueryClientProvider>
    </ClerkProvider>
  );
};

export default RootLayout;
