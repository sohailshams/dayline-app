import * as Table from '@rn-primitives/table';

import { Text } from '@/components/ui/text';
import { UrineLog } from '@/Types/Types';
import { router } from 'expo-router';

// Shows the date and time without seconds, such as "4 Dec 2026, 09:30"
const formatDateTime = (value: string) =>
  new Date(value).toLocaleString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

const UrineCard = (urineLog: UrineLog) => {
  return (
    <Table.Row
      className="flex-row border-b border-border p-2"
      onPress={() => router.push(`/log/urine/${urineLog.id}`)}
    >
      <Table.Cell className="flex-[2]">
        <Text className="text-sm">{formatDateTime(urineLog.occurredAt)}</Text>
      </Table.Cell>
      <Table.Cell className="flex-1">
        <Text className="text-sm">{urineLog.color}</Text>
      </Table.Cell>
      <Table.Cell className="flex-1">
        <Text className="text-sm">{urineLog.difficulty}</Text>
      </Table.Cell>
    </Table.Row>
  );
};

export default UrineCard;
