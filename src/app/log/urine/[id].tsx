import { useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import UrineLogForm, { UrineLogFormValues } from '@/components/UrineLogForm';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useUrineLog } from '@/hooks/use-urine-log';

const UrineLogDetailScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: urineLog, error, isPending, refetch } = useUrineLog(id);

  if (isPending) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <Text>Loading...</Text>
      </View>
    );
  }

  if (error || !urineLog) {
    return (
      <View className="flex-1 items-center justify-center gap-4 bg-background p-6">
        <Text>Could not load this log.</Text>
        <Button onPress={() => refetch()}>
          <Text>Try again</Text>
        </Button>
      </View>
    );
  }

  return (
    <UrineLogForm
      readOnly
      defaultValues={{
        occurredAt: urineLog.occurredAt,
        // The API only sends these values, so tell TypeScript to trust it
        color: urineLog.color as UrineLogFormValues['color'],
        difficulty: urineLog.difficulty as UrineLogFormValues['difficulty'],
        painLevel: urineLog.painLevel as UrineLogFormValues['painLevel'],
        bloodVisible: urineLog.bloodVisible,
        notes: urineLog.notes,
      }}
      onSubmit={() => {}}
    />
  );
};

export default UrineLogDetailScreen;
