import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { getUrineLogs, type UrineLog } from '@/lib/urine-api';

export default function HomeScreen() {
  const [logs, setLogs] = useState<UrineLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setLogs(await getUrineLogs());
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load logs.');
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  if (error) {
    return (
      <View className="flex-1 items-center justify-center gap-4 bg-background p-6">
        <Text>{error}</Text>
        <Button onPress={load}>
          <Text>Try again</Text>
        </Button>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      <FlatList
        data={logs}
        numColumns={2}
        keyExtractor={(_, index) => String(index)}
        contentContainerStyle={{ padding: 8 }}
        refreshing={loading}
        onRefresh={load}
        ListEmptyComponent={
          <Text className="p-6 text-center">{loading ? 'Loading...' : 'No logs yet'}</Text>
        }
        renderItem={({ item }) => (
          <View className="w-1/2 p-2">
            <View className="gap-1 rounded-lg border border-border bg-card p-4">
              <Text className="font-semibold">Urine</Text>
              <Text>{new Date(item.occurredAt).toLocaleString()}</Text>
              {typeof item.bloodVisible === 'boolean' ? (
                <Text>Blood seen: {item.bloodVisible ? 'Yes' : 'No'}</Text>
              ) : null}
              {item.notes ? <Text numberOfLines={2}>{item.notes}</Text> : null}
            </View>
          </View>
        )}
      />
    </View>
  );
}
