import { useAuth } from '@clerk/expo';
import { useQuery } from '@tanstack/react-query';

import { getUrineLog } from '@/lib/api';

export const useUrineLog = (id: string) => {
  const { userId } = useAuth();

  return useQuery({
    queryKey: ['urine-log', id],
    queryFn: () => getUrineLog(id),
    enabled: !!userId && !!id,
  });
};
