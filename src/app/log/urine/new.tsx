import { router } from 'expo-router';

import UrineLogForm from '@/components/UrineLogForm';
import { useAddUrineLog } from '@/hooks/use-add-urine-log';

const NewUrineLogScreen = () => {
  const addLog = useAddUrineLog();

  return (
    <UrineLogForm
      isSaving={addLog.isPending}
      hasSaveError={addLog.isError}
      onSubmit={(data) =>
        addLog.mutate(data, { onSuccess: () => router.dismissTo('/') })
      }
    />
  );
};

export default NewUrineLogScreen;
