import { FlatList, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useUrineLogs } from '@/hooks/use-urine-logs';

const HomeScreen = () => {
  const { data, error, isPending, isRefetching, refetch } = useUrineLogs();

  if (error && !data) {
    return (
      <View className="flex-1 items-center justify-center gap-4 bg-background p-6">
        <Text>{error.message}</Text>
        <Button onPress={() => refetch()}>
          <Text>Try again</Text>
        </Button>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      {error ? (
        <Text className="p-4 text-destructive">Could not refresh logs.</Text>
      ) : null}
      <FlatList
        data={data ?? []}
        numColumns={2}
        keyExtractor={(_, index) => String(index)}
        contentContainerStyle={{ padding: 8 }}
        refreshing={isRefetching}
        onRefresh={() => refetch()}
        ListEmptyComponent={
          <Text className="p-6 text-center">
            {isPending ? 'Loading...' : 'No logs yet'}
          </Text>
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
};

export default HomeScreen;
