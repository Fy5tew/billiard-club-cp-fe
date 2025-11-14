import { QueryClient } from '@tanstack/react-query';

import { Config } from './env.config';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Config.API_REQUEST_STALE_TIME,
      retry: (failureCount) => {
        return failureCount >= Config.API_REQUEST_RETRIES;
      },
    },
  },
});
