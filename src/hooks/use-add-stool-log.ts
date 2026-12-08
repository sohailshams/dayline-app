import { useMutation, useQueryClient } from '@tanstack/react-query';

import { addStoolLog } from '@/lib/api';

export const useAddStoolLog = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addStoolLog,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['stool-logs'] });
    },
  });
};
