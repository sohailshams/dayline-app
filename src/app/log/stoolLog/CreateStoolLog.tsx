import { router } from 'expo-router';

import StoolLogForm from '@/components/StoolLogForm';
import { useAddStoolLog } from '@/hooks/use-add-stool-log';

const CreateStoolLog = () => {
  const addLog = useAddStoolLog();

  return (
    <StoolLogForm
      isSaving={addLog.isPending}
      hasSaveError={addLog.isError}
      onSubmit={(data) =>
        addLog.mutate(data, { onSuccess: () => router.dismissTo('/') })
      }
    />
  );
};

export default CreateStoolLog;
