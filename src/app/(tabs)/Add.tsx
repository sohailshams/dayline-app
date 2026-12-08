import { router } from 'expo-router';
import { View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';

const AddScreen = () => {
  return (
    <View className="flex-1 justify-center gap-4 bg-background p-6">
      <Button onPress={() => router.push('/log/urine/new')}>
        <Text>Add urine log</Text>
      </Button>
      <Button onPress={() => router.push('/log/stoolLog/CreateStoolLog')}>
        <Text>Add stool log</Text>
      </Button>
    </View>
  );
};

export default AddScreen;
