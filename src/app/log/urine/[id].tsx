import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import UrineLogForm, { UrineLogFormValues } from '@/components/UrineLogForm';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useUpdateUrineLog } from '@/hooks/use-update-urine-log';
import { useUrineLog } from '@/hooks/use-urine-log';

const UrineLogDetailScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: urineLog, error, isPending, refetch } = useUrineLog(id);
  const updateLog = useUpdateUrineLog();
  const [isEditing, setIsEditing] = useState(false);

  const startEditing = () => {
    updateLog.reset(); // Clears an old save error
    setIsEditing(true);
  };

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
    <>
      <Stack.Screen
        options={{
          title: isEditing ? 'Edit urine log' : 'Urine log',
          headerRight: () => (
            <Button
              variant="ghost"
              disabled={updateLog.isPending}
              onPress={isEditing ? () => setIsEditing(false) : startEditing}
            >
              <Text>{isEditing ? 'Cancel' : 'Edit'}</Text>
            </Button>
          ),
        }}
      />

      <UrineLogForm
        // A new key resets the form, so Cancel brings back the saved values
        key={isEditing ? 'edit' : 'view'}
        readOnly={!isEditing}
        submitLabel="Save changes"
        isSaving={updateLog.isPending}
        hasSaveError={updateLog.isError}
        defaultValues={{
          occurredAt: urineLog.occurredAt,
          // The API only sends these values, so tell TypeScript to trust it
          color: urineLog.color as UrineLogFormValues['color'],
          difficulty: urineLog.difficulty as UrineLogFormValues['difficulty'],
          painLevel: urineLog.painLevel as UrineLogFormValues['painLevel'],
          bloodVisible: urineLog.bloodVisible,
          notes: urineLog.notes,
        }}
        onSubmit={(data) =>
          updateLog.mutate(
            { id, log: data },
            { onSuccess: () => setIsEditing(false) },
          )
        }
      />
    </>
  );
};

export default UrineLogDetailScreen;
