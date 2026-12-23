import * as Table from '@rn-primitives/table';
import { router } from 'expo-router';

import { Text } from '@/components/ui/text';
import { TimelineLog } from '@/Types/Types';

// Shows the date and time without seconds, such as "4 Dec 2026, 09:30"
const formatDateTime = (value: string) =>
  new Date(value).toLocaleString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

const typeLabels: Record<TimelineLog['type'], string> = {
  urine: 'Urine',
  stool: 'Stool',
};

const TimelineRow = (log: TimelineLog) => {
  // Only urine logs have a detail screen so far
  const onPress =
    log.type === 'urine'
      ? () => router.push(`/log/urine/${log.id}`)
      : () => router.push(`/log/stoolLog/${log.id}`);

  return (
    <Table.Row
      className="flex-row border-b border-border p-2"
      onPress={onPress}
    >
      <Table.Cell className="flex-[2]">
        <Text className="text-sm">{formatDateTime(log.occurredAt)}</Text>
      </Table.Cell>
      <Table.Cell className="flex-1">
        <Text className="text-sm">{typeLabels[log.type]}</Text>
      </Table.Cell>
      <Table.Cell className="flex-1">
        <Text className="text-sm">{log.difficulty}</Text>
      </Table.Cell>
    </Table.Row>
  );
};

export default TimelineRow;
