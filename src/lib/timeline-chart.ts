import {
  eachDayOfInterval,
  format,
  isSameDay,
  parseISO,
  startOfToday,
  subDays,
} from 'date-fns';

import { TimelineLog } from '@/Types/Types';

export const URINE_COLOR = '#f59e0b';
export const STOOL_COLOR = '#92400e';

// Every day in the range. Same days the backend uses when a date is empty
export const chartDays = (from: Date | null, to: Date | null) => {
  const end = to ?? startOfToday();
  const start = from ?? subDays(end, 30);
  return eachDayOfInterval({ start, end });
};

// One stacked bar per day: urine at the bottom, stool on top
export const logsPerDay = (logs: TimelineLog[], days: Date[]) =>
  days.map((day) => {
    const dayLogs = logs.filter((log) =>
      isSameDay(parseISO(log.occurredAt), day),
    );
    return {
      label: format(day, 'd MMM'),
      stacks: [
        {
          value: dayLogs.filter((log) => log.type === 'urine').length,
          color: URINE_COLOR,
        },
        {
          value: dayLogs.filter((log) => log.type === 'stool').length,
          color: STOOL_COLOR,
        },
      ],
    };
  });

// Counts go up in ones (0, 1, 2, 3…) to the busiest day.
// The chart needs maxValue = noOfSections * stepValue
export const yAxisScale = (highestDayTotal: number) => {
  const noOfSections = Math.max(1, highestDayTotal);
  return { noOfSections, stepValue: 1, maxValue: noOfSections };
};
