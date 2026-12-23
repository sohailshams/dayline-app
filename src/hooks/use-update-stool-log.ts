import { useMutation, useQueryClient } from '@tanstack/react-query';

import { updateStoolLog } from '@/lib/api';
import { NewStoolLog } from '@/Types/Types';

type UpdateStoolLogVariables = {
  id: string;
  log: NewStoolLog;
};

export const useUpdateStoolLog = () => {
  const queryClient = useQueryClient();

  return useMutation({
    // A mutation gets one value, so the id and log come in one object
    mutationFn: ({ id, log }: UpdateStoolLogVariables) =>
      updateStoolLog(id, log),
    onSuccess: (updatedLog, { id }) => {
      // Shows the saved log on the detail screen straight away
      queryClient.setQueryData(['stool-log', id], updatedLog);
      // Makes Home load the logs again
      void queryClient.invalidateQueries({ queryKey: ['timeline-logs'] });
    },
  });
};
