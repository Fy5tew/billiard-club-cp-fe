import { QueryClient } from '@tanstack/react-query';
import { AxiosError, HttpStatusCode } from 'axios';

import { Config } from './env.config';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Config.API_REQUEST_STALE_TIME,
      retry: (failureCount, error) => {
        if (error instanceof AxiosError) {
          switch (error.response?.status) {
            case HttpStatusCode.BadRequest:
              return false;
            case HttpStatusCode.Unauthorized:
              return false;
            case HttpStatusCode.NotFound:
              return false;
          }
        }
        return failureCount < Config.API_REQUEST_RETRIES;
      },
    },
  },
});
