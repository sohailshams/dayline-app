import { useAuth } from '@clerk/expo';
import { useQuery } from '@tanstack/react-query';

import { getUrineLogs } from '@/lib/api';

export const useUrineLogs = () => {
  const { userId } = useAuth();

  return useQuery({
    queryKey: ['urine-logs', userId],
    queryFn: getUrineLogs,
    enabled: !!userId,
  });
};
