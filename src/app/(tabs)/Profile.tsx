import { useAuth } from '@clerk/expo';
import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';

const ProfileScreen = () => {
  const { signOut } = useAuth();
  const [error, setError] = useState('');

  const logOut = async () => {
    setError('');
    try {
      await signOut();
    } catch {
      setError('Could not log out. Please try again.');
    }
  };

  return (
    <View className="flex-1 justify-center gap-4 bg-background p-6">
      <Button variant="destructive" onPress={logOut}>
        <Text>Log out</Text>
      </Button>
      {error ? <Text className="text-destructive">{error}</Text> : null}
    </View>
  );
};

export default ProfileScreen;
