import { useMutation, useQueryClient, type QueryKey } from '@tanstack/react-query';
import { toast } from 'sonner';
import { queryKeys } from '@/api';
import { errorMessage } from '@/lib/validation';
import type { ApiResult } from '@/types';

type Options<TData, TVariables> = {
  invalidate?: QueryKey[];
  successMessage?: string | false;
  silentError?: boolean;
  onSuccess?: (data: TData, variables: TVariables) => void;
  onError?: (error: unknown) => void;
};

export const useApiMutation = <TData, TVariables = void>(
  mutationFn: (variables: TVariables) => Promise<ApiResult<TData>>,
  options: Options<TData, TVariables> = {},
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn,
    onSuccess: (result, variables) => {
      for (const queryKey of [...(options.invalidate ?? []), queryKeys.dashboard, queryKeys.notifications]) {
        void queryClient.invalidateQueries({ queryKey });
      }
      const message = options.successMessage === false ? null : (options.successMessage ?? result.message);
      if (message) toast.success(message);
      options.onSuccess?.(result.data, variables);
    },
    onError: (error) => {
      if (!options.silentError) toast.error(errorMessage(error));
      options.onError?.(error);
    },
  });
};
