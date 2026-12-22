import * as Table from '@rn-primitives/table';
import { FlatList, View } from 'react-native';

import TimelineRow from '@/components/TimelineRow';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useTimelineLogs } from '@/hooks/use-timeline-logs';

const HomeScreen = () => {
  const { data, error, isPending, isRefetching, refetch } = useTimelineLogs();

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
      <Table.Root className="m-4 flex-1 overflow-hidden rounded-lg border border-border">
        <FlatList
          data={data ?? []}
          keyExtractor={(item) => item.id}
          refreshing={isRefetching}
          onRefresh={() => refetch()}
          ListHeaderComponent={
            <Table.Header>
              <Table.Row className="flex-row border-b border-border bg-muted p-2">
                <Table.Head className="flex-[2]">
                  <Text className="text-sm font-semibold">Date</Text>
                </Table.Head>
                <Table.Head className="flex-1">
                  <Text className="text-sm font-semibold">Type</Text>
                </Table.Head>
                <Table.Head className="flex-1">
                  <Text className="text-sm font-semibold">Difficulty</Text>
                </Table.Head>
              </Table.Row>
            </Table.Header>
          }
          ListEmptyComponent={
            <Text className="p-6 text-center">
              {isPending ? 'Loading...' : 'No logs yet'}
            </Text>
          }
          renderItem={({ item }) => <TimelineRow {...item} />}
        />
      </Table.Root>
    </View>
  );
};

export default HomeScreen;
