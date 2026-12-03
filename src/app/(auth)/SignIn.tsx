import { useHostedAuth } from '@clerk/expo/hosted-auth';
import { useState } from 'react';
import { Platform, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';

export default function SignInScreen() {
  const { startHostedAuth } = useHostedAuth();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  async function signIn() {
    setBusy(true);
    setMessage('');
    try {
      await startHostedAuth();
    } catch (e) {
      setMessage(e instanceof Error ? e.message : 'Could not sign in. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <View className="flex-1 justify-center gap-4 bg-background p-6">
      <Text variant="h1">Dayline</Text>
      {Platform.OS === 'web' ? (
        <Text className="text-center">Please use the mobile app to sign in.</Text>
      ) : (
        <Button disabled={busy} onPress={signIn}>
          <Text>Continue</Text>
        </Button>
      )}
      {message ? <Text className="text-destructive">{message}</Text> : null}
    </View>
  );
}
