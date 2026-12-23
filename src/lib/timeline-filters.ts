import { endOfDay, startOfDay } from 'date-fns';

import { severities, TimelineLog, urineColors } from '@/Types/Types';

// The backend refuses ranges longer than 90 days
export const MAX_RANGE_DAYS = 90;

export const ALL = 'All';

export type TimelineFilters = {
  // Local midnight of the chosen days. Null lets the API pick:
  // no from = 7 days before to, no to = now
  from: Date | null;
  to: Date | null;
  type: typeof ALL | TimelineLog['type'];
  color: typeof ALL | (typeof urineColors)[number];
  difficulty: typeof ALL | (typeof severities)[number];
  painLevel: typeof ALL | (typeof severities)[number];
  bloodVisible: typeof ALL | 'Yes' | 'No' | 'Not sure';
};

// No dates, so the API sends the last 7 days
export const defaultTimelineFilters: TimelineFilters = {
  from: null,
  to: null,
  type: ALL,
  color: ALL,
  difficulty: ALL,
  painLevel: ALL,
  bloodVisible: ALL,
};

export type ApiRange = { from?: string; to?: string };

// The whole of both days, as UTC ISO strings. Leaves out a date that is not set
export const toApiRange = (from: Date | null, to: Date | null): ApiRange => ({
  ...(from ? { from: startOfDay(from).toISOString() } : {}),
  ...(to ? { to: endOfDay(to).toISOString() } : {}),
});

const bloodMatches = (
  value: boolean | null,
  filter: TimelineFilters['bloodVisible'],
) => {
  if (filter === 'Yes') return value === true;
  if (filter === 'No') return value === false;
  if (filter === 'Not sure') return value === null;
  return true;
};

// Every filter except the date range, which the API applies
export const applyTimelineFilters = (
  logs: TimelineLog[],
  filters: TimelineFilters,
) =>
  logs.filter(
    (log) =>
      (filters.type === ALL || log.type === filters.type) &&
      (filters.color === ALL || log.color === filters.color) &&
      (filters.difficulty === ALL || log.difficulty === filters.difficulty) &&
      (filters.painLevel === ALL || log.painLevel === filters.painLevel) &&
      bloodMatches(log.bloodVisible, filters.bloodVisible),
  );

// True when any filter other than the date range is set
export const isFilterSelected = (filters: TimelineFilters) =>
  [
    filters.type,
    filters.color,
    filters.difficulty,
    filters.painLevel,
    filters.bloodVisible,
  ].some((value) => value !== ALL);
