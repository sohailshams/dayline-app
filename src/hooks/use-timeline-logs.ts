import { useAuth } from '@clerk/expo';
import { useQuery } from '@tanstack/react-query';

import { getTimelineLogs } from '@/lib/api';

export const useTimelineLogs = () => {
  const { userId } = useAuth();

  return useQuery({
    queryKey: ['timeline-logs', userId],
    queryFn: getTimelineLogs,
    enabled: !!userId,
  });
};
