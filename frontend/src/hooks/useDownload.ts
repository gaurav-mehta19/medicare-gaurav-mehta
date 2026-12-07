import { useState } from 'react';
import { toast } from 'sonner';
import { errorMessage } from '@/lib/validation';

export const useDownload = () => {
  const [pendingKey, setPendingKey] = useState<string | null>(null);

  const download = async (key: string, action: () => Promise<void>) => {
    setPendingKey(key);
    try {
      await action();
      toast.success('Download started');
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setPendingKey(null);
    }
  };

  return { download, isDownloading: (key: string) => pendingKey === key };
};
