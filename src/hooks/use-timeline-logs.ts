import { useAuth } from '@clerk/expo';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { getTimelineLogs } from '@/lib/api';
import { toApiRange } from '@/lib/timeline-filters';

export const useTimelineLogs = (from: Date | null, to: Date | null) => {
  const { userId } = useAuth();
  const range = toApiRange(from, to);

  return useQuery({
    // A new range is a new key, so changing a date loads again
    queryKey: ['timeline-logs', userId, range.from ?? null, range.to ?? null],
    queryFn: () => getTimelineLogs(range),
    enabled: !!userId,
    // Keeps the old rows on screen while the new range loads
    placeholderData: keepPreviousData,
  });
};
