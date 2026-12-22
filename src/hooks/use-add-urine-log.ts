import { useMutation, useQueryClient } from '@tanstack/react-query';

import { addUrineLog } from '@/lib/api';

export const useAddUrineLog = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addUrineLog,
    onSuccess: () => {
      // Makes Home load the logs again
      void queryClient.invalidateQueries({ queryKey: ['timeline-logs'] });
    },
  });
};
