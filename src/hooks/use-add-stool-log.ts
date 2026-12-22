import { useMutation, useQueryClient } from '@tanstack/react-query';

import { addStoolLog } from '@/lib/api';

export const useAddStoolLog = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addStoolLog,
    onSuccess: () => {
      // Makes Home load the logs again
      void queryClient.invalidateQueries({ queryKey: ['timeline-logs'] });
    },
  });
};
