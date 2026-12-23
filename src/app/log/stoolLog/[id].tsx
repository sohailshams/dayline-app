import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import StoolLogForm, { StoolLogFormValues } from '@/components/StoolLogForm';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useStoolLog } from '@/hooks/use-stool-log';
import { useUpdateStoolLog } from '@/hooks/use-update-stool-log';

const StoolLogDetailScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: stoolLog, error, isPending, refetch } = useStoolLog(id);
  const updateLog = useUpdateStoolLog();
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

  if (error || !stoolLog) {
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
          title: isEditing ? 'Edit stool log' : 'Stool log',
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

      <StoolLogForm
        // A new key resets the form, so Cancel brings back the saved values
        key={isEditing ? 'edit' : 'view'}
        readOnly={!isEditing}
        submitLabel="Save changes"
        isSaving={updateLog.isPending}
        hasSaveError={updateLog.isError}
        defaultValues={{
          occurredAt: stoolLog.occurredAt,
          // The API only sends these values, so tell TypeScript to trust it
          bristolStoolChartType: stoolLog.bristolStoolChartType,
          difficulty: stoolLog.difficulty as StoolLogFormValues['difficulty'],
          painLevel: stoolLog.painLevel as StoolLogFormValues['painLevel'],
          bloodVisible: stoolLog.bloodVisible,
          notes: stoolLog.notes,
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

export default StoolLogDetailScreen;
