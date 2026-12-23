import { useAuth } from '@clerk/expo';
import { useQuery } from '@tanstack/react-query';

import { getStoolLog } from '@/lib/api';

export const useStoolLog = (id: string) => {
  const { userId } = useAuth();

  return useQuery({
    queryKey: ['stool-log', id],
    queryFn: () => getStoolLog(id),
    enabled: !!userId && !!id,
  });
};
