import { QueryClient } from '@tanstack/react-query';
import { ApiError } from './http';

const shouldRetry = (failureCount: number, error: unknown) => {
  if (error instanceof ApiError && error.status >= 400 && error.status < 500) return false;
  return failureCount < 2;
};

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 15_000, refetchOnWindowFocus: true, retry: shouldRetry },
    mutations: { retry: false },
  },
});
