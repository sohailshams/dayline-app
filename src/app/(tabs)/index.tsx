import * as Table from '@rn-primitives/table';
import SegmentedControl from '@expo/ui/community/segmented-control';
import { useMemo, useState } from 'react';
import { FlatList, View } from 'react-native';

import TimelineChart from '@/components/TimelineChart';
import TimelineFiltersBar from '@/components/TimelineFiltersBar';
import TimelineRow from '@/components/TimelineRow';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useTimelineLogs } from '@/hooks/use-timeline-logs';
import {
  applyTimelineFilters,
  defaultTimelineFilters,
  isFilterSelected,
} from '@/lib/timeline-filters';

const VIEWS: ('Table' | 'Chart')[] = ['Table', 'Chart'];

const HomeScreen = () => {
  const [filters, setFilters] = useState(defaultTimelineFilters);
  const [view, setView] = useState<(typeof VIEWS)[number]>('Table');
  const { data, error, isPending, isRefetching, refetch } = useTimelineLogs(
    filters.from,
    filters.to,
  );
  const logs = useMemo(
    () => applyTimelineFilters(data ?? [], filters),
    [data, filters],
  );
  const rangeHasLogs = (data?.length ?? 0) > 0;
  // Only read in the empty message, so the filters hid every log
  const noFilterMatches = rangeHasLogs && isFilterSelected(filters);

  // Shown by both views when no logs are left after filtering
  const emptyMessage = (
    <View className="items-center gap-4 p-6">
      <Text className="text-center">
        {noFilterMatches
          ? 'No logs match these filters'
          : 'No logs in this date range'}
      </Text>
      {noFilterMatches ? (
        <Button
          variant="outline"
          onPress={() =>
            setFilters({
              ...defaultTimelineFilters,
              from: filters.from,
              to: filters.to,
            })
          }
        >
          <Text>Clear filters</Text>
        </Button>
      ) : null}
    </View>
  );

  // Only the first load: later date changes keep the old rows while loading
  if (isPending) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <Text>Loading...</Text>
      </View>
    );
  }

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
      <TimelineFiltersBar filters={filters} onChange={setFilters} />
      {error ? (
        <Text className="px-4 pt-4 text-destructive">
          Could not refresh logs.
        </Text>
      ) : null}
      <View className="px-4 pt-4">
        <SegmentedControl
          values={VIEWS}
          selectedIndex={VIEWS.indexOf(view)}
          onValueChange={(value) => setView(value as (typeof VIEWS)[number])}
        />
      </View>
      {view === 'Chart' ? (
        <View className="m-4 flex-1">
          {logs.length > 0 ? (
            <TimelineChart logs={logs} from={filters.from} to={filters.to} />
          ) : (
            emptyMessage
          )}
        </View>
      ) : (
        <Table.Root className="m-4 flex-1 overflow-hidden rounded-lg border border-border">
          <FlatList
            data={logs}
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
            ListEmptyComponent={emptyMessage}
            renderItem={({ item }) => <TimelineRow {...item} />}
          />
        </Table.Root>
      )}
    </View>
  );
};

export default HomeScreen;
