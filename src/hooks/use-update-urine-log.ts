import { useMutation, useQueryClient } from '@tanstack/react-query';

import { updateUrineLog } from '@/lib/api';
import { NewUrineLog } from '@/Types/Types';

type UpdateUrineLogVariables = {
  id: string;
  log: NewUrineLog;
};

export const useUpdateUrineLog = () => {
  const queryClient = useQueryClient();

  return useMutation({
    // A mutation gets one value, so the id and log come in one object
    mutationFn: ({ id, log }: UpdateUrineLogVariables) =>
      updateUrineLog(id, log),
    onSuccess: (updatedLog, { id }) => {
      // Shows the saved log on the detail screen straight away
      queryClient.setQueryData(['urine-log', id], updatedLog);
      // Makes Home load the logs again
      void queryClient.invalidateQueries({ queryKey: ['timeline-logs'] });
    },
  });
};
